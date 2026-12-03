/**
 * The five-stage working process shown on the homepage.
 * Shared so the wording stays the same wherever it appears.
 */

export const PROCESS_STEPS = [
  {
    step: 1,
    title: 'We start with your business',
    description:
      'Before anything is designed, we talk about what you sell, who buys it and what you want the website or software to do for you. Everything after this comes from that conversation.',
    icon: 'MessageCircle',
  },
  {
    step: 2,
    title: 'We plan and design',
    description:
      'We agree the pages or modules, write the content outline and settle the look before a line of code is written. It is easier to change a plan than a finished product.',
    icon: 'PenTool',
  },
  {
    step: 3,
    title: 'We build',
    description:
      'We build it as a clean React project, with reusable components and a proper backend where the work needs one. You get code that is easy to read and easy to extend.',
    icon: 'CodeXml',
  },
  {
    step: 4,
    title: 'We test it properly',
    description:
      'Every build is checked on different screen sizes and browsers, with the forms, the speed and the accessibility all tested before it goes near production.',
    icon: 'ShieldCheck',
  },
  {
    step: 5,
    title: 'We launch and stay available',
    description:
      'We deploy it, check the live site and hand it over with documentation. Then we remain contactable for the fixes and questions that come up afterwards.',
    icon: 'Rocket',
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
