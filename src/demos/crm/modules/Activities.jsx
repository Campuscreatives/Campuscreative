import { useMemo, useState } from 'react'
import { useCrm, followUpGroups } from '../store.jsx'
import DataTable from '../../shared/DataTable.jsx'
import { Avatar, DemoNotice, Panel, SearchInput, Segmented, Select, StatusPill } from '../../shared/ui.jsx'
import { formatDateTime } from '../../shared/format.js'
import { ACTIVITY_TYPES } from '../utils.js'
import { ACTIVITY_TONES } from '../utils.js'

/**
 * Calls and activities.
 *
 * The full log of what has been logged against the sample leads, with the
 * filters a sales team would actually use: type, who logged it and a date
 * range.
 */

const RANGES = [
  { value: 'all', label: 'All time' },
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
]

export default function Activities({ onOpenLead }) {
  const { leads, agents, activities } = useCrm()

  const [type, setType] = useState('all')
  const [agentId, setAgentId] = useState('all')
  const [range, setRange] = useState('all')
  const [search, setSearch] = useState('')

  const agentById = useMemo(
    () => Object.fromEntries(agents.map((agent) => [agent.id, agent])),
    [agents],
  )

  const leadById = useMemo(
    () => Object.fromEntries(leads.map((lead) => [lead.id, lead])),
    [leads],
  )

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase()
    const cutoff =
      range === 'all' ? null : new Date(Date.now() - Number(range) * 86400000).toISOString()

    return activities
      .filter((activity) => {
        if (type !== 'all' && activity.type !== type) return false
        if (agentId !== 'all' && activity.agentId !== agentId) return false
        if (cutoff && activity.at < cutoff) return false

        if (needle) {
          const lead = leadById[activity.leadId]
          const haystack = `${activity.subject} ${lead?.name ?? ''} ${lead?.company ?? ''}`.toLowerCase()
          if (!haystack.includes(needle)) return false
        }

        return true
      })
      .sort((a, b) => new Date(b.at) - new Date(a.at))
  }, [activities, type, agentId, range, search, leadById])

  const followUps = useMemo(() => followUpGroups(leads), [leads])
  const dueSoon = [
    ...followUps.overdue,
    ...followUps.today,
    ...followUps.week,
  ]

  const totals = useMemo(() => {
    const byType = {}
    activities.forEach((activity) => {
      byType[activity.type] = (byType[activity.type] ?? 0) + 1
    })
    const minutes = activities.reduce((sum, activity) => sum + (activity.durationMinutes || 0), 0)
    return { byType, minutes }
  }, [activities])

  const columns = [
    {
      key: 'subject',
      header: 'Activity',
      render: (activity) => {
        const lead = leadById[activity.leadId]
        return (
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-ink">{activity.subject}</p>
            <p className="mt-0.5 truncate text-xs text-ink-faint">
              {lead ? `${lead.name} · ${lead.company}` : 'Lead removed'}
            </p>
          </div>
        )
      },
    },
    {
      key: 'type',
      header: 'Type',
      width: '7rem',
      render: (activity) => (
        <StatusPill tone={ACTIVITY_TONES[activity.type] ?? 'neutral'}>{activity.type}</StatusPill>
      ),
    },
    {
      key: 'agent',
      header: 'Logged by',
      width: '10rem',
      render: (activity) => (
        <div className="flex items-center gap-2">
          <Avatar name={agentById[activity.agentId]?.name ?? 'CC'} size="xs" />
          <span className="truncate text-sm text-ink-soft">
            {agentById[activity.agentId]?.name ?? 'Unknown'}
          </span>
        </div>
      ),
    },
    {
      key: 'outcome',
      header: 'Outcome',
      width: '8rem',
      render: (activity) => <span className="text-sm text-ink-soft">{activity.outcome}</span>,
    },
    {
      key: 'duration',
      header: 'Minutes',
      align: 'right',
      width: '6rem',
      render: (activity) => (
        <span className="font-mono text-sm text-ink-soft">{activity.durationMinutes || '—'}</span>
      ),
    },
    {
      key: 'at',
      header: 'When',
      width: '11rem',
      render: (activity) => (
        <span className="text-sm whitespace-nowrap text-ink-soft">
          {formatDateTime(activity.at)}
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        The sample activity log. Activities you log yourself appear here immediately and are kept
        in your browser.
      </DemoNotice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {ACTIVITY_TYPES.map((item) => (
          <div
            key={item}
            className="flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-3.5 shadow-soft"
          >
            <span className="text-sm text-ink-soft">{item}s logged</span>
            <span className="font-display text-lg font-bold text-ink">
              {totals.byType[item] ?? 0}
            </span>
          </div>
        ))}
      </div>

      <Panel
        title="Activity log"
        subtitle={`${filtered.length} of ${activities.length} sample activities`}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search activities"
              className="w-full sm:max-w-xs"
            />

            <Segmented options={RANGES} value={range} onChange={setRange} size="sm" />

            <div className="flex gap-2">
              <Select
                value={type}
                onChange={(event) => setType(event.target.value)}
                aria-label="Filter by activity type"
                className="h-9 w-full py-1 text-xs sm:w-auto"
              >
                <option value="all">All types</option>
                {ACTIVITY_TYPES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>

              <Select
                value={agentId}
                onChange={(event) => setAgentId(event.target.value)}
                aria-label="Filter by who logged it"
                className="h-9 w-full py-1 text-xs sm:w-auto"
              >
                <option value="all">Everyone</option>
                {agents.map((agent) => (
                  <option key={agent.id} value={agent.id}>
                    {agent.name}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <DataTable
            columns={columns}
            rows={filtered}
            rowKey={(activity) => activity.id}
            onRowClick={(activity) => {
              const lead = leadById[activity.leadId]
              if (lead) onOpenLead(lead)
            }}
            empty={{
              icon: (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 5h16v14H4zM4 9h16M9 13h6" />
                </svg>
              ),
              title: 'No activities match',
              description: 'Widen the filters to see more of the sample log.',
            }}
          />
        </div>
      </Panel>

      <Panel
        title="Follow-up due"
        subtitle={`${dueSoon.length} sample leads are waiting on a next step`}
      >
        {dueSoon.length ? (
          <ul className="flex flex-col divide-y divide-line-soft">
            {dueSoon.map((lead) => (
              <li key={lead.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => onOpenLead(lead)}
                  className="font-display min-w-0 flex-1 truncate text-left text-sm font-bold text-ink hover:text-brand-700"
                >
                  {lead.name}
                </button>
                <span className="truncate text-xs text-ink-faint">{lead.company}</span>
                <span className="text-xs text-ink-faint">
                  {agentById[lead.ownerId]?.name ?? 'Unassigned'}
                </span>
                <StatusPill tone="outline">
                  {lead.nextFollowUpAt ? formatDateTime(lead.nextFollowUpAt) : 'Not scheduled'}
                </StatusPill>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-ink-faint">Nothing is waiting on a follow-up.</p>
        )}
      </Panel>
    </div>
  )
}
