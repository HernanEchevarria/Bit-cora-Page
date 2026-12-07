# Bitácora 🗺️

Red social de viajes: registra tus viajes, conecta con tu pareja o amigos, publica fotos y reseñas, y mira cómo se pintan en el mapa los países que ya conoces. Gana puntos, sube de nivel y desbloquea logros.

Con Supabase configurado, puedes registrar una cuenta, editar tu perfil y sincronizar tus viajes entre dispositivos. Los viajes son privados por defecto. Puedes publicar uno en Explorar para que otras cuentas lo vean, le den me gusta, comenten o lo guarden en Próxima escapada.

## Estructura

```
bitacora-web/
├── index.html        # Estructura de la página
├── styles.css        # Estilos (modo claro y oscuro)
├── app.js            # Viajes, mapa, avatar 3D y perfil Mi mundo
├── geo.js            # Proyección, contornos y búsqueda de países
├── geo-data.js       # Fronteras y catálogo local de ciudades
├── account.js        # Cuenta y persistencia en Supabase
├── supabase-config.js # URL del proyecto y clave publicable
├── supabase/migrations/
├── .nojekyll         # Evita que GitHub Pages procese los archivos
└── README.md
```

La página se sirve sin compilación. El mapa usa SVG y el avatar 3D usa WebGL. Las cuentas reales usan el SDK de Supabase.

## Probar en tu computadora

Abre la app desde un servidor local:

```bash
npx serve .
# o
python3 -m http.server 8000   # y abre http://localhost:8000
```

## Activar cuentas reales

