import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/cn.js'

/**
 * A small line chart that draws itself.
 *
 * The shape of the line is a sample series, not real reporting data. It is
 * used inside the floating dashboard cards, where the point is to show what
 * the interface looks like rather than to report anything.
 */

const LINE = 'M0 54 C 16 48, 24 34, 40 38 S 62 24, 80 28 S 104 14, 122 20 S 146 8, 166 13 S 186 5, 200 8'
const AREA = `${LINE} L200 70 L0 70 Z`

export default function MiniChart({ className, delay = 0.2 }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className={cn('relative', className)}>
      <svg
        viewBox="0 0 200 70"
        className="h-full w-full"
        preserveAspectRatio="none"
        role="img"
        aria-label="An illustrative line chart trending upwards"
      >
        <defs>
          <linearGradient id="cc-chart-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#65a9dd" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#65a9dd" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* The baseline the line sits on, so the chart reads as a chart */}
        <line
          x1="0"
          y1="69"
          x2="200"
          y2="69"
          stroke="rgb(255 255 255 / 0.12)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        <motion.path
          d={AREA}
          fill="url(#cc-chart-fill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: delay + 0.5 }}
        />

        <motion.path
          d={LINE}
          fill="none"
          stroke="#65a9dd"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay, ease: 'easeOut' }}
        />
      </svg>

      {/* The point the line finishes on. Drawn as HTML rather than SVG so it
          stays round when the chart is stretched. */}
      <motion.span
        aria-hidden="true"
        className="absolute top-0 right-0 h-2 w-2 -translate-y-[1px] translate-x-[1px] rounded-full bg-brand-300 shadow-[0_0_0_3px_rgb(147_196_232/0.18)]"
        initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: delay + 1.5 }}
      />
    </div>
  )
}
