/**
 * The six-stage working process shown on the homepage.
 *
 * Each stage carries what actually happens and what you get at the end of it,
 * so the section reads as a plan rather than a slogan.
 */

export const PROCESS_STEPS = [
  {
    step: 1,
    key: 'discover',
    title: 'Discover',
    heading: 'We start with your business, not the design.',
    description:
      'Before anything is designed, we talk about what you sell, who buys it and what the website or software has to do for you. Everything after this comes from that conversation.',
    icon: 'MessageCircle',
    output: 'You get',
    items: [
      'A written brief in plain English',
      'A list of what the site has to do',
      'An honest view of the scope',
    ],
  },
  {
    step: 2,
    key: 'strategize',
    title: 'Strategize',
    heading: 'We agree the scope before anyone builds it.',
    description:
      'We settle the pages or modules, the data each one needs, anything that has to connect to a system you already run, the timeline and the price. It is easier to change a plan than a finished product.',
    icon: 'Compass',
    output: 'You get',
    items: [
      'A sitemap or module list',
      'A fixed price and timeline',
      'A list of what is out of scope',
    ],
  },
  {
    step: 3,
    key: 'design',
    title: 'Design',
    heading: 'We design it before we build it.',
    description:
      'We lay out the pages in your own colours and words, phone first, and change them while they are still cheap to change. Nothing gets built until the design reads correctly on a small screen.',
    icon: 'PenTool',
    output: 'You get',
    items: [
      'A design you have reviewed',
      'Copy written for your market',
      'A look that belongs to you, not a template',
    ],
  },
  {
    step: 4,
    key: 'develop',
    title: 'Develop',
    heading: 'We build it properly, in the open.',
    description:
      'We build it as a clean React project with reusable components, and a proper backend where the work needs one. You can follow the progress in the repository at any point.',
    icon: 'CodeXml',
    output: 'You get',
    items: [
      'A repository you own from day one',
      'Reusable, readable components',
      'A database model that makes sense',
    ],
  },
  {
    step: 5,
    key: 'launch',
    title: 'Launch',
    heading: 'We put it live and check it properly.',
    description:
      'Every build is checked on different screen sizes and browsers, with the forms, the speed and the accessibility all tested before it goes near production. Then we deploy, point the domain at it and watch it work.',
    icon: 'Rocket',
    output: 'You get',
    items: [
      'A live site and a working domain',
      'Analytics and search set up',
      'A handover with the documentation',
    ],
  },
  {
    step: 6,
    key: 'grow',
    title: 'Grow',
    heading: 'We stay contactable afterwards.',
    description:
      'Websites are not finished when they launch. We remain contactable for the fixes and questions that come up, and we will tell you honestly when something is better left alone.',
    icon: 'LifeBuoy',
    output: 'You get',
    items: [
      'A direct line to the developer',
      'Fixes and small changes',
      'Advice on what to improve next',
    ],
  },
]

export const TESTING_CHECKLIST = [
  'Checked from 320px up to 1920px',
  'Tested in Chrome, Safari, Edge and Firefox',
  'Form submissions, validation and error messages',
  'Keyboard navigation and visible focus states',
  'Lighthouse checks for performance and accessibility',
  'SEO metadata, canonical URLs and structured data',
]
