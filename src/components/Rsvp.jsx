import { useEffect, useMemo, useRef, useState } from 'react'
import { invitacion } from '../data/invitacion.js'
import { Divider, SectionTitle } from './Ornaments.jsx'
import { IconCheck, IconWhatsApp } from './Icons.jsx'

const STORAGE_KEY = 'invitacion-xv-rsvp-v1'

const FORM_VACIO = {
  nombre: '',
  asistencia: '',
  acompanantes: '0',
  restricciones: '',
  mensaje: '',
}

const leerGuardado = () => {
  try {
    const crudo = window.localStorage.getItem(STORAGE_KEY)
    if (!crudo) return null
    const datos = JSON.parse(crudo)
    if (!datos || typeof datos.nombre !== 'string') return null
    return datos
  } catch {
    return null
  }
}

const construirMensaje = (datos) => {
  const lineas = [
    `Hola, soy ${datos.nombre.trim()}.`,
    `Confirmo mi respuesta para los XV años de ${invitacion.nombre}:`,
    `• Asistencia: ${datos.asistencia === 'si' ? 'Sí, con mucho gusto' : 'No podré asistir'}`,
  ]
  if (datos.asistencia === 'si') {
    lineas.push(`• Acompañantes: ${datos.acompanantes}`)
  }
  if (datos.restricciones.trim()) {
    lineas.push(`• Restricciones alimentarias: ${datos.restricciones.trim()}`)
  }
  if (datos.mensaje.trim()) {
    lineas.push(`• Mensaje: ${datos.mensaje.trim()}`)
  }
  return lineas.join('\n')
}

