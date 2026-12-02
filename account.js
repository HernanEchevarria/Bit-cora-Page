(() => {
  const config = window.BITACORA_SUPABASE ?? {};
  const enabled = Boolean(config.url || config.publishableKey);
  const form = document.getElementById("account-form");
  const actions = document.getElementById("account-actions");
  const panel = document.getElementById("account-screen");
  const message = document.getElementById("account-message");
  const appUrl = location.origin + location.pathname;
  const tripColumns = "id,owner_id,title,start_date,end_date,description,cover,privacy";
  const profileColumns = "id,name,handle,bio";
  const email = '<label>Correo electrónico<input name="email" type="email" autocomplete="username" required></label>';
  const password = (newPassword = false) =>
    `<label>Contraseña<input name="password" type="password" autocomplete="${newPassword ? "new-password" : "current-password"}" ${newPassword ? 'minlength="8" placeholder="Mínimo 8 caracteres"' : ""} required></label>`;
  const profile = `<label>Nombre<input name="name" autocomplete="name" maxlength="80" required></label>
    <label>Usuario<input name="handle" placeholder="mi.usuario" pattern="[A-Za-z0-9][A-Za-z0-9_.]{2,29}" maxlength="30" required></label>`;
  const screens = {
    loading: { title: "Cargando Bitácora…" },
    login: { title: "Inicia sesión", fields: email + password(), submit: "Entrar", links: [["register", "Crear cuenta"], ["forgot", "Olvidé mi contraseña"]] },
    register: { title: "Crea tu cuenta", fields: email + password(true), submit: "Registrarme", links: [["login", "Iniciar sesión"]] },
    forgot: { title: "Recupera tu cuenta", fields: email, submit: "Enviar enlace", links: [["login", "Volver a iniciar sesión"]] },
    recover: { title: "Elige una nueva contraseña", fields: password(true), submit: "Guardar contraseña", links: [["logout", "Cerrar sesión"]] },
    profile: { title: "Completa tu perfil", fields: profile, submit: "Guardar perfil", links: [["logout", "Cerrar sesión"]] },
    retry: { title: "Tus datos no están disponibles", links: [["reloadData", "Reintentar"], ["logout", "Cerrar sesión"]] },
    unavailable: { title: "No pudimos conectar con Bitácora", links: [["reload", "Volver a cargar"]] },
  };

  let client;
  let userId = null;
  let view = "loading";
  let loadVersion = 0;
  let showApp;
  let hideApp;
  let linkError = new URLSearchParams(location.hash.slice(1)).has("error_code");

  function show(next, detail = "") {
    const screen = screens[next];
    view = next;
    hideApp();
    panel.hidden = false;
    document.getElementById("demo-link").hidden = next !== "login";
    document.getElementById("account-title").textContent = screen.title;
    form.hidden = !screen.fields;
    form.innerHTML = screen.fields
      ? `${screen.fields}<button class="btn pri" type="submit">${screen.submit}</button>`
      : "";
    actions.innerHTML = (screen.links ?? []).map(([action, label]) =>
      `<button class="link" type="button" data-account="${action}">${label}</button>`
    ).join("");
    message.textContent = detail;
  }

  function read(result) {
    if (result.error) throw result.error;
    return result.data;
  }

  function tripFromRow(row) {
    return {
      id: row.id,
      title: row.title,
      start: row.start_date,
      end: row.end_date ?? "",
      desc: row.description,
      cover: row.cover,
      privacy: row.privacy,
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
      const trips = read(await client.from("trips").select(tripColumns).eq("owner_id", id)
        .order("start_date", { ascending: false }));
      if (version !== loadVersion) return;
      panel.hidden = true;
      view = "app";
      showApp({ me: id, users: [user], trips: trips.map(tripFromRow), places: [], posts: [], links: [], seen: {} });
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

  async function saveTrip(id, owner, trip) {
    const row = read(await client.from("trips").upsert({
      id,
      owner_id: owner,
      title: trip.title,
      start_date: trip.start,
      end_date: trip.end || null,
      description: trip.desc,
      cover: trip.cover,
    }).select(tripColumns).single());
    return tripFromRow(row);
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
    [...form.querySelectorAll("button"), ...actions.querySelectorAll("button")]
      .forEach(button => { button.disabled = value; });
  }

  async function submit(event) {
    event.preventDefault();
    const button = form.querySelector("button");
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
          else if (form.contains(button)) show("login", "Revisa tu correo para confirmar tu cuenta.");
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
      client.auth.onAuthStateChange((event, session) => {
        setTimeout(() => sessionChanged(event, session), 0);
      });
    } catch {
      show("unavailable");
    }
  }

  actions.addEventListener("click", handleAction);
  window.BitacoraAccount = { enabled, start, signOut, saveProfile, saveTrip, profileError };
})();
