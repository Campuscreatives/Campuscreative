/**
 * CAMPUSCREATIVES — WORDMARK
 * ===========================
 *
 * Set in Bricolage Grotesque (variable, opsz 12–96 / wght 600–800) — an
 * editorial grotesque with enough character to carry a studio identity but
 * built for screen legibility at navigation size.
 *
 * Tracking is tightened to -0.03em, which is what turns two ordinary words
 * into a single tight lockup rather than two separate words.
 *
 * The colour split is not decoration: "Campus" carries the primary navy and
 * "Creatives" the secondary blue, so the two halves of the name read as one
 * continuous thought with a shift in weight of colour at the join.
 */

import { cn } from '../lib/cn.js'

const TONES = {
  /** On light backgrounds */
  dark: {
    shell: 'text-brand-900',
    accent: 'text-brand-600',
  },
  /** On dark backgrounds */
  light: {
    shell: 'text-white',
    accent: 'text-brand-300',
  },
  /** Single-colour printing */
  mono: {
    shell: 'text-current',
    accent: 'text-current',
  },
}

export default function Wordmark({
  className,
  tone = 'dark',
  size = 'md',
  as: Tag = 'span',
  ...rest
}) {
  const colors = TONES[tone] ?? TONES.dark

  const sizes = {
    sm: 'text-[1.0625rem]',
    md: 'text-[1.375rem]',
    lg: 'text-[1.75rem]',
    xl: 'text-[2.25rem]',
  }

  return (
    <Tag
      className={cn(
        'font-display font-extrabold tracking-[-0.03em] leading-none',
        colors.shell,
        sizes[size] ?? sizes.md,
        className,
      )}
      {...rest}
    >
      Campus
      <span className={colors.accent}>Creatives</span>
    </Tag>
  )
}

/**
 * Also exported by name, so `import { Wordmark }` and
 * `import Wordmark from` both work. Several modules import this component,
 * and a mismatch between the two styles is a runtime error in ESM, not a
 * build error — so both are supported deliberately.
 */
export { Wordmark }

/**
 * The supporting descriptor used in the stacked lockup and on business
 * cards. Set small, wide-tracked and uppercase so it sits as a quiet second
 * tier rather than competing with the name.
 */
export function BrandDescriptor({ className, tone = 'dark', children = 'Website Development & Digital Services' }) {
  return (
    <span
      className={cn(
        'font-sans font-medium uppercase',
        'text-[0.5625rem] tracking-[0.28em]',
        tone === 'light' ? 'text-brand-200/75' : 'text-ink-faint',
        className,
      )}
    >
      {children}
    </span>
  )
}

/**
 * The accent rule — a short gradient bar that anchors the lockup and is the
 * element that draws across in the logo animation.
 */
export function AccentRule({ className, tone = 'dark', width = 'w-16' }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'block h-[3px] rounded-full',
        width,
        tone === 'light'
          ? 'bg-linear-to-r from-brand-300 via-brand-400 to-transparent'
          : 'bg-linear-to-r from-brand-900 via-brand-600 to-brand-400',
        className,
      )}
    />
  )
}
