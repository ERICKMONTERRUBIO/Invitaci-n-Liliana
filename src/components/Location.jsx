import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import { coordenadasUbicacion, mapaUrl, ubicaciones } from '../data/invitacion.js'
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

const PIN_MAPA = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 62" aria-hidden="true" focusable="false">
  <path d="M24 2C12.4 2 3 11.4 3 23c0 15.8 21 37 21 37s21-21.2 21-37C45 11.4 35.6 2 24 2Z" fill="#c2688b" stroke="#fff6f9" stroke-width="2.5"/>
  <circle cx="24" cy="23" r="10.5" fill="#fde8ef"/>
  <path d="M24 28.8c-4.8-3.2-7-5.9-7-8.6 0-2.1 1.6-3.7 3.6-3.7 1.4 0 2.7.7 3.4 1.9.7-1.2 2-1.9 3.4-1.9 2 0 3.6 1.6 3.6 3.7 0 2.7-2.2 5.4-7 8.6Z" fill="#c2688b"/>
</svg>`

/**
 * Mapa interactivo con Leaflet y teselas de OpenStreetMap.
 * Se renderiza sin iframes de otro origen, así que se adapta igual en
 * escritorio, móvil y en la emulación de dispositivos de Chrome DevTools.
 */
function MapaUbicacion({ ubicacion }) {
  const contenedorRef = useRef(null)
  const coordenadas = useMemo(() => coordenadasUbicacion(ubicacion), [ubicacion])

  useEffect(() => {
    const contenedor = contenedorRef.current
    if (!contenedor || !coordenadas) return undefined

    const mapa = L.map(contenedor, {
      center: [coordenadas.lat, coordenadas.lng],
      zoom: 16,
      scrollWheelZoom: false,
      attributionControl: false,
    })

    L.control.attribution({ prefix: false }).addTo(mapa)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
    }).addTo(mapa)

    const pin = L.divIcon({
      className: 'location__pin',
      html: PIN_MAPA,
      iconSize: [40, 52],
      iconAnchor: [20, 50],
    })
    L.marker([coordenadas.lat, coordenadas.lng], {
      icon: pin,
      title: ubicacion.nombre,
      alt: `Ubicación de ${ubicacion.nombre}`,
    }).addTo(mapa)

    // Mantiene las teselas y el marcador centrados cuando cambia el contenedor.
    const invalidar = () => mapa.invalidateSize()
    let observador
    if (typeof ResizeObserver !== 'undefined') {
      observador = new ResizeObserver(invalidar)
      observador.observe(contenedor)
    }
    window.addEventListener('resize', invalidar)
    const temporizador = window.setTimeout(invalidar, 350)

    return () => {
      window.clearTimeout(temporizador)
      window.removeEventListener('resize', invalidar)
      observador?.disconnect()
      mapa.remove()
    }
  }, [coordenadas, ubicacion])

  if (!coordenadas) {
    return <p className="location__map-aviso">El mapa no está disponible para esta ubicación.</p>
  }

  return (
    <div
      ref={contenedorRef}
      className="location__map-canvas"
      role="region"
      aria-label={`Mapa interactivo de ${ubicacion.nombre}`}
    />
  )
}

/** Ubicación con pestañas para alternar entre Ceremonia y Recepción. */
export default function Location() {
  const [activa, setActiva] = useState(ubicaciones[0]?.clave ?? '')
  const [estado, setEstado] = useState('') // '' | 'copiado' | 'error'
  const timerRef = useRef(null)
  const tabsRef = useRef([])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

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
            <MapaUbicacion key={ubicacion.clave} ubicacion={ubicacion} />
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
