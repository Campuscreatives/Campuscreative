/**
 * CAMPUSCREATIVES: LOGO LOCKUPS
 * ==============================
 *
 * Three production lockups, all built from the same two ingredients: the CC
 * monogram and the wordmark. The identity stays consistent wherever it
 * appears.
 *
 *   LogoHorizontal  → navigation, headers, email signatures, wide placements
 *   LogoStacked    → posters, social posts, business cards, splash screens
 *   LogoMonogram   → favicon, app tile, avatar, watermark
 */

import { cn } from '../lib/cn.js'
import CCMark, { CCMarkTile } from './CCMark.jsx'
import Wordmark, { BrandDescriptor, AccentRule } from './Wordmark.jsx'

/** Primary horizontal lockup, with the mark to the left and the wordmark to the right. */
export function LogoHorizontal({
  className,
  tone = 'dark',
  markClassName,
  size = 'md',
  wordmarkClassName,
  ...rest
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)} {...rest}>
      <CCMark
        className={cn(
          'shrink-0',
          size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9',
          markClassName,
        )}
        strokeWidth={13}
      />
      <Wordmark tone={tone} size={size} className={wordmarkClassName} />
    </span>
  )
}

/**
 * Stacked lockup: mark, wordmark, descriptor and the accent rule.
 * Used for square and vertical placements.
 */
export function LogoStacked({
  className,
  tone = 'dark',
  showDescriptor = true,
  showRule = true,
  markSize = 'h-16 w-16',
  ...rest
}) {
  return (
    <span
      className={cn('inline-flex flex-col items-center gap-3 text-center', className)}
      {...rest}
    >
      <CCMark className={cn('shrink-0', markSize)} strokeWidth={13} />

      <Wordmark tone={tone} size="xl" />

      {showDescriptor ? <BrandDescriptor tone={tone} /> : null}

      {showRule ? <AccentRule tone={tone} width="w-24" className="mt-0.5" /> : null}
    </span>
  )
}

/**
 * The monogram in its container, used for the favicon, the Instagram profile
 * icon and the app tile.
 */
export function LogoMonogram({
  className,
  shape = 'squircle',
  background = '#102C50',
  foreground = '#FFFFFF',
  title = 'CampusCreatives',
  ...rest
}) {
  return (
    <CCMarkTile
      className={className}
      shape={shape}
      background={background}
      foreground={foreground}
      title={title}
      {...rest}
    />
  )
}

/** The wordmark on its own, used where the mark already appears nearby. */
export { Wordmark, BrandDescriptor, AccentRule }
export default LogoHorizontal
