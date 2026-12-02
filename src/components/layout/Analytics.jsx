import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getGaMeasurementId } from '../../config/env.js'

/**
 * Google Analytics 4.
 *
 * Nothing loads unless a measurement ID has been provided in the
 * environment. No placeholder ID is ever sent, so we never pollute a
 * property that does not belong to us.
 */
export default function Analytics() {
  const measurementId = getGaMeasurementId()
  const location = useLocation()

  useEffect(() => {
    if (!measurementId) return undefined

    // Load gtag once.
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
      window.gtag('config', measurementId, { send_page_view: false })
    }

    return undefined
  }, [measurementId])

  // Track route changes as page views.
  useEffect(() => {
    if (!measurementId || typeof window.gtag !== 'function') return
    window.gtag('event', 'page_view', {
      page_path: location.pathname + location.search,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [measurementId, location.pathname, location.search])

  return null
}
