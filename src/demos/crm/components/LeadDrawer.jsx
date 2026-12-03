import { useMemo, useState } from 'react'
import { Drawer } from '../../shared/Overlay.jsx'
import { Avatar, Field, Select, StatusPill, TextInput, Textarea } from '../../shared/ui.jsx'
import { formatDateTime, relativeTime } from '../../shared/format.js'
import {
  ACTIVITY_TYPES,
  STAGES,
  STAGE_TONES,
  TEMPERATURE_TONES,
  formatValue,
} from '../utils.js'

/**
 * The lead detail drawer.
 *
 * Everything about one lead: who they are, where they sit in the pipeline,
 * what has been logged against them, and the four things you can do from here
 * — change the stage, change the owner, log an activity or remove the lead.
 */

function Detail({ label, children }) {
  return (
    <div>
      <dt className="text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-ink">{children}</dd>
    </div>
  )
}

export default function LeadDrawer({
  open,
  onClose,
  lead,
  agents = [],
  activities = [],
  onUpdate,
  onAssign,
  onLogActivity,
  onDelete,
}) {
  const [activityType, setActivityType] = useState('Call')
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [duration, setDuration] = useState('15')
  const [outcome, setOutcome] = useState('Connected')
  const [confirmDelete, setConfirmDelete] = useState(false)

  const leadActivities = useMemo(
    () =>
      activities
        .filter((activity) => activity.leadId === lead?.id)
        .sort((a, b) => new Date(b.at) - new Date(a.at)),
    [activities, lead?.id],
  )

  if (!lead) return null

  const owner = agents.find((agent) => agent.id === lead.ownerId)

  const submitActivity = (event) => {
    event.preventDefault()
    if (!subject.trim()) return

    onLogActivity({
      leadId: lead.id,
      agentId: lead.ownerId,
      type: activityType,
      subject: subject.trim(),
      body: body.trim(),
      durationMinutes: Number(duration) || 0,
      outcome,
    })

    setSubject('')
    setBody('')
    setDuration('15')
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={lead.name}
      description={`${lead.company} · ${lead.source}`}
      footer={
        <>
          {confirmDelete ? (
            <>
              <span className="mr-auto text-xs text-ink-soft">
                Remove this lead from the sample pipeline?
              </span>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="font-display inline-flex h-10 items-center rounded-xl border border-line bg-white px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-brand-300"
              >
                Keep it
              </button>
              <button
                type="button"
                onClick={() => {
                  onDelete(lead.id)
                  setConfirmDelete(false)
                  onClose()
                }}
                className="font-display inline-flex h-10 items-center rounded-xl bg-[#B42318] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#8f1c13]"
              >
                Remove
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="font-display mr-auto inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-ink-faint transition-colors hover:bg-[#B42318]/10 hover:text-[#B42318]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                </svg>
                Remove
              </button>
              <button
                type="button"
                onClick={onClose}
                className="font-display inline-flex h-10 items-center rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
              >
                Done
              </button>
            </>
          )}
        </>
      }
    >
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-start gap-3">
          <Avatar name={lead.name} size="lg" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-base font-bold text-ink">{lead.name}</p>
            <p className="mt-0.5 truncate text-sm text-ink-soft">{lead.company}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <StatusPill tone={STAGE_TONES[lead.stage] ?? 'neutral'}>{lead.stage}</StatusPill>
              <StatusPill tone={TEMPERATURE_TONES[lead.temperature] ?? 'neutral'}>
                {lead.temperature}
              </StatusPill>
              <StatusPill tone="outline">{lead.source}</StatusPill>
            </div>
          </div>
        </div>

        {/* Details */}
        <dl className="grid gap-4 sm:grid-cols-2">
          <Detail label="Email">
            <a
              href={`mailto:${lead.email}`}
              className="text-brand-700 underline underline-offset-2"
            >
              {lead.email}
            </a>
          </Detail>
          <Detail label="Phone">{lead.phone || '—'}</Detail>
          <Detail label="Deal value">{formatValue(lead.value)}</Detail>
          <Detail label="Owner">{owner?.name ?? 'Unassigned'}</Detail>
          <Detail label="Created">{formatDateTime(lead.createdAt)}</Detail>
          <Detail label="Next follow-up">
            {lead.nextFollowUpAt ? relativeTime(lead.nextFollowUpAt) : 'Nothing scheduled'}
          </Detail>
        </dl>

        {lead.notes ? (
          <div>
            <p className="text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase">
              Notes
            </p>
            <p className="mt-1.5 rounded-xl border border-line bg-brand-50/50 px-3.5 py-3 text-sm leading-relaxed text-ink-soft">
              {lead.notes}
            </p>
          </div>
        ) : null}

        {/* Actions */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Stage">
            <Select
              value={lead.stage}
              onChange={(event) => onUpdate(lead.id, { stage: event.target.value })}
            >
              {STAGES.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Assigned to">
            <Select
              value={lead.ownerId ?? ''}
              onChange={(event) => onAssign(lead.id, event.target.value)}
            >
              {agents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        {/* Log an activity */}
        <form onSubmit={submitActivity} className="flex flex-col gap-3 border-t border-line pt-5">
          <p className="font-display text-sm font-bold text-ink">Log an activity</p>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Type">
              <Select value={activityType} onChange={(event) => setActivityType(event.target.value)}>
                {ACTIVITY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Outcome">
              <Select value={outcome} onChange={(event) => setOutcome(event.target.value)}>
                {['Connected', 'No answer', 'Sent', 'Scheduled', 'Logged'].map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <Field label="Subject">
            <TextInput
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="What was discussed?"
            />
          </Field>

          <div className="grid gap-3 sm:grid-cols-[8rem_minmax(0,1fr)]">
            <Field label="Minutes">
              <TextInput
                type="number"
                min="0"
                value={duration}
                onChange={(event) => setDuration(event.target.value)}
              />
            </Field>
            <Field label="Notes" hint="Optional">
              <Textarea
                value={body}
                onChange={(event) => setBody(event.target.value)}
                placeholder="Anything worth remembering?"
                className="min-h-20"
              />
            </Field>
          </div>

          <button
            type="submit"
            disabled={!subject.trim()}
            className="font-display inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Log it
          </button>
        </form>

        {/* Timeline */}
        <div className="border-t border-line pt-5">
          <p className="font-display text-sm font-bold text-ink">Activity timeline</p>

          {leadActivities.length ? (
            <ol className="mt-3 flex flex-col gap-0">
              {leadActivities.map((activity, index) => (
                <li key={activity.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                    {index < leadActivities.length - 1 ? (
                      <span className="w-px flex-1 bg-line" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1 pb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusPill tone="outline">{activity.type}</StatusPill>
                      <span className="text-xs text-ink-faint">
                        {formatDateTime(activity.at)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed font-medium text-ink">
                      {activity.subject}
                    </p>
                    {activity.body ? (
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{activity.body}</p>
                    ) : null}
                    <p className="mt-1 text-xs text-ink-faint">
                      {activity.outcome}
                      {activity.durationMinutes ? ` · ${activity.durationMinutes} minutes` : ''}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-3 rounded-xl border border-dashed border-line bg-brand-50/40 px-3.5 py-4 text-sm text-ink-faint">
              Nothing has been logged against this lead yet.
            </p>
          )}
        </div>
      </div>
    </Drawer>
  )
}
