import { useMemo, useState } from 'react'
import { useCrm, agentPerformance } from '../store.jsx'
import DataTable from '../../shared/DataTable.jsx'
import {
  Avatar,
  DemoNotice,
  Panel,
  ProgressBar,
  Select,
  StatusPill,
} from '../../shared/ui.jsx'
import { formatCurrency, formatDate } from '../../shared/format.js'
import { STAGE_TONES, formatValue } from '../utils.js'
import { useToast } from '../../shared/Toast.jsx'

/**
 * Agent management.
 *
 * Who owns what, how each of them is doing against quota, and a way to move
 * a book of leads from one agent to another.
 */

export default function Agents({ onOpenLead }) {
  const { leads, agents, reassignAgent } = useCrm()
  const { toast } = useToast()

  const [selectedAgentId, setSelectedAgentId] = useState(agents[0]?.id ?? null)
  const [reassignTo, setReassignTo] = useState('')

  const performance = useMemo(() => agentPerformance(leads, agents), [leads, agents])

  const selected = performance.find((agent) => agent.id === selectedAgentId) ?? performance[0]

  const selectedLeads = useMemo(
    () => leads.filter((lead) => lead.ownerId === selected?.id),
    [leads, selected?.id],
  )

  const teamTotals = useMemo(() => {
    const wonValue = performance.reduce((sum, agent) => sum + agent.wonValue, 0)
    const quota = performance.reduce((sum, agent) => sum + agent.quota, 0)
    const open = performance.reduce((sum, agent) => sum + agent.openCount, 0)
    const won = performance.reduce((sum, agent) => sum + agent.wonCount, 0)
    return {
      wonValue,
      quota,
      open,
      won,
      attainment: quota ? (wonValue / quota) * 100 : 0,
    }
  }, [performance])

  const columns = [
    {
      key: 'name',
      header: 'Lead',
      render: (lead) => (
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold text-ink">{lead.name}</p>
          <p className="truncate text-xs text-ink-faint">{lead.company}</p>
        </div>
      ),
    },
    {
      key: 'stage',
      header: 'Stage',
      width: '8rem',
      render: (lead) => <StatusPill tone={STAGE_TONES[lead.stage]}>{lead.stage}</StatusPill>,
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
      key: 'source',
      header: 'Source',
      width: '8rem',
      render: (lead) => <span className="text-sm text-ink-soft">{lead.source}</span>,
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        A sample sales team. Quotas, conversions and lead counts are computed from the sample
        dataset held in your browser.
      </DemoNotice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
          <p className="text-[0.8125rem] font-medium text-ink-faint">Team quota</p>
          <p className="font-display mt-2 text-[1.75rem] leading-none font-bold text-ink">
            {formatCurrency(teamTotals.quota)}
          </p>
          <p className="mt-2.5 text-xs text-ink-faint">Across {agents.length} sample agents</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
          <p className="text-[0.8125rem] font-medium text-ink-faint">Closed won</p>
          <p className="font-display mt-2 text-[1.75rem] leading-none font-bold text-ink">
            {formatCurrency(teamTotals.wonValue)}
          </p>
          <p className="mt-2.5 text-xs text-ink-faint">{teamTotals.won} deals closed</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
          <p className="text-[0.8125rem] font-medium text-ink-faint">Quota attainment</p>
          <p className="font-display mt-2 text-[1.75rem] leading-none font-bold text-ink">
            {teamTotals.attainment.toFixed(0)}%
          </p>
          <ProgressBar
            value={teamTotals.attainment}
            className="mt-3"
            tone={teamTotals.attainment >= 100 ? 'success' : 'brand'}
            label="Team quota attainment"
          />
        </div>
        <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
          <p className="text-[0.8125rem] font-medium text-ink-faint">Open leads</p>
          <p className="font-display mt-2 text-[1.75rem] leading-none font-bold text-ink">
            {teamTotals.open}
          </p>
          <p className="mt-2.5 text-xs text-ink-faint">Still in the sample pipeline</p>
        </div>
      </div>

      <Panel title="Team" subtitle="Performance computed from the sample leads">
        <ul className="flex flex-col gap-3">
          {performance.map((agent) => (
            <li key={agent.id}>
              <button
                type="button"
                onClick={() => setSelectedAgentId(agent.id)}
                aria-pressed={selected?.id === agent.id}
                className={`flex w-full flex-wrap items-center gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                  selected?.id === agent.id
                    ? 'border-brand-300 bg-brand-50'
                    : 'border-line bg-white hover:border-brand-200'
                }`}
              >
                <Avatar name={agent.name} size="md" />

                <div className="min-w-[9rem] flex-1">
                  <p className="font-display truncate text-sm font-bold text-ink">{agent.name}</p>
                  <p className="mt-0.5 truncate text-xs text-ink-faint">{agent.role}</p>
                  <p className="mt-0.5 text-[0.6875rem] text-ink-faint">
                    Joined {formatDate(agent.joinedAt)}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="font-display text-sm font-bold text-ink">{agent.leadCount}</p>
                    <p className="text-[0.625rem] text-ink-faint">Leads</p>
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-ink">{agent.wonCount}</p>
                    <p className="text-[0.625rem] text-ink-faint">Won</p>
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-ink">
                      {agent.conversionRate.toFixed(0)}%
                    </p>
                    <p className="text-[0.625rem] text-ink-faint">Conversion</p>
                  </div>
                </div>

                <div className="min-w-[9rem]">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="text-ink-faint">Quota</span>
                    <span className="font-display font-semibold text-ink">
                      {agent.quotaAttainment.toFixed(0)}%
                    </span>
                  </div>
                  <ProgressBar
                    value={agent.quotaAttainment}
                    className="mt-1.5"
                    tone={agent.quotaAttainment >= 100 ? 'success' : 'brand'}
                    label={`${agent.name} quota attainment`}
                  />
                  <p className="mt-1.5 text-[0.6875rem] text-ink-faint">
                    {formatValue(agent.wonValue)} of {formatValue(agent.quota)}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </Panel>

      {selected ? (
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_20rem]">
          <Panel
            title={`${selected.name}'s leads`}
            subtitle={`${selectedLeads.length} sample leads in their book`}
          >
            <DataTable
              columns={columns}
              rows={selectedLeads}
              rowKey={(lead) => lead.id}
              onRowClick={onOpenLead}
              empty={{
                title: 'No leads assigned',
                description: 'This sample agent has an empty pipeline.',
              }}
            />
          </Panel>

          <Panel title="Reassign" subtitle="Move a book of leads between sample agents">
            <div className="flex flex-col gap-4">
              <p className="text-sm leading-relaxed text-ink-soft">
                Move every lead owned by <strong className="text-ink">{selected.name}</strong> to
                another agent. Their pipeline and conversion figures update immediately.
              </p>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ink-soft">Move to</span>
                <Select value={reassignTo} onChange={(event) => setReassignTo(event.target.value)}>
                  <option value="">Choose an agent</option>
                  {agents
                    .filter((agent) => agent.id !== selected.id)
                    .map((agent) => (
                      <option key={agent.id} value={agent.id}>
                        {agent.name}
                      </option>
                    ))}
                </Select>
              </label>

              <button
                type="button"
                disabled={!reassignTo}
                onClick={() => {
                  const target = agents.find((agent) => agent.id === reassignTo)
                  reassignAgent(selected.id, reassignTo)
                  toast(`${selectedLeads.length} sample leads moved to ${target?.name}.`, 'success')
                  setReassignTo('')
                }}
                className="font-display inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Reassign leads
              </button>

              <div className="rounded-xl border border-line bg-brand-50/50 px-3.5 py-3">
                <p className="text-xs leading-relaxed text-ink-soft">
                  Reassignment only changes the sample data in this browser. Nothing is sent to a
                  real CRM.
                </p>
              </div>
            </div>
          </Panel>
        </div>
      ) : null}
    </div>
  )
}
