import { invitacion } from '../data/invitacion.js'
import Reveal from './Reveal.jsx'
import { Divider, SectionTitle } from './Ornaments.jsx'
import { IconHeart, IconSparkle } from './Icons.jsx'

const GRUPOS = [
  { clave: 'padres', titulo: 'Mis padres', Icono: IconHeart },
  { clave: 'padrinos', titulo: 'Mis padrinos', Icono: IconSparkle },
]

/** Sección con los nombres de los padres y padrinos de la quinceañera. */
export default function Familia() {
  const familia = invitacion.familia
  if (!familia) return null

  const grupos = GRUPOS.map((grupo) => ({
    ...grupo,
    nombres: (familia[grupo.clave] || []).filter((nombre) => nombre && nombre.trim()),
  })).filter((grupo) => grupo.nombres.length > 0)

  if (grupos.length === 0) return null

  return (
    <section id="familia" className="section familia" aria-labelledby="familia-titulo">
      <div className="container">
        <SectionTitle id="familia-titulo" eyebrow="Con amor">
          {familia.titulo || 'Padres y padrinos'}
        </SectionTitle>

        {familia.mensaje && (
          <Reveal as="p" className="familia__mensaje">
            {familia.mensaje}
          </Reveal>
        )}

        <div className="familia__grid">
          {grupos.map((grupo, index) => {
            const Icono = grupo.Icono
            return (
              <Reveal key={grupo.clave} delay={index * 140} className="familia__grupo">
                <span className="familia__icon" aria-hidden="true">
                  <Icono size={28} />
                </span>
                <h3 className="familia__titulo">{grupo.titulo}</h3>
                <ul className="familia__nombres">
                  {grupo.nombres.map((nombre) => (
                    <li key={nombre}>{nombre}</li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>

        {familia.nota && (
          <Reveal delay={220} className="familia__nota">
            <Divider />
            <p>{familia.nota}</p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
