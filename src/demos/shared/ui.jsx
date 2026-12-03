import { cn } from '../../lib/cn.js'
import { initials } from './format.js'

/**
 * Interface primitives shared by the CRM and HRM demos.
 *
 * These are deliberately small and unopinionated: a panel, a stat card, a
 * status pill, a form control. Every demo builds its own layout out of them,
 * so the two products feel related without looking like the same application.
 */

/** A white content panel with a titled header. The basic unit of a dashboard. */
export function Panel({ title, subtitle, action, className, bodyClassName, children }) {
  return (
    <section
      className={cn(
        'rounded-2xl border border-line bg-white shadow-soft',
        className,
      )}
    >
      {title || action ? (
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft px-5 py-4">
          <div className="min-w-0">
            {title ? (
              <h3 className="font-display text-[0.9375rem] font-bold text-ink">{title}</h3>
            ) : null}
            {subtitle ? (
              <p className="mt-1 text-xs leading-relaxed text-ink-faint">{subtitle}</p>
            ) : null}
          </div>
          {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
        </header>
      ) : null}
      <div className={cn('p-5', bodyClassName)}>{children}</div>
    </section>
  )
}

const TONES = {
  brand: 'bg-brand-50 text-brand-700 ring-brand-100',
  blue: 'bg-[#245B91]/10 text-[#245B91] ring-[#245B91]/15',
  success: 'bg-[#12704F]/10 text-[#12704F] ring-[#12704F]/15',
  warning: 'bg-[#A35C00]/10 text-[#A35C00] ring-[#A35C00]/15',
  danger: 'bg-[#B42318]/10 text-[#B42318] ring-[#B42318]/15',
  neutral: 'bg-slate-100 text-ink-soft ring-slate-200',
  outline: 'bg-white text-ink-soft ring-line',
}

/** A small coloured label, used for statuses, stages and source tags. */
export function StatusPill({ tone = 'neutral', children, className, dot = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold whitespace-nowrap ring-1 ring-inset',
        TONES[tone] ?? TONES.neutral,
        className,
      )}
    >
      {dot ? (
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" aria-hidden="true" />
      ) : null}
      {children}
    </span>
  )
}

const AVATAR_TONES = [
  'bg-brand-900 text-white',
  'bg-brand-600 text-white',
  'bg-brand-400 text-brand-950',
  'bg-brand-200 text-brand-900',
  'bg-[#12704F] text-white',
  'bg-[#A35C00] text-white',
]

/** Initials avatar. The tone is derived from the name so it stays stable. */
export function Avatar({ name = '', size = 'md', className }) {
  const tone = AVATAR_TONES[
    Array.from(String(name)).reduce((acc, char) => acc + char.charCodeAt(0), 0) %
      AVATAR_TONES.length
  ]

  const sizes = {
    xs: 'h-6 w-6 text-[0.5625rem]',
    sm: 'h-8 w-8 text-[0.6875rem]',
    md: 'h-10 w-10 text-xs',
    lg: 'h-14 w-14 text-sm',
  }

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold tracking-tight',
        tone,
        sizes[size] ?? sizes.md,
        className,
      )}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  )
}

/**
 * A headline figure with an optional trend.
 *
 * `delta` is a percentage change; it is coloured by direction, not by taste.
 */
