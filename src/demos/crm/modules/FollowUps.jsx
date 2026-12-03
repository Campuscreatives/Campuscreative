import { useMemo } from 'react'
import { useCrm, followUpGroups } from '../store.jsx'
import { Avatar, DemoNotice, EmptyState, Panel, StatusPill } from '../../shared/ui.jsx'
import { dueLabel, relativeTime } from '../../shared/format.js'
import { STAGE_TONES } from '../utils.js'
import { useToast } from '../../shared/Toast.jsx'

/**
 * Follow-ups.
 *
 * The list of leads that are waiting on a next step, split by how late they
 * are. Clearing one removes it from the queue.
 */

const GROUPS = [
  { key: 'overdue', label: 'Overdue', tone: 'danger', hint: 'Past the date we agreed to call back.' },
  { key: 'today', label: 'Today', tone: 'warning', hint: 'Due before the end of today.' },
  { key: 'week', label: 'This week', tone: 'brand', hint: 'Due in the next seven days.' },
  { key: 'later', label: 'Later', tone: 'neutral', hint: 'Scheduled further out.' },
]

export default function FollowUps({ onOpenLead }) {
  const { leads, agents, completeFollowUp } = useCrm()
  const { toast } = useToast()

  const groups = useMemo(() => followUpGroups(leads), [leads])

  const agentById = useMemo(
    () => Object.fromEntries(agents.map((agent) => [agent.id, agent])),
    [agents],
  )

  const total = groups.overdue.length + groups.today.length + groups.week.length + groups.later.length

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        Follow-ups from the sample dataset. Clearing one updates the lead, the overview counts and
        the activity log.
      </DemoNotice>

      {total ? (
        <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
          {GROUPS.map((group) => {
            const items = groups[group.key] ?? []

            return (
              <Panel
                key={group.key}
                title={group.label}
                subtitle={group.hint}
                action={
                  <StatusPill tone={group.tone}>
                    {items.length}
                  </StatusPill>
                }
                bodyClassName="p-3"
              >
                {items.length ? (
                  <ul className="flex flex-col gap-2">
                    {items.map((lead) => {
                      const owner = agentById[lead.ownerId]
                      return (
                        <li
                          key={lead.id}
                          className="rounded-xl border border-line bg-white p-3 transition-colors hover:border-brand-200"
                        >
                          <button
                            type="button"
                            onClick={() => onOpenLead(lead)}
                            className="block w-full text-left"
                          >
                            <p className="font-display truncate text-sm font-bold text-ink">
                              {lead.name}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-ink-faint">{lead.company}</p>
                          </button>

                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            <StatusPill tone={STAGE_TONES[lead.stage]}>{lead.stage}</StatusPill>
                            <StatusPill
                              tone={group.key === 'overdue' ? 'danger' : 'outline'}
                              className="font-mono"
                            >
                              {dueLabel(lead.nextFollowUpAt)}
                            </StatusPill>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-1.5">
                              <Avatar name={owner?.name ?? 'CC'} size="xs" />
                              <span className="truncate text-[0.6875rem] text-ink-faint">
                                {owner?.name ?? 'Unassigned'}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                completeFollowUp(lead.id)
                                toast(`Follow-up cleared for ${lead.name}.`, 'success')
                              }}
                              className="font-display inline-flex h-7 shrink-0 items-center gap-1 rounded-lg border border-line bg-white px-2.5 text-[0.6875rem] font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
                            >
                              <svg
                                className="h-3 w-3"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                              Done
                            </button>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <EmptyState
                    title="Nothing here"
                    description="No sample follow-ups fall in this group."
                  />
                )}
              </Panel>
            )
          })}
        </div>
      ) : (
        <Panel title="Follow-ups">
          <EmptyState
            title="The queue is clear"
            description="Every sample follow-up has been dealt with. Add a lead or set a follow-up from a lead to see one here."
          />
        </Panel>
      )}

      {groups.overdue.length ? (
        <Panel
          title="Overdue detail"
          subtitle="How long each sample follow-up has been waiting"
        >
          <ul className="flex flex-col divide-y divide-line-soft">
            {groups.overdue.map((lead) => (
              <li key={lead.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => onOpenLead(lead)}
                  className="font-display min-w-0 flex-1 truncate text-left text-sm font-bold text-ink hover:text-brand-700"
                >
                  {lead.name}
                </button>
                <span className="text-xs text-ink-faint">{lead.company}</span>
                <StatusPill tone="danger">{dueLabel(lead.nextFollowUpAt)}</StatusPill>
                <span className="text-xs text-ink-faint">
                  due {relativeTime(lead.nextFollowUpAt)}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}
    </div>
  )
}
