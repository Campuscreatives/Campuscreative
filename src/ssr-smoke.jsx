/**
 * Temporary SSR smoke test.
 *
 * Renders every page to a string so a runtime error (a missing import, a bad
 * prop, an undefined component) shows up as a thrown error rather than as a
 * blank page in the browser.
 */

import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { Routes, Route } from 'react-router-dom'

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

import ApiDemo from './demos/api/ApiDemo.jsx'
import CrmDemo from './demos/crm/CrmDemo.jsx'
import HrmDemo from './demos/hrm/HrmDemo.jsx'

import { services } from './data/services.js'
import { posts } from './data/blog.js'
import { projects } from './data/portfolio.js'

const CASES = [
  ['/', <Home key="home" />, '/'],
  ['/services', <Services key="services" />, '/services'],
  ...services.map((service) => [
    `/services/${service.slug}`,
    <ServiceDetail key={service.slug} />,
    '/services/:slug',
  ]),
  ['/portfolio', <Portfolio key="portfolio" />, '/portfolio'],
  ...projects.map((project) => [
    `/portfolio/${project.slug}`,
    <ProjectDetail key={project.slug} />,
    '/portfolio/:slug',
  ]),
  ['/about', <About key="about" />, '/about'],
  ['/pricing', <Pricing key="pricing" />, '/pricing'],
  ['/blog', <Blog key="blog" />, '/blog'],
  ...posts.map((post) => [
    `/blog/${post.slug}`,
    <BlogPost key={post.slug} />,
    '/blog/:slug',
  ]),
  ['/contact', <Contact key="contact" />, '/contact'],
  ['/demo/api', <ApiDemo key="demo-api" />, '/demo/api'],
  ['/demo/crm', <CrmDemo key="demo-crm" />, '/demo/crm'],
  ['/demo/hrm', <HrmDemo key="demo-hrm" />, '/demo/hrm'],
  ['/privacy-policy', <PrivacyPolicy key="privacy" />, '/privacy-policy'],
  ['/terms-and-conditions', <TermsAndConditions key="terms" />, '/terms-and-conditions'],
  ['/nope', <NotFound key="404" />, '*'],
]

export function smoke() {
  let failures = 0

  for (const [path, element, routePath] of CASES) {
    try {
      const html = renderToString(
        <StaticRouter location={path}>
          <Routes>
            <Route path={routePath} element={element} />
          </Routes>
        </StaticRouter>,
      )

      if (!html || html.length < 200) {
        console.log(`  EMPTY  ${path} (${html.length} chars)`)
        failures += 1
      } else {
        console.log(`  ok     ${path} (${html.length} chars)`)
      }
    } catch (error) {
      failures += 1
      console.log(`  FAIL   ${path}`)
      console.log(`         ${error.message}`)
    }
  }

  console.log(`\n${CASES.length - failures}/${CASES.length} pages rendered.`)
  return failures
}

smoke()
