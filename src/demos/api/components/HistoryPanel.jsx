import { cn } from '../../../lib/cn.js'
import { MethodBadge } from './EndpointRail.jsx'
import { EmptyState } from '../../shared/ui.jsx'

/**
 * The request history.
 *
 * Every request sent in this session, with the status and the time it took.
 * Selecting one puts it back into the request builder.
 */

function statusTone(status) {
  if (!status) return 'neutral'
  if (status >= 400) return 'danger'
  if (status >= 300) return 'warning'
  if (status >= 200) return 'success'
  return 'neutral'
}

export default function HistoryPanel({ history = [], onSelect, onClear, className }) {
  return (
    <div className={cn('flex min-h-0 flex-col', className)}>
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
        <p className="text-xs font-semibold tracking-[0.08em] text-ink-faint uppercase">
          This session
        </p>
        {history.length ? (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-semibold text-ink-faint transition-colors hover:text-[#B42318]"
          >
            Clear
          </button>
        ) : null}
      </div>

      {history.length ? (
        <ul className="min-h-0 flex-1 divide-y divide-line-soft overflow-y-auto">
          {history.map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                onClick={() => onSelect(entry)}
                className="flex w-full flex-col gap-1.5 px-4 py-3 text-left transition-colors hover:bg-brand-50/60"
              >
                <span className="flex items-center gap-2">
                  <MethodBadge method={entry.method} />
                  <code className="min-w-0 flex-1 truncate font-mono text-[0.6875rem] text-ink">
                    {entry.path}
                  </code>
                </span>
                <span className="flex items-center gap-2 text-[0.6875rem] text-ink-faint">
                  <span
                    className={cn(
                      'font-display font-semibold',
                      statusTone(entry.status) === 'danger' && 'text-[#B42318]',
                      statusTone(entry.status) === 'success' && 'text-[#12704F]',
                      statusTone(entry.status) === 'warning' && 'text-[#A35C00]',
                    )}
                  >
                    {entry.status}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.duration} ms</span>
                  <span aria-hidden="true">·</span>
                  <span>{new Date(entry.at).toLocaleTimeString('en-IN', { hour12: true })}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="p-4">
          <EmptyState
            title="No requests yet"
            description="Requests you send in this session are listed here, so you can run one again later."
          />
        </div>
      )}
    </div>
  )
}
