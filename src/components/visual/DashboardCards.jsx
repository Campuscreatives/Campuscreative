import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/cn.js'
import MiniChart from './MiniChart.jsx'

/**
 * The floating dashboard cards.
 *
 * These sit around the hero mockups and show what a working interface looks
 * like. Every number in them is illustrative sample data, so each card carries
 * a visible "Sample" marker. None of it is CampusCreatives reporting.
 *
 * The card shell is shared: a dark glass panel with a hairline border, a title
 * row and a marker.
 */

/** The shared shell: dark glass, a hairline border and a deep shadow. */
function CardShell({ title, marker = 'Sample', className, children }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[12px] border border-white/12 bg-night/95 shadow-device-deep backdrop-blur-md',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
        <span className="font-display text-[0.6875rem] font-semibold text-white/90">{title}</span>
        {marker ? (
          <span className="shrink-0 rounded-full bg-white/10 px-2 py-[2px] font-display text-[0.5rem] font-semibold tracking-[0.08em] text-white/55 uppercase">
            {marker}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  )
}

/**
 * The pipeline card.
 *
 * Three counts across the top, then the work itself with a status colour
 * against each row. The row names are kinds of project rather than client
 * names, because there are no clients to attribute here.
 */
const PIPELINE = {
  counts: [
    { label: 'New', value: '04', tone: 'text-brand-300' },
    { label: 'In progress', value: '06', tone: 'text-[#e8c07a]' },
    { label: 'Completed', value: '12', tone: 'text-[#7fd1ab]' },
  ],
  rows: [
    { name: 'Storefront', status: 'New', tone: 'bg-brand-300' },
    { name: 'CRM rollout', status: 'New', tone: 'bg-brand-300' },
    { name: 'Catalogue', status: 'Active', tone: 'bg-[#e8c07a]' },
    { name: 'Brand site', status: 'Done', tone: 'bg-[#7fd1ab]' },
  ],
}

export function PipelineCard({ className }) {
  return (
    <CardShell title="Pipeline" className={className}>
      <div className="grid grid-cols-3 gap-2 px-3 pt-2.5">
        {PIPELINE.counts.map((count) => (
          <div key={count.label}>
            <p
              className={cn(
                'font-display text-[1.05rem] leading-none font-bold',
                count.tone,
              )}
            >
              {count.value}
            </p>
            <p className="mt-1.5 text-[0.55rem] leading-tight text-white/50">{count.label}</p>
          </div>
        ))}
      </div>

      <ul className="mt-2.5 border-t border-white/8">
        {PIPELINE.rows.map((row) => (
          <li
            key={row.name}
            className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-[7px] last:border-b-0"
          >
            <span
              className={cn('h-1.5 w-1.5 shrink-0 rounded-full', row.tone)}
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1 truncate text-[0.6rem] text-white/80">{row.name}</span>
            <span className="shrink-0 text-[0.5rem] text-white/40">{row.status}</span>
          </li>
        ))}
      </ul>
    </CardShell>
  )
}

/**
 * The performance card.
 *
 * Three figures and a chart that draws itself. All sample data.
 */
export function PerformanceCard({ className }) {
  const stats = [
    { label: 'Website visits', value: '12.4k' },
    { label: 'Enquiries', value: '318' },
    { label: 'Conversion', value: '2.6%' },
  ]

  return (
    <CardShell title="Performance" className={className}>
      <div className="grid grid-cols-3 gap-2 px-3 pt-2.5">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-display text-[0.95rem] leading-none font-bold text-white">
              {stat.value}
            </p>
            <p className="mt-1.5 text-[0.55rem] leading-tight text-white/50">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-2 h-[52px] px-3">
        <MiniChart className="h-full w-full" />
      </div>

      <p className="border-t border-white/8 px-3 py-2 text-[0.55rem] text-white/45">
        Enquiries by week, on a sample dataset
      </p>
    </CardShell>
  )
}

/**
 * The project preview card.
 *
 * The same project shown on a desktop and a phone, with its name and what it
 * is. This one is not sample data: it is the live site we built.
 */
export function PreviewCard({ className, title, category, screenshot, mobile }) {
  const reduceMotion = useReducedMotion()

  return (
    <div
      className={cn(
        'overflow-hidden rounded-[12px] border border-white/12 bg-night/95 shadow-device-deep backdrop-blur-md',
        className,
      )}
    >
      <div className="flex items-end gap-2.5 px-3 pt-3">
        {/* Desktop preview */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="w-[62%] shrink-0"
        >
          <div className="overflow-hidden rounded-[5px] border border-white/15 bg-night">
            <div className="flex items-center gap-1 border-b border-white/10 px-1.5 py-1">
              <span className="h-1 w-1 rounded-full bg-white/25" />
              <span className="h-1 w-1 rounded-full bg-white/25" />
              <span className="h-1 w-1 rounded-full bg-white/25" />
            </div>
            <div className="aspect-[16/11] overflow-hidden bg-white/5">
              <img
                src={screenshot}
                alt={`The ${title} website on a desktop screen`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>

        {/* Mobile preview */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.62 }}
          className="w-[22%] shrink-0"
        >
          <div className="overflow-hidden rounded-[5px] border border-white/15 bg-night p-[2px]">
            <div className="aspect-[9/17] overflow-hidden rounded-[3px] bg-white/5">
              <img
                src={mobile}
                alt={`The ${title} website on a phone screen`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Name and category */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.74 }}
        className="px-3 pt-2 pb-2.5"
      >
        <p className="font-display text-[0.7rem] leading-tight font-semibold text-white/90">
          {title}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-[0.55rem] leading-tight text-brand-300/80">
          {category}
          <span className="h-0.5 w-0.5 rounded-full bg-white/30" aria-hidden="true" />
          <span className="text-white/45">Live site</span>
        </p>
      </motion.div>
    </div>
  )
}
