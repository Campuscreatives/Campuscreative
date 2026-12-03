import { STAGES, SOURCES, TEMPERATURES, ACTIVITY_TYPES } from './seed.js'

/**
 * Small helpers shared by the CRM modules: the colours each status wears, and
 * the filters the lead list understands.
 */

export const STAGE_TONES = {
  New: 'blue',
  Contacted: 'brand',
  Qualified: 'warning',
  Proposal: 'warning',
  Negotiation: 'warning',
  Won: 'success',
  Lost: 'danger',
}

export const TEMPERATURE_TONES = {
  Hot: 'danger',
  Warm: 'warning',
  Cold: 'neutral',
}

export const SOURCE_TONES = {
  Website: 'brand',
  Referral: 'success',
  LinkedIn: 'blue',
  'Cold Call': 'neutral',
  Exhibition: 'warning',
  'Social Media': 'blue',
  Partner: 'brand',
}

export const ACTIVITY_TONES = {
  Call: 'brand',
  Email: 'blue',
  Meeting: 'success',
  Note: 'neutral',
  Demo: 'warning',
}

export { STAGES, SOURCES, TEMPERATURES, ACTIVITY_TYPES }

/** The value of a lead, formatted for the tables. */
export function formatValue(value) {
  const amount = Number(value) || 0
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`
  return `₹${amount}`
}

/** Filters the lead list understands. */
export function filterLeads(leads, filters) {
  const needle = filters.search.trim().toLowerCase()

  return leads.filter((lead) => {
    if (filters.status !== 'all' && lead.status !== filters.status) return false
    if (filters.source !== 'all' && lead.source !== filters.source) return false
    if (filters.temperature !== 'all' && lead.temperature !== filters.temperature) return false
    if (filters.ownerId !== 'all' && lead.ownerId !== filters.ownerId) return false

    if (needle) {
      const haystack = `${lead.name} ${lead.company} ${lead.email}`.toLowerCase()
      if (!haystack.includes(needle)) return false
    }

    return true
  })
}
