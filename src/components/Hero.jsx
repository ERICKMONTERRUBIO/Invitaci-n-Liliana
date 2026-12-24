import { invitacion } from '../data/invitacion.js'
import { CornerFlourish, Divider } from './Ornaments.jsx'
import { IconArrowDown } from './Icons.jsx'

const Tiara = () => (
  <svg className="hero__tiara" viewBox="0 0 120 52" width="120" height="52" fill="none" aria-hidden="true">
    <path
      d="M10 42c8-4 12-10 14-20 6 9 12 13 18 15-1-9 2-18 8-27 6 9 9 18 8 27 6-2 12-6 18-15 2 10 6 16 14 20"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12 46h96" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="50" cy="14" r="2.6" fill="currentColor" />
    <circle cx="26" cy="26" r="1.8" fill="currentColor" />
    <circle cx="70" cy="14" r="2.6" fill="currentColor" />
    <circle cx="94" cy="26" r="1.8" fill="currentColor" />
    <circle cx="12" cy="46" r="2" fill="currentColor" />
    <circle cx="60" cy="46" r="2.2" fill="currentColor" />
    <circle cx="108" cy="46" r="2" fill="currentColor" />
  </svg>
)

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__frame" aria-hidden="true">
        <CornerFlourish className="corner corner--tl" />
        <CornerFlourish className="corner corner--tr" />
        <CornerFlourish className="corner corner--bl" />
        <CornerFlourish className="corner corner--br" />
      </div>

      <div className="hero__content">
        <Tiara />
        <p className="hero__eyebrow">{invitacion.titulo}</p>
        <h1 className="hero__name">{invitacion.nombre}</h1>
        <p className="hero__surname">{invitacion.apellido}</p>

        <Divider className="hero__divider" />

        <p className="hero__date">
          {invitacion.fechaTexto} <span className="hero__date-sep" aria-hidden="true">·</span>{' '}
          <span className="hero__date-hora">{invitacion.horaTexto}</span>
        </p>
        <p className="hero__phrase">{invitacion.frase}</p>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#rsvp">
            Confirmar asistencia
          </a>
          <a className="btn btn--ghost" href="#detalles">
            Ver detalles
          </a>
        </div>
      </div>

      <a className="hero__scroll" href="#cuenta" aria-label="Bajar a la cuenta regresiva">
        <span>Descubre</span>
        <IconArrowDown size={20} />
      </a>
    </section>
  )
}