export default function Rsvp() {
  const [guardado, setGuardado] = useState(leerGuardado)
  const [editando, setEditando] = useState(false)
  const [form, setForm] = useState(() => {
    const previo = leerGuardado()
    return previo ? { ...FORM_VACIO, ...previo } : FORM_VACIO
  })
  const [errores, setErrores] = useState({})
  const [aviso, setAviso] = useState('')
  const nombreRef = useRef(null)

  const mostrandoFormulario = !guardado || editando

  // Al abrir la edición, llevamos el foco al primer campo.
  useEffect(() => {
    if (editando) nombreRef.current?.focus()
  }, [editando])

  const acompanantesOpciones = useMemo(
    () => Array.from({ length: invitacion.rsvp.maxAcompanantes + 1 }, (_, i) => i),
    [],
  )

  const cambiar = (campo) => (e) => {
    const valor = e.target.value
    setForm((prev) => {
      const siguiente = { ...prev, [campo]: valor }
      if (campo === 'asistencia' && valor === 'no') siguiente.acompanantes = '0'
      return siguiente
    })
    if (errores[campo]) setErrores((prev) => ({ ...prev, [campo]: undefined }))
    if (aviso) setAviso('')
  }

  const validar = () => {
    const nuevos = {}
    if (form.nombre.trim().length < 2) {
      nuevos.nombre = 'Escribe tu nombre completo (mínimo 2 caracteres).'
    }
    if (!['si', 'no'].includes(form.asistencia)) {
      nuevos.asistencia = 'Selecciona si podrás asistir.'
    }
    return nuevos
  }

  const enviar = (e) => {
    e.preventDefault()
    const nuevos = validar()
    setErrores(nuevos)
    if (Object.keys(nuevos).length > 0) {
      setAviso('Revisa los campos marcados antes de continuar.')
      return
    }
    const respuesta = {
      ...form,
      nombre: form.nombre.trim(),
      acompanantes: form.asistencia === 'si' ? String(form.acompanantes) : '0',
      restricciones: form.asistencia === 'si' ? form.restricciones.trim() : '',
      mensaje: form.mensaje.trim(),
      fecha: new Date().toISOString(),
    }
    setGuardado(respuesta)
    setEditando(false)
    setAviso('')
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(respuesta))
    } catch {
      // Sin almacenamiento disponible: la respuesta sigue visible en esta sesión.
    }
  }

  const editar = () => {
    setForm({ ...FORM_VACIO, ...guardado })
    setErrores({})
    setAviso('')
    setEditando(true)
  }

  const whatsappUrl = guardado
    ? `https://wa.me/${invitacion.rsvp.telefono}?text=${encodeURIComponent(construirMensaje(guardado))}`
    : '#'

  return (
    <section id="rsvp" className="section rsvp">
      <div className="container">
        <SectionTitle eyebrow="Confirmación">¿Nos acompañas?</SectionTitle>

        <div className="rsvp__card">
          {mostrandoFormulario ? (
            <form className="rsvp__form" onSubmit={enviar} noValidate>
              <p className="rsvp__intro">
                Tu presencia hará esta noche aún más especial. Por favor confirma tu asistencia
                antes del <strong>{invitacion.rsvp.fechaLimite}</strong>.
              </p>

              <div className="field">
                <label htmlFor="rsvp-nombre">
                  Nombre completo <span className="field__req" aria-hidden="true">*</span>
                </label>
                <input
                  ref={nombreRef}
                  id="rsvp-nombre"
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  value={form.nombre}
                  onChange={cambiar('nombre')}
                  aria-required="true"
                  aria-invalid={Boolean(errores.nombre)}
                  aria-describedby={errores.nombre ? 'rsvp-nombre-error' : undefined}
                  placeholder="Ej. María Fernanda Ruiz"
                />
                {errores.nombre && (
                  <p className="field__error" id="rsvp-nombre-error" role="alert">
                    {errores.nombre}
                  </p>
                )}
              </div>

              <fieldset className="field">
                <legend>
                  ¿Podrás asistir? <span className="field__req" aria-hidden="true">*</span>
                </legend>
                <div className="rsvp__options" role="radiogroup" aria-required="true">
                  {[
                    { valor: 'si', texto: 'Sí, con mucho gusto' },
                    { valor: 'no', texto: 'No podré asistir' },
                  ].map((opcion) => (
                    <label
                      key={opcion.valor}
                      className={`rsvp__option ${
                        form.asistencia === opcion.valor ? 'is-selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="asistencia"
                        value={opcion.valor}
                        checked={form.asistencia === opcion.valor}
                        onChange={cambiar('asistencia')}
                        aria-describedby={errores.asistencia ? 'rsvp-asistencia-error' : undefined}
                      />
                      <span>{opcion.texto}</span>
                    </label>
                  ))}
                </div>
                {errores.asistencia && (
                  <p className="field__error" id="rsvp-asistencia-error" role="alert">
                    {errores.asistencia}
                  </p>
                )}
              </fieldset>

              {form.asistencia === 'si' && (
                <div className="field">
                  <label htmlFor="rsvp-acompanantes">
                    ¿Cuántas personas te acompañan? (sin contar tu lugar)
                  </label>
                  <select
                    id="rsvp-acompanantes"
                    name="acompanantes"
                    value={form.acompanantes}
                    onChange={cambiar('acompanantes')}
                  >
                    {acompanantesOpciones.map((n) => (
                      <option key={n} value={String(n)}>
                        {n === 0 ? 'Ninguna, asistiré solo(a)' : `${n} ${n === 1 ? 'persona' : 'personas'}`}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* {form.asistencia === 'si' && (
                <div className="field">
                  <label htmlFor="rsvp-restricciones">Restricciones alimentarias (opcional)</label>
                  <input
                    id="rsvp-restricciones"
                    name="restricciones"
                    type="text"
                    value={form.restricciones}
                    onChange={cambiar('restricciones')}
                    placeholder="Ej. vegetariano, sin gluten, alergia a los mariscos…"
                  />
                </div>
              )} */}

              <div className="field">
                <label htmlFor="rsvp-mensaje">Dedicatoria para la quinceañera (opcional)</label>
                <textarea
                  id="rsvp-mensaje"
                  name="mensaje"
                  rows="3"
                  value={form.mensaje}
                  onChange={cambiar('mensaje')}
                  placeholder={`Escribe unas palabras para ${invitacion.nombre}…`}
                />
              </div>

              {aviso && (
                <p className="rsvp__aviso" role="alert">
                  {aviso}
                </p>
              )}

              <div className="rsvp__actions">
                <button type="submit" className="btn btn--primary">
                  Enviar confirmación
                </button>
                {editando && (
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => {
                      setEditando(false)
                      setErrores({})
                      setAviso('')
                    }}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          ) : (
            <div className="rsvp__gracias">
              <span className="rsvp__check" aria-hidden="true">
                <IconCheck size={34} />
              </span>
              <h3 className="rsvp__gracias-titulo">¡Gracias, {guardado.nombre}!</h3>
              <Divider />
              <p className="rsvp__gracias-texto">
                {guardado.asistencia === 'si' ? (
                  <>
                    Tu asistencia ha quedado registrada
                    {Number(guardado.acompanantes) > 0
                      ? ` junto con ${guardado.acompanantes} ${
                          Number(guardado.acompanantes) === 1 ? 'acompañante' : 'acompañantes'
                        }`
                      : ''}
                    . Te esperamos el {invitacion.fechaTexto.toLowerCase()} para celebrar juntos.
                  </>
                ) : (
                  <>
                    Lamentamos que no puedas acompañarnos, pero agradecemos mucho que nos lo hayas
                    hecho saber. ¡Te enviaremos un abrazo enorme!
                  </>
                )}
              </p>

              <div className="rsvp__resumen">
                <p>
                  <span>Asistencia:</span>{' '}
                  {guardado.asistencia === 'si' ? 'Sí asistiré' : 'No podré asistir'}
                </p>
                {guardado.asistencia === 'si' && (
                  <p>
                    <span>Acompañantes:</span> {guardado.acompanantes}
                  </p>
                )}
                {guardado.restricciones && (
                  <p>
                    <span>Restricciones:</span> {guardado.restricciones}
                  </p>
                )}
                {guardado.mensaje && (
                  <p>
                    <span>Mensaje:</span> {guardado.mensaje}
                  </p>
                )}
              </div>

              <p className="rsvp__nota">
                Tu respuesta quedó guardada en este dispositivo. Para que {invitacion.rsvp.contacto}{' '}
                la reciba, envíala por WhatsApp con el botón de abajo.
              </p>

              <div className="rsvp__actions">
                <a
                  className="btn btn--whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconWhatsApp size={20} />
                  Enviar por WhatsApp
                </a>
                <button type="button" className="btn btn--ghost" onClick={editar}>
                  Editar respuesta
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
