// Melodía ambiental generada con Web Audio API.
// Se usa como respaldo cuando la pista configurada (src/audio/pista.mp3) no está disponible.

const ACORDES = [
  [62, 66, 69, 74], // Re mayor
  [59, 62, 66, 71], // Si menor
  [55, 59, 62, 67], // Sol mayor
  [57, 61, 64, 69], // La mayor
]
const BAJOS = [50, 47, 43, 45] // D3, B2, G2, A2
const PATRON = [0, 2, 1, 3, 2, 0, 1, 2] // 8 corcheas por compás
const BEAT = 0.68 // segundos (~88 ppm)
const PASO = BEAT / 2
const HORIZONTE = 0.45 // segundos de programación anticipada

const frecuencia = (midi) => 440 * 2 ** ((midi - 69) / 12)

/** Devuelve true si la URL apunta a un archivo de audio real. */
export async function existeArchivoAudio(url) {
  try {
    const res = await fetch(url, { method: 'HEAD', cache: 'no-store' })
    if (!res.ok) return false
    const tipo = (res.headers.get('content-type') || '').toLowerCase()
    return tipo.startsWith('audio/') || tipo.includes('mpeg') || tipo.includes('ogg')
  } catch {
    return false
  }
}

export function crearMusicaAmbiental({ volumen = 0.16 } = {}) {
  let sesion = null

  const nota = (s, midi, tiempo, duracion, pico, tipo) => {
    const { ctx, filtro } = s
    const osc = ctx.createOscillator()
    const gan = ctx.createGain()
    osc.type = tipo
    osc.frequency.setValueAtTime(frecuencia(midi), tiempo)
    gan.gain.setValueAtTime(0.0001, tiempo)
    gan.gain.exponentialRampToValueAtTime(pico, tiempo + 0.045)
    gan.gain.exponentialRampToValueAtTime(0.0001, tiempo + duracion)
    osc.connect(gan)
    gan.connect(filtro)
    osc.start(tiempo)
    osc.stop(tiempo + duracion + 0.06)
  }

  const programarPaso = (s) => {
    if (s.detenida) return
    const { ctx } = s
    while (s.siguiente < ctx.currentTime + HORIZONTE) {
      const compas = Math.floor(s.paso / 8) % ACORDES.length
      const i = s.paso % 8
      const t = s.siguiente
      if (i === 0) {
        nota(s, BAJOS[compas], t, BEAT * 3.8, 0.2, 'sine')
      }
      nota(s, ACORDES[compas][PATRON[i]], t, PASO * 2.1, 0.15, 'triangle')
      // Destello agudo tipo caja de música en algunos tiempos.
      if (i === 2 || i === 5) {
        nota(s, ACORDES[compas][3] + 12, t, BEAT * 1.4, 0.04, 'sine')
      }
      s.siguiente += PASO
      s.paso += 1
    }
  }

  const crearSesion = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) throw new Error('Web Audio API no disponible')
    const ctx = new AudioCtx()
    const filtro = ctx.createBiquadFilter()
    filtro.type = 'lowpass'
    filtro.frequency.value = 2400
    filtro.Q.value = 0.4
    const master = ctx.createGain()
    master.gain.value = volumen
    filtro.connect(master)
    master.connect(ctx.destination)
    return { ctx, filtro, master, timer: null, siguiente: 0, paso: 0, detenida: false }
  }

  const start = async () => {
    if (sesion && !sesion.detenida) return
    if (sesion) {
      try {
        await sesion.ctx.close()
      } catch {
        // Sin acción.
      }
      sesion = null
    }
    const s = crearSesion()
    sesion = s
    try {
      await s.ctx.resume()
    } catch {
      // Si no se pudo reanudar, se intentará de nuevo en el siguiente clic.
    }
    if (s.detenida || sesion !== s) return
    s.siguiente = s.ctx.currentTime + 0.08
    s.paso = 0
    programarPaso(s)
    s.timer = window.setInterval(() => programarPaso(s), 100)
  }

  const stop = () => {
    const s = sesion
    if (!s || s.detenida) return
    s.detenida = true
    if (s.timer) {
      window.clearInterval(s.timer)
      s.timer = null
    }
    const ahora = s.ctx.currentTime
    try {
      s.master.gain.cancelScheduledValues(ahora)
      s.master.gain.setValueAtTime(Math.max(s.master.gain.value, 0.0001), ahora)
      s.master.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.25)
    } catch {
      // Sin acción.
    }
    window.setTimeout(() => {
      try {
        if (s.ctx.state !== 'closed') s.ctx.close()
      } catch {
        // Sin acción.
      }
      if (sesion === s) sesion = null
    }, 330)
  }

  return { start, stop }
}
