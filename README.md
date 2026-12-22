# Invitación digital · XV Años (React + Vite)

Invitación de quinceañera de una sola página, con diseño elegante en tonos rosa pastel, blush y frambuesa.
Incluye portada, cuenta regresiva, padres y padrinos, detalles y programa, galería con visor, ubicación con mapa, confirmación de asistencia (RSVP), botón de música y opciones para compartir.

## Cómo ejecutarla

Requisitos: Node.js LTS (ya instalado en este equipo).

```powershell
npm.cmd install
npm.cmd run dev
```

Abre la dirección que muestre la terminal (normalmente `http://localhost:5173`).

> **Nota para PowerShell:** si `npm` muestra el error «la ejecución de scripts está deshabilitada», usa `npm.cmd` como arriba, o habilita los scripts para tu usuario con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
> También puedes hacer doble clic en **`iniciar.bat`**, que instala dependencias si hace falta y abre la invitación en el navegador.

Otros comandos:

```powershell
npm.cmd run build     # genera la versión de producción en dist/
npm.cmd run preview   # sirve dist/ localmente para probar la versión final
```

## Personalizar la invitación

Casi todo el contenido vive en **`src/data/invitacion.js`**:

| Campo | Qué controla |
| --- | --- |
| `nombre`, `apellido`, `titulo`, `frase` | Textos de la portada |
| `fecha`, `fechaTexto`, `horaTexto` | Fecha/hora del evento y cuenta regresiva (mes: 1 = enero … 12 = diciembre) |
| `ceremonia`, `recepcion` | Cada ubicación lleva `titulo`, `nombre`, `direccion` y `horaTexto` (opcional). Se muestran como tarjetas en «Detalles» y como pestañas con mapa en «Ubicación». Si agregas `coordenadas: { lat, lng }`, el mapa y «Cómo llegar» apuntan a ese punto exacto |
| `familia` | Título, mensaje, nombres de `padres` y `padrinos`, y nota de la sección |
| `programa` | Itinerario de la noche |
| `galeria` | Fotos de la galería (ruta + texto alternativo) |
| `rsvp` | Fecha límite, máximo de acompañantes y WhatsApp de contacto |
| `musicaArchivo` | Pista de música de fondo. Por defecto usa `src/audio/pista.mp3`; también acepta una ruta dentro de `public/` |
| `urlPublica`, `mensajeCompartir` | Enlace y texto que se comparten por WhatsApp |

Después de cambiar la fecha u hora, actualiza también `fechaTexto` y `horaTexto`. Si cambias el nombre, la fecha o el lugar, actualiza igualmente los metadatos de `index.html` (título, descripción y Open Graph) para que la vista previa al compartir siga coincidiendo.

> En «Detalles», las tarjetas se generan automáticamente a partir de `ceremonia` y `recepcion`; si agregas `horaTexto` a cualquiera, se muestra con el icono de reloj.

### Fotos de la galería

- Las ilustraciones de ejemplo están en `public/galeria/foto-1.svg` … `foto-6.svg`.
- Para usar fotos reales, colócalas en `public/galeria/` (idealmente con proporción 4:5, p. ej. 800×1000) y actualiza `galeria` en `src/data/invitacion.js` con la ruta (`galeria/mi-foto.jpg`) y su texto alternativo.
- La galería tiene visor ampliado con flechas, teclado (`←`, `→`, `Esc`) y contador.

### Música de fondo

- El botón flotante «Música» empieza apagado y se activa con un clic.
- La canción de fondo es **`src/audio/pista.mp3`**; Vite la incluye en el build y se reproduce en bucle. Para cambiarla, reemplaza ese archivo por otro MP3 con el mismo nombre.
- Si prefieres usar una canción desde `public/` (por ejemplo `public/musica.mp3`), escribe su ruta en `musicaArchivo`, p. ej. `musicaArchivo: 'musica.mp3'`.
- Si la pista no está disponible, se reproduce automáticamente una melodía ambiental generada con Web Audio API (no necesita archivos externos).
- Se recomienda un archivo ligero (< 5 MB) para que la invitación cargue rápido.

### Confirmación de asistencia (RSVP)

- Funciona sin servidor: la respuesta se guarda en `localStorage` del dispositivo (se puede editar) y se envía por WhatsApp al número configurado en `rsvp.telefono` (formato internacional, solo dígitos; México: `52` + 10 dígitos).
- Cambia `rsvp.contacto`, `rsvp.telefono`, `rsvp.fechaLimite` y `rsvp.maxAcompanantes` según tu caso.
- Si más adelante quieres recibir todas las respuestas en un solo lugar, se puede conectar un servicio de formularios (Formspree, Google Apps Script, Firebase) o un backend propio.

### Compartir y vista previa

- Los botones del pie permiten compartir por WhatsApp, copiar el enlace y usar el menú nativo del celular cuando está disponible.
- `index.html` incluye etiquetas Open Graph con la imagen `public/og-image.png` (1200×630). Al publicar, cambia `og:image` por la URL absoluta de esa imagen para que WhatsApp muestre la vista previa.
- Si publicas en un dominio propio, puedes fijar `urlPublica` en `src/data/invitacion.js`.

## Publicar

```powershell
npm.cmd run build
```

Se genera la carpeta **`dist/`** con archivos estáticos. `vite.config.js` usa `base: './'`, así que puedes subir `dist/` a cualquier hosting (Netlify, Vercel, GitHub Pages, cPanel, etc.) sin ajustar rutas.

## Estructura del proyecto

```
├─ index.html                  Metadatos, fuentes y Open Graph
├─ iniciar.bat                 Acceso rápido en Windows
├─ public/
│  ├─ favicon.svg
│  ├─ og-image.png / .svg      Imagen para compartir
│  └─ galeria/                 Fotos de la galería (ejemplos en SVG)
├─ src/
│  ├─ App.jsx                  Composición de secciones
│  ├─ main.jsx
│  ├─ data/invitacion.js       ⭐ Configuración editable
│  ├─ audio/pista.mp3          🎵 Canción de fondo
│  ├─ audio/musica.js          Melodía ambiental de respaldo (Web Audio API)
│  ├─ components/              Hero, Countdown, Familia, Details, Gallery, Location, Rsvp, Footer, MusicToggle, Icons, Ornaments, Reveal
│  └─ styles/global.css        Estilos, animaciones y diseño responsive
└─ vite.config.js
```

## Notas

- El mapa, las fuentes de Google y la vista previa de WhatsApp requieren conexión a internet; la pista de música, las ilustraciones y el resto de la invitación funcionan sin conexión.
- Recuerda que la canción debe ser de libre uso o contar con los permisos correspondientes antes de publicar la invitación.
- El diseño respeta `prefers-reduced-motion` y es navegable con teclado (visor de fotos, formulario y botones).