1. En un proyecto Supabase nuevo, ejecuta las migraciones de `supabase/migrations/` en orden. Si ya tienes la migración de perfiles y viajes, aplica la de viajes sociales.
2. En Supabase Auth activa el registro por correo y la confirmación de email. Configura **Site URL** con la URL HTTPS de la app y añade las URLs exactas de prueba en **Redirect URLs**, por ejemplo `http://localhost:8000/`. Configura [SMTP propio](https://supabase.com/docs/guides/auth/auth-smtp) antes de habilitar el registro para personas fuera del equipo del proyecto.
3. Completa `url` y `publishableKey` en [supabase-config.js](supabase-config.js) con la URL del proyecto y su clave `sb_publishable_…`.
4. Registra una cuenta, confírmala por correo, completa el perfil y crea un viaje. Desde otro navegador o celular, inicia sesión con la misma cuenta y abre el viaje. Al iniciar sesión con una cuenta distinta, su lista debe estar vacía.

En la pantalla de inicio de sesión, **Explorar la demo** abre los viajes de ejemplo, lugares, publicaciones y conexiones. Puedes entrar directamente añadiendo `?demo=1` a la URL. Los ajustes del avatar se guardan en el navegador para esa cuenta.

En **Nuevo viaje**, selecciona el país y elige una ciudad o un lugar de ese país. También puedes marcar un destino en el mapa o tocar **Usar mi ubicación**. El GPS se solicita al pulsar el botón desde HTTPS o localhost. El mapa personal pinta los destinos marcados como visitados. A quienes ven un viaje público se les muestra su nombre de destino, sin el pin personal.

Las fronteras y el catálogo de ciudades usan datos de Natural Earth a escala 1:50 millones. Los contornos se distribuyen localmente, con mayor detalle para el Perú. [Natural Earth](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/) · [World Atlas](https://cublya.github.io/world-atlas/)

El punto de Cusco usa las coordenadas del registro 3941584 de GeoNames. [GeoNames](https://www.geonames.org/3941584/cusco.html)

## Inicio de sesión con Google

Supabase incluye los proveedores sociales en el plan gratuito. Para activar Google, crea un cliente OAuth de tipo **Aplicación web** en Google Cloud Console y sigue la [guía de Supabase](https://supabase.com/docs/guides/auth/social-sign-in/auth-google). Copia la URL de callback de Google que muestra Supabase en los URI de redirección del cliente de Google. Guarda el ID y el secreto del cliente en **Supabase → Authentication → Sign In / Providers → Google**. Después añade las URLs de Bitácora que usarás en **Authentication → URL Configuration → Redirect URLs**. Al habilitar Google en Supabase, aparece **Continuar con Google** en la app.

El correo de confirmación se puede personalizar en **Supabase → Authentication → Email Templates**. Conserva `{{ .ConfirmationURL }}` en el botón para que Supabase verifique el correo y redirija a Bitácora.

## Publicar en GitHub Pages

### Opción A: desde la web de GitHub (sin usar la terminal)

1. Entra a <https://github.com/new>, ponle nombre al repositorio (por ejemplo `bitacora`), déjalo **Public** y créalo.
2. En el repositorio vacío, haz clic en **uploading an existing file**.
3. Arrastra **el contenido** de esta carpeta y pulsa **Commit changes**.
   - En Mac, los archivos que empiezan con punto están ocultos: pulsa `Cmd + Shift + .` para verlos. Si no subes `.nojekyll`, la página funciona igual.
4. Ve a **Settings → Pages**. En **Source** elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y pulsa **Save**.
5. Espera de 1 a 2 minutos. Tu página quedará en:
   `https://TU-USUARIO.github.io/bitacora/`

### Opción B: con la terminal (git)

```bash
cd bitacora-web
git init
git add .
git commit -m "Primera versión de Bitácora"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/bitacora.git
git push -u origin main
```

Luego activa Pages igual que en el paso 4 de la opción A.

### Actualizar la página

Cada vez que cambies algo:

```bash
git add .
git commit -m "Describe tu cambio"
git push
```

GitHub Pages se actualiza solo en uno o dos minutos.

## Qué incluye la demo

- **Inicio con mapa de recompensas:** los países visitados se pintan en amarillo y los lugares visitados se marcan en verde, con contador de países, porcentaje del mundo, kilómetros, continentes, niveles y 10 logros.
- **Avatar 3D tipo figura coleccionable** al lado del mapa: se gira arrastrándolo, reacciona al tocarlo (salta, saluda, gira y habla de tu progreso) y se personaliza (piel, pelo, ropa). Sus accesorios (sombreros, mochila, bandera, cámara, medalla) se desbloquean con logros y niveles, y su maleta lleva un sticker por cada país que conoces.
- **Bailes del avatar:** Floss, Paso lateral, Manos arriba, Griddy, Robot, Disco retro y Dab, con ritmo opcional generado en el navegador (sin música con derechos). Varios se desbloquean con logros. Con **Tu música** puedes elegir un archivo de audio de tu dispositivo (se reproduce solo en tu navegador, no se sube a ningún lado) y ajustar el tempo para que el avatar baile a su ritmo. Con **Escuchar**, el avatar usa el micrófono para detectar en vivo el ritmo de la música que suena cerca (YouTube, Spotify, parlantes) y baila sincronizado; el audio se analiza en el navegador y no se graba ni se envía. Requiere HTTPS (GitHub Pages lo tiene) y permiso de micrófono.
- **Celebración** con confeti al desbloquear un país, un logro o un nivel.
- **Viajes compartidos** con portada, fechas, participantes, privacidad (público, solo conexiones o privado) y ruta de paradas.
- **Lugares:** se buscan entre destinos sugeridos o se marcan tocando el mapa, y el país se detecta solo.
- **Inicio tipo tablero:** mapa, avatar, progreso, tus países y logros.
- **Publicaciones** con fotos en carrusel, me gusta con doble toque, comentarios y reseñas con estrellas (dentro de cada viaje y de cada lugar).
- **Perfil "Mi mundo"**: bloques interactivos por continente (con su mini mapa y progreso), dentro por país y dentro por lugar, con fotos, reseñas y accesos al mapa y al viaje.
- **Conexiones** como pareja, amigos, familia o grupo.
- Cuentas de demostración para probar cómo lo ve cada usuario.

## Siguientes pasos para producción

1. **Viajes compartidos:** añade invitaciones, participantes y paradas a las cuentas reales.
2. **Fotos:** súbelas a un almacenamiento (Supabase Storage o Cloudinary) en lugar de guardarlas en el navegador.
3. **Búsqueda de lugares:** amplía el catálogo local de destinos con un servicio de geocodificación.
