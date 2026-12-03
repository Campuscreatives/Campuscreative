import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getGaMeasurementId } from '../../config/env.js'

const CONSENT_KEY = 'cc-analytics-consent'

/**
 * Reads the stored consent choice.
 *
 * @returns {'accepted' | 'declined' | null} null means no decision yet.
 */
function readConsent() {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(CONSENT_KEY)
    return value === 'accepted' || value === 'declined' ? value : null
  } catch {
    // Private browsing, or storage disabled. Treat it as no decision.
    return null
  }
}

function storeConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value)
  } catch {
    // Nothing we can do, and nothing that should break the page.
  }
}

/**
 * Google Analytics 4.
 *
 * Nothing loads unless a measurement ID has been provided in the
 * environment, and nothing loads at all until the visitor has agreed to
 * analytics. No placeholder ID is ever sent, so we never pollute a property
 * that does not belong to us.
 *
 * The page views are sent by hand on each route change, with automatic page
 * views switched off in the config call, so a single navigation never counts
 * twice.
 */
export default function Analytics() {
  const measurementId = getGaMeasurementId()
  const location = useLocation()
  const [consent, setConsent] = useState(null)
  const [ready, setReady] = useState(false)

  // The choice is read once, on the client, so the server-rendered markup
  // never differs from what the browser produces.
  useEffect(() => {
    if (!measurementId) return
    setConsent(readConsent())
    setReady(true)
  }, [measurementId])

  // Load the library, but only once consent has been given.
  useEffect(() => {
    if (!measurementId || consent !== 'accepted') return undefined

    if (!window.dataLayer) {
      window.dataLayer = window.dataLayer || []
    }

    if (!document.getElementById('ga4-script')) {
      const script = document.createElement('script')
      script.id = 'ga4-script'
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
      document.head.appendChild(script)

      window.gtag = function gtag() {
        window.dataLayer.push(arguments)
      }
      window.gtag('js', new Date())
      // Automatic page views are switched off, because the route change
      // effect below sends them. Turning both on counts every page twice.
      window.gtag('config', measurementId, { send_page_view: false })
    }

    return undefined
  }, [measurementId, consent])

  // Track route changes as page views.
  useEffect(() => {
    if (!measurementId || consent !== 'accepted') return
    if (typeof window.gtag !== 'function') return

    window.gtag('event', 'page_view', {
      page_path: location.pathname + location.search,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [measurementId, consent, location.pathname, location.search, location.hash])

  function decide(value) {
    storeConsent(value)
    setConsent(value)
  }

  if (!measurementId || !ready || consent !== null) return null

  return (
    <div
      role="dialog"
      aria-label="Analytics consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 px-4 py-4 shadow-[0_-8px_30px_-18px_rgb(16_44_80/0.4)] backdrop-blur"
    >
      <div className="mx-auto flex max-w-page flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-[0.875rem] leading-relaxed text-ink-soft">
          We would like to use Google Analytics to see which pages are useful and where the
          site is slow. It uses cookies and IP anonymisation, and we never share the data.
          You can say no and nothing will load.{' '}
          <Link
            to="/privacy-policy"
            className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-900"
          >
            Read the privacy policy
          </Link>
          .
        </p>

        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => decide('declined')}
            className="h-11 rounded-xl border border-line px-5 font-display text-sm font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
          >
            No thanks
          </button>
          <button
            type="button"
            onClick={() => decide('accepted')}
            className="h-11 rounded-xl bg-brand-900 px-5 font-display text-sm font-semibold text-white transition-colors hover:bg-brand-800"
          >
            Allow analytics
          </button>
        </div>
      </div>
    </div>
  )
}
