/**
 * Route → SEO head metadata map.
 *
 * Used by scripts/prerender.mjs to inject the correct <title>, <meta>,
 * <link rel="canonical">, OG tags and JSON-LD into each prerendered HTML
 * file. This mirrors the useSeo() calls in each page component so the
 * initial HTML matches what React will produce after hydration.
 *
 * Node-safe: no browser APIs, no import.meta.env.
 */

import { SITE, SITE_URL } from '../config/site.js'
import {
  absoluteUrl,
  pageTitle,
  breadcrumbSchema,
  serviceSchema,
  faqSchema,
  articleSchema,
  organizationSchema,
  websiteSchema,
  localBusinessSchema,
} from '../config/seo.js'
import { services, getServiceBySlug } from '../data/services.js'
import { posts, getPostBySlug } from '../data/blog.js'
import { allProjects, getProjectBySlug } from '../data/portfolio.js'

const siteSchemas = [organizationSchema(), websiteSchema(), localBusinessSchema()]

/** Build head data for a given route path. Returns null for unknown routes. */
export function getHeadData(urlPath) {
  const path = urlPath === '/' ? '/' : urlPath.replace(/\/+$/, '')

  // ── Home ──────────────────────────────────────────────────────────────
  if (path === '/') {
    return {
      title: pageTitle('CampusCreatives | Website Development & SEO Services in Coimbatore'),
      description:
        'CampusCreatives builds websites and custom software for businesses, startups and individuals. Based in Coimbatore, Tamil Nadu, working with clients across India and worldwide.',
      canonical: absoluteUrl('/'),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow, max-image-preview:large',
      jsonLd: siteSchemas,
    }
  }

  // ── Services index ────────────────────────────────────────────────────
  if (path === '/services') {
    return {
      title: pageTitle('Services'),
      description:
        'Website development, e-commerce, SEO, CRM and HRM software — all built by CampusCreatives. Explore every service area and find the one that fits your project.',
      canonical: absoluteUrl('/services'),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        ...siteSchemas,
        breadcrumbSchema([
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
        ]),
      ],
    }
  }

  // ── Service detail ────────────────────────────────────────────────────
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '')
    const service = getServiceBySlug(slug)
    if (!service) return null
    return {
      title: pageTitle(service.title),
      description: service.metaDescription,
      canonical: absoluteUrl(`/services/${service.slug}`),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        ...siteSchemas,
        serviceSchema(service),
        faqSchema(service.faqs),
        breadcrumbSchema([
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title, to: `/services/${service.slug}` },
        ]),
      ],
    }
  }

  // ── Portfolio index ───────────────────────────────────────────────────
  if (path === '/portfolio') {
    return {
      title: pageTitle('Portfolio'),
      description:
        'Selected projects from CampusCreatives, including websites, online stores, custom software and design concepts. Filter by category.',
      canonical: absoluteUrl('/portfolio'),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        ...siteSchemas,
        breadcrumbSchema([
          { label: 'Home', to: '/' },
          { label: 'Portfolio', to: '/portfolio' },
        ]),
      ],
    }
  }

  // ── Portfolio project detail ──────────────────────────────────────────
  if (path.startsWith('/portfolio/')) {
    const slug = path.replace('/portfolio/', '')
    const project = getProjectBySlug(slug)
    if (!project) return null
    return {
      title: pageTitle(project.title),
      description: project.description,
      canonical: absoluteUrl(`/portfolio/${project.slug}`),
      image: absoluteUrl(project.image || SITE.ogImage),
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        ...siteSchemas,
        breadcrumbSchema([
          { label: 'Home', to: '/' },
          { label: 'Portfolio', to: '/portfolio' },
          { label: project.title, to: `/portfolio/${project.slug}` },
        ]),
      ],
    }
  }

  // ── About ─────────────────────────────────────────────────────────────
  if (path === '/about') {
    return {
      title: pageTitle('About'),
      description:
        'CampusCreatives is a collaborative digital studio combining web development and SEO expertise. We build modern, business-focused websites and get them found through search.',
      canonical: absoluteUrl('/about'),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        ...siteSchemas,
        breadcrumbSchema([
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
        ]),
      ],
    }
  }

  // ── Pricing ───────────────────────────────────────────────────────────
  if (path === '/pricing') {
    return {
      title: pageTitle('Pricing & Quotation'),
      description:
        'CampusCreatives quotes every project individually. See what affects the cost of a website, what is included in every quote, and how our four-step quoting process works.',
      canonical: absoluteUrl('/pricing'),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        ...siteSchemas,
        breadcrumbSchema([
          { label: 'Home', to: '/' },
          { label: 'Pricing', to: '/pricing' },
        ]),
      ],
    }
  }

  // ── Blog index ────────────────────────────────────────────────────────
  if (path === '/blog') {
    return {
      title: pageTitle('Blog'),
      description:
        'Practical articles from CampusCreatives on website development, page speed, local SEO, choosing a technology and turning traffic into enquiries.',
      canonical: absoluteUrl('/blog'),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        ...siteSchemas,
        breadcrumbSchema([
          { label: 'Home', to: '/' },
          { label: 'Blog', to: '/blog' },
        ]),
      ],
    }
  }

  // ── Blog post ─────────────────────────────────────────────────────────
  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '')
    const post = getPostBySlug(slug)
    if (!post) return null
    return {
      title: pageTitle(post.title),
      description: post.metaDescription,
      canonical: absoluteUrl(`/blog/${post.slug}`),
      image: absoluteUrl(post.image || SITE.ogImage),
      type: 'article',
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        ...siteSchemas,
        articleSchema(post),
        breadcrumbSchema([
          { label: 'Home', to: '/' },
          { label: 'Blog', to: '/blog' },
          { label: post.title, to: `/blog/${post.slug}` },
        ]),
      ],
    }
  }

  // ── Contact ───────────────────────────────────────────────────────────
  if (path === '/contact') {
    return {
      title: pageTitle('Contact'),
      description:
        'Tell CampusCreatives about your project. We review every enquiry and reply within one working day. Website development, SEO, software — we will tell you honestly whether we can help.',
      canonical: absoluteUrl('/contact'),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        ...siteSchemas,
        breadcrumbSchema([
          { label: 'Home', to: '/' },
          { label: 'Contact', to: '/contact' },
        ]),
      ],
    }
  }

  // ── Demos showcase ────────────────────────────────────────────────────
  if (path === '/demos') {
    return {
      title: pageTitle('Demo Websites | CampusCreatives'),
      description:
        'Explore six original premium demo websites — luxury e-commerce, restaurant, real estate, healthcare, education and travel — all built by CampusCreatives.',
      canonical: absoluteUrl('/demos'),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        ...siteSchemas,
        breadcrumbSchema([
          { label: 'Home', to: '/' },
          { label: 'Demo Websites', to: '/demos' },
        ]),
      ],
    }
  }

  // ── Brand demo websites ───────────────────────────────────────────────
  const demoMeta = {
    '/demos/aurelle': {
      title: 'Aurelle — Luxury E-commerce Demo | CampusCreatives',
      description:
        'Aurelle is a premium luxury e-commerce demo website built by CampusCreatives, featuring a 3D product presentation, cart, wishlist and checkout flow.',
    },
    '/demos/savora': {
      title: 'Savora — Premium Restaurant Demo | CampusCreatives',
      description:
        'Savora is a cinematic premium restaurant demo website built by CampusCreatives, featuring a full menu, category filters and a table reservation system.',
    },
    '/demos/estora': {
      title: 'Estora — Real Estate Demo | CampusCreatives',
      description:
        'Estora is an architectural real estate demo website built by CampusCreatives, featuring property listings, search filters and an enquiry flow.',
    },
    '/demos/vitalora': {
      title: 'Vitalora — Healthcare Demo | CampusCreatives',
      description:
        'Vitalora is a clean professional healthcare demo website built by CampusCreatives, featuring doctor listings, services and an appointment booking form.',
    },
    '/demos/edvanta': {
      title: 'Edvanta — Education Demo | CampusCreatives',
      description:
        'Edvanta is an interactive education demo website built by CampusCreatives, featuring course listings, faculty profiles and an admission enquiry form.',
    },
    '/demos/wayora': {
      title: 'Wayora — Travel & Hospitality Demo | CampusCreatives',
      description:
        'Wayora is an immersive travel and hospitality demo website built by CampusCreatives, featuring destination browsing, hotel listings and a booking enquiry flow.',
    },
  }

  if (demoMeta[path]) {
    const { title, description } = demoMeta[path]
    return {
      title,
      description,
      canonical: absoluteUrl(path),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        ...siteSchemas,
        breadcrumbSchema([
          { label: 'Home', to: '/' },
          { label: 'Demo Websites', to: '/demos' },
          { label: title.split(' — ')[0], to: path },
        ]),
      ],
    }
  }

  // ── Privacy & Terms ───────────────────────────────────────────────────
  if (path === '/privacy-policy') {
    return {
      title: pageTitle('Privacy Policy'),
      description:
        'How CampusCreatives collects, uses and protects the personal information of visitors to campuscreatives.in, including cookies, analytics and your rights.',
      canonical: absoluteUrl('/privacy-policy'),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow',
      jsonLd: siteSchemas,
    }
  }

  if (path === '/terms-and-conditions') {
    return {
      title: pageTitle('Terms and Conditions'),
      description:
        'The terms that apply to your use of campuscreatives.in and to any website, application or design work CampusCreatives produces for you.',
      canonical: absoluteUrl('/terms-and-conditions'),
      image: absoluteUrl(SITE.ogImage),
      robots: 'index, follow',
      jsonLd: siteSchemas,
    }
  }

  return null
}

/** All public routes that should be prerendered, in generation order. */
export function getAllRoutes() {
  return [
    '/',
    '/services',
    ...services.map((s) => `/services/${s.slug}`),
    '/portfolio',
    ...allProjects.map((p) => `/portfolio/${p.slug}`),
    '/about',
    '/pricing',
    '/blog',
    ...posts.map((p) => `/blog/${p.slug}`),
    '/contact',
    '/demos',
    '/demos/aurelle',
    '/demos/savora',
    '/demos/estora',
    '/demos/vitalora',
    '/demos/edvanta',
    '/demos/wayora',
    '/privacy-policy',
    '/terms-and-conditions',
  ]
}

/**
 * Routes that should receive metadata-only prerendering (no body SSR).
 * These are full-screen app demos that rely on WebGL / heavy client JS.
 */
export const METADATA_ONLY_ROUTES = new Set([
  '/demos/aurelle',
  '/demos/savora',
  '/demos/estora',
  '/demos/vitalora',
  '/demos/edvanta',
  '/demos/wayora',
])
