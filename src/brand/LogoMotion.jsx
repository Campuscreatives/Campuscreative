/**
 * CAMPUSCREATIVES — MOTION IDENTITY
 * ==================================
 *
 * Three versions, built on the same choreography so they feel like one
 * system at different lengths.
 *
 * 1. LogoReveal — the full 3.4s brand reveal.
 *      a. The large C draws itself into being.
 *      b. The small C travels in from below-right and locks onto the joint.
 *      c. The wordmark reveals through kinetic typography.
 *      d. The accent rule draws across.
 *      e. The whole lockup settles.
 *
 * 2. LogoIntro — a 1.4s cut for social avatars and reels.
 *
 * 3. LogoLoop — a slow, continuous loop for the website.
 *
 * Every version degrades to a static lockup when the visitor has
 * `prefers-reduced-motion: reduce` set, and the static markup is what the
 * server renders first, so the logo is never missing.
 *
 * Note: each animated element uses explicit `initial` / `animate` props with
 * its own delay rather than variant propagation. That keeps the timings
 * readable and removes any dependency on a parent `variants` object.
 */

import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../lib/cn.js'
import { LOGO_ASSETS, LOGO_SOURCE } from '../config/site.js'
import { CC_ARC_LARGE, CC_ARC_SMALL, CC_VIEWBOX } from './CCMark.jsx'
import Wordmark from './Wordmark.jsx'

const EASE_OUT = [0.16, 1, 0.3, 1]
const EASE_SOFT = [0.22, 1, 0.36, 1]

/** A word that rises out of a clipping mask — the kinetic typography unit. */
function KineticWord({ children, delay, className }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        className={cn('inline-block', className)}
        initial={{ y: '112%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay, ease: EASE_OUT }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/** The full mark as one path, for static fallbacks. */
function StaticMark({ className }) {
  return (
    <svg viewBox={CC_VIEWBOX} fill="none" className={className} aria-hidden="true">
      <path
        d={`${CC_ARC_LARGE} ${CC_ARC_SMALL}`}
        stroke="currentColor"
        strokeWidth={13}
        strokeLinecap="round"
      />
    </svg>
  )
}

/* -------------------------------------------------------------------------- */
/* 1. Full brand reveal                                                        */
/* -------------------------------------------------------------------------- */

export function LogoReveal({ className, tone = 'dark', size = 'md', showRule = true }) {
  const reduceMotion = useReducedMotion()

  const markSize = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-14 w-14' : 'h-11 w-11'
  const shell = tone === 'light' ? 'text-white' : 'text-brand-900'
  const accent = tone === 'light' ? 'text-brand-300' : 'text-brand-600'

  if (reduceMotion) {
    return (
      <span className={cn('inline-flex items-center gap-3', className)}>
        <StaticMark className={markSize} />
        <Wordmark tone={tone} size={size} />
      </span>
    )
  }

  return (
    <motion.span
      className={cn('inline-flex flex-col items-start gap-2', className)}
      initial={{ scale: 0.985 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.7, delay: 2.3, ease: EASE_OUT }}
    >
      <span className="inline-flex items-center gap-3">
        <svg viewBox={CC_VIEWBOX} fill="none" className={markSize} aria-hidden="true">
          {/* The large C draws itself in. */}
          <motion.path
            d={CC_ARC_LARGE}
            stroke="currentColor"
            strokeWidth={13}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.1, ease: EASE_SOFT }}
          />

          {/* The small C travels in from below-right and locks onto the joint. */}
          <motion.path
            d={CC_ARC_SMALL}
            stroke="currentColor"
            strokeWidth={13}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.62, ease: EASE_SOFT }}
          />
        </svg>

        <span className="flex items-baseline overflow-hidden">
          <KineticWord delay={1.15} className={shell}>
            Campus
          </KineticWord>
          <KineticWord delay={1.32} className={accent}>
            Creatives
          </KineticWord>
        </span>
      </span>

      {showRule ? (
        <span className="block h-[3px] w-24 overflow-hidden rounded-full bg-brand-100">
          <motion.span
            className={
              tone === 'light'
                ? 'block h-full w-full origin-left bg-linear-to-r from-brand-300 via-brand-400 to-transparent'
                : 'block h-full w-full origin-left bg-linear-to-r from-brand-900 via-brand-600 to-brand-400'
            }
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 2.15, ease: EASE_OUT }}
          />
        </span>
      ) : null}
    </motion.span>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. Short social intro — 1.4s                                               */
/* -------------------------------------------------------------------------- */

