// Elementos decorativos reutilizables (florituras y esquinas ornamentales).

export const Divider = ({ light = false, className = '' }) => (
  <div className={`divider ${light ? 'divider--light' : ''} ${className}`} aria-hidden="true">
    <span className="divider__line" />
    <svg className="divider__icon" viewBox="0 0 60 24" width="60" height="24">
      <path
        d="M30 3c3.5 5 7 7.5 12 9-5 1.5-8.5 4-12 9-3.5-5-7-7.5-12-9 5-1.5 8.5-4 12-9Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="30" cy="12" r="2" fill="currentColor" />
      <path d="M4 12h8M48 12h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
    <span className="divider__line" />
  </div>
)

export const CornerFlourish = ({ className = '' }) => (
  <svg
    className={`corner-flourish ${className}`}
    viewBox="0 0 160 160"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6 154V44C6 22 22 6 44 6h110"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M18 154V48c0-16 12-30 30-30h106"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.55"
    />
    <path
      d="M30 120c18-6 28-20 30-38 16 4 26 16 26 34-14-2-24-8-30-18"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M30 120c6-16 4-32-6-44M78 84c14-4 24-14 28-28-16 0-28 8-34 22"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="44" cy="44" r="3.5" fill="currentColor" />
  </svg>
)

export const SectionTitle = ({ eyebrow, children, light = false, id }) => (
  <header className={`section-title ${light ? 'section-title--light' : ''}`}>
    {eyebrow && <p className="section-title__eyebrow">{eyebrow}</p>}
    <h2 className="section-title__heading" id={id}>
      {children}
    </h2>
    <Divider light={light} />
  </header>
)
