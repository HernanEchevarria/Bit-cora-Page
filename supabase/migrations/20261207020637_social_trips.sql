alter table public.trips
  drop constraint trips_privacy_check,
  add constraint trips_privacy_check check (privacy in ('privado', 'publico')),
  add column destination text not null default '' check (char_length(destination) <= 120),
  add column published_at timestamptz,
  add column author_handle text;

create index trips_public_feed_idx on public.trips (published_at desc, id desc)
  where privacy = 'publico';

create policy trips_select_public on public.trips for select to authenticated
  using (privacy = 'publico');

create function public.set_trip_publication()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.privacy = 'publico' then
    select handle into strict new.author_handle from public.profiles where id = new.owner_id;
    new.published_at := statement_timestamp();
    if tg_op = 'UPDATE' then
      if old.privacy = 'publico' then
        new.published_at := old.published_at;
      end if;
    end if;
  else
    new.published_at := null;
    new.author_handle := null;
  end if;
  return new;
end;
$$;
revoke all on function public.set_trip_publication() from public, anon, authenticated;

create trigger set_trip_publication before insert or update on public.trips
  for each row execute function public.set_trip_publication();

create table public.trip_locations (
  trip_id uuid primary key references public.trips(id) on delete cascade,
  country text not null check (char_length(btrim(country)) between 1 and 80),
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  visited boolean not null
);

create table public.trip_likes (
  trip_id uuid not null references public.trips(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  primary key (trip_id, user_id)
);

create table public.trip_bookmarks (
  user_id uuid not null references auth.users(id) on delete cascade,
  trip_id uuid not null references public.trips(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, trip_id)
);

create index trip_bookmarks_trip_idx on public.trip_bookmarks (trip_id);
create index trip_bookmarks_user_created_idx on public.trip_bookmarks (user_id, created_at desc, trip_id);
create index trip_likes_user_idx on public.trip_likes (user_id);

create table public.trip_comments (
  id uuid primary key,
  trip_id uuid not null references public.trips(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 500),
  author_handle text not null,
  created_at timestamptz not null default now()
);
create index trip_comments_trip_created_idx on public.trip_comments (trip_id, created_at desc, id desc);
create index trip_comments_user_idx on public.trip_comments (user_id);

create function public.set_trip_comment_author()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  select handle into strict new.author_handle from public.profiles where id = (select auth.uid());
  new.created_at := statement_timestamp();
  return new;
end;
$$;
revoke all on function public.set_trip_comment_author() from public, anon, authenticated;

create trigger set_trip_comment_author before insert on public.trip_comments
  for each row execute function public.set_trip_comment_author();

alter table public.trip_locations enable row level security;
alter table public.trip_likes enable row level security;
alter table public.trip_bookmarks enable row level security;
alter table public.trip_comments enable row level security;

revoke all on public.trip_locations, public.trip_likes, public.trip_bookmarks, public.trip_comments
  from public, anon, authenticated;
grant select, insert, update, delete on public.trip_locations to authenticated;
grant select, insert, delete on public.trip_likes, public.trip_bookmarks, public.trip_comments to authenticated;

create policy trip_locations_owner on public.trip_locations for all to authenticated
  using (exists (select 1 from public.trips t where t.id = trip_id and t.owner_id = (select auth.uid())))
  with check (exists (select 1 from public.trips t where t.id = trip_id and t.owner_id = (select auth.uid())));

create policy trip_likes_select_public on public.trip_likes for select to authenticated
  using (exists (select 1 from public.trips t where t.id = trip_id and t.privacy = 'publico'));

create policy trip_likes_insert_self on public.trip_likes for insert to authenticated
  with check (user_id = (select auth.uid())
    and exists (select 1 from public.trips t where t.id = trip_id and t.privacy = 'publico'));

create policy trip_likes_delete_self on public.trip_likes for delete to authenticated
  using (user_id = (select auth.uid()));

create policy trip_bookmarks_select_self on public.trip_bookmarks for select to authenticated
  using (user_id = (select auth.uid())
    and exists (select 1 from public.trips t where t.id = trip_id and t.privacy = 'publico'));

create policy trip_bookmarks_insert_self on public.trip_bookmarks for insert to authenticated
  with check (user_id = (select auth.uid())
    and exists (select 1 from public.trips t where t.id = trip_id and t.privacy = 'publico'));

create policy trip_bookmarks_delete_self on public.trip_bookmarks for delete to authenticated
  using (user_id = (select auth.uid()));

create policy trip_comments_select_public on public.trip_comments for select to authenticated
  using (exists (select 1 from public.trips t where t.id = trip_id and t.privacy = 'publico'));

create policy trip_comments_insert_self on public.trip_comments for insert to authenticated
  with check (user_id = (select auth.uid())
    and exists (select 1 from public.trips t where t.id = trip_id and t.privacy = 'publico'));

create policy trip_comments_delete_author_or_owner on public.trip_comments for delete to authenticated
  using (user_id = (select auth.uid())
    or exists (select 1 from public.trips t where t.id = trip_id and t.owner_id = (select auth.uid())));

create function public.save_trip_with_location(
  p_id uuid, p_title text, p_start date, p_end date, p_desc text, p_cover text,
  p_privacy text, p_destination text, p_country text, p_lat double precision,
  p_lng double precision, p_visited boolean
)
returns setof public.trips
language plpgsql
security invoker
set search_path = ''
as $$
declare
  saved public.trips;
begin
  insert into public.trips (id, owner_id, title, start_date, end_date, description, cover, privacy, destination)
  values (p_id, (select auth.uid()), p_title, p_start, p_end, p_desc, p_cover, p_privacy, p_destination)
  on conflict (id) do update
    set title = excluded.title, start_date = excluded.start_date, end_date = excluded.end_date,
        description = excluded.description, cover = excluded.cover, privacy = excluded.privacy,
        destination = excluded.destination
  returning * into strict saved;

  if p_country is null and p_lat is null and p_lng is null then
    delete from public.trip_locations where trip_id = saved.id;
  else
    insert into public.trip_locations (trip_id, country, latitude, longitude, visited)
    values (saved.id, p_country, p_lat, p_lng, p_visited)
    on conflict (trip_id) do update
      set country = excluded.country, latitude = excluded.latitude,
          longitude = excluded.longitude, visited = excluded.visited;
  end if;
  return next saved;
end;
$$;

create function public.trip_reactions(p_trip_ids uuid[])
returns table (trip_id uuid, likes bigint, liked boolean, comments bigint, saved boolean)
language sql
stable
security invoker
set search_path = ''
as $$
  select t.id,
    (select count(*) from public.trip_likes l where l.trip_id = t.id),
    exists (select 1 from public.trip_likes l where l.trip_id = t.id and l.user_id = (select auth.uid())),
    (select count(*) from public.trip_comments c where c.trip_id = t.id),
    exists (select 1 from public.trip_bookmarks b where b.trip_id = t.id and b.user_id = (select auth.uid()))
  from public.trips t
  where t.privacy = 'publico' and t.id = any(p_trip_ids);
$$;

revoke all on function public.save_trip_with_location(uuid, text, date, date, text, text, text, text, text, double precision, double precision, boolean),
  public.trip_reactions(uuid[]) from public, anon, authenticated;
grant execute on function public.save_trip_with_location(uuid, text, date, date, text, text, text, text, text, double precision, double precision, boolean),
  public.trip_reactions(uuid[]) to authenticated;
