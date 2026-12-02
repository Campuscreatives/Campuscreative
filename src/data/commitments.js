/**
 * "Our Commitment" — the section that stands in for testimonials until real
 * customer quotes exist.
 *
 * CampusCreatives has not published customer testimonials yet, and fabricating
 * them would be dishonest. Rather than filling the space with invented names
 * and reviews, the homepage shows these commitments — which are things the
 * business can actually be held to.
 *
 * If genuine testimonials are added to `src/data/testimonials.js`, the
 * testimonial component takes over and this section steps aside automatically.
 */

export const COMMITMENTS = [
  {
    icon: 'FileCheck',
    title: 'A scope you can rely on',
    description:
      'Before work starts, we agree what is included, what is not and what it costs. No scope changes discovered halfway through — and no surprise invoices at the end.',
  },
  {
    icon: 'CodeXml',
    title: 'You own the code',
    description:
      'The source code, the content and the domain are yours. If you later want to work with a different developer, you can — nothing here is held hostage.',
  },
  {
    icon: 'Gauge',
    title: 'Speed as a requirement',
    description:
      'Fast load times are not an upgrade on our list. Every site ships optimised, lazy-loaded and split for performance, because a slow site quietly loses you business.',
  },
  {
    icon: 'LifeBuoy',
    title: 'Support after launch',
    description:
      'A website is not a deliverable you are left alone with. We stay reachable for questions, corrections and the small changes that come up after launch.',
  },
]

export const COMMITMENT_INTRO =
  'We would rather show you what we stand for than publish reviews we have not earned yet. These are the commitments we hold ourselves to on every project.'
