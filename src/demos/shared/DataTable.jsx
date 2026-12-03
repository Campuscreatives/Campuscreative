import { cn } from '../../lib/cn.js'
import { EmptyState, Skeleton } from './ui.jsx'

/**
 * The table used across both demos.
 *
 * It is a plain table on purpose: real commercial software uses tables, and
 * the demo should look like the product rather than like a design exercise.
 * `columns` is `[{ key, header, align, width, render(row), className }]`.
 */
export default function DataTable({
  columns = [],
  rows = [],
  rowKey = (row) => row.id,
  onRowClick,
  empty,
  loading = false,
  skeletonRows = 6,
  className,
  stickyHeader = true,
}) {
  if (loading) {
    return (
      <div className={cn('overflow-hidden rounded-xl border border-line', className)}>
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-brand-50/60">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'px-4 py-3 text-left text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase',
                    column.align === 'right' && 'text-right',
                    column.align === 'center' && 'text-center',
                  )}
                  style={column.width ? { width: column.width } : undefined}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: skeletonRows }, (_, index) => (
              <tr key={index} className="border-b border-line-soft last:border-b-0">
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3.5">
                    <Skeleton className={cn('h-4', column.skeletonWidth ?? 'w-full max-w-40')} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (!rows.length) {
    return (
      <div className={cn('rounded-xl border border-line', className)}>
        <EmptyState
          icon={empty?.icon}
          title={empty?.title ?? 'Nothing here yet'}
          description={empty?.description}
          action={empty?.action}
        />
      </div>
    )
  }

  return (
    <div className={cn('overflow-x-auto rounded-xl border border-line', className)}>
      <table className="w-full border-collapse text-sm">
        <thead className={cn(stickyHeader && 'sticky top-0 z-10')}>
          <tr className="border-b border-line bg-brand-50/60">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  'bg-brand-50/95 px-4 py-3 text-left text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase backdrop-blur',
                  column.align === 'right' && 'text-right',
                  column.align === 'center' && 'text-center',
                )}
                style={column.width ? { width: column.width } : undefined}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr
              key={rowKey(row)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              onKeyDown={
                onRowClick
                  ? (event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        onRowClick(row)
                      }
                    }
                  : undefined
              }
              tabIndex={onRowClick ? 0 : undefined}
              className={cn(
                'border-b border-line-soft transition-colors duration-150 last:border-b-0',
                onRowClick && 'cursor-pointer hover:bg-brand-50/50',
              )}
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={cn(
                    'px-4 py-3.5 align-middle text-ink',
                    column.align === 'right' && 'text-right',
                    column.align === 'center' && 'text-center',
                    column.cellClassName,
                  )}
                >
                  {column.render ? column.render(row, index) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