export function StatCard({ label, value, delta, deltaLabel, hint, icon, spark, tone = 'brand', className }) {
  const positive = Number(delta) >= 0
  const iconTone = {
    brand: 'bg-brand-50 text-brand-700',
    blue: 'bg-[#245B91]/10 text-[#245B91]',
    success: 'bg-[#12704F]/10 text-[#12704F]',
    warning: 'bg-[#A35C00]/10 text-[#A35C00]',
    danger: 'bg-[#B42318]/10 text-[#B42318]',
  }

  return (
    <div
      className={cn(
        'rounded-2xl border border-line bg-white p-5 shadow-soft transition-shadow duration-300 hover:shadow-lift',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[0.8125rem] font-medium text-ink-faint">{label}</p>
        {icon ? (
          <span
            className={cn(
              'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
              iconTone[tone] ?? iconTone.brand,
            )}
            aria-hidden="true"
          >
            {icon}
          </span>
        ) : null}
      </div>

      <p className="font-display mt-2 text-[1.75rem] leading-none font-bold tracking-tight text-ink">
        {value}
      </p>

      {delta !== undefined && delta !== null ? (
        <p className="mt-2.5 flex items-center gap-1.5 text-xs">
          <span
            className={cn(
              'font-display font-semibold',
              positive ? 'text-[#12704F]' : 'text-[#B42318]',
            )}
          >
            {positive ? '+' : ''}
            {delta}%
          </span>
          {deltaLabel ? <span className="text-ink-faint">{deltaLabel}</span> : null}
        </p>
      ) : hint ? (
        <p className="mt-2.5 text-xs leading-relaxed text-ink-faint">{hint}</p>
      ) : null}

      {spark ? <div className="mt-3">{spark}</div> : null}
    </div>
  )
}

/** A progress meter, used for quotas, attendance rates and pipeline coverage. */
export function ProgressBar({ value = 0, tone = 'brand', className, label }) {
  const bars = {
    brand: 'bg-brand-600',
    success: 'bg-[#12704F]',
    warning: 'bg-[#A35C00]',
    danger: 'bg-[#B42318]',
  }

  return (
    <div
      className={cn('h-1.5 w-full overflow-hidden rounded-full bg-brand-50', className)}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-500', bars[tone] ?? bars.brand)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}

/** A segmented control, used for filters and view switches. */
export function Segmented({ options = [], value, onChange, className, size = 'md' }) {
  const padding = size === 'sm' ? 'px-2.5 py-1 text-[0.6875rem]' : 'px-3 py-1.5 text-xs'

  return (
    <div
      className={cn(
        'inline-flex flex-wrap items-center gap-0.5 rounded-xl border border-line bg-brand-50/70 p-1',
        className,
      )}
      role="tablist"
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'font-display rounded-lg font-semibold whitespace-nowrap transition-colors duration-200',
              padding,
              active
                ? 'bg-white text-brand-900 shadow-soft'
                : 'text-ink-soft hover:text-brand-700',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

const FIELD_BASE =
  'w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-faint/70 transition-colors duration-200 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 disabled:cursor-not-allowed disabled:bg-brand-50/60'

export function TextInput({ className, ...rest }) {
  return <input className={cn(FIELD_BASE, className)} {...rest} />
}

export function Textarea({ className, ...rest }) {
  return <textarea className={cn(FIELD_BASE, 'min-h-24 resize-y', className)} {...rest} />
}

export function Select({ className, children, ...rest }) {
  return (
    <select className={cn(FIELD_BASE, 'cc-select', className)} {...rest}>
      {children}
    </select>
  )
}

/** A labelled form row. */
export function Field({ label, hint, error, children, className }) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-1.5 block text-xs font-semibold text-ink-soft">{label}</span>
      {children}
      {error ? (
        <span className="mt-1.5 block text-xs text-[#B42318]">{error}</span>
      ) : hint ? (
        <span className="mt-1.5 block text-xs text-ink-faint">{hint}</span>
      ) : null}
    </label>
  )
}

/** A compact search box with a leading icon. */
export function SearchInput({ value, onChange, placeholder = 'Search…', className }) {
  return (
    <div className={cn('relative', className)}>
      <svg
        className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-faint"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(FIELD_BASE, 'pl-9')}
      />
    </div>
  )
}

/** A small square button, for row actions. */
export function IconButton({ label, children, className, tone = 'default', ...rest }) {
  const tones = {
    default:
      'text-ink-faint hover:bg-brand-50 hover:text-brand-700 border-transparent',
    brand: 'bg-brand-900 text-white hover:bg-brand-800 border-transparent',
    outline: 'border-line text-ink-soft hover:border-brand-300 hover:text-brand-700 bg-white',
  }

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={cn(
        'inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-200',
        tones[tone] ?? tones.default,
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

/** The empty state shown when a filter returns nothing. */
export function EmptyState({ icon, title, description, action, className }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-brand-50/40 px-6 py-14 text-center',
        className,
      )}
    >
      {icon ? (
        <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-600 shadow-soft">
          {icon}
        </span>
      ) : null}
      <p className="font-display text-sm font-bold text-ink">{title}</p>
      {description ? (
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-ink-soft">{description}</p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}

/** A loading placeholder. */
export function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded-lg bg-brand-100/70', className)} />
}

/** A short line of secondary metadata, used under section titles. */
export function MetaRow({ items = [], className }) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-faint', className)}>
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5">
          {item.icon ? <span aria-hidden="true">{item.icon}</span> : null}
          <span>{item.value}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * A banner that marks a page as showing sample data.
 *
 * This is deliberately loud. Nothing on the demo routes may read as a real
 * business report without one of these on screen.
 */
export function DemoNotice({ className, children }) {
  return (
    <div
      className={cn(
        'flex items-start gap-2.5 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2.5 text-xs leading-relaxed text-brand-800',
        className,
      )}
      role="note"
    >
      <svg
        className="mt-px h-4 w-4 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8h.01M11 12h1v4h1" />
      </svg>
      <span>{children}</span>
    </div>
  )
}
