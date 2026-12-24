// ============================================================
//  CONFIGURACIÓN DE LA INVITACIÓN
//  Edita este archivo para personalizar todo el contenido.
// ============================================================

import pistaAudio from '../audio/pista.mp3'

/** Construye una URL de recurso dentro de /public respetando la base de Vite. */
export const asset = (ruta) => `${import.meta.env.BASE_URL}${ruta.replace(/^\//, '')}`

export const invitacion = {
  // --- Portada ---
  nombre: 'Liliana Sarai',
  apellido: 'Álvarez Vergara',
  titulo: 'Mis XV Años',
  frase: 'Hay momentos inolvidables que se comparten con quienes más quiero.',

  // --- Fecha y hora (hora local del invitado) ---
  // mes: 1 = enero … 12 = diciembre
  fecha: {
    dia: 6,
    mes: 3,
    anio: 2027,
    hora: 18,
    minuto: 0,
  },
  fechaTexto: 'Sábado 6 de marzo de 2027',
  horaTexto: '6:00 p.m.',

  // --- Ubicaciones ---
  // Cada ubicación aparece como tarjeta en «Detalles» y como pestaña en «Ubicación».
  // `horaTexto` es opcional: si lo omites, la tarjeta solo muestra nombre y dirección.
  // `coordenadas` es opcional: con { lat, lng } el mapa (Leaflet + OpenStreetMap)
  // y «Cómo llegar» (Google Maps) apuntan a ese punto exacto.
  ceremonia: {
    titulo: 'Ceremonia',
    nombre: 'Parroquia de la Natividad de María',
    direccion: 'México 85 Manzana 008, Sta Maria Chiconautla, 55066, Ecatepec de Morelos',
    coordenadas: { lat: 19.6298048, lng: -98.9979211 },
    horaTexto: '6:00 p.m.',
  },
  recepcion: {
    titulo: 'Recepción',
    nombre: 'Casa de la quinceañera',
    direccion: 'Calle Ana mz 5 lt 20 col. La Purisima Ecatepec de Morelos CP. 55074',
    // 19°37'01.7"N 98°59'39.9"W
    coordenadas: { lat: 19.6171389, lng: -98.9944167 },
    horaTexto: '7:30 p.m.',
  },

  // --- Padres y padrinos ---
  familia: {
    titulo: 'Padres y padrinos',
    mensaje: 'Con la bendición de Dios y el amor de mi familia',
    padres: ['Yosaira Abigail Vergara Saldivar', 'Raúl Álvarez Soto'],
    padrinos: ['Berenice Álvarez Soto', 'Marco Antonio Minguela Trejo'],
    nota: 'Con todo nuestro cariño y agradecimiento por acompañarme en este día tan especial.',
  },

  // --- Programa ---
  // La fiesta es en casa de la quinceañera; la ceremonia es en la parroquia.
  programa: [
    {
      hora: '6:00 p.m.',
      titulo: 'Ceremonia',
      detalle: 'Ceremonia religiosa en la Parroquia de la Natividad de María.',
    },
    {
      hora: '7:00 p.m.',
      titulo: 'Recepción',
      detalle: 'Bienvenida y cóctel en casa de la quinceañera.',
    },
    {
      hora: '7:30 p.m.',
      titulo: 'Cena',
      detalle: 'Cena de celebración en casa, preparada con cariño para compartir en familia.',
    },
    {
      hora: '9:00 p.m.',
      titulo: 'Vals y pastel',
      detalle: 'El momento más esperado: el vals de Liliana y el corte del pastel.',
    },
    
    {
      hora: '10:00 p.m.',
      titulo: '¡A bailar!',
      detalle: 'Música, brindis y baile en casa hasta que el cuerpo aguante.',
    },
  ],

  // --- Galería ---
  // Fotos en public/galeria/ (JPG verticales 4:5, p. ej. 1200×1500 px).
  // `alt` se usa como texto alternativo y como pie de foto en el visor ampliado.
  galeria: [
    { src: 'galeria/foto_01_familia.jpg', alt: 'Liliana bebé junto a sus papás' },
    { src: 'galeria/foto_02_disfraz.jpg', alt: 'Liliana bebé disfrazada de Minnie Mouse' },
    { src: 'galeria/foto_03_vestido_amarillo.jpg', alt: 'Liliana de pequeña con un vestido amarillo' },
    { src: 'galeria/foto_04_caballito.jpg', alt: 'Liliana jugando en un caballito inflable' },
    { src: 'galeria/foto_05_cumpleanos.jpg', alt: 'Liliana en su cumpleaños con un pastel de Minnie Mouse' },
    { src: 'galeria/foto_06_retrato.jpg', alt: 'Liliana con lentes y una sonrisa divertida' },
  ],

  // --- Confirmación de asistencia (RSVP) ---
  rsvp: {
    fechaLimite: '31 de enero de 2027',
    maxAcompanantes: 6,
    // Número de WhatsApp de la persona que recibe las confirmaciones.
    // Formato internacional, solo dígitos (México: 52 + 10 dígitos).
    telefono: '5215542277001',
    contacto: 'Yosaira Vergara Saldivar',
  },

  // --- Música ---
  // Pista de fondo: src/audio/pista.mp3 (se incluye en el build automáticamente).
  // Para cambiarla, reemplaza ese archivo o importa otro arriba y asígnalo aquí.
  // También puedes usar una ruta dentro de public/, p. ej. 'audio/otra.mp3'.
  // Si la pista no está disponible, suena una melodía ambiental generada.
  musicaArchivo: pistaAudio,

  // --- Compartir ---
  // URL pública de la invitación (déjala vacía para usar la URL actual).
  urlPublica: '',
  mensajeCompartir:
    '¡Estás invitado a mis XV Años! Liliana Sarai te espera el sábado 6 de marzo de 2027. Confirma tu asistencia aquí:',
}

/** Objeto Date con la fecha y hora local del evento. */
export const fechaEvento = new Date(
  invitacion.fecha.anio,
  invitacion.fecha.mes - 1,
  invitacion.fecha.dia,
  invitacion.fecha.hora,
  invitacion.fecha.minuto,
  0,
  0,
)

/** Ubicaciones del evento listas para mostrarse (ceremonia y recepción). */
export const ubicaciones = [
  { clave: 'ceremonia', ...invitacion.ceremonia },
  { clave: 'recepcion', ...invitacion.recepcion },
].filter((ubicacion) => ubicacion && ubicacion.nombre)

/** Coordenadas válidas de una ubicación, o null si no están definidas. */
export const coordenadasUbicacion = (ubicacion) => {
  const coordenadas = ubicacion?.coordenadas
  if (!coordenadas) return null
  const { lat, lng } = coordenadas
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
  return { lat, lng }
}

// Si hay coordenadas se usan para el mapa; si no, se busca por nombre y dirección.
const consultaMapa = (ubicacion) => {
  const coordenadas = coordenadasUbicacion(ubicacion)
  return coordenadas
    ? `${coordenadas.lat},${coordenadas.lng}`
    : [ubicacion.nombre, ubicacion.direccion].filter(Boolean).join(', ')
}

/** Enlace de búsqueda en Google Maps para una ubicación. */
export const mapaUrl = (ubicacion) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consultaMapa(ubicacion))}`
