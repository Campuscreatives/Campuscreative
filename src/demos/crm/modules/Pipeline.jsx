import { useMemo, useRef, useState } from 'react'
import { useCrm } from '../store.jsx'
import { Avatar, DemoNotice, Panel, StatusPill } from '../../shared/ui.jsx'
import { formatValue } from '../utils.js'
import { STAGES, TEMPERATURE_TONES } from '../utils.js'
import { useToast } from '../../shared/Toast.jsx'

/**
 * The lead pipeline.
 *
 * A Kanban board over the sample pipeline. Cards can be dragged between
 * stages, and every card also carries a "move to" control so the board
 * works with a keyboard and on a phone.
 */

const STAGE_HINTS = {
  New: 'Freshly captured, nobody has called yet.',
  Contacted: 'First contact made.',
  Qualified: 'Budget and need confirmed.',
  Proposal: 'A quote has gone out.',
  Negotiation: 'Terms are being agreed.',
  Won: 'Signed and handed over.',
  Lost: 'Closed without a deal.',
}

export default function Pipeline({ onOpenLead }) {
  const { leads, agents, moveLead } = useCrm()
  const { toast } = useToast()

  const [dragOver, setDragOver] = useState(null)
  const draggingId = useRef(null)

  const agentById = useMemo(
    () => Object.fromEntries(agents.map((agent) => [agent.id, agent])),
    [agents],
  )

  const byStage = useMemo(() => {
    const groups = {}
    STAGES.forEach((stage) => {
      groups[stage] = leads.filter((lead) => lead.stage === stage)
    })
    return groups
  }, [leads])

  const totalValue = useMemo(
    () =>
      Object.values(byStage)
        .flat()
        .filter((lead) => lead.stage !== 'Won' && lead.stage !== 'Lost')
        .reduce((sum, lead) => sum + (Number(lead.value) || 0), 0),
    [byStage],
  )

  const move = (lead, stage) => {
    if (lead.stage === stage) return
    moveLead(lead.id, stage)
    toast(`${lead.name} moved to ${stage}.`, 'success')
  }

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        A sample pipeline. Drag a card between stages, or use the “move to” control on each card.
        Nothing here is a real opportunity.
      </DemoNotice>

      <Panel
        title="Pipeline board"
        subtitle={`${leads.length} sample leads · ${formatValue(totalValue)} of open value`}
      >
        <div className="-mx-1 overflow-x-auto px-1 pb-2">
          <div className="flex min-w-max gap-3">
            {STAGES.map((stage) => {
              const cards = byStage[stage] ?? []
              const value = cards.reduce((sum, lead) => sum + (Number(lead.value) || 0), 0)
              const isOver = dragOver === stage

              return (
                <section
                  key={stage}
                  onDragOver={(event) => {
                    event.preventDefault()
                    setDragOver(stage)
                  }}
                  onDragLeave={() => setDragOver((current) => (current === stage ? null : current))}
                  onDrop={(event) => {
                    event.preventDefault()
                    setDragOver(null)
                    const id = draggingId.current
                    draggingId.current = null
                    const lead = leads.find((item) => item.id === id)
                    if (lead) move(lead, stage)
                  }}
                  aria-label={`${stage} stage, ${cards.length} leads`}
                  className={[
                    'flex w-[16.5rem] shrink-0 flex-col rounded-2xl border p-3 transition-colors duration-200',
                    isOver ? 'border-brand-400 bg-brand-50' : 'border-line bg-brand-50/40',
                  ].join(' ')}
                >
                  <header className="mb-3 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold text-ink">{stage}</h3>
                      <p className="mt-0.5 text-[0.6875rem] leading-tight text-ink-faint">
                        {STAGE_HINTS[stage]}
                      </p>
                    </div>
                    <span className="font-display shrink-0 rounded-full bg-white px-2 py-0.5 text-xs font-bold text-ink-soft ring-1 ring-line">
                      {cards.length}
                    </span>
                  </header>

                  <p className="mb-3 font-mono text-xs text-ink-faint">{formatValue(value)}</p>

                  <div className="flex min-h-24 flex-1 flex-col gap-2">
                    {cards.map((lead) => {
                      const owner = agentById[lead.ownerId]
                      return (
                        <article
                          key={lead.id}
                          draggable
                          onDragStart={() => {
                            draggingId.current = lead.id
                          }}
                          onDragEnd={() => {
                            draggingId.current = null
                            setDragOver(null)
                          }}
                          className="cursor-grab rounded-xl border border-line bg-white p-3 shadow-soft transition-shadow duration-200 hover:shadow-lift active:cursor-grabbing"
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

                          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                            <StatusPill tone={TEMPERATURE_TONES[lead.temperature] ?? 'neutral'} dot>
                              {lead.temperature}
                            </StatusPill>
                            <span className="font-mono text-xs font-semibold text-ink">
                              {formatValue(lead.value)}
                            </span>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <Avatar name={owner?.name ?? 'CC'} size="xs" />
                              <span className="truncate text-[0.6875rem] text-ink-faint">
                                {owner?.name ?? 'Unassigned'}
                              </span>
                            </div>
                          </div>

                          <label className="mt-2.5 block">
                            <span className="sr-only">Move {lead.name} to another stage</span>
                            <select
                              value={lead.stage}
                              onChange={(event) => move(lead, event.target.value)}
                              className="h-7 w-full cursor-pointer rounded-lg border border-line bg-white px-2 text-[0.6875rem] text-ink-soft focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                            >
                              {STAGES.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          </label>
                        </article>
                      )
                    })}

                    {!cards.length ? (
                      <p className="rounded-xl border border-dashed border-line px-3 py-6 text-center text-xs text-ink-faint">
                        Drop a lead here
                      </p>
                    ) : null}
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      </Panel>
    </div>
  )
}
