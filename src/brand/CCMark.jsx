/**
 * CAMPUSCREATIVES: CC MONOGRAM
 * =============================
 *
 * Concept: "The Linked Crescents".
 *
 * The mark is ONE continuous stroke that resolves into two connected C forms.
 * A large C sweeps in from the upper right, opens to the right, and travels
 * counter-clockwise around the top, left and bottom before arriving at the
 * optical centre. From that joint point the stroke continues into a smaller
 * C that opens the opposite way, travelling over its top, down its right
 * side and around to a free, open tail at the lower left.
 *
 * Because both arcs share the exact same coordinate at the joint, the two
 * C forms read as a single ribbon that hands over from one curve to the next:
 * a chain link, a URL path, and a creative partner in one gesture.
 *
 * Geometry (viewBox 0 0 100 100):
 *   Arc 1: centre (36, 36), radius 21, gap centred on +x (90° opening)
 *   Arc 2: centre (62, 62), radius 15.77, gap centred on -x
 *   Joint: (50.85, 50.85), shared by both arcs
 *
 * The stroke is left open at both free ends, which is what gives the mark
 * its sense of motion and keeps it legible at 16px.
 */

import { cn } from '../lib/cn.js'

/** The large C, which sweeps counter-clockwise and lands on the joint. */
export const CC_ARC_LARGE = 'M 50.85 21.15 A 21 21 0 1 0 50.85 50.85'

/** The small C, which leaves the joint and travels clockwise to a free tail. */
export const CC_ARC_SMALL = 'M 50.85 50.85 A 15.77 15.77 0 1 1 52.96 74.92'

/** Both arcs as a single continuous path. */
export const CC_PATH = `${CC_ARC_LARGE} ${CC_ARC_SMALL}`

/** Bounding box of the artwork including stroke: 8.5 → 84.3 on both axes. */
export const CC_VIEWBOX = '0 0 100 100'

/**
 * The bare mark. Inherits colour from `currentColor`, so a single component
 * covers the light, dark, monochrome and single-colour versions.
 */
export default function CCMark({
  className,
  strokeWidth = 13,
  title,
  decorative = true,
  ...props
}) {
  return (
    <svg
      viewBox={CC_VIEWBOX}
      fill="none"
      className={cn('block', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : decorative ? 'true' : undefined}
      focusable="false"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path
        d={CC_PATH}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * The mark inside a container, used for the favicon, the Instagram profile
 * icon and the app tile. `shape` controls the container.
 */
export function CCMarkTile({
  className,
  shape = 'squircle',
  background = '#102C50',
  foreground = '#FFFFFF',
  strokeWidth = 13,
  title = 'CampusCreatives',
  ...props
}) {
  const radius = shape === 'circle' ? 'rounded-full' : 'rounded-[22%]'

  return (
    <svg
      viewBox={CC_VIEWBOX}
      className={cn('block', className)}
      role="img"
      aria-label={title}
      focusable="false"
      {...props}
    >
      <title>{title}</title>
      <rect width="100" height="100" fill={background} rx={shape === 'circle' ? 50 : 22} />
      {/* The mark is scaled to 86% and re-centred so it stays inside the
          inscribed circle, since Instagram crops to a circle. */}
      <g transform="translate(10.1 10.1) scale(0.86)">
        <path
          d={CC_PATH}
          stroke={foreground}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}
