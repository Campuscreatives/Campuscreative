import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { cn } from '../../lib/cn.js'

/**
 * Breadcrumb trail. Also feeds BreadcrumbList structured data via the
 * `items` prop, so the visible trail and the schema never drift apart.
 */
export default function Breadcrumbs({ items = [], tone = 'light', className }) {
  if (!items.length) return null
  const isDark = tone === 'dark'

  return (
    <nav aria-label="Breadcrumb" className={cn('min-w-0', className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.to ?? item.label} className="flex items-center gap-1.5">
              {index > 0 ? (
                <ChevronRight
                  className={cn('h-3.5 w-3.5 shrink-0', isDark ? 'text-brand-300/60' : 'text-ink-faint')}
                  aria-hidden="true"
                />
              ) : null}
              {isLast || !item.to ? (
                <span
                  className={cn(
                    'font-medium',
                    isDark ? 'text-white' : 'text-ink',
                  )}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={cn(
                    'font-medium transition-colors',
                    isDark
                      ? 'text-brand-100/80 hover:text-white'
                      : 'text-ink-soft hover:text-brand-700',
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
