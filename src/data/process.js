/**
 * The five-stage working process shown on the homepage and on service pages.
 * Shared so the wording stays identical everywhere it appears.
 */

export const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Understand Your Idea',
    description:
      'We start by talking about your business, your customers and what you want the website to achieve. No brief templates — just a proper conversation about your goals.',
    icon: 'MessageCircle',
  },
  {
    step: 2,
    title: 'Plan & Design',
    description:
      'We map the pages, write the content outline and settle the visual direction before a line of code is written, so nothing gets built on the wrong assumption.',
    icon: 'PenTool',
  },
  {
    step: 3,
    title: 'Development',
    description:
      'We build the site as a clean, reusable React codebase — properly structured, responsive and fast, not a pile of one-off pages.',
    icon: 'CodeXml',
  },
  {
    step: 4,
    title: 'Testing & Quality Check',
    description:
      'Every build is checked across screen sizes, browsers and form flows, plus accessibility and load-speed checks, before it goes anywhere near production.',
    icon: 'ShieldCheck',
  },
  {
    step: 5,
    title: 'Launch & Support',
    description:
      'We deploy, verify everything on the live site and hand it over with documentation. Then we stay reachable for the fixes and questions that follow.',
    icon: 'Rocket',
  },
]

export const TESTING_CHECKLIST = [
  'Responsive checks from 320px to 1920px',
  'Cross-browser testing on current Chrome, Safari, Edge and Firefox',
  'Form submission, validation and error handling',
  'Keyboard navigation and focus visibility',
  'Lighthouse performance and accessibility review',
  'SEO metadata, canonical URLs and structured data validation',
]
