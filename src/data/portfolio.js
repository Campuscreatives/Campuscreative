/**
 * Portfolio data.
 *
 * IMPORTANT - how to use this file
 * --------------------------------
 * `projects` holds real, completed work only. It is intentionally small until
 * more projects are confirmed.
 *
 * `demoProjects` holds design concepts created to show capability. Every one of
 * them is flagged `isDemo: true`, and the UI renders a visible "Demo concept"
 * badge on those cards plus a note on the page, so they can never be mistaken
 * for client work.
 *
 * To publish a real project, append an object to `projects`:
 *
 *   {
 *     slug: 'your-project-slug',
 *     title: 'Project Name',
 *     description: 'One or two sentences on what it is and what it does.',
 *     category: 'Website Development',   // must match a category below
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
  'Website Development',
  'E-commerce',
  'CRM',
  'HRM',
  'Custom Software',
  'SEO & Digital Services',
]

/** Real, completed client projects. */
export const projects = [
  {
    slug: 'subwikhas-hub',
    title: "Subwikha's Hub",
    description:
      "A business website for Subwikha's Hub, built with React and Vite and running on Vercel as a live subdomain of campuscreatives.in.",
    category: 'Website Development',
    tech: ['React', 'Vite'],
    image: null,
    url: 'https://subwikha.campuscreatives.in/',
    year: null,
    role: 'Design and Development',
    /**
     * The write-up for this project, the full description, the list of
     * features implemented and screenshots, is still being confirmed by the
     * owner. Until then the entry publishes only what has been verified, and
     * the detail page says so plainly rather than inventing detail.
     */
    highlights: [],
    pendingDetails: true,
    isDemo: false,
  },
]

/** Demonstration concepts, clearly labelled, never presented as client work. */
export const demoProjects = [
  {
    slug: 'demo-verdant-grocery',
    title: 'Verdant, an online grocery store',
    description:
      'A concept for an online grocery shop built around weekly produce boxes, a subscription model and a catalogue organised by season.',
    category: 'E-commerce',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    image: null,
    url: null,
    year: '2026',
    role: 'Concept design and development',
    highlights: [
      'Subscription boxes with a weekly catalogue',
      'A checkout that keeps the delivery slot visible',
      'Product structured data prepared for richer search results',
    ],
    isDemo: true,
  },
  {
    slug: 'demo-northbound-coffee',
    title: 'Northbound, a speciality coffee roaster',
    description:
      'A concept for a coffee roaster built around where each bean comes from, with a tasting guide and a subscription flow.',
    category: 'Website Development',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Motion'],
    image: null,
    url: null,
    year: '2026',
    role: 'Concept design and development',
    highlights: [
      'A layout that leads with the story of each origin',
      'A brew guide with recipe cards',
      'Reduced motion support and full keyboard navigation',
    ],
    isDemo: true,
  },
  {
    slug: 'demo-ember-and-ash',
    title: 'Ember and Ash, a restaurant website',
    description:
      'A concept for a wood fired restaurant with a searchable menu, table booking and location details built for phones.',
    category: 'Website Development',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: null,
    url: null,
    year: '2026',
    role: 'Concept design and development',
    highlights: [
      'A searchable menu with live prices',
      'A booking form taking date, time and party size',
      'Restaurant, menu and address structured data for local search',
    ],
    isDemo: true,
  },
  {
    slug: 'demo-atlas-freight',
    title: 'Atlas Freight, a logistics portal',
    description:
      'A concept for a logistics company: a public site paired with a customer portal for tracking shipments and requesting documents.',
    category: 'Custom Software',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    image: null,
    url: null,
    year: '2026',
    role: 'Concept design and development',
    highlights: [
      'Separate access for customers and internal staff',
      'A shipment timeline keeping the full history',
      'Server side validation on every endpoint',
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
