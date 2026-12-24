# Invitación digital · XV Años (React + Vite)

Invitación de quinceañera de una sola página, con diseño elegante en tonos rosa pastel, blush y frambuesa.
Incluye portada, cuenta regresiva, padres y padrinos, detalles y programa, galería con visor, ubicación con mapa, confirmación de asistencia (RSVP), botón de música y opciones para compartir.

## Cómo ejecutarla

### Requisitos

- **Node.js LTS** (Vite 7 requiere Node `^20.19.0` o `>=22.12.0`). Comprueba tu versión con `node -v` y `npm -v`.
- Un navegador moderno (Chrome, Edge, Firefox o Safari) y conexión a internet para las fuentes, las teselas del mapa y la vista previa de WhatsApp.

> Los archivos del proyecto están en **UTF-8**. Si editas `src/data/invitacion.js`, `index.html` o este README, usa un editor que respete esa codificación (por ejemplo VS Code) para no dañar acentos, `ñ`, `¿` ni símbolos como `→`.

### Windows

Desde PowerShell, dentro de la carpeta del proyecto:

```powershell
npm.cmd install
npm.cmd run dev
```

Abre la dirección que muestre la terminal (normalmente `http://localhost:5173`).

> **Nota para PowerShell:** si `npm` muestra el error «la ejecución de scripts está deshabilitada», usa `npm.cmd` como arriba, o habilita los scripts para tu usuario con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
> En **CMD** puedes usar `npm install` y `npm run dev` normalmente. También puedes hacer doble clic en **`iniciar.bat`**, que instala dependencias si hace falta y abre la invitación en el navegador.

Otros comandos en Windows:

```powershell
npm.cmd run build     # genera la versión de producción en dist/
npm.cmd run preview   # sirve dist/ localmente para probar la versión final
```

### Linux

