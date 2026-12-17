import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import ScrollToTop from './components/layout/ScrollToTop.jsx'
import { LogoLoader } from './brand/LogoMotion.jsx'
import Home from './pages/Home.jsx'

// Home is bundled eagerly, since it is the entry point for most visits.
// Everything else is code-split so the initial download stays small.
const Services = lazy(() => import('./pages/Services.jsx'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail.jsx'))
const Portfolio = lazy(() => import('./pages/Portfolio.jsx'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Pricing = lazy(() => import('./pages/Pricing.jsx'))
const Blog = lazy(() => import('./pages/Blog.jsx'))
const BlogPost = lazy(() => import('./pages/BlogPost.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy.jsx'))
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const Demos = lazy(() => import('./pages/Demos.jsx'))

// The product demos. They sit outside the site layout on purpose: each one
// opens as a full-screen application rather than as a page of the website.
const ApiDemo = lazy(() => import('./demos/api/ApiDemo.jsx'))
const CrmDemo = lazy(() => import('./demos/crm/CrmDemo.jsx'))
const HrmDemo = lazy(() => import('./demos/hrm/HrmDemo.jsx'))

// Brand website demos — six original demo websites, each a full-screen app.
const AurelleDemo = lazy(() => import('./demos/aurelle/AurelleDemo.jsx'))
const SavoraDemo = lazy(() => import('./demos/savora/SavoraDemo.jsx'))
const EstoraDemo = lazy(() => import('./demos/estora/EstoraDemo.jsx'))
const VitoraDemo = lazy(() => import('./demos/vitalora/VitoraDemo.jsx'))
const EdvantaDemo = lazy(() => import('./demos/edvanta/EdvantaDemo.jsx'))
const WayoraDemo = lazy(() => import('./demos/wayora/WayoraDemo.jsx'))

function RouteFallback() {
  return (
    <div
      className="flex min-h-[70vh] items-center justify-center bg-canvas"
      role="status"
      aria-live="polite"
    >
      <LogoLoader />
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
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

          {/* The product demos. Outside the site layout on purpose: each one
              opens as a full-screen application rather than as a page of the
              website, with its own sidebar and its own navigation. */}
          <Route path="demo/api" element={<ApiDemo />} />
          <Route path="demo/crm" element={<CrmDemo />} />
          <Route path="demo/hrm" element={<HrmDemo />} />

          {/* Brand website demos — full-screen, outside the site layout. */}
          <Route path="demos/aurelle" element={<AurelleDemo />} />
          <Route path="demos/savora" element={<SavoraDemo />} />
          <Route path="demos/estora" element={<EstoraDemo />} />
          <Route path="demos/vitalora" element={<VitoraDemo />} />
          <Route path="demos/edvanta" element={<EdvantaDemo />} />
          <Route path="demos/wayora" element={<WayoraDemo />} />
        </Routes>
      </Suspense>
    </>
  )
}
