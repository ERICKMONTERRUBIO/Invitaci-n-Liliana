// Iconos SVG ligeros (sin dependencias externas).
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

const Svg = ({ size = 22, children, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...props}>
    {children}
  </svg>
)

export const IconCalendar = (p) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
  </Svg>
)

export const IconClock = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.2 2" />
  </Svg>
)

export const IconPin = (p) => (
  <Svg {...p}>
    <path d="M20 10c0 5.2-8 12-8 12s-8-6.8-8-12a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.8" />
  </Svg>
)

export const IconChurch = (p) => (
  <Svg {...p}>
    <path d="M12 2.2v3.9M10.4 3.6h3.2" />
    <path d="M12 6.1 8.7 10.4h6.6L12 6.1Z" />
    <path d="M8.7 20.6V10.4M15.3 20.6V10.4" />
    <path d="M8.7 14.1 4 16.3v4.3h4.7M15.3 14.1 20 16.3v4.3h-4.7" />
    <path d="M3 20.6h18" />
    <path d="M10.7 20.6v-3.2a1.3 1.3 0 0 1 2.6 0v3.2" />
    <circle cx="12" cy="12.9" r="1" />
  </Svg>
)

export const IconHouse = (p) => (
  <Svg {...p}>
    <path d="M3 9.2 12 2.6l9 6.6v10a1.4 1.4 0 0 1-1.4 1.4H4.4A1.4 1.4 0 0 1 3 19.2Z" />
    <path d="M9.4 20.6v-6.4a2.6 2.6 0 0 1 5.2 0v6.4" />
    <path d="M12 10.7c-.9-.5-1.7-1.2-1.7-2 0-.6.4-1 .95-1 .4 0 .65.2.75.45.1-.25.35-.45.75-.45.55 0 .95.4.95 1 0 .8-.8 1.5-1.7 2Z" />
  </Svg>
)

/** Icono según el tipo de ubicación: iglesia para la ceremonia, casa para la recepción. */
export const iconoUbicacion = (clave) =>
  ({ ceremonia: IconChurch, recepcion: IconHouse })[clave] ?? IconPin

export const IconDress = (p) => (
  <Svg {...p}>
    <path d="M9 3h6l-1.2 3.2 4.7 7.3-1.5 2.5H7l-1.5-2.5 4.7-7.3L9 3Z" />
    <path d="M7 16l-1.5 5h13L17 16M9.5 6.2h5" />
  </Svg>
)

export const IconMusic = (p) => (
  <Svg {...p}>
    <path d="M9 18V5l11-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="17" cy="16" r="3" />
  </Svg>
)

export const IconPause = (p) => (
  <Svg {...p}>
    <path d="M8 5v14M16 5v14" strokeWidth="2.4" />
  </Svg>
)

export const IconPlay = (p) => (
  <Svg {...p}>
    <path d="M7 4.5v15l12-7.5-12-7.5Z" fill="currentColor" stroke="none" />
  </Svg>
)

export const IconShare = (p) => (
  <Svg {...p}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" />
  </Svg>
)

export const IconCopy = (p) => (
  <Svg {...p}>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </Svg>
)

export const IconCheck = (p) => (
  <Svg {...p}>
    <path d="M4.5 12.5l5 5 10-11" />
  </Svg>
)

export const IconClose = (p) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
)

export const IconChevronLeft = (p) => (
  <Svg {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Svg>
)

export const IconChevronRight = (p) => (
  <Svg {...p}>
    <path d="M9 5l7 7-7 7" />
  </Svg>
)

export const IconWhatsApp = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.02 2.56c.12.17 1.75 2.67 4.23 3.75.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z" />
  </svg>
)

export const IconArrowDown = (p) => (
  <Svg {...p}>
    <path d="M12 4v15M6 13l6 6 6-6" />
  </Svg>
)

export const IconHeart = (p) => (
  <Svg {...p}>
    <path d="M12 20.2S4.6 15.7 2.4 11.5C.9 8.7 2.5 5.3 5.8 5.3c2 0 3.5 1.1 4.2 2.4.7-1.3 2.2-2.4 4.2-2.4 3.3 0 4.9 3.4 3.4 6.2-2.2 4.2-9.6 8.7-9.6 8.7Z" />
  </Svg>
)

export const IconSparkle = (p) => (
  <Svg {...p}>
    <path d="M12 3.5l2.2 6.3 6.3 2.2-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.2L12 3.5Z" />
  </Svg>
)
