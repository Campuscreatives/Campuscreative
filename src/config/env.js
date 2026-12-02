/**
 * Environment access, kept in its own module.
 *
 * `site.js` must stay importable from Node (the sitemap generator runs on
 * plain Node with no Vite transform), so all `import.meta.env` reads live
 * here and are only ever imported by browser code.
 *
 * Note: the contact form's email credentials are NOT read here. They live
 * only in the server environment for the `/api/contact` Vercel function, so
 * they can never reach the browser bundle.
 */

/** @returns {string|null} GA4 measurement ID, or null when analytics is off. */
export function getGaMeasurementId() {
  const id = import.meta.env?.VITE_GA_MEASUREMENT_ID
  return typeof id === 'string' && id.trim().length > 0 ? id.trim() : null
}
