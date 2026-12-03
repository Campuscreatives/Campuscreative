import { useMemo, useState } from 'react'
import { FolderOpen, Info } from 'lucide-react'
import { cn } from '../../lib/cn.js'
import ProjectCard from './ProjectCard.jsx'

const SCOPES = [
  { key: 'all', label: 'All work' },
  { key: 'client', label: 'Client work' },
  { key: 'demo', label: 'Demo concepts' },
]

/**
 * Portfolio browser with scope and category filtering.
 *
 * `demo` projects are always badged as concepts in the card, so a filtered
 * view can never present demonstration work as a completed client project.
 */
export default function ProjectExplorer({
  projects = [],
  limit = null,
  emptyMessage = 'No projects in this category yet.',
  showScopeFilter = true,
}) {
  const [scope, setScope] = useState('all')
  const [category, setCategory] = useState('All')

  const categories = useMemo(() => {
    const used = new Set(projects.map((project) => project.category))
    return ['All', ...Array.from(used)]
  }, [projects])

  const filtered = useMemo(() => {
    let list = projects

    if (scope === 'client') list = list.filter((project) => !project.isDemo)
    if (scope === 'demo') list = list.filter((project) => project.isDemo)

    if (category !== 'All') list = list.filter((project) => project.category === category)

    return limit ? list.slice(0, limit) : list
  }, [projects, scope, category, limit])

  const hasClientWork = projects.some((project) => !project.isDemo)

  return (
    <div>
      {showScopeFilter ? (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Filter portfolio by work type"
            className="inline-flex rounded-xl border border-line bg-white p-1"
          >
            {SCOPES.map((item) => {
              const count = projects.filter((project) =>
                item.key === 'client' ? !project.isDemo : item.key === 'demo' ? project.isDemo : true,
              ).length

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setScope(item.key)}
                  aria-pressed={scope === item.key}
                  className={cn(
                    'rounded-lg px-3.5 py-2 font-display text-[0.8125rem] font-semibold transition-colors duration-200',
                    scope === item.key
                      ? 'bg-brand-900 text-white'
                      : 'text-ink-soft hover:bg-brand-50 hover:text-brand-700',
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      'ml-1.5 text-[0.6875rem]',
                      scope === item.key ? 'text-brand-200' : 'text-ink-faint',
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      {/* Category chips */}
      {categories.length > 2 ? (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn(
                'rounded-full border px-4 py-1.5 font-display text-[0.8125rem] font-semibold transition-all duration-200',
                category === item
                  ? 'border-brand-900 bg-brand-900 text-white'
                  : 'border-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700',
              )}
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}

      {/* Honest note about the state of the portfolio */}
      {!hasClientWork && showScopeFilter ? (
        <div className="mb-8 flex items-start gap-3 rounded-card border border-brand-100 bg-brand-50 p-5">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
          <p className="text-[0.9375rem] leading-relaxed text-brand-900/85">
            <strong className="font-semibold text-brand-900">Client work is being added here.</strong>{' '}
            We do not publish projects we have not completed. The work shown below are design
            concepts created to demonstrate our approach. They are clearly marked as demo concepts, not
            client projects.
          </p>
        </div>
      ) : null}

      {filtered.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-card border border-dashed border-line bg-white px-6 py-16 text-center">
          <FolderOpen className="mx-auto h-8 w-8 text-ink-faint" aria-hidden="true" />
          <p className="mt-4 font-display text-[0.9375rem] font-semibold text-ink">
            {emptyMessage}
          </p>
          <p className="mt-1.5 text-[0.875rem] text-ink-soft">
            Try another category, or get in touch and we will walk you through what we have built.
          </p>
        </div>
      )}
    </div>
  )
}
