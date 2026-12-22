import { useEffect, useRef, useState } from 'react'
import { asset, invitacion } from '../data/invitacion.js'
import { crearMusicaAmbiental, existeArchivoAudio } from '../audio/musica.js'
import { IconMusic, IconPause } from './Icons.jsx'

/**
 * Resuelve la URL de la música configurada en `invitacion.musicaArchivo`.
 * Los archivos importados con Vite (p. ej. src/audio/pista.mp3) ya llegan resueltos;
 * si se indica una ruta relativa, se busca dentro de /public.
 */
const urlMusica = () => {
  const archivo = invitacion.musicaArchivo
  if (/^(?:[a-z][a-z0-9+.-]*:|\/|\.{1,2}\/)/i.test(archivo)) return archivo
  return asset(archivo)
}

/**
 * Botón flotante para reproducir / pausar la música de fondo.
 * Empieza apagado (los navegadores bloquean el autoplay) y solo se activa con un clic.
 * Usa la pista configurada en `invitacion.musicaArchivo` (src/audio/pista.mp3);
 * si no está disponible, una melodía ambiental generada.
 */
export default function MusicToggle() {
  const [reproduciendo, setReproduciendo] = useState(false)
  const [archivoDisponible, setArchivoDisponible] = useState(false)
  const [cargando, setCargando] = useState(true)
  const audioRef = useRef(null)
  const generadorRef = useRef(null)
  const montadoRef = useRef(true)

  useEffect(() => {
    montadoRef.current = true
    const url = urlMusica()
    existeArchivoAudio(url).then((existe) => {
      if (!montadoRef.current) return
      setArchivoDisponible(existe)
      setCargando(false)
    })
    return () => {
      montadoRef.current = false
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      generadorRef.current?.stop()
      generadorRef.current = null
    }
  }, [])

  const iniciarGenerada = async () => {
    if (!generadorRef.current) {
      generadorRef.current = crearMusicaAmbiental({ volumen: 0.16 })
    }
    await generadorRef.current.start()
    if (montadoRef.current) setReproduciendo(true)
  }

  const alternar = async () => {
    if (reproduciendo) {
      if (audioRef.current) audioRef.current.pause()
      generadorRef.current?.stop()
      setReproduciendo(false)
      return
    }

    if (archivoDisponible) {
      try {
        if (!audioRef.current) {
          const audio = new Audio(urlMusica())
          audio.loop = true
          audio.preload = 'auto'
          audio.volume = 0.55
          audio.addEventListener('error', () => {
            // El archivo dejó de estar disponible: pasamos a la melodía generada.
            setArchivoDisponible(false)
            setReproduciendo(false)
            audioRef.current = null
          })
          audioRef.current = audio
        }
        await audioRef.current.play()
        if (montadoRef.current) setReproduciendo(true)
        return
      } catch {
        // Si el archivo no se pudo reproducir, intentamos con la melodía generada.
        setArchivoDisponible(false)
      }
    }

    try {
      await iniciarGenerada()
    } catch {
      if (montadoRef.current) setReproduciendo(false)
    }
  }

  return (
    <button
      type="button"
      className={`music-toggle ${reproduciendo ? 'is-playing' : ''}`}
      onClick={alternar}
      aria-pressed={reproduciendo}
      aria-label={reproduciendo ? 'Pausar música de fondo' : 'Reproducir música de fondo'}
      title={reproduciendo ? 'Pausar música' : 'Reproducir música'}
      disabled={cargando}
    >
      <span className="music-toggle__icon" aria-hidden="true">
        {reproduciendo ? <IconPause size={18} /> : <IconMusic size={20} />}
      </span>
      <span className="music-toggle__label" aria-hidden="true">
        {reproduciendo ? 'Pausar' : 'Música'}
      </span>
      {reproduciendo && (
        <span className="music-toggle__bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
    </button>
  )
}
