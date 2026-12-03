import { useMemo, useState } from 'react'
import { useCrm } from '../store.jsx'
import DataTable from '../../shared/DataTable.jsx'
import {
  Avatar,
  DemoNotice,
  Panel,
  SearchInput,
  Select,
  StatusPill,
} from '../../shared/ui.jsx'
import { relativeTime } from '../../shared/format.js'
import {
  SOURCES,
  STAGES,
  STAGE_TONES,
  TEMPERATURES,
  TEMPERATURE_TONES,
  filterLeads,
  formatValue,
} from '../utils.js'

/**
 * Lead management.
 *
 * The working list of every sample lead: searchable, filterable, and
 * editable in place. Changing a status here updates every other module,
 * because they all read from the same store.
 */

const BLANK_FILTERS = {
  search: '',
  status: 'all',
  source: 'all',
  temperature: 'all',
  ownerId: 'all',
}

export default function Leads({ onAddLead, onOpenLead }) {
  const { leads, agents, updateLead } = useCrm()

  const [filters, setFilters] = useState(BLANK_FILTERS)

  const filtered = useMemo(() => filterLeads(leads, filters), [leads, filters])

  const agentById = useMemo(
    () => Object.fromEntries(agents.map((agent) => [agent.id, agent])),
    [agents],
  )

  const filtersActive =
    filters.status !== 'all' ||
    filters.source !== 'all' ||
    filters.temperature !== 'all' ||
    filters.ownerId !== 'all' ||
    filters.search.trim().length > 0

  const columns = [
    {
      key: 'name',
      header: 'Lead',
      render: (lead) => (
        <div className="flex items-center gap-3">
          <Avatar name={lead.name} size="sm" />
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold text-ink">{lead.name}</p>
            <p className="truncate text-xs text-ink-faint">{lead.company}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      width: '9.5rem',
      render: (lead) => (
        <Select
          value={lead.status}
          onChange={(event) => updateLead(lead.id, { stage: event.target.value })}
          onClick={(event) => event.stopPropagation()}
          aria-label={`Status for ${lead.name}`}
          className="h-8 py-1 text-xs"
        >
          {STAGES.map((stage) => (
            <option key={stage} value={stage}>
              {stage}
            </option>
          ))}
        </Select>
      ),
    },
    {
      key: 'temperature',
      header: 'Priority',
      width: '7rem',
      render: (lead) => (
        <StatusPill tone={TEMPERATURE_TONES[lead.temperature] ?? 'neutral'} dot>
          {lead.temperature}
        </StatusPill>
      ),
    },
    {
      key: 'source',
      header: 'Source',
      width: '8rem',
      render: (lead) => <span className="text-sm text-ink-soft">{lead.source}</span>,
    },
    {
      key: 'value',
      header: 'Value',
      align: 'right',
      width: '7rem',
      render: (lead) => (
        <span className="font-display text-sm font-semibold text-ink">{formatValue(lead.value)}</span>
      ),
    },
    {
      key: 'owner',
      header: 'Owner',
      width: '10rem',
      render: (lead) => (
        <div className="flex items-center gap-2">
          <Avatar name={agentById[lead.ownerId]?.name ?? 'CC'} size="xs" />
          <span className="truncate text-sm text-ink-soft">
            {agentById[lead.ownerId]?.name ?? 'Unassigned'}
          </span>
        </div>
      ),
    },
    {
      key: 'followUp',
      header: 'Next follow-up',
      width: '9rem',
      render: (lead) => (
        <span className="text-sm text-ink-soft">
          {lead.nextFollowUpAt ? relativeTime(lead.nextFollowUpAt) : '—'}
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        Sample data only. Filtering and status changes apply to the leads held in your browser, and
        nothing is written to a client record.
      </DemoNotice>

      <Panel
        title="All leads"
        subtitle={`${filtered.length} of ${leads.length} sample leads`}
        action={
          <button
            type="button"
            onClick={onAddLead}
            className="font-display inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-brand-800"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add a lead
          </button>
        }
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <SearchInput
              value={filters.search}
              onChange={(value) => setFilters((current) => ({ ...current, search: value }))}
              placeholder="Search name, company or email"
              className="w-full sm:max-w-xs"
            />

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              <Select
                value={filters.status}
                onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}
                aria-label="Filter by status"
                className="h-10 w-full py-1.5 text-xs sm:w-auto"
              >
                <option value="all">All statuses</option>
                {STAGES.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </Select>

              <Select
                value={filters.source}
                onChange={(event) => setFilters((current) => ({ ...current, source: event.target.value }))}
                aria-label="Filter by source"
                className="h-10 w-full py-1.5 text-xs sm:w-auto"
              >
                <option value="all">All sources</option>
                {SOURCES.map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}
              </Select>

              <Select
                value={filters.temperature}
                onChange={(event) =>
                  setFilters((current) => ({ ...current, temperature: event.target.value }))
                }
                aria-label="Filter by priority"
                className="h-10 w-full py-1.5 text-xs sm:w-auto"
              >
                <option value="all">All priorities</option>
                {TEMPERATURES.map((temperature) => (
                  <option key={temperature} value={temperature}>
                    {temperature}
                  </option>
                ))}
              </Select>

              <Select
                value={filters.ownerId}
                onChange={(event) =>
                  setFilters((current) => ({ ...current, ownerId: event.target.value }))
                }
                aria-label="Filter by owner"
                className="h-10 w-full py-1.5 text-xs sm:w-auto"
              >
                <option value="all">All owners</option>
                {agents.map((agent) => (
                  <option key={agent.id} value={agent.id}>
                    {agent.name}
                  </option>
                ))}
              </Select>
            </div>

            {filtersActive ? (
              <button
                type="button"
                onClick={() => setFilters(BLANK_FILTERS)}
                className="text-xs font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-900"
              >
                Clear filters
              </button>
            ) : null}
          </div>

          <DataTable
            columns={columns}
            rows={filtered}
            rowKey={(lead) => lead.id}
            onRowClick={onOpenLead}
            empty={
              filtersActive
                ? {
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
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5" />
                      </svg>
                    ),
                    title: 'No leads match those filters',
                    description:
                      'Try a wider filter, or add a new lead to the sample pipeline.',
                    action: (
                      <button
                        type="button"
                        onClick={() => setFilters(BLANK_FILTERS)}
                        className="font-display inline-flex h-9 items-center rounded-lg border border-line bg-white px-3.5 text-xs font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
                      >
                        Clear filters
                      </button>
                    ),
                  }
                : {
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
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M19 8v6M22 11h-6" />
                      </svg>
                    ),
                    title: 'No leads yet',
                    description: 'Add the first lead to the sample pipeline.',
                  }
            }
          />
        </div>
      </Panel>

      <Panel title="Stage totals" subtitle="How the sample pipeline is distributed">
        <div className="flex flex-wrap gap-2">
          {STAGES.map((stage) => {
            const count = leads.filter((lead) => lead.status === stage).length
            return (
              <span
                key={stage}
                className="inline-flex items-center gap-2 rounded-xl border border-line px-3 py-2"
              >
                <StatusPill tone={STAGE_TONES[stage]}>{stage}</StatusPill>
                <span className="font-display text-sm font-bold text-ink">{count}</span>
              </span>
            )
          })}
        </div>
      </Panel>
    </div>
  )
}
