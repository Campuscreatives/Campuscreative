/**
 * Portfolio data.
 *
 * IMPORTANT — how to use this file
 * -------------------------------
 * `projects` holds real, completed work only. It is intentionally empty
 * until you add your actual projects.
 *
 * `demoProjects` holds design concepts created to demonstrate capability.
 * Every one of them is flagged `isDemo: true`, and the UI renders a visible
 * "Demo concept" badge on those cards plus a banner on the page, so they can
 * never be mistaken for client work.
 *
 * To publish a real project, append an object to `projects`:
 *
 *   {
 *     slug: 'your-project-slug',
 *     title: 'Project Name',
 *     description: 'One or two sentences on what it is and what it does.',
 *     category: 'Business Website',      // must match a category below
 *     tech: ['React', 'Node.js', 'MongoDB'],
 *     image: '/projects/your-project-slug.jpg',  // 1200x800 recommended
 *     url: 'https://example.com',        // live site
 *     year: '2026',
 *     role: 'Design & Development',
 *     highlights: ['What it does', 'What it solved'],
 *     pendingDetails: false,             // true while details await confirmation
 *     isDemo: false,
 *   }
 *
 * If `image` is omitted, a branded placeholder tile is rendered instead, so
 * a missing screenshot never produces a broken image on the page.
 */

export const PORTFOLIO_CATEGORIES = [
  'Business Website',
  'E-commerce',
  'Portfolio',
  'Landing Page',
  'Restaurant',
  'Redesign',
  'SEO',
  'Domain & Hosting',
  'Web Application',
]

/** Real, completed client projects. */
export const projects = [
  {
    slug: 'subwikhas-hub',
    title: "Subwikha's Hub",
    description:
      "A business website for Subwikha's Hub, built with React and Vite and deployed on Vercel as a live subdomain of campuscreatives.in.",
    category: 'Business Website',
    tech: ['React', 'Vite'],
    image: null,
    url: 'https://subwikha.campuscreatives.in/',
    year: null,
    role: 'Design & Development',
    /**
     * The write-up for this project — the full description, the list of
     * features implemented and screenshots — is still being confirmed by the
     * owner. Until then the entry publishes only what has been verified, and
     * the detail page says so plainly rather than inventing detail.
     */
    highlights: [],
    pendingDetails: true,
    isDemo: false,
  },
]

/** Demonstration concepts — clearly labelled, never presented as client work. */
export const demoProjects = [
  {
    slug: 'demo-verdant-grocery',
    title: 'Verdant — Organic Grocery Store',
    description:
      'A concept for an online grocery store built around weekly produce boxes, subscription delivery and a produce catalogue organised by seasonality.',
    category: 'E-commerce',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    image: null,
    url: null,
    year: '2026',
    role: 'Concept design & development',
    highlights: [
      'Subscription-based product catalogue with weekly box builder',
      'Sticky cart with delivery-slot selection',
      'Product structured data prepared for rich search results',
    ],
    isDemo: true,
  },
  {
    slug: 'demo-northbound-coffee',
    title: 'Northbound — Specialty Coffee',
    description:
      'A concept for a speciality coffee roaster focused on origin storytelling, with a subscription flow and a tasting-note driven product page.',
    category: 'Business Website',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Motion'],
    image: null,
    url: null,
    year: '2026',
    role: 'Concept design & development',
    highlights: [
      'Origin-led storytelling layout built for visual browsing',
      'Brew-guide content section with recipe cards',
      'Reduced-motion support and keyboard-accessible navigation',
    ],
    isDemo: true,
  },
  {
    slug: 'demo-ember-and-ash',
    title: 'Ember & Ash — Restaurant Website',
    description:
      'A concept for a wood-fired restaurant, with a searchable menu, table booking and location details designed for phone-first use.',
    category: 'Restaurant',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: null,
    url: null,
    year: '2026',
    role: 'Concept design & development',
    highlights: [
      'Searchable, category-based digital menu with live prices',
      'Table reservation form with date, time and party size',
      'Restaurant, menu and address structured data for local search',
    ],
    isDemo: true,
  },
  {
    slug: 'demo-atlas-freight',
    title: 'Atlas Freight — Logistics Portal',
    description:
      'A concept for a logistics company: a public marketing site paired with a customer portal for shipment tracking and document requests.',
    category: 'Web Application',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    image: null,
    url: null,
    year: '2026',
    role: 'Concept design & development',
    highlights: [
      'Role-based access for customers and internal staff',
      'Shipment timeline with status history and document uploads',
      'Server-side validation on every mutating endpoint',
    ],
    isDemo: true,
  },
]

/** Every project, real work first. */
export const allProjects = [...projects, ...demoProjects]

export function getProjectBySlug(slug) {
  return allProjects.find((project) => project.slug === slug) ?? null
}

export function getProjectCategories() {
  const used = new Set(allProjects.map((project) => project.category))
  return PORTFOLIO_CATEGORIES.filter((category) => used.has(category))
}
