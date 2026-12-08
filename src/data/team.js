/**
 * Team member profiles.
 *
 * `showOnSite: true` — rendered in the About page team section.
 * `showOnSite: false` — component is prepared but not rendered until
 *   written consent from the individual is received.
 *
 * Do not set Preethi's showOnSite to true without her explicit written
 * approval of the name, role, expertise list, and any external links.
 */

export const TEAM = [
  {
    id: 'hemalekha',
    showOnSite: true,
    name: 'Hemalekha',
    role: 'Web Developer & Digital Solutions Specialist',
    intro:
      'Hemalekha is the founder of CampusCreatives and the developer behind our website and software projects. She builds websites, e-commerce stores, custom web applications and business software using the MERN Stack, working with clients across India and internationally.',
    expertise: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'MERN Stack',
      'Website Development',
      'E-commerce',
      'Custom Web Applications',
      'CRM & HRM Development',
      'AI Integration',
    ],
    portfolioLabel: 'View our work',
    portfolioHref: '/portfolio',
    portfolioExternal: false,
  },
  {
    id: 'preethi',
    showOnSite: false,
    name: 'Preethi',
    role: 'SEO Specialist & Content Strategist',
    intro:
      'Preethi is an on-page SEO specialist and content writer based in Coimbatore. She helps businesses improve their search visibility through keyword research, on-page optimisation, content strategy, and optimisation for AI search tools including AEO and GEO.',
    expertise: [
      'On-Page SEO',
      'Keyword Research',
      'SEO Content Writing',
      'Content Optimisation',
      'AEO',
      'GEO',
      'SEO Audits',
      'Screaming Frog',
      'Ahrefs',
      'Google Search Console',
      'Rank Math SEO',
    ],
    portfolioLabel: "View Preethi's portfolio",
    portfolioHref: 'https://preethy.campuscreatives.in/',
    portfolioExternal: true,
  },
]
