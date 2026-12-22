import { invitacion, ubicaciones } from '../data/invitacion.js'
import Reveal from './Reveal.jsx'
import { SectionTitle } from './Ornaments.jsx'
import { IconCalendar, IconClock, iconoUbicacion } from './Icons.jsx'

const DATOS = [
  {
    icon: IconCalendar,
    titulo: 'Cuándo',
    lineas: [invitacion.fechaTexto],
    extra: [{ icon: IconClock, texto: invitacion.horaTexto }],
  },
  // Una tarjeta de ubicación por cada lugar: Ceremonia y Recepción.
  ...ubicaciones.map((ubicacion) => ({
    icon: iconoUbicacion(ubicacion.clave),
    titulo: ubicacion.titulo,
    lineas: [ubicacion.nombre, ubicacion.direccion].filter(Boolean),
    extra: ubicacion.horaTexto
      ? [{ icon: IconClock, texto: ubicacion.horaTexto }]
      : undefined,
  })),
]

export default function Details() {
  return (
    <section id="detalles" className="section details">
      <div className="container">
        <SectionTitle eyebrow="Detalles del evento">Una noche para recordar</SectionTitle>

        <div className="details__grid">
          {DATOS.map((item, index) => {
            const Icono = item.icon
            return (
              <Reveal key={item.titulo} delay={index * 110} className="detail-card">
                <span className="detail-card__icon" aria-hidden="true">
                  <Icono size={28} />
                </span>
                <h3 className="detail-card__title">{item.titulo}</h3>
                {item.lineas.map((linea, i) => (
                  <p
                    key={linea}
                    className={i === 0 ? 'detail-card__main' : 'detail-card__text'}
                  >
                    {linea}
                  </p>
                ))}
                {item.extra?.map(({ icon: ExtraIcon, texto }) => (
                  <p className="detail-card__extra" key={texto}>
                    <ExtraIcon size={18} />
                    {texto}
                  </p>
                ))}
                {item.nota && <p className="detail-card__nota">{item.nota}</p>}
              </Reveal>
            )
          })}
        </div>

        <Reveal className="programa">
          <h3 className="programa__titulo">Programa</h3>
          <ol className="programa__lista">
            {invitacion.programa.map((punto) => (
              <li className="programa__item" key={punto.titulo}>
                <span className="programa__hora">{punto.hora}</span>
                <span className="programa__punto" aria-hidden="true" />
                <span className="programa__contenido">
                  <span className="programa__nombre">{punto.titulo}</span>
                  <span className="programa__detalle">{punto.detalle}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
