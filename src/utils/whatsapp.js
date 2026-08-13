import { site } from '../config/site'

function cleanNumber(number) {
  return String(number).replace(/\D/g, '')
}

/**
 * Construye la URL de WhatsApp con el mensaje precompletado.
 * El número de WhatsApp vive únicamente en src/config/site.js.
 */
export function buildWhatsAppUrl(message) {
  const base = 'https://wa.me/'
  const text = encodeURIComponent(message)
  return `${base}${cleanNumber(site.whatsapp.number)}?text=${text}`
}

/**
 * Arma el mensaje estructurado de una consulta desde el formulario.
 * @param {{ nombre: string, telefono: string, email: string, servicio: string, consulta: string, preferencia: string }} data
 */
export function buildConsultaMessage(data) {
  const lines = [
    'Nueva consulta desde la web',
    '',
    `Nombre: ${data.nombre}`,
    `Teléfono: ${data.telefono}`,
    `Email: ${data.email}`,
    `Servicio solicitado: ${data.servicio}`,
    `Consulta: ${data.consulta}`,
  ]

  if (data.preferencia) {
    lines.push(`Preferencia de contacto: ${data.preferencia}`)
  }

  return lines.join('\n')
}
