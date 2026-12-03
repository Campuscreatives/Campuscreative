/**
 * The stack.
 *
 * The tools we actually build with, grouped by the part of the system they
 * belong to. Each one carries a colour, used for the tile glow on hover.
 *
 * These are drawn marks rather than the official logos, so they sit together
 * as one set instead of nine different vendors' artwork.
 */

export const TECH_STACK = [
  {
    layer: 'Interface',
    summary: 'What the visitor sees and touches.',
    items: [
      {
        id: 'react',
        name: 'React.js',
        role: 'Components, pages and state',
        colour: '#61dafb',
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        role: 'Typed code, fewer surprises',
        colour: '#4b8fd6',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        role: 'The language under it all',
        colour: '#e6c84f',
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        role: 'The design system in code',
        colour: '#5ecfd6',
      },
    ],
  },
  {
    layer: 'Server',
    summary: 'Where the work actually happens.',
    items: [
      {
        id: 'node',
        name: 'Node.js',
        role: 'APIs and background jobs',
        colour: '#5fa04e',
      },
      {
        id: 'express',
        name: 'Express.js',
        role: 'Routing and middleware',
        colour: '#8a8f98',
      },
      {
        id: 'mongodb',
        name: 'MongoDB',
        role: 'Documents, users and orders',
        colour: '#4aa54a',
      },
    ],
  },
  {
    layer: 'Tooling',
    summary: 'How it is built, versioned and shipped.',
    items: [
      {
        id: 'git',
        name: 'Git',
        role: 'Every change tracked',
        colour: '#e8734a',
      },
      {
        id: 'docker',
        name: 'Docker',
        role: 'The same build everywhere',
        colour: '#3b9ecb',
      },
    ],
  },
]
