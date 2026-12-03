import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { LOGO_ASSETS, LOGO_SOURCE } from './config/site.js'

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

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
