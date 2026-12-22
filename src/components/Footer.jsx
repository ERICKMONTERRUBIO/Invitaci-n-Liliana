import { useEffect, useRef, useState } from 'react'
import { invitacion } from '../data/invitacion.js'
import { Divider } from './Ornaments.jsx'
import { IconCheck, IconCopy, IconShare, IconWhatsApp } from './Icons.jsx'

const copiarTexto = async (texto) => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(texto)
      return true
    } catch {
      // Método alternativo.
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

export default function Footer() {
  const [estado, setEstado] = useState('') // '' | 'copiado' | 'error'
  const [puedeCompartir, setPuedeCompartir] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    setPuedeCompartir(typeof navigator.share === 'function')
    return () => window.clearTimeout(timerRef.current)
  }, [])

  const url = invitacion.urlPublica || window.location.href
  const textoCompartir = `${invitacion.mensajeCompartir} ${url}`
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(textoCompartir)}`

  const copiarEnlace = async () => {
    const ok = await copiarTexto(url)
    setEstado(ok ? 'copiado' : 'error')
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setEstado(''), 2600)
  }

  const compartirNativo = async () => {
    try {
      await navigator.share({
        title: `${invitacion.titulo} · ${invitacion.nombre}`,
        text: invitacion.mensajeCompartir,
        url,
      })
    } catch {
      // El usuario canceló o el navegador no completó la acción.
    }
  }

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__script">{invitacion.nombre}</p>
        <p className="footer__gracias">Gracias por ser parte de este momento tan especial.</p>
        <Divider light />

        <div className="footer__share" aria-label="Compartir invitación">
          <a
            className="btn btn--whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWhatsApp size={20} />
            Compartir por WhatsApp
          </a>
          <button type="button" className="btn btn--outline-light" onClick={copiarEnlace}>
            {estado === 'copiado' ? <IconCheck size={18} /> : <IconCopy size={18} />}
            {estado === 'copiado' ? '¡Enlace copiado!' : 'Copiar enlace'}
          </button>
          {puedeCompartir && (
            <button type="button" className="btn btn--outline-light" onClick={compartirNativo}>
              <IconShare size={18} />
              Compartir
            </button>
          )}
        </div>
        <p className="footer__status" aria-live="polite">
          {estado === 'copiado' && 'Enlace copiado al portapapeles.'}
          {estado === 'error' && 'No se pudo copiar el enlace; selecciónalo desde la barra de direcciones.'}
        </p>

        <p className="footer__contacto">
          Confirmaciones: {invitacion.rsvp.contacto}
        </p>
        <p className="footer__fecha">
          {invitacion.titulo} · {invitacion.fechaTexto}
        </p>
      </div>
    </footer>
  )
}
