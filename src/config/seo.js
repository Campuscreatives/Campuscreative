/**
 * SEO helpers: absolute URLs, meta tag builders and JSON-LD schema builders.
 *
 * Everything here is pure data, no DOM access, so the same builders can be
 * reused by the head manager and by any future prerendering step.
 */

import { SITE, SITE_URL } from './site.js'

/** Turn a root-relative path into an absolute production URL. */
export function absoluteUrl(path = '/') {
  if (!path) return SITE_URL
  if (/^https?:\/\//i.test(path)) return path
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${clean === '/' ? '' : clean}`
}

/** Strip trailing slashes so canonical URLs stay canonical. */
export function normalizePath(path = '/') {
  if (!path || path === '/') return '/'
  return path.replace(/\/+$/, '')
}

export function pageTitle(title) {
  if (!title) return `${SITE.name} | ${SITE.tagline}`
  if (title.includes(SITE.name)) return title
  return `${title} | ${SITE.name}`
}

/* ---------------------------------------------------------------------------
   JSON-LD
   --------------------------------------------------------------------------- */

export function organizationSchema() {
  const sameAs = [SITE.instagram].filter(Boolean)

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE.name,
    url: SITE_URL,
    founder: {
      '@type': 'Person',
      name: SITE.founder,
      jobTitle: SITE.founderRole,
    },
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/favicon.svg'),
      width: 512,
      height: 512,
    },
    image: absoluteUrl(SITE.ogImage),
    description: SITE.description,
    email: SITE.email,
    sameAs,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.country,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: SITE.email,
        url: absoluteUrl('/contact'),
        areaServed: SITE.location.areaServed,
        availableLanguage: ['en'],
      },
    ],
  }
}

/**
 * Local business schema. Carries the Coimbatore location so the studio can
 * appear in local and map results.
 */
export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#localbusiness`,
    name: SITE.name,
    description: SITE.description,
    url: SITE_URL,
    image: absoluteUrl(SITE.ogImage),
    logo: absoluteUrl('/favicon.svg'),
    email: SITE.email,
    founder: { '@id': `${SITE_URL}/#organization` },
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.country,
    },
    areaServed: SITE.location.areaServed,
    priceRange: '$$',
    sameAs: [SITE.instagram].filter(Boolean),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE.name,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function serviceSchema(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/services/${service.slug}#service`,
    name: service.title,
    description: service.metaDescription,
    serviceType: service.title,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: SITE.location.areaServed,
    availableLanguage: ['en'],
  }
}

export function faqSchema(faqs = []) {
  if (!faqs.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  }
}

export function articleSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    image: absoluteUrl(post.image || SITE.ogImage),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    inLanguage: 'en-IN',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(`/blog/${post.slug}`),
    },
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

/**
 * Person schema for a named individual.
 *
 * Only call this for a person who has explicitly approved the information
 * published about them. `worksFor` should reference the Organization @id.
 */
export function personSchema({ id, name, jobTitle, url, knowsAbout = [] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': id,
    name,
    jobTitle,
    url,
    worksFor: { '@id': `${SITE_URL}/#organization` },
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.country,
    },
    knowsAbout,
  }
}

export function breadcrumbSchema(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.to),
    })),
  }
}
