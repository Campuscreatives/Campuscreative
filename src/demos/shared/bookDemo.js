/**
 * Shared helper for all six demo booking forms.
 * Calls the Vercel serverless endpoint and falls back to a client-generated ID
 * if the API is unreachable (dev environment, network issue, etc.).
 * Also persists the confirmation to localStorage for the browser session.
 */

export async function bookDemo(type, data) {
  let result = null

  try {
    const res = await fetch('/api/demos/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, ...data }),
    })
    if (res.ok) result = await res.json()
  } catch {
    // network unavailable — fall through to client-side ID
  }

  if (!result?.ok) {
    const prefix = { reservation: 'SVR', appointment: 'VTL', enquiry: 'EST', enrolment: 'EDV', booking: 'WYR' }[type] || 'DEM'
    const ts = Date.now().toString(36).toUpperCase()
    const rnd = Math.random().toString(36).substring(2, 6).toUpperCase()
    result = { ok: true, id: `${prefix}-${ts}-${rnd}`, offline: true }
  }

  // Persist to localStorage (keep last 10 per demo type)
  try {
    const key = `demo-${type}-history`
    const prev = JSON.parse(localStorage.getItem(key) || '[]')
    const entry = { id: result.id, ...data, savedAt: new Date().toISOString() }
    localStorage.setItem(key, JSON.stringify([entry, ...prev].slice(0, 10)))
  } catch {
    // localStorage unavailable (private browsing, etc.)
  }

  return result
}
