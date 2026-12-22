import { useCallback, useEffect, useRef, useState } from 'react'
import { asset, invitacion } from '../data/invitacion.js'
import Reveal from './Reveal.jsx'
import { SectionTitle } from './Ornaments.jsx'
import { IconChevronLeft, IconChevronRight, IconClose } from './Icons.jsx'

export default function Gallery() {
  const fotos = invitacion.galeria
  const [indice, setIndice] = useState(null)
  const abierto = indice !== null
  const cerrarRef = useRef(null)
  const ultimoFoco = useRef(null)

  const cerrar = useCallback(() => setIndice(null), [])
  const siguiente = useCallback(
    () => setIndice((i) => (i === null ? i : (i + 1) % fotos.length)),
    [fotos.length],
  )
  const anterior = useCallback(
    () => setIndice((i) => (i === null ? i : (i - 1 + fotos.length) % fotos.length)),
    [fotos.length],
  )

  // Bloqueo de scroll, foco y atajos de teclado mientras el visor está abierto.
  useEffect(() => {
    if (!abierto) return
    ultimoFoco.current = document.activeElement
    const overflowPrevio = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    cerrarRef.current?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') cerrar()
      else if (e.key === 'ArrowRight') siguiente()
      else if (e.key === 'ArrowLeft') anterior()
      else if (e.key === 'Tab') {
        // Mantener el foco dentro del visor (solo 3 controles).
        const controles = [...document.querySelectorAll('[data-lightbox-control]')]
        if (controles.length === 0) return
        const primero = controles[0]
        const ultimo = controles[controles.length - 1]
        if (e.shiftKey && document.activeElement === primero) {
          e.preventDefault()
          ultimo.focus()
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault()
          primero.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflowPrevio
      if (ultimoFoco.current instanceof HTMLElement) ultimoFoco.current.focus()
    }
  }, [abierto, cerrar, siguiente, anterior])

  if (fotos.length === 0) return null

  const foto = abierto ? fotos[indice] : null

  return (
    <section id="galeria" className="section gallery">
      <div className="container">
        <SectionTitle eyebrow="Recuerdos">
          Momentos especiales
        </SectionTitle>

        <div className="gallery__grid">
          {fotos.map((item, i) => (
            <Reveal key={item.src} delay={(i % 3) * 90} className="gallery__cell">
              <button
                type="button"
                className="gallery__thumb"
                onClick={() => setIndice(i)}
                aria-label={`Ampliar foto ${i + 1} de ${fotos.length}: ${item.alt}`}
              >
                <img src={asset(item.src)} alt={item.alt} loading="lazy" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {abierto && foto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Visor de fotos: ${foto.alt}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) cerrar()
          }}
        >
          <button
            ref={cerrarRef}
            type="button"
            className="lightbox__btn lightbox__close"
            onClick={cerrar}
            aria-label="Cerrar visor"
            data-lightbox-control
          >
            <IconClose size={24} />
          </button>

          <button
            type="button"
            className="lightbox__btn lightbox__prev"
            onClick={anterior}
            aria-label="Foto anterior"
            data-lightbox-control
          >
            <IconChevronLeft size={28} />
          </button>

          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <img key={foto.src} className="lightbox__img" src={asset(foto.src)} alt={foto.alt} />
            <figcaption className="lightbox__caption">
              <span>{foto.alt}</span>
              <span className="lightbox__count" aria-live="polite">
                {indice + 1} / {fotos.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox__btn lightbox__next"
            onClick={siguiente}
            aria-label="Foto siguiente"
            data-lightbox-control
          >
            <IconChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  )
}
