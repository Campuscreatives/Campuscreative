/**
 * CampusCreatives demo booking endpoint
 * ======================================
 * Accepts form submissions from any of the six demo websites, validates the
 * payload, and returns a demo confirmation ID. No real booking, payment or
 * personal data is stored. The confirmation ID is generated server-side so
 * clients cannot fabricate one.
 *
 * POST /api/demos/book
 * Body: { type, ...fields }
 *   type: 'reservation' | 'appointment' | 'enquiry' | 'enrolment' | 'booking'
 */

const PREFIXES = {
  reservation: 'SVR',
  appointment: 'VTL',
  enquiry: 'EST',
  enrolment: 'EDV',
  booking: 'WYR',
}

const REQUIRED = {
  reservation: ['name', 'email', 'phone', 'date', 'time', 'guests'],
  appointment: ['name', 'email', 'phone', 'date', 'time'],
  enquiry: ['name', 'email', 'phone'],
  enrolment: ['name', 'email', 'phone', 'course'],
  booking: ['name', 'email', 'date', 'guests'],
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/

function clean(v) {
  return typeof v === 'string' ? v.trim().slice(0, 500) : ''
}

function validate(type, body) {
  const required = REQUIRED[type] || []
  const errors = {}

  for (const field of required) {
    if (!clean(body[field])) errors[field] = 'Required'
  }

  if (body.email && !EMAIL_RE.test(clean(body.email))) {
    errors.email = 'Valid email required'
  }
  if (body.phone && !PHONE_RE.test(clean(body.phone))) {
    errors.phone = 'Valid phone required'
  }

  return errors
}

function generateId(prefix) {
  const ts = Date.now().toString(36).toUpperCase()
  const rnd = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `${prefix}-${ts}-${rnd}`
}

const ALLOWED_ORIGINS = [
  'https://campuscreatives.in',
  'https://www.campuscreatives.in',
  'http://localhost:5173',
  'http://localhost:4173',
]

export default function handler(req, res) {
  const origin = req.headers.origin || ''
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  }

  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const body = req.body && typeof req.body === 'object' ? req.body : {}
  const type = clean(body.type)

  if (!PREFIXES[type]) {
    return res.status(400).json({ error: 'INVALID_TYPE', message: 'Unknown booking type.' })
  }

  const errors = validate(type, body)
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'VALIDATION_FAILED', errors })
  }

  const id = generateId(PREFIXES[type])
  const ts = new Date().toISOString()

  return res.status(200).json({
    ok: true,
    id,
    type,
    timestamp: ts,
    notice: 'This is a demonstration booking. No real reservation, appointment or payment has been processed.',
  })
}
