import { useEffect, useState } from 'react'
import { fechaEvento, invitacion } from '../data/invitacion.js'
import { Divider } from './Ornaments.jsx'

const calcular = (objetivo, ahora = Date.now()) => {
  const diff = objetivo.getTime() - ahora
  if (diff <= 0) {
    return { completado: true, dias: 0, horas: 0, minutos: 0, segundos: 0 }
  }
  const totalSegundos = Math.floor(diff / 1000)
  return {
    completado: false,
    dias: Math.floor(totalSegundos / 86400),
    horas: Math.floor((totalSegundos % 86400) / 3600),
    minutos: Math.floor((totalSegundos % 3600) / 60),
    segundos: totalSegundos % 60,
  }
}

const UNIDADES = [
  ['dias', 'Días'],
  ['horas', 'Horas'],
  ['minutos', 'Minutos'],
  ['segundos', 'Segundos'],
]

export default function Countdown() {
  const [tiempo, setTiempo] = useState(() => calcular(fechaEvento))

  useEffect(() => {
    const id = window.setInterval(() => setTiempo(calcular(fechaEvento)), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section id="cuenta" className="countdown" aria-label="Cuenta regresiva">
      <div className="container">
        <p className="countdown__eyebrow">Cuenta regresiva</p>
        <h2 className="countdown__title">
          {tiempo.completado ? '¡Llegó el gran día!' : 'Falta poco para celebrar'}
        </h2>
        <Divider />

        {tiempo.completado ? (
          <p className="countdown__message">
            Gracias por acompañarme en este momento tan especial. ¡Disfrutemos la noche!
          </p>
        ) : (
          <dl className="countdown__grid">
            {UNIDADES.map(([clave, etiqueta]) => (
              <div className="countdown__item" key={clave}>
                <dt className="countdown__label">{etiqueta}</dt>
                <dd className="countdown__number">
                  {String(tiempo[clave]).padStart(2, '0')}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <p className="countdown__date">
          {invitacion.fechaTexto} · {invitacion.horaTexto}
        </p>
      </div>
    </section>
  )
}
