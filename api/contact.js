/**
 * CampusCreatives: contact form endpoint
 * =======================================
 *
 * A Vercel serverless function that delivers enquiries through Resend.
 *
 * Why server-side: the Resend API key must never reach the browser. Every
 * request goes through this function, which validates the payload, applies
 * the spam checks and sends the email from the server.
 *
 * Environment variables (set in Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY      required, from https://resend.com/api-keys
 *   RESEND_FROM_EMAIL   the verified sender, e.g.
 *                         "CampusCreatives <website@campuscreatives.in>"
 *   CONTACT_TO_EMAIL    optional, defaults to hello@campuscreatives.in
 *
 * Until RESEND_API_KEY is set the endpoint responds 503 with a clear
 * "not configured" error, and the form falls back to WhatsApp and email.
 * It never reports a success it did not produce.
 */

import { Resend } from 'resend'

const RECIPIENT = process.env.CONTACT_TO_EMAIL || 'hello@campuscreatives.in'

/** Allowed origins. Vercel sets VERCEL_URL in production. */
const ALLOWED_ORIGINS = [
  'https://campuscreatives.in',
  'https://www.campuscreatives.in',
  'https://subwikha.campuscreatives.in',
]

/**
 * Best-effort in-memory rate limiter.
 *
 * Serverless instances are ephemeral, so this is a deterrent rather than a
 * hard guarantee. For a hard limit, put the function behind Vercel WAF rate
 * limiting rules or use a shared store such as Upstash Redis.
 */
const attempts = new Map()
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5

function rateLimited(ip) {
  const now = Date.now()
  const recent = (attempts.get(ip) || []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS)

  if (recent.length >= RATE_LIMIT_MAX) {
    attempts.set(ip, recent)
    return true
  }

  recent.push(now)
  attempts.set(ip, recent)
  return false
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

/** Field limits, so a single request cannot be used to send a huge payload. */
const LIMITS = {
  fullName: 120,
  email: 200,
  phone: 40,
  businessName: 160,
  service: 160,
  budget: 80,
  description: 4000,
  preferredContact: 40,
  country: 80,
  countryName: 80,
  dialCode: 10,
}

function clean(value, max) {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, max)
}

function validate(body) {
  const errors = {}

  const fullName = clean(body.fullName, LIMITS.fullName)
  const email = clean(body.email, LIMITS.email).toLowerCase()
  const phone = clean(body.phone, LIMITS.phone)
  const service = clean(body.service, LIMITS.service)
  const description = clean(body.description, LIMITS.description)
  const preferredContact = clean(body.preferredContact, LIMITS.preferredContact)
  const country = clean(body.country, LIMITS.country)
  const countryName = clean(body.countryName, LIMITS.countryName)
  const dialCode = clean(body.dialCode, LIMITS.dialCode)

  // The number arrives with its international prefix already attached, so we
  // only check that it is long enough to be real. Length rules differ from
  // country to country and we would rather accept an odd number than reject
  // a genuine enquiry.
  const phoneDigits = phone.replace(/\D/g, '')
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'A valid phone number is required.'
  }

  if (fullName.length < 2) errors.fullName = 'Full name is required.'
  if (!EMAIL_PATTERN.test(email)) errors.email = 'A valid email address is required.'
  if (!service) errors.service = 'A service must be selected.'
  if (description.length < 20) errors.description = 'Please describe the project.'
  if (!['email', 'phone', 'whatsapp'].includes(preferredContact)) {
    errors.preferredContact = 'A preferred contact method is required.'
  }

  return {
    errors,
    values: {
      fullName,
      email,
      phone,
      service,
      description,
      preferredContact,
      country,
      countryName,
      dialCode,
    },
  }
}

