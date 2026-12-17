import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { LOGO_ASSETS, LOGO_SOURCE } from './config/site.js'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (motionOK) {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => { lenis.raf(time * 1000) })
  gsap.ticker.lagSmoothing(0)
}

const container = document.getElementById('root')

if (!container) {
  throw new Error('Root element #root was not found in index.html')
}

/**
 * Swap the favicon to match whichever logo the site is using.
 *
 * `index.html` ships the badge artwork as the default. If the site is ever
 * switched back to the vector CC identity, point the icon links at it here.
 */
function applyFavicon() {
  if (LOGO_SOURCE !== 'identity') return

  const assets = LOGO_ASSETS.identity

  document.querySelectorAll('link[rel="icon"]').forEach((link) => {
    link.setAttribute('href', assets.favicon)
  })

  const appleIcon = document.querySelector('link[rel="apple-touch-icon"]')
  if (appleIcon) {
    appleIcon.setAttribute('href', assets.appleTouchIcon)
  }
}

applyFavicon()

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Use hydrateRoot when the page was prerendered by the build, createRoot otherwise.
if (container.dataset.ssr === 'true') {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
