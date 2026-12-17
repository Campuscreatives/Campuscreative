/**
 * Server-side rendering entry point.
 *
 * Used by scripts/prerender.mjs to generate static HTML for every public
 * route. All page components are imported eagerly (no React.lazy) so that
 * renderToString never encounters a pending Suspense boundary.
 *
 * Browser-only APIs (window, document, localStorage, WebGL) are safe here
 * because:
 *   - capability.js guards with `typeof window === 'undefined'`
 *   - GSAP registration in Demos.jsx is guarded
 *   - All other window/document access is inside useEffect (never runs in SSR)
 */

import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { Routes, Route } from 'react-router-dom'

import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import Portfolio from './pages/Portfolio.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import About from './pages/About.jsx'
import Pricing from './pages/Pricing.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Contact from './pages/Contact.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import TermsAndConditions from './pages/TermsAndConditions.jsx'
import NotFound from './pages/NotFound.jsx'
import Demos from './pages/Demos.jsx'

/**
 * Render a full page (with Layout/Navbar/Footer) for a given URL path.
 * Returns the inner HTML of the rendered React tree.
 */
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="portfolio/:slug" element={<ProjectDetail />} />
          <Route path="about" element={<About />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="demos" element={<Demos />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </StaticRouter>,
  )
}
