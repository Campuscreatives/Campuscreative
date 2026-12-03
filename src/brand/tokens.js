/**
 * CAMPUSCREATIVES: BRAND TOKENS
 * ===============================
 *
 * The JavaScript mirror of the CSS design tokens. Use these for inline SVG
 * fills, canvas work and any place a colour has to be a literal value.
 * For class-based styling, prefer the Tailwind utilities generated from
 * `src/index.css`.
 */

export const BRAND = {
  /** Primary: navy. The anchor of the identity. */
  navy: '#102C50',
  /** Secondary: blue. Carries the second half of the wordmark. */
  blue: '#245B91',
  /** Accent: used sparingly, for highlights and the accent rule. */
  accent: '#65A9DD',
  /** Light blue: tints, chips and soft fills. */
  light: '#DCEBFA',
  /** Background: the canvas the site sits on. */
  canvas: '#F5F8FC',
  /** Paper. */
  white: '#FFFFFF',
  /** Text. */
  ink: '#14243A',
  inkSoft: '#4D5F75',
}

/** Extended ramp, for interface work that needs more than the five core colours. */
export const BRAND_PALETTE = {
  navy950: '#08192E',
  navy900: '#102C50',
  navy800: '#163C68',
  navy700: '#1D4B7C',
  blue600: '#245B91',
  blue500: '#3E80B8',
  accent400: '#65A9DD',
  accent300: '#93C4E8',
  accent200: '#BBD8F0',
  light100: '#DCEBFA',
  light50: '#EFF6FD',
  canvas: '#F5F8FC',
  line: '#DEE7F0',
  ink: '#14243A',
  inkSoft: '#4D5F75',
  inkFaint: '#62748A',
  white: '#FFFFFF',
}

/**
 * Type system.
 *
 * Display / wordmark: Bricolage Grotesque, an editorial grotesque with real
 * character that still holds up at navigation size. Variable axes: opsz 12–96,
 * wght 600–800.
 *
 * Body / UI: Inter. Neutral, highly legible, and pairs without competing.
 */
export const TYPE = {
  display: {
    family: 'Bricolage Grotesque',
    stack: "'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif",
    weights: [600, 700, 800],
    tracking: '-0.03em',
    usage: 'Wordmark, headings, button labels',
  },
  body: {
    family: 'Inter',
    stack: "'Inter', ui-sans-serif, system-ui, sans-serif",
    weights: [400, 500, 600, 700],
    tracking: '0',
    usage: 'Body copy, form input, captions',
  },
  descriptor: {
    family: 'Inter',
    stack: "'Inter', ui-sans-serif, system-ui, sans-serif",
    weights: [500],
    tracking: '0.28em',
    usage: 'Stacked lockup descriptor, eyebrow labels',
  },
}

/** Google Fonts request used by the site (single combined request). */
export const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap'