export function LogoIntro({ className, tone = 'dark', markSize = 'h-10 w-10' }) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return (
      <span className={cn('inline-flex items-center gap-2.5', className)}>
        <StaticMark className={markSize} />
        <Wordmark tone={tone} size="sm" />
      </span>
    )
  }

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg viewBox={CC_VIEWBOX} fill="none" className={markSize} aria-hidden="true">
        <motion.path
          d={CC_ARC_LARGE}
          stroke="currentColor"
          strokeWidth={13}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: EASE_SOFT }}
        />
        <motion.path
          d={CC_ARC_SMALL}
          stroke="currentColor"
          strokeWidth={13}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.55, delay: 0.3, ease: EASE_SOFT }}
        />
      </svg>

      <span className="flex items-baseline overflow-hidden">
        <KineticWord delay={0.55} className={tone === 'light' ? 'text-white' : 'text-brand-900'}>
          Campus
        </KineticWord>
        <KineticWord delay={0.68} className={tone === 'light' ? 'text-brand-300' : 'text-brand-600'}>
          Creatives
        </KineticWord>
      </span>
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. Small looping mark — for the website                                     */
/* -------------------------------------------------------------------------- */

export function LogoLoop({ className, markSize = 'h-8 w-8', tone = 'dark' }) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <StaticMark className={cn(markSize, className)} />
  }

  return (
    <svg
      viewBox={CC_VIEWBOX}
      fill="none"
      className={cn(markSize, className)}
      aria-hidden="true"
      style={{ color: tone === 'light' ? '#FFFFFF' : undefined }}
    >
      <motion.path
        d={CC_ARC_LARGE}
        stroke="currentColor"
        strokeWidth={13}
        strokeLinecap="round"
        animate={{ rotate: [-1.4, 1.4, -1.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '50.85px', originY: '50.85px' }}
      />
      <motion.path
        d={CC_ARC_SMALL}
        stroke="currentColor"
        strokeWidth={13}
        strokeLinecap="round"
        animate={{ rotate: [1.8, -1.8, 1.8] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '50.85px', originY: '50.85px' }}
      />
    </svg>
  )
}

/* -------------------------------------------------------------------------- */
/* Website loading animation                                                    */
/* -------------------------------------------------------------------------- */

/**
 * The site loading animation — the mark draws itself in, then the accent rule
 * breathes beneath it. Used as the fallback while a route chunk loads.
 */
export function LogoLoader({ className, markSize = 'h-14 w-14', tone = 'dark' }) {
  const reduceMotion = useReducedMotion()

  // The badge is raster artwork, so it cannot be drawn on with a stroke.
  // Instead its entrance is animated — the original artwork is preserved
  // exactly, and only the arrival is animated.
  if (LOGO_SOURCE === 'badge') {
    return (
      <span className={cn('inline-flex flex-col items-center gap-3', className)}>
        <motion.span
          className="grid h-20 w-20 place-items-center overflow-hidden rounded-[26%] bg-brand-900 p-2"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <img
            src={LOGO_ASSETS.badge.monogram}
            alt="CampusCreatives"
            width="64"
            height="64"
            className="h-full w-full object-contain"
          />
        </motion.span>
        <span className="sr-only">Loading…</span>
      </span>
    )
  }

  if (reduceMotion) {
    return (
      <span className={cn('inline-flex flex-col items-center gap-3', className)}>
        <StaticMark className={markSize} />
        <span className="sr-only">Loading…</span>
      </span>
    )
  }

  return (
    <span className={cn('inline-flex flex-col items-center gap-3', className)}>
      <svg viewBox={CC_VIEWBOX} fill="none" className={markSize} aria-hidden="true">
        <motion.path
          d={CC_ARC_LARGE}
          stroke="currentColor"
          strokeWidth={13}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: EASE_SOFT }}
        />
        <motion.path
          d={CC_ARC_SMALL}
          stroke="currentColor"
          strokeWidth={13}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.38, ease: EASE_SOFT }}
        />
      </svg>

      <span className="block h-[3px] w-16 overflow-hidden rounded-full bg-brand-100">
        <motion.span
          className={
            tone === 'light'
              ? 'block h-full w-full origin-left bg-linear-to-r from-brand-300 via-brand-400 to-transparent'
              : 'block h-full w-full origin-left bg-linear-to-r from-brand-900 via-brand-600 to-brand-400'
          }
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1, 0.35] }}
          transition={{ duration: 1.6, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>

      <span className="sr-only">Loading…</span>
    </span>
  )
}

export default LogoReveal