1. Instala **Node.js LTS**. La forma recomendada es con [nvm](https://github.com/nvm-sh/nvm#installing-and-updating), que no necesita `sudo`:

   ```bash
   # Instala nvm siguiendo las instrucciones oficiales del enlace anterior y luego:
   nvm install --lts
   nvm use --lts
   node -v && npm -v
   ```

   También puedes descargar el instalador LTS desde [nodejs.org](https://nodejs.org/) o usar el gestor de paquetes de tu distribución; solo asegúrate de que la versión cumpla `^20.19.0` o `>=22.12.0`.

2. Entra a la carpeta del proyecto, instala las dependencias y arranca el servidor:

   ```bash
   cd /ruta/a/Invitaciones
   npm install
   npm run dev
   ```

   Abre `http://localhost:5173` en el navegador. Si trabajas desde un servidor remoto, una máquina virtual o WSL y quieres ver la invitación desde otro dispositivo de la red, usa:

   ```bash
   npm run dev -- --host
   ```

Otros comandos en Linux:

```bash
npm run build     # genera la versión de producción en dist/
npm run preview   # sirve dist/ localmente para probar la versión final
```

> **Notas para Linux:**
> - Si `npm install` falla con errores de permisos (`EACCES`), no ejecutes `sudo npm`; instala Node con nvm o configura un prefijo de npm para tu usuario.
> - Si faltan herramientas básicas, instálalas con el gestor de tu distribución (en Ubuntu/Debian: `sudo apt install git curl`).
> - Las instrucciones de Linux también aplican si trabajas dentro de **WSL** en Windows.

### Resumen de comandos

| Acción | Windows (PowerShell) | Windows (CMD) | Linux / WSL |
| --- | --- | --- | --- |
| Instalar dependencias | `npm.cmd install` | `npm install` | `npm install` |
| Servidor de desarrollo | `npm.cmd run dev` | `npm run dev` | `npm run dev` |
| Compilar producción | `npm.cmd run build` | `npm run build` | `npm run build` |
| Probar producción | `npm.cmd run preview` | `npm run preview` | `npm run preview` |

En desarrollo el servidor usa el puerto `5173` y la vista previa el `4173`. Si necesitas fijar otro puerto: `npm run dev -- --port 5174 --strictPort` (en PowerShell, `npm.cmd run dev -- --port 5174 --strictPort`).

## Personalizar la invitación

Casi todo el contenido vive en **`src/data/invitacion.js`**:

| Campo | Qué controla |
| --- | --- |
| `nombre`, `apellido`, `titulo`, `frase` | Textos de la portada |
| `fecha`, `fechaTexto`, `horaTexto` | Fecha/hora del evento y cuenta regresiva (mes: 1 = enero … 12 = diciembre) |
| `ceremonia`, `recepcion` | Cada ubicación lleva `titulo`, `nombre`, `direccion`, `coordenadas: { lat, lng }` y `horaTexto` (opcional). Se muestran como tarjetas en «Detalles» y como pestañas con mapa en «Ubicación». El mapa (Leaflet + OpenStreetMap) y «Cómo llegar» (Google Maps) usan esas coordenadas exactas |
| `familia` | Título, mensaje, nombres de `padres` y `padrinos`, y nota de la sección |
| `programa` | Itinerario de la noche |
| `galeria` | Fotos de la galería (ruta + texto alternativo) |
| `rsvp` | Fecha límite, máximo de acompañantes y WhatsApp de contacto |
| `musicaArchivo` | Pista de música de fondo. Por defecto usa `src/audio/pista.mp3`; también acepta una ruta dentro de `public/` |
| `urlPublica`, `mensajeCompartir` | Enlace y texto que se comparten por WhatsApp |

Después de cambiar la fecha u hora, actualiza también `fechaTexto` y `horaTexto`. Si cambias el nombre, la fecha o el lugar, actualiza igualmente los metadatos de `index.html` (título, descripción y Open Graph) para que la vista previa al compartir siga coincidiendo.

> En «Detalles», las tarjetas se generan automáticamente a partir de `ceremonia` y `recepcion`; si agregas `horaTexto` a cualquiera, se muestra con el icono de reloj.

### Fotos de la galería

- Las fotos están en `public/galeria/` (`foto_01_familia.jpg` … `foto_06_retrato.jpg`), en formato JPG, proporción vertical 4:5 (1200×1500 px) y ~130–270 KB cada una.
- Para cambiarlas o agregar más, usa fotos verticales 4:5 en JPG (sRGB, idealmente 1200×1500 px y 200–400 KB) y actualiza `galeria` en `src/data/invitacion.js` con la ruta (`galeria/mi-foto.jpg`) y su texto `alt`.
- El campo `alt` se usa como texto alternativo accesible y como pie de foto en el visor ampliado; escribe una descripción breve y cariñosa.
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

Genera la versión de producción con `npm.cmd run build` en Windows (PowerShell) o `npm run build` en Windows (CMD), Linux y WSL. También puedes probarla antes de publicar con `npm.cmd run preview` / `npm run preview`.

Se genera la carpeta **`dist/`** con archivos estáticos. `vite.config.js` usa `base: './'`, así que puedes subir el contenido de `dist/` a cualquier hosting (Netlify, Vercel, GitHub Pages, cPanel, etc.) sin ajustar rutas.

## Estructura del proyecto

```
├─ index.html                  Metadatos, fuentes y Open Graph
├─ iniciar.bat                 Acceso rápido en Windows (en Linux usa los comandos npm)
├─ public/
│  ├─ favicon.svg
│  ├─ og-image.png / .svg      Imagen para compartir
│  └─ galeria/                 Fotos de la galería (JPG verticales 4:5)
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

- El mapa usa Leaflet (incluido en el proyecto) con teselas de OpenStreetMap, así que necesita conexión a internet para mostrar el mapa; las fuentes de Google y la vista previa de WhatsApp también. La pista de música, las fotos y el resto de la invitación funcionan sin conexión.
- Recuerda que la canción debe ser de libre uso o contar con los permisos correspondientes antes de publicar la invitación.
- El diseño respeta `prefers-reduced-motion` y es navegable con teclado (visor de fotos, formulario y botones).
