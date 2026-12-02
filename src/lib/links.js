import { SITE } from '../config/site.js'

/** Builds a wa.me deep link with an optional pre-filled message. */
export function whatsappLink(message = '') {
  const base = `https://wa.me/${SITE.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** Builds a mailto: link with optional subject and body. */
export function mailtoLink(subject = '', body = '') {
  const params = []
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`)
  if (body) params.push(`body=${encodeURIComponent(body)}`)
  const query = params.length ? `?${params.join('&')}` : ''
  return `mailto:${SITE.email}${query}`
}
