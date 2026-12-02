create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  handle text not null unique check (handle ~ '^[a-z0-9][a-z0-9_.]{2,29}$'),
  bio text not null default '' check (char_length(bio) <= 250)
);

create table public.trips (
  id uuid primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  start_date date not null,
  end_date date check (end_date >= start_date),
  description text not null default '' check (char_length(description) <= 2000),
  cover text not null default 'scene:mont:1'
    check (cover ~ '^scene:(mont|mar|city|selva|desierto):([0-9]|1[0-3])$'),
  privacy text not null default 'privado' check (privacy = 'privado')
);

create index trips_owner_start_idx on public.trips (owner_id, start_date desc);

alter table public.profiles enable row level security;
alter table public.trips enable row level security;

revoke all on table public.profiles, public.trips from public, anon, authenticated;
grant select, insert, update on table public.profiles, public.trips to authenticated;

create policy profiles_select_own on public.profiles for select to authenticated
  using ((select auth.uid()) = id);
create policy profiles_insert_own on public.profiles for insert to authenticated
  with check ((select auth.uid()) = id);
create policy profiles_update_own on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy trips_select_own on public.trips for select to authenticated
  using ((select auth.uid()) = owner_id);
create policy trips_insert_own on public.trips for insert to authenticated
  with check ((select auth.uid()) = owner_id);
create policy trips_update_own on public.trips for update to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
