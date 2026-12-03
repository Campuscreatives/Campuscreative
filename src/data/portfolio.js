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
  'Digital Solutions',
]

/** Real, completed client projects. */
export const projects = [
  {
    slug: 'subwikhas-hub',
    title: "Subwikha's Hub",
    tagline: 'Where Memories Become Gifts.',
    description:
      "A handmade gift studio in Coimbatore, Tamil Nadu. Subwikha's Hub sells personalised chocolate bouquets, resin art, photo frames, keychains and night lights, priced from ₹49 to ₹699 and delivered across India. CampusCreatives designed and built the storefront: the catalogue, the gift finder, the hamper builder and a secure Razorpay checkout.",
    category: 'E-commerce',
    tech: ['React', 'Vite', 'React Router', 'Framer Motion', 'Razorpay'],
    image: '/projects/subwikhas-hub/homepage.webp',
    url: 'https://subwikha.campuscreatives.in/',
    year: '2024',
    role: 'Design and Development',
    /**
     * Everything below was read off the live site rather than assumed.
     * The catalogue holds nineteen products across twelve categories, every
     * price shown is the price the customer actually pays, and the features
     * listed are the ones you can use on the site today.
     */
    highlights: [
      'A catalogue of nineteen handmade products across twelve categories, from ₹49 keychains to ₹699 chocolate bouquets',
      'Personalisation built into the product pages, so names, dates, photos, colours and messages are chosen per order',
      'A gift finder that asks three questions about the occasion, the person and the budget, then recommends a gift',
      'A hamper builder where two to four gifts are combined and the bundle is discounted automatically',
      'Occasion and budget filters, including gifts under ₹500 and under ₹1000',
      'Secure checkout through Razorpay, with delivery charges worked out from the PIN code before payment',
      'Order tracking, and a review request sent by email once a gift has been delivered',
      'Delivery across India, from two to seven business days of making before the courier takes it',
    ],
    features: [
      {
        title: 'A catalogue that sells, not just lists',
        description:
          'Every product page carries the price, the making time, what is included and how long it takes, so a customer can decide without needing to ask. Products with more than one size carry each price separately rather than a vague starting figure.',
      },
      {
        title: 'Personalisation the customer actually completes',
        description:
          'The customisation options are part of the product, not a note in the description. Name to engrave, ribbon colour, chocolate preference, bouquet size, the photo and the message are all captured against the order.',
      },
      {
        title: 'Two ways to find a gift',
        description:
          'The gift finder takes three quick questions and points at one gift. The hamper builder lets the customer assemble two to four gifts and takes a tenth off the bundle.',
      },
      {
        title: 'Delivery that is priced honestly',
        description:
          'The delivery charge is calculated from the customer’s PIN code and shown before they pay, with free collection from the studio for nearby customers. If a PIN code is not serviceable, the checkout says so rather than taking the money.',
      },
      {
        title: 'Made for a phone',
        description:
          'Most orders arrive on a phone, so the catalogue, the hamper builder and the checkout are all built to be used one-handed, with the ordering steps kept short.',
      },
    ],
    gallery: [
      {
        src: '/projects/subwikhas-hub/homepage.webp',
        caption: 'The homepage, with the catalogue, the studio story and the delivery promise in one scroll.',
      },
      {
        src: '/projects/subwikhas-hub/catalogue.webp',
        caption: 'The shop, filterable by category, by occasion and by budget.',
      },
      {
        src: '/projects/subwikhas-hub/product-detail.webp',
        caption: 'A product page, with the making time, what is included and the customisation options.',
      },
      {
        src: '/projects/subwikhas-hub/hamper-builder.webp',
        caption: 'The hamper builder. Pick two to four gifts and the bundle discount applies automatically.',
      },
      {
        src: '/projects/subwikhas-hub/checkout.webp',
        caption: 'Checkout, with the delivery charge worked out from the PIN code before payment.',
      },
      {
        src: '/projects/subwikhas-hub/gift-finder.webp',
        caption: 'The gift finder, which asks three questions and points at one gift.',
      },
      {
        src: '/projects/subwikhas-hub/mobile-homepage.webp',
        caption: 'The same storefront on a phone, which is where most orders are placed.',
      },
    ],
    facts: [
      { label: 'Live at', value: 'subwikha.campuscreatives.in' },
      { label: 'Built with', value: 'React, Vite, React Router, Framer Motion' },
      { label: 'Payments', value: 'Razorpay' },
      { label: 'Catalogue', value: '19 products, 12 categories' },
      { label: 'Price range', value: '₹49 to ₹699' },
      { label: 'Delivery', value: 'Across India' },
    ],
    pendingDetails: false,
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
