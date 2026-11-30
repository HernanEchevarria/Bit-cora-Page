# Bitácora 🗺️

Red social de viajes: registra tus viajes, conecta con tu pareja o amigos, publica fotos y reseñas, y mira cómo se pintan en el mapa los países que ya conoces. Gana puntos, sube de nivel y desbloquea logros.

Con Supabase configurado, puedes registrar una cuenta, editar tu perfil y guardar viajes privados que aparecen al iniciar sesión desde otro dispositivo. Sin configuración, queda disponible la demo con datos guardados en el navegador.

## Estructura

```
bitacora-web/
├── index.html        # Estructura de la página
├── styles.css        # Estilos (modo claro y oscuro)
├── app.js            # Vistas de viajes, perfil y demo
├── account.js        # Cuenta y persistencia en Supabase
├── supabase-config.js # URL del proyecto y clave publicable
├── supabase/migrations/
├── .nojekyll         # Evita que GitHub Pages procese los archivos
└── README.md
```

La página se sirve sin compilación. Usa el SDK de Supabase al habilitar las cuentas reales. La demo dibuja el mapa en SVG.

## Probar en tu computadora

Para la demo, abre `index.html` con doble clic. Para cuentas reales usa un servidor local:

```bash
npx serve .
# o
python3 -m http.server 8000   # y abre http://localhost:8000
```

## Activar cuentas reales

1. En un proyecto Supabase nuevo, ejecuta [la migración de perfiles y viajes](supabase/migrations/20261128210510_private_trips.sql) en el SQL Editor. En el proyecto de pruebas de Bitácora ya está registrada con esa versión.
2. En Supabase Auth activa el registro por correo y la confirmación de email. Configura **Site URL** con la URL HTTPS de la app y añade las URLs exactas de prueba en **Redirect URLs**, por ejemplo `http://localhost:8000/`. Configura [SMTP propio](https://supabase.com/docs/guides/auth/auth-smtp) antes de habilitar el registro para personas fuera del equipo del proyecto.
3. Completa `url` y `publishableKey` en [supabase-config.js](supabase-config.js) con la URL del proyecto y su clave `sb_publishable_…`.
4. Registra una cuenta, confírmala por correo, completa el perfil y crea un viaje. Desde otro navegador o celular, inicia sesión con la misma cuenta y abre el viaje. Al iniciar sesión con una cuenta distinta, su lista debe estar vacía.

Los viajes del prototipo siguen disponibles en la demo. Las cuentas reales comienzan con su propia lista de viajes.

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

- **Inicio con mapa de recompensas:** los países que conoces se pintan en coral, con contador de países, porcentaje del mundo, kilómetros, continentes, niveles y 10 logros.
- **Celebración** con confeti al desbloquear un país, un logro o un nivel.
- **Viajes compartidos** con portada, fechas, participantes, privacidad (público, solo conexiones o privado) y ruta de paradas.
- **Lugares:** se buscan entre destinos sugeridos o se marcan tocando el mapa, y el país se detecta solo.
- **Feed estilo Instagram:** fotos en carrusel, me gusta con doble toque, comentarios y reseñas con estrellas.
- **Perfiles** con cuadrícula de publicaciones y **conexiones** como pareja, amigos, familia o grupo.
- Cuentas de demostración para probar cómo lo ve cada usuario.

## Siguientes pasos para producción

1. **Viajes compartidos:** añade invitaciones, participantes y paradas a las cuentas reales.
2. **Fotos:** súbelas a un almacenamiento (Supabase Storage o Cloudinary) en lugar de guardarlas en el navegador.
3. **Búsqueda de lugares real:** usa un servicio de geocodificación (Mapbox o Nominatim) en lugar de la lista fija `GAZ`.
4. **Mapa más detallado:** si necesitas fronteras exactas, cambia el mapa de puntos por Leaflet o MapLibre con datos de Natural Earth.
