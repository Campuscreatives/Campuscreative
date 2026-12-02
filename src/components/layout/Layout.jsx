import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import Analytics from './Analytics.jsx'
import { useSiteJsonLd } from '../../hooks/useSeo.js'
import { organizationSchema, websiteSchema, localBusinessSchema } from '../../config/seo.js'

export default function Layout() {
  // Organization + WebSite + LocalBusiness structured data on every page.
  useSiteJsonLd([organizationSchema(), websiteSchema(), localBusinessSchema()])

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <a
        href="#main"
        className="sr-only rounded-lg bg-brand-900 px-4 py-2 font-display text-sm font-semibold text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <Analytics />
    </div>
  )
}
