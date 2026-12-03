import { cn } from '../../lib/cn.js'

/**
 * Miniature product previews.
 *
 * These are small, drawn interfaces rather than screenshots, so they stay
 * sharp at any size and they can never go out of date against the real
 * demo. Each one shows the same language the live application uses.
 */

/* -------------------------------------------------------------------------- */

/** The API explorer: a request bar, a JSON response and a status line. */
export function ApiPreview({ className }) {
  const lines = [
    { text: '{', tone: 'text-brand-300/80' },
    { text: '  "data": [', tone: 'text-brand-300/80' },
    { text: '    {', tone: 'text-brand-300/80' },
    { text: '      "id": ', tone: 'text-white/60' },
    { text: '"prj_2291"', tone: 'text-[#7fd1ab]' },
    { text: ',', tone: 'text-white/40' },
    { text: '      "name": ', tone: 'text-white/60' },
    { text: '"Commerce rebuild"', tone: 'text-[#e8c07a]' },
    { text: ',', tone: 'text-white/40' },
    { text: '      "progress": ', tone: 'text-white/60' },
    { text: '64', tone: 'text-[#93c4e8]' },
    { text: '    }', tone: 'text-brand-300/80' },
    { text: '  ],', tone: 'text-brand-300/80' },
    { text: '  "meta": { "total": 6, "page": 1 }', tone: 'text-white/60' },
    { text: '}', tone: 'text-brand-300/80' },
  ]

  return (
    <div className={cn('flex h-full flex-col bg-[#0B1B31]', className)}>
      <div className="flex shrink-0 items-center gap-2 border-b border-white/10 px-3 py-2">
        <span className="rounded bg-[#12704F]/25 px-1.5 py-0.5 font-mono text-[0.5rem] font-bold text-[#7fd1ab]">
          GET
        </span>
        <code className="font-mono text-[0.5625rem] text-brand-300">/api/projects</code>
        <span className="ml-auto rounded bg-white/8 px-1.5 py-0.5 font-mono text-[0.5rem] text-white/50">
          Bearer · demo
        </span>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden px-3 py-2.5">
        {lines.map((line, index) => (
          <p key={index} className={cn('font-mono text-[0.5625rem] leading-[1.55]', line.tone)}>
            {line.text}
          </p>
        ))}
      </div>

      <div className="flex shrink-0 items-center gap-2 border-t border-white/10 px-3 py-1.5 font-mono text-[0.5rem]">
        <span className="text-[#7fd1ab]">200 OK</span>
        <span className="text-white/30">·</span>
        <span className="text-white/50">148 ms</span>
        <span className="text-white/30">·</span>
        <span className="text-white/50">1.2 KB</span>
        <span className="ml-auto text-white/35">sandbox</span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */

const CRM_BARS = [46, 68, 40, 82, 58, 74, 50, 90, 62, 78]

/** The CRM: a sidebar, a stat strip, a chart and a small table. */
export function CrmPreview({ className }) {
  return (
    <div className={cn('flex h-full bg-white', className)}>
      {/* Sidebar */}
      <div className="hidden w-[4.5rem] shrink-0 flex-col gap-1.5 bg-brand-900 p-2 sm:flex">
        <span className="mx-auto mb-1.5 h-4 w-4 rounded bg-brand-400" />
        {[0, 1, 2, 3, 4].map((index) => (
          <span
            key={index}
            className={cn(
              'h-1.5 rounded-full',
              index === 0 ? 'bg-brand-300' : 'bg-white/20',
            )}
          />
        ))}
      </div>

      <div className="min-w-0 flex-1 p-2.5">
        {/* Stat strip */}
        <div className="grid grid-cols-3 gap-1.5">
          {[
            ['Leads', '32'],
            ['Hot', '9'],
            ['Won', '4'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-md border border-line px-2 py-1.5">
              <p className="text-[0.4375rem] text-ink-faint">{label}</p>
              <p className="font-display text-[0.6875rem] leading-none font-bold text-ink">
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="mt-2 rounded-md border border-line p-2">
          <p className="text-[0.4375rem] font-semibold tracking-[0.06em] text-ink-faint uppercase">
            Conversion
          </p>
          <div className="mt-1.5 flex h-9 items-end gap-1">
            {CRM_BARS.map((height, index) => (
              <span
                key={index}
                className={cn(
                  'flex-1 rounded-t-[2px]',
                  index > 6 ? 'bg-brand-400' : 'bg-brand-600',
                )}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>

        {/* Table rows */}
        <div className="mt-2 flex flex-col gap-1">
          {[
            ['Anita Desai', 'Qualified', 'bg-brand-400'],
            ['Karthik Raman', 'Proposal', 'bg-brand-600'],
            ['Divya Menon', 'Negotiation', 'bg-brand-900'],
          ].map(([name, stage, dot]) => (
            <div key={name} className="flex items-center gap-1.5">
              <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', dot)} />
              <span className="min-w-0 flex-1 truncate text-[0.5rem] font-medium text-ink">
                {name}
              </span>
              <span className="shrink-0 rounded bg-brand-50 px-1 py-0.5 text-[0.4375rem] text-brand-700">
                {stage}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */

/** The HRM: a donut, a stat row and an attendance list. */
export function HrmPreview({ className }) {
  const segments = [
    { value: 68, color: '#102C50' },
    { value: 14, color: '#245B91' },
    { value: 10, color: '#65A9DD' },
    { value: 8, color: '#12704F' },
  ]

  const radius = 22
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className={cn('flex h-full flex-col bg-white p-2.5', className)}>
      <div className="flex items-center gap-3">
        {/* Donut */}
        <svg viewBox="0 0 60 60" className="h-14 w-14 shrink-0" aria-hidden="true">
          <circle cx="30" cy="30" r={radius} fill="none" stroke="#EFF6FD" strokeWidth="9" />
          {segments.map((segment, index) => {
            const length = (segment.value / 100) * circumference
            const dash = `${length} ${circumference - length}`
            const current = offset
            offset += length
            return (
              <circle
                key={index}
                cx="30"
                cy="30"
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth="9"
                strokeDasharray={dash}
                transform="rotate(-90 30 30)"
                strokeDashoffset={-current}
              />
            )
          })}
          <text
            x="30"
            y="33"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#14243A"
            fontFamily="Bricolage Grotesque, sans-serif"
          >
            26
          </text>
        </svg>

        {/* Stats */}
        <div className="grid min-w-0 flex-1 grid-cols-2 gap-1.5">
          {[
            ['Present', '18'],
            ['Absent', '2'],
            ['On leave', '3'],
            ['Rate', '92%'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-md border border-line px-1.5 py-1">
              <p className="truncate text-[0.4375rem] text-ink-faint">{label}</p>
              <p className="font-display text-[0.625rem] leading-none font-bold text-ink">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Attendance list */}
      <div className="mt-2 flex flex-col gap-1 rounded-md border border-line p-1.5">
        <p className="text-[0.4375rem] font-semibold tracking-[0.06em] text-ink-faint uppercase">
          Today
        </p>
        {[
          ['Present', 'bg-[#12704F]'],
          ['Present', 'bg-[#12704F]'],
          ['Work from home', 'bg-brand-400'],
          ['On leave', 'bg-brand-600'],
        ].map(([label, dot], index) => (
          <div key={index} className="flex items-center gap-1.5">
            <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', dot)} />
            <span className="min-w-0 flex-1 truncate text-[0.5rem] text-ink-soft">{label}</span>
            <span className="font-mono text-[0.4375rem] text-ink-faint">
              {['09:2', '09:4', '09:1', '—'][index]}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
