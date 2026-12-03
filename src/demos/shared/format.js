/**
 * Formatters for the product demos.
 *
 * Everything here works on plain numbers and ISO strings, so it can be used
 * by both the CRM and the HRM demo without either one importing the other.
 */

const DAY = 24 * 60 * 60 * 1000

export function formatNumber(value, options = {}) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return '—'
  return new Intl.NumberFormat('en-IN', options).format(Number(value))
}

export function formatCompact(value) {
  if (value === null || value === undefined) return '—'
  const n = Number(value)
  if (Math.abs(n) < 1000) return formatNumber(n)
  return new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
}

export function formatCurrency(value, currency = 'INR') {
  if (value === null || value === undefined) return '—'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(Number(value))
}

export function formatPercent(value, digits = 1) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return '—'
  return `${Number(value).toFixed(digits)}%`
}

export function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function formatShortDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
}

export function formatDateTime(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

/** "3 hours ago", "in 2 days". Deliberately short, for dense tables. */
export function relativeTime(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'

  const diff = date.getTime() - Date.now()
  const abs = Math.abs(diff)
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

  const units = [
    ['year', 365 * DAY],
    ['month', 30 * DAY],
    ['week', 7 * DAY],
    ['day', DAY],
    ['hour', 60 * 60 * 1000],
    ['minute', 60 * 1000],
  ]

  for (const [unit, ms] of units) {
    if (abs >= ms) return rtf.format(Math.round(diff / ms), unit)
  }
  return 'just now'
}

/** "in 2 days" / "overdue by 3 days", used for leave and follow-up due dates. */
export function dueLabel(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  const days = Math.round((date.getTime() - Date.now()) / DAY)
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  if (days === -1) return 'Yesterday'
  if (days > 0) return `in ${days} days`
  return `${Math.abs(days)} days overdue`
}

export function initials(name = '') {
  const parts = String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (!parts.length) return '—'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function titleCase(value = '') {
  return String(value)
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export function pluralise(count, singular, plural = `${singular}s`) {
  return Number(count) === 1 ? singular : plural
}

export function sum(values = []) {
  return values.reduce((total, value) => total + (Number(value) || 0), 0)
}

export function average(values = []) {
  if (!values.length) return 0
  return sum(values) / values.length
}

/** ISO date string `n` days from today, as `YYYY-MM-DD`. */
export function isoDayOffset(days = 0) {
  const date = new Date(Date.now() + days * DAY)
  return date.toISOString().slice(0, 10)
}

/** ISO timestamp `n` days from now. */
export function isoOffset(days = 0, hours = 0) {
  return new Date(Date.now() + days * DAY + hours * 60 * 60 * 1000).toISOString()
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}