export default async function handler(request, response) {
  // --- CORS ---------------------------------------------------------------
  const origin = request.headers.origin || ''
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    response.setHeader('Access-Control-Allow-Origin', origin)
    response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  }
  response.setHeader('Vary', 'Origin')

  if (request.method === 'OPTIONS') {
    return response.status(204).end()
  }

  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method not allowed.' })
  }

  // --- Configuration ------------------------------------------------------
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL

  if (!apiKey || !from) {
    return response.status(503).json({
      error: 'NOT_CONFIGURED',
      message:
        'Email delivery is not configured yet. Please use the WhatsApp or email option instead.',
    })
  }

  // --- Spam checks --------------------------------------------------------
  const body = request.body && typeof request.body === 'object' ? request.body : {}

  // 1. Honeypot, a hidden field only an automated client would fill in.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    // Respond exactly as a success would, so the bot learns nothing, but
    // send nothing at all.
    return response.status(200).json({ ok: true })
  }

  // 2. Minimum completion time.
  const startedAt = Number(body.startedAt)
  if (Number.isFinite(startedAt) && Date.now() - startedAt < 2500) {
    return response.status(400).json({
      error: 'TOO_FAST',
      message: 'That was submitted too quickly. Please try again.',
    })
  }

  // 3. Rate limit.
  const ip = request.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'unknown'
  if (rateLimited(ip)) {
    return response.status(429).json({
      error: 'RATE_LIMITED',
      message: 'Too many enquiries from this device. Please try again shortly.',
    })
  }

  // --- Validation ---------------------------------------------------------
  const { errors, values } = validate(body)

  if (Object.keys(errors).length > 0) {
    return response.status(400).json({
      error: 'VALIDATION_FAILED',
      message: 'Please check the highlighted fields.',
      errors,
    })
  }

  // --- Send ---------------------------------------------------------------
  const businessName = clean(body.businessName, LIMITS.businessName)
  const budget = clean(body.budget, LIMITS.budget)

  const subject = `Website enquiry: ${values.service}${businessName ? ` (${businessName})` : ''}`

  const countryLabel = values.countryName || values.country || 'Not given'

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:640px;color:#14243a">
      <div style="background:#102c50;color:#ffffff;padding:20px 24px;border-radius:12px 12px 0 0">
        <p style="margin:0;font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:#93c4e8">CampusCreatives, new enquiry</p>
        <h1 style="margin:8px 0 0;font-size:20px">${escapeHtml(subject)}</h1>
      </div>

      <div style="border:1px solid #dee7f0;border-top:0;border-radius:0 0 12px 12px;padding:24px">
        <table style="width:100%;border-collapse:collapse;font-size:14px">
          ${row('Name', values.fullName)}
          ${row('Email', values.email)}
          ${row('Phone', values.phone)}
          ${row('Country', countryLabel)}
          ${row('Business', businessName || 'Not given')}
          ${row('Service', values.service)}
          ${row('Budget', budget || 'Not specified')}
          ${row('Preferred contact', values.preferredContact)}
        </table>

        <p style="margin:20px 0 8px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#62748a">Project description</p>
        <div style="border-left:3px solid #65a9dd;background:#f5f8fc;padding:12px 16px;border-radius:0 8px 8px 0;font-size:15px;line-height:1.7;white-space:pre-wrap">${escapeHtml(values.description)}</div>

        <p style="margin:22px 0 0;font-size:12px;color:#62748a">
          Reply directly to this email to answer ${escapeHtml(values.fullName)}.
        </p>
      </div>
    </div>
  `

  try {
    const resend = new Resend(apiKey)

    const result = await resend.emails.send({
      from,
      to: [RECIPIENT],
      reply_to: values.email,
      subject,
      html,
      text: [
        `Name: ${values.fullName}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone}`,
        `Country: ${countryLabel}`,
        `Business: ${businessName || 'Not given'}`,
        `Service: ${values.service}`,
        `Budget: ${budget || 'Not specified'}`,
        `Preferred contact: ${values.preferredContact}`,
        '',
        'Project description:',
        values.description,
      ].join('\n'),
    })

    if (result?.error) {
      console.error('Resend error:', result.error)
      return response.status(502).json({
        error: 'SEND_FAILED',
        message: 'We could not send your enquiry. Please try again or message us on WhatsApp.',
      })
    }

    return response.status(200).json({ ok: true })
  } catch (error) {
    console.error('Contact endpoint error:', error)
    return response.status(502).json({
      error: 'SEND_FAILED',
      message: 'We could not send your enquiry. Please try again or message us on WhatsApp.',
    })
  }
}

/* -------------------------------------------------------------------------- */

function row(label, value) {
  return `
    <tr>
      <td style="padding:6px 12px 6px 0;color:#62748a;white-space:nowrap;vertical-align:top;width:150px">${label}</td>
      <td style="padding:6px 0;color:#14243a;font-weight:500">${escapeHtml(value)}</td>
    </tr>`
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
