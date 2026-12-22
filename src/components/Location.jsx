import { useEffect, useRef, useState } from 'react'
import { mapaEmbedUrl, mapaUrl, ubicaciones } from '../data/invitacion.js'
import Reveal from './Reveal.jsx'
import { SectionTitle } from './Ornaments.jsx'
import { IconCheck, IconClock, IconCopy, iconoUbicacion } from './Icons.jsx'

const copiarTexto = async (texto) => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(texto)
      return true
    } catch {
      // Continuamos con el método alternativo.
    }
  }
  try {
    const area = document.createElement('textarea')
    area.value = texto
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

/**
 * En la emulación de dispositivos de Chrome (DevTools con una densidad de
 * pantalla distinta de 1), los iframes de otro origen —como Google Maps— se
 * dibujan a una fracción de su tamaño. Una sonda sandbox (origen opaco, igual
 * que el mapa) permite medir esa reducción y compensarla. En dispositivos
 * reales el factor medido es 1.
 */
function useCompensacionMapa() {
  const [factor, setFactor] = useState(1)

  useEffect(() => {
    let sonda = null
    let temporizador = 0
    let cancelado = false
    const token = `mapa-${Date.now()}-${Math.random().toString(36).slice(2)}`

    const alRecibir = (event) => {
      if (event.source !== sonda?.contentWindow) return
      const datos = event.data
      if (!datos || datos.tipo !== 'viewport-mapa' || datos.token !== token) return
      const anchoEsperado = sonda.clientWidth
      const altoEsperado = sonda.clientHeight
      const rx = datos.ancho > 0 ? anchoEsperado / datos.ancho : 1
      const ry = datos.alto > 0 ? altoEsperado / datos.alto : 1
      const medido = (rx + ry) / 2
      window.__mapaDebug = { recibido: event.data, esperado: [anchoEsperado, altoEsperado], rx, ry, medido, cancelado }
      if (!cancelado && medido > 1.01) setFactor(medido)
      limpiar()
    }

    const limpiar = () => {
      window.removeEventListener('message', alRecibir)
      window.clearTimeout(temporizador)
      if (sonda) sonda.remove()
    }

    sonda = document.createElement('iframe')
    sonda.setAttribute('aria-hidden', 'true')
    sonda.setAttribute('tabindex', '-1')
    sonda.setAttribute('sandbox', 'allow-scripts')
    sonda.style.cssText =
      'position:fixed;left:-10000px;top:0;width:320px;height:200px;border:0;opacity:0;pointer-events:none;'
    const codigo = `addEventListener('load',()=>{requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>parent.postMessage({tipo:'viewport-mapa',token:${JSON.stringify(token)},ancho:innerWidth,alto:innerHeight},'*'),80)))})`
    sonda.srcdoc = `<!doctype html><html><body><script>${codigo}<\/script></body></html>`

    window.addEventListener('message', alRecibir)
    temporizador = window.setTimeout(limpiar, 1500)
    document.body.appendChild(sonda)

    return () => {
      cancelado = true
      limpiar()
    }
  }, [])

  return factor
}

/** Ubicación con pestañas para alternar entre Ceremonia y Recepción. */
export default function Location() {
  const [activa, setActiva] = useState(ubicaciones[0]?.clave ?? '')
  const [estado, setEstado] = useState('') // '' | 'copiado' | 'error'
  const timerRef = useRef(null)
  const tabsRef = useRef([])
  const marcoMapaRef = useRef(null)
  const iframeMapaRef = useRef(null)
  const factorMapa = useCompensacionMapa()

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const claveUbicacion = ubicaciones.find((item) => item.clave === activa)?.clave ?? ubicaciones[0]?.clave ?? ''

  // Ajusta el iframe del mapa cuando la sonda detecta la reducción de tamaño.
  useEffect(() => {
    const marco = marcoMapaRef.current
    const iframe = iframeMapaRef.current
    if (!marco || !iframe) return undefined

    const ajustar = () => {
      window.__mapaAjuste = { factorMapa, marco: [marco.clientWidth, marco.clientHeight], antes: iframe.style.width }
      if (factorMapa <= 1.01) {
        iframe.style.width = ''
        iframe.style.height = ''
        return
      }
      iframe.style.width = `${marco.clientWidth * factorMapa}px`
      iframe.style.height = `${marco.clientHeight * factorMapa}px`
    }

    ajustar()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', ajustar)
      return () => window.removeEventListener('resize', ajustar)
    }
    const observador = new ResizeObserver(ajustar)
    observador.observe(marco)
    return () => observador.disconnect()
  }, [factorMapa, claveUbicacion])

  if (ubicaciones.length === 0) return null

  const ubicacion = ubicaciones.find((item) => item.clave === activa) ?? ubicaciones[0]
  const IconoUbicacion = iconoUbicacion(ubicacion.clave)
  const copiado = estado === 'copiado'

  const seleccionar = (clave, enfocar = false) => {
    setActiva(clave)
    setEstado('')
    window.clearTimeout(timerRef.current)
    if (enfocar) {
      const indice = ubicaciones.findIndex((item) => item.clave === clave)
      tabsRef.current[indice]?.focus()
    }
  }

  // Navegación con flechas, Inicio y Fin dentro de las pestañas.
  const onTabsKeyDown = (e) => {
    const teclas = ['ArrowRight', 'ArrowLeft', 'Home', 'End']
    if (!teclas.includes(e.key) || ubicaciones.length < 2) return
    e.preventDefault()
    const actual = ubicaciones.findIndex((item) => item.clave === activa)
    let siguiente = actual
    if (e.key === 'ArrowRight') siguiente = (actual + 1) % ubicaciones.length
    if (e.key === 'ArrowLeft') siguiente = (actual - 1 + ubicaciones.length) % ubicaciones.length
    if (e.key === 'Home') siguiente = 0
    if (e.key === 'End') siguiente = ubicaciones.length - 1
    seleccionar(ubicaciones[siguiente].clave, true)
  }

  const onCopiar = async () => {
    const direccion = [ubicacion.nombre, ubicacion.direccion].filter(Boolean).join(', ')
    const ok = await copiarTexto(direccion)
    setEstado(ok ? 'copiado' : 'error')
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setEstado(''), 3200)
  }

  return (
    <section id="ubicacion" className="section location">
      <div className="container">
        <SectionTitle eyebrow="Ubicación">Ceremonia y recepción</SectionTitle>

        <Reveal className="location__tabs-wrap">
          <div
            className="location__tabs"
            role="tablist"
            aria-label="Lugares del evento"
            onKeyDown={onTabsKeyDown}
          >
            {ubicaciones.map((item, index) => {
              const seleccionada = item.clave === ubicacion.clave
              const IconoTab = iconoUbicacion(item.clave)
              return (
                <button
                  key={item.clave}
                  ref={(el) => {
                    tabsRef.current[index] = el
                  }}
                  type="button"
                  role="tab"
                  id={`ubicacion-tab-${item.clave}`}
                  aria-selected={seleccionada}
                  aria-controls="ubicacion-panel"
                  tabIndex={seleccionada ? 0 : -1}
                  className={`location__tab ${seleccionada ? 'is-active' : ''}`}
                  onClick={() => seleccionar(item.clave)}
                >
                  <IconoTab size={16} />
                  {item.titulo}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div
          className="location__layout"
          role="tabpanel"
          id="ubicacion-panel"
          aria-labelledby={`ubicacion-tab-${ubicacion.clave}`}
        >
          <Reveal className="location__map">
            <div className="location__map-marco" ref={marcoMapaRef}>
              <iframe
                ref={iframeMapaRef}
                key={ubicacion.clave}
                title={`Mapa de ${ubicacion.nombre}`}
                src={mapaEmbedUrl(ubicacion)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>

          <Reveal delay={140} className="location__info">
            <span className="location__icon" aria-hidden="true">
              <IconoUbicacion size={28} />
            </span>
            <p className="location__etiqueta">{ubicacion.titulo}</p>
            <h3 className="location__nombre">{ubicacion.nombre}</h3>
            {ubicacion.direccion && <p className="location__direccion">{ubicacion.direccion}</p>}
            {ubicacion.horaTexto && (
              <p className="location__hora">
                <IconClock size={18} />
                {ubicacion.horaTexto}
              </p>
            )}

            <div className="location__actions">
              <a
                className="btn btn--primary"
                href={mapaUrl(ubicacion)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo llegar
              </a>
              <button type="button" className="btn btn--ghost" onClick={onCopiar}>
                {copiado ? <IconCheck size={18} /> : <IconCopy size={18} />}
                {copiado ? '¡Dirección copiada!' : 'Copiar dirección'}
              </button>
            </div>
            <p className="location__status" aria-live="polite">
              {copiado && 'Dirección copiada al portapapeles.'}
              {estado === 'error' &&
                'No se pudo copiar automáticamente; selecciona la dirección y cópiala manualmente.'}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
