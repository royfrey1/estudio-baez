import { useState } from 'react'
import { CheckCircle2, ChevronDown, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import Button from '../components/Button'
import Container from '../components/Container'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { site } from '../config/site'
import { services } from '../data/services'
import { buildConsultaMessage, buildWhatsAppUrl } from '../utils/whatsapp'
import { cx } from '../utils/classNames'

const serviceOptions = [...services.map((s) => s.title), 'Otro']

const contactPreferences = [
  { value: 'WhatsApp', label: 'WhatsApp' },
  { value: 'Teléfono', label: 'Teléfono' },
  { value: 'Email', label: 'Email' },
]

const emptyForm = {
  nombre: '',
  telefono: '',
  email: '',
  servicio: '',
  consulta: '',
  preferencia: 'WhatsApp',
}

const contactInfo = [
  { icon: MapPin, label: 'Dirección', value: `${site.contact.address.line1}, ${site.contact.address.line2}` },
  { icon: Phone, label: 'Teléfono', value: site.contact.phone.display, href: site.contact.phone.href },
  { icon: Mail, label: 'Email', value: site.contact.email.display, href: site.contact.email.href },
  { icon: Clock, label: 'Horario', value: site.contact.hours },
]

function validate(form) {
  const errors = {}

  if (!form.nombre.trim()) errors.nombre = 'Ingresá tu nombre y apellido.'

  if (!form.telefono.trim()) {
    errors.telefono = 'Ingresá tu teléfono.'
  } else if (form.telefono.replace(/\D/g, '').length < 6) {
    errors.telefono = 'Ingresá un teléfono válido.'
  }

  if (!form.email.trim()) {
    errors.email = 'Ingresá tu email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Ingresá un email válido.'
  }

  if (!form.servicio) errors.servicio = 'Seleccioná el servicio que necesitás.'

  if (!form.consulta.trim() || form.consulta.trim().length < 10) {
    errors.consulta = 'Contanos brevemente tu consulta (mínimo 10 caracteres).'
  }

  return errors
}

const fieldClasses =
  'w-full rounded-lg border border-graphite-hairline bg-paper px-5 py-3.5 text-body text-ink placeholder:text-ash transition-colors focus:border-ink focus:outline-none'

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} className="mt-2 text-body-sm text-ink">
      {message}
    </p>
  )
}

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const setField = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const message = buildConsultaMessage(form)
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <Section id="contacto" className="py-20 md:py-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Contacto"
              title="Solicitá una consulta"
              description="Completá el formulario con tu consulta y la enviaremos directo al estudio por WhatsApp."
            />

            <ul className="mt-10 space-y-6">
              {contactInfo.map((item) => {
                const Wrapper = item.href ? 'a' : 'div'
                return (
                  <li key={item.label}>
                    <Wrapper
                      href={item.href}
                      className={cx(
                        'flex items-start gap-4 text-body text-slate',
                        item.href && 'underline-offset-4 hover:text-ink',
                      )}
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-vellum text-ink">
                        <item.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-caption uppercase tracking-[0.18em] text-ash">{item.label}</span>
                        <span className="mt-0.5 block">{item.value}</span>
                      </span>
                    </Wrapper>
                  </li>
                )
              })}
            </ul>

            <Button
              href={buildWhatsAppUrl(site.whatsapp.message)}
              className="mt-10"
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribir por WhatsApp
            </Button>
          </div>

          <div className="rounded-large-cards border border-graphite-hairline bg-vellum p-6 shadow-xl-3 md:p-10">
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="nombre" className="mb-2 block text-body-sm text-pewter">
                    Nombre y apellido
                  </label>
                  <input
                    id="nombre"
                    type="text"
                    value={form.nombre}
                    onChange={setField('nombre')}
                    placeholder="Ej.: Juan Pérez"
                    aria-invalid={Boolean(errors.nombre)}
                    aria-describedby={errors.nombre ? 'error-nombre' : undefined}
                    className={fieldClasses}
                  />
                  <FieldError id="error-nombre" message={errors.nombre} />
                </div>

                <div>
                  <label htmlFor="telefono" className="mb-2 block text-body-sm text-pewter">
                    Teléfono
                  </label>
                  <input
                    id="telefono"
                    type="tel"
                    value={form.telefono}
                    onChange={setField('telefono')}
                    placeholder="Ej.: 3755 123456"
                    aria-invalid={Boolean(errors.telefono)}
                    aria-describedby={errors.telefono ? 'error-telefono' : undefined}
                    className={fieldClasses}
                  />
                  <FieldError id="error-telefono" message={errors.telefono} />
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="email" className="mb-2 block text-body-sm text-pewter">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={setField('email')}
                  placeholder="Ej.: juan@correo.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  className={fieldClasses}
                />
                <FieldError id="error-email" message={errors.email} />
              </div>

              <div className="mt-6">
                <label htmlFor="servicio" className="mb-2 block text-body-sm text-pewter">
                  Servicio que necesitás
                </label>
                <div className="relative">
                  <select
                    id="servicio"
                    value={form.servicio}
                    onChange={setField('servicio')}
                    aria-invalid={Boolean(errors.servicio)}
                    aria-describedby={errors.servicio ? 'error-servicio' : undefined}
                    className={cx(fieldClasses, 'appearance-none pr-12', !form.servicio && 'text-ash')}
                  >
                    <option value="" disabled>
                      Seleccioná un servicio
                    </option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ash"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <FieldError id="error-servicio" message={errors.servicio} />
              </div>

              <div className="mt-6">
                <label htmlFor="consulta" className="mb-2 block text-body-sm text-pewter">
                  Descripción breve de tu consulta
                </label>
                <textarea
                  id="consulta"
                  rows={5}
                  value={form.consulta}
                  onChange={setField('consulta')}
                  placeholder="Contanos brevemente tu situación. Esta información se enviará solo a través de WhatsApp."
                  aria-invalid={Boolean(errors.consulta)}
                  aria-describedby={errors.consulta ? 'error-consulta' : undefined}
                  className={cx(fieldClasses, 'rounded-lg')}
                />
                <FieldError id="error-consulta" message={errors.consulta} />
              </div>

              <fieldset className="mt-6">
                <legend className="mb-3 text-body-sm text-pewter">Preferencia de contacto</legend>
                <div className="flex flex-wrap gap-3">
                  {contactPreferences.map((option) => (
                    <label
                      key={option.value}
                      className={cx(
                        'inline-flex cursor-pointer items-center rounded-full border px-5 py-2.5 text-body-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink/40 has-[:focus-visible]:ring-offset-2',
                        form.preferencia === option.value
                          ? 'border-ink bg-ink text-paper'
                          : 'border-graphite-hairline bg-paper text-ink hover:border-ink/40',
                      )}
                    >
                      <input
                        type="radio"
                        name="preferencia"
                        value={option.value}
                        checked={form.preferencia === option.value}
                        onChange={setField('preferencia')}
                        className="sr-only"
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <Button type="submit" className="mt-8 w-full">
                <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Enviar consulta por WhatsApp
              </Button>

              {sent && (
                <p className="mt-4 flex items-center justify-center gap-2 text-body-sm text-ink">
                  <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  Se abrió WhatsApp con tu consulta. Si no se abrió, revisá el bloqueo de ventanas emergentes.
                </p>
              )}

              <p className="mt-4 text-center text-caption text-ash">
                Al enviar, se abrirá WhatsApp con tu consulta precompletada. No se guarda información en este sitio.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  )
}