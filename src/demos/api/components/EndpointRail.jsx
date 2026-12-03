import { useMemo, useState } from 'react'
import { cn } from '../../../lib/cn.js'
import { GROUPS, ENDPOINTS } from '../catalog.js'

/**
 * The endpoint rail.
 *
 * The full catalogue, grouped by resource, with a search box. On a wide
 * screen this sits beside the request builder; on a narrow screen it becomes
 * a collapsible panel above it.
 */

const METHOD_TONE = {
  GET: 'bg-brand-50 text-brand-700',
  POST: 'bg-[#12704F]/10 text-[#12704F]',
  PUT: 'bg-[#A35C00]/10 text-[#A35C00]',
  DELETE: 'bg-[#B42318]/10 text-[#B42318]',
}

export function MethodBadge({ method, className }) {
  return (
    <span
      className={cn(
        'inline-flex h-[18px] items-center rounded px-1.5 font-mono text-[0.625rem] font-bold tracking-wide',
        METHOD_TONE[method] ?? 'bg-brand-50 text-brand-700',
        className,
      )}
    >
      {method}
    </span>
  )
}

export default function EndpointRail({ activeId, onSelect, className }) {
  const [query, setQuery] = useState('')

  const grouped = useMemo(() => {
    const needle = query.trim().toLowerCase()

    return GROUPS.map((group) => {
      const endpoints = ENDPOINTS.filter((endpoint) => endpoint.group === group.key).filter(
        (endpoint) =>
          !needle ||
          endpoint.path.toLowerCase().includes(needle) ||
          endpoint.summary.toLowerCase().includes(needle) ||
          endpoint.method.toLowerCase().includes(needle),
      )
      return { group, endpoints }
    }).filter((entry) => entry.endpoints.length)
  }, [query])

  const total = grouped.reduce((sum, entry) => sum + entry.endpoints.length, 0)

  return (
    <div className={cn('flex min-h-0 flex-col', className)}>
      <div className="shrink-0 border-b border-line p-3">
        <div className="relative">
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
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter endpoints"
            aria-label="Filter endpoints"
            className="w-full rounded-xl border border-line bg-white py-2 pr-3 pl-9 text-sm text-ink placeholder:text-ink-faint/70 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
          />
        </div>
        <p className="mt-2 text-xs text-ink-faint">
          {total} endpoint{total === 1 ? '' : 's'} in the sandbox catalogue
        </p>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto p-2" aria-label="API endpoints">
        {grouped.map(({ group, endpoints }) => (
          <div key={group.key} className="mb-3">
            <p className="px-2 py-1.5 text-[0.625rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
              {group.label}
            </p>
            <ul className="flex flex-col gap-0.5">
              {endpoints.map((endpoint) => {
                const isActive = endpoint.id === activeId
                return (
                  <li key={endpoint.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(endpoint.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors duration-150',
                        isActive
                          ? 'bg-brand-50 ring-1 ring-brand-200'
                          : 'hover:bg-brand-50/60',
                      )}
                    >
                      <MethodBadge method={endpoint.method} />
                      <span
                        className={cn(
                          'min-w-0 flex-1 truncate font-mono text-[0.6875rem]',
                          isActive ? 'font-semibold text-brand-800' : 'text-ink-soft',
                        )}
                      >
                        {endpoint.path}
                      </span>
                      {endpoint.auth ? (
                        <svg
                          className="h-3.5 w-3.5 shrink-0 text-ink-faint"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          aria-label="Requires authentication"
                        >
                          <rect x="4" y="10" width="16" height="11" rx="2" />
                          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                        </svg>
                      ) : null}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}

        {!grouped.length ? (
          <p className="px-3 py-6 text-center text-sm text-ink-faint">
            No endpoint matches “{query}”.
          </p>
        ) : null}
      </nav>
    </div>
  )
}
