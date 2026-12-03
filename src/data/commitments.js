/**
 * "Our Commitment", the section that stands in for testimonials.
 *
 * CampusCreatives has not published customer testimonials yet, and inventing
 * them would be dishonest. Rather than filling the space with fake names and
 * fake reviews, the homepage shows these commitments, which are things the
 * business can actually be held to.
 *
 * If genuine testimonials are added to `src/data/testimonials.js`, the
 * testimonial component takes over and this section steps aside on its own.
 */

export const COMMITMENTS = [
  {
    icon: 'FileCheck',
    title: 'You know the price before we start',
    description:
      'We agree what is included, what is not, and what it costs, before any work begins. If the scope changes because you change your mind, we tell you and agree a new price openly.',
  },
  {
    icon: 'CodeXml',
    title: 'You own the code',
    description:
      'The source code, the content and the domain are yours. There is no licence fee and no lock in, so you can work with another developer whenever you like.',
  },
  {
    icon: 'Gauge',
    title: 'Speed is included',
    description:
      'Fast load times are not something we sell separately. Every site is optimised, lazy loaded and split for performance, because a slow site quietly loses you business.',
  },
  {
    icon: 'LifeBuoy',
    title: 'We are still here afterwards',
    description:
      'A website is not something we hand over and forget. We stay contactable for questions, corrections and the small changes that always come up after launch.',
  },
]

export const COMMITMENT_INTRO =
  'We would rather show you what we stand for than publish reviews we have not earned yet. These are the things we hold ourselves to on every project.'
