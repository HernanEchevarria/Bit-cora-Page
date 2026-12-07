(() => {
  const config = window.BITACORA_SUPABASE ?? {};
  const enabled = Boolean(config.url || config.publishableKey);
  const form = document.getElementById("account-form");
  const actions = document.getElementById("account-actions");
  const panel = document.getElementById("account-screen");
  const message = document.getElementById("account-message");
  const title = document.getElementById("account-title");
  const google = document.getElementById("google-sign-in");
  const appUrl = location.origin + location.pathname;
  const tripColumns = "id,owner_id,title,start_date,end_date,description,cover,privacy,destination,published_at,author_handle";
  const PAGE_SIZE = 12;
  const profileColumns = "id,name,handle,bio";
  const email = '<label>Correo electrónico<input name="email" type="email" autocomplete="username" required></label>';
  const password = (newPassword = false) => `
    <div class="password-field">
      <label for="account-password">Contraseña</label>
      <div class="password-input">
        <input id="account-password" name="password" type="password" autocomplete="${newPassword ? "new-password" : "current-password"}" ${newPassword ? 'minlength="8" placeholder="Mínimo 8 caracteres"' : ""} required>
        <button type="button" class="password-toggle" data-password-toggle aria-label="Mostrar contraseña" aria-controls="account-password" aria-pressed="false">
          <svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/><path class="eye-slash" d="m3 3 18 18"/></svg>
        </button>
      </div>
    </div>`;
  const profile = `<label>Nombre<input name="name" autocomplete="name" maxlength="80" required></label>
    <label>Usuario<input name="handle" placeholder="mi.usuario" pattern="[A-Za-z0-9][A-Za-z0-9_.]{2,29}" maxlength="30" required></label>`;
  const screens = {
    loading: { title: "Cargando Bitácora…" },
    login: { title: "Inicia sesión", fields: email + password(), submit: "Entrar", links: [["register", "Crear cuenta"], ["forgot", "Olvidé mi contraseña"]] },
    register: { title: "Crea tu cuenta", fields: email + password(true), submit: "Registrarme", links: [["login", "Iniciar sesión"]] },
    confirm: { title: "Confirma tu correo", links: [["login", "Volver a iniciar sesión"]] },
    forgot: { title: "Recupera tu cuenta", fields: email, submit: "Enviar enlace", links: [["login", "Volver a iniciar sesión"]] },
    recover: { title: "Elige una nueva contraseña", fields: password(true), submit: "Guardar contraseña", links: [["logout", "Cerrar sesión"]] },
    profile: { title: "Completa tu perfil", fields: profile, submit: "Guardar perfil", links: [["logout", "Cerrar sesión"]] },
    retry: { title: "Tus datos no están disponibles", links: [["reloadData", "Reintentar"], ["logout", "Cerrar sesión"]] },
    unavailable: { title: "No pudimos conectar con Bitácora", links: [["reload", "Volver a cargar"]] },
  };

  let client;
  let googleEnabled = false;
  let userId = null;
  let view = "loading";
  let loadVersion = 0;
  let showApp;
  let hideApp;
  let linkError = new URLSearchParams(location.hash.slice(1)).has("error_code");

  function updateGoogleButton() {
    google.hidden = !googleEnabled || !["login", "register"].includes(view);
  }

  async function discoverGoogleProvider(url) {
    try {
      const response = await fetch(new URL("/auth/v1/settings", url), {
        headers: { apikey: config.publishableKey },
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) return;
      googleEnabled = (await response.json()).external?.google === true;
      updateGoogleButton();
    } catch {
      // El acceso por correo funciona aunque no podamos consultar los proveedores.
    }
  }

  function show(next, detail = "") {
    const screen = screens[next];
    view = next;
    hideApp();
    panel.hidden = false;
    document.getElementById("demo-link").hidden = next !== "login";
    title.textContent = screen.title;
    updateGoogleButton();
    form.hidden = !screen.fields;
    form.innerHTML = screen.fields
      ? `${screen.fields}<button class="btn pri" type="submit">${screen.submit}</button>`
      : "";
    actions.innerHTML = (screen.links ?? []).map(([action, label]) =>
      `<button class="link" type="button" data-account="${action}">${label}</button>`
    ).join("");
    message.textContent = detail;
    if (next === "confirm") title.focus();
  }

  function read(result) {
    if (result.error) throw result.error;
    return result.data;
  }

  function tripFromRow(row, location = null) {
    return {
      id: row.id,
      title: row.title,
      start: row.start_date,
      end: row.end_date ?? "",
      desc: row.description,
      cover: row.cover,
      privacy: row.privacy,
      destination: row.destination,
      publishedAt: row.published_at,
      authorHandle: row.author_handle,
      location,
      members: [row.owner_id],
    };
  }

  async function loadAccount() {
    const id = userId;
    const version = ++loadVersion;
    show("loading");
    try {
      const user = read(await client.from("profiles").select(profileColumns).eq("id", id).maybeSingle());
      if (version !== loadVersion) return;
      if (!user) {
        show("profile");
        return;
      }
      const trips = await loadTrips(id);
      if (version !== loadVersion) return;
      panel.hidden = true;
      view = "app";
      showApp({ me: id, users: [user], trips, places: [], posts: [], links: [], seen: {} });
    } catch {
      if (version === loadVersion) show("retry", "Comprueba tu conexión y vuelve a intentarlo.");
    }
  }

  function sessionChanged(event, session) {
    const id = session?.user.id;
    if (event === "PASSWORD_RECOVERY" && id) {
      userId = id;
      loadVersion++;
      show("recover");
    } else if (event === "SIGNED_OUT" || (event === "INITIAL_SESSION" && !id)) {
      userId = null;
      loadVersion++;
      show("login", linkError ? "El enlace venció o ya fue utilizado. Puedes solicitar uno nuevo." : "");
      linkError = false;
    } else if (id && id !== userId && (event === "INITIAL_SESSION" || event === "SIGNED_IN")) {
      userId = id;
      void loadAccount();
    }
  }

  async function saveProfile(id, values) {
    return read(await client.from("profiles").upsert({
      id,
      name: values.get("name").trim(),
      handle: values.get("handle").trim().toLowerCase(),
      bio: (values.get("bio") ?? "").trim(),
    }).select(profileColumns).single());
  }

  async function loadTrips(id) {
    const trips = [];
    const size = 100;
    for (let offset = 0; ; offset += size) {
      const rows = read(await client.from("trips").select(`${tripColumns},trip_locations(country,latitude,longitude,visited)`)
        .eq("owner_id", id).order("start_date", { ascending: false }).order("id").range(offset, offset + size - 1));
      for (const row of rows) {
        const location = row.trip_locations;
        trips.push(tripFromRow(row, location ? {
          country: location.country, lat: location.latitude, lng: location.longitude, visited: location.visited,
        } : null));
      }
      if (rows.length < size) return trips;
    }
  }

  async function saveTrip(id, trip) {
    const location = trip.location;
    const row = read(await client.rpc("save_trip_with_location", {
      p_id: id, p_title: trip.title, p_start: trip.start, p_end: trip.end || null,
      p_desc: trip.desc, p_cover: trip.cover, p_privacy: trip.privacy, p_destination: trip.destination,
      p_country: location?.country ?? null, p_lat: location?.lat ?? null, p_lng: location?.lng ?? null,
      p_visited: location?.visited ?? false,
    }).single());
    return tripFromRow(row, location);
  }

  async function markVisited(id) {
    const row = read(await client.from("trip_locations").update({ visited: true }).eq("trip_id", id)
      .select("country,latitude,longitude,visited").single());
    return {country: row.country, lat: row.latitude, lng: row.longitude, visited: row.visited};
  }

  async function reactions(ids) {
    if (!ids.length) return [];
    return read(await client.rpc("trip_reactions", { p_trip_ids: ids }));
  }

  async function loadSocial(kind, offset) {
    const end = offset + PAGE_SIZE;
    const rows = kind === "feed"
      ? read(await client.from("trips").select(tripColumns).eq("privacy", "publico")
        .order("published_at", { ascending: false }).order("id", { ascending: false }).range(offset, end))
      : read(await client.from("trip_bookmarks").select(`trips!inner(${tripColumns})`).eq("user_id", userId)
        .order("created_at", { ascending: false }).order("trip_id").range(offset, end)).map(row => row.trips);
    const trips = rows.slice(0, PAGE_SIZE).map(row => tripFromRow(row));
    const status = new Map((await reactions(trips.map(trip => trip.id))).map(row => [row.trip_id, row]));
    return { trips: trips.filter(trip => status.has(trip.id)).map(trip => ({ ...trip, ...status.get(trip.id) })),
      next: rows.length > PAGE_SIZE ? end : null };
  }

  async function setTripReaction(kind, tripId, id, active) {
    const table = kind === "like" ? "trip_likes" : "trip_bookmarks";
    const query = client.from(table);
    read(await (active
      ? query.upsert({ trip_id: tripId, user_id: id }, { ignoreDuplicates: true })
      : query.delete().eq("trip_id", tripId).eq("user_id", id)));
    return (await reactions([tripId]))[0];
  }

  async function loadComments(tripId, offset = 0) {
    const end = offset + PAGE_SIZE;
    const rows = read(await client.from("trip_comments").select("id,user_id,author_handle,body")
      .eq("trip_id", tripId).order("created_at", { ascending: false }).order("id", { ascending: false }).range(offset, end));
    return { comments: rows.slice(0, PAGE_SIZE), next: rows.length > PAGE_SIZE ? end : null };
  }

  async function addComment(tripId, owner, id, body) {
    read(await client.from("trip_comments").upsert({ id, trip_id: tripId, user_id: owner, body }, { ignoreDuplicates: true }));
  }

  async function deleteComment(id) {
    read(await client.from("trip_comments").delete().eq("id", id));
  }

  function profileError(error) {
    if (error.code === "23505") return "Ese nombre de usuario ya está en uso.";
    if (error.code === "23514") return "Completa el nombre y usa de 3 a 30 letras, números, puntos o guiones bajos para tu usuario.";
    return "No se pudo guardar el perfil. Vuelve a intentarlo.";
  }

  function authError(error, currentView) {
    if (currentView === "profile") return profileError(error);
    if (error.code === "invalid_credentials") return "Revisa tu correo y contraseña.";
    if (error.code === "email_not_confirmed") return "Confirma tu cuenta desde el enlace que te enviamos.";
    if (error.code === "weak_password") return "Elige una contraseña más segura.";
    if (error.status === 429) return "Espera un momento antes de volver a intentarlo.";
    return "No pudimos completar la solicitud. Vuelve a intentarlo.";
  }

  function busy(value) {
    [google, ...form.querySelectorAll("button"), ...actions.querySelectorAll("button")]
      .forEach(button => { button.disabled = value; });
  }

  async function submit(event) {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    if (!button || button.disabled) return;
    const currentView = view;
    const values = new FormData(form);
    const credentials = { email: values.get("email")?.trim(), password: values.get("password") };
    busy(true);
    message.textContent = "";
    try {
      switch (currentView) {
        case "login": {
          const data = read(await client.auth.signInWithPassword(credentials));
          sessionChanged("SIGNED_IN", data.session);
          break;
        }
        case "register": {
          const data = read(await client.auth.signUp({ ...credentials, options: { emailRedirectTo: appUrl } }));
          if (data.session) sessionChanged("SIGNED_IN", data.session);
          else if (form.contains(button)) {
            show("confirm", `Revisa ${credentials.email} y abre el enlace de Bitácora para activar tu cuenta. Si no lo ves, revisa la carpeta de spam.`);
          }
          break;
        }
        case "forgot":
          read(await client.auth.resetPasswordForEmail(credentials.email, { redirectTo: appUrl }));
          if (form.contains(button)) show("login", "Si hay una cuenta con ese correo, te llegará un enlace para cambiar la contraseña.");
          break;
        case "recover":
          read(await client.auth.updateUser({ password: credentials.password }));
          if (form.contains(button)) await loadAccount();
          break;
        case "profile":
          await saveProfile(userId, values);
          if (form.contains(button)) await loadAccount();
          break;
      }
    } catch (error) {
      if (form.contains(button)) message.textContent = authError(error, currentView);
    } finally {
      if (form.contains(button)) busy(false);
    }
  }

  async function signOut() {
    read(await client.auth.signOut({ scope: "local" }));
  }

  async function handleAction(event) {
    const button = event.target.closest("[data-account]");
    if (!button || button.disabled) return;
    const action = button.dataset.account;
    if (action === "reload") location.reload();
    else if (action === "reloadData") await loadAccount();
    else if (action === "logout") {
      busy(true);
      try {
        await signOut();
      } catch {
        message.textContent = "No pudimos cerrar la sesión. Vuelve a intentarlo.";
      } finally {
        if (actions.contains(button)) busy(false);
      }
    } else show(action);
  }

  async function signInWithGoogle() {
    if (google.hidden || google.disabled) return;
    busy(true);
    message.textContent = "";
    try {
      read(await client.auth.signInWithOAuth({ provider: "google", options: { redirectTo: appUrl } }));
    } catch {
      message.textContent = "No se pudo iniciar sesión con Google. Inténtalo de nuevo o entra con tu correo.";
    } finally {
      busy(false);
    }
  }

  function togglePassword(event) {
    const button = event.target.closest("[data-password-toggle]");
    if (!button) return;
    const input = form.querySelector('[name="password"]');
    const reveal = input.type === "password";
    input.type = reveal ? "text" : "password";
    button.setAttribute("aria-pressed", String(reveal));
    button.setAttribute("aria-label", reveal ? "Ocultar contraseña" : "Mostrar contraseña");
  }

  async function start({ open, close }) {
    showApp = open;
    hideApp = close;
    try {
      const url = new URL(config.url);
      const local = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
      if (!(url.protocol === "https:" || local) || !/^sb_publishable_[\w-]+$/.test(config.publishableKey)) {
        show("unavailable");
        return;
      }
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2";
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      });
      client = window.supabase.createClient(config.url, config.publishableKey, { auth: { flowType: "implicit" } });
      form.addEventListener("submit", submit);
      void discoverGoogleProvider(url);
      client.auth.onAuthStateChange((event, session) => {
        setTimeout(() => sessionChanged(event, session), 0);
      });
    } catch {
      show("unavailable");
    }
  }

  actions.addEventListener("click", handleAction);
  google.addEventListener("click", signInWithGoogle);
  form.addEventListener("click", togglePassword);
  window.BitacoraAccount = { enabled, start, signOut, saveProfile, saveTrip, markVisited, profileError,
    loadSocial, setTripReaction, loadComments, addComment, deleteComment, reactions };
})();
