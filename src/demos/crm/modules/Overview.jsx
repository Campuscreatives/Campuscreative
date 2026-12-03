import { useMemo } from 'react'
import { useCrm, leadStats, countBy, monthlyConversion } from '../store.jsx'
import { useLiveFeed } from '../../shared/useStore.js'
import { Avatar, Panel, ProgressBar, StatCard, StatusPill } from '../../shared/ui.jsx'
import { ChartLegend, DonutChart, LineChart, Sparkline, CHART_COLORS } from '../../shared/charts.jsx'
import { formatCompact, formatCurrency, relativeTime } from '../../shared/format.js'
import { ACTIVITY_TONES, SOURCES, STAGE_TONES, formatValue } from '../utils.js'

/**
 * The CRM overview.
 *
 * The numbers a sales team would look at first: how many leads are in the
 * pipeline, which ones are hot, how many have converted and what is still
 * waiting for a follow-up.
 *
 * Every figure is computed from the sample dataset in the browser.
 */

const SIMULATED_EVENTS = [
  ['Website', 'a new enquiry came in from the contact form'],
  ['Referral', 'a customer referred an existing contact'],
  ['LinkedIn', 'a connection accepted and asked about pricing'],
  ['Exhibition', 'a visitor scanned the stand and left their number'],
  ['Partner', 'a partner shared a new opportunity'],
  ['Cold Call', 'an outbound call was answered'],
]

export default function Overview() {
  const { leads, agents, activities, events } = useCrm()

  const stats = useMemo(() => leadStats(leads), [leads])

  const trend = useMemo(() => monthlyConversion(leads, 6), [leads])

  const sparkCounts = useMemo(
    () => trend.map((bucket) => bucket.leads),
    [trend],
  )
  const sparkConverted = useMemo(
    () => trend.map((bucket) => bucket.converted),
    [trend],
  )

  const sourceCounts = useMemo(() => {
    const counts = countBy(leads, 'source')
    return SOURCES.map((source) => ({
      label: source,
      value: counts.get(source) ?? 0,
    })).sort((a, b) => b.value - a.value)
  }, [leads])

  const stageCounts = useMemo(() => {
    const counts = countBy(leads, 'stage')
    return Object.keys(STAGE_TONES).map((stage) => ({
      label: stage,
      value: counts.get(stage) ?? 0,
    }))
  }, [leads])

  const recentActivities = useMemo(
    () => [...activities].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 8),
    [activities],
  )

  const agentById = useMemo(
    () => Object.fromEntries(agents.map((agent) => [agent.id, agent])),
    [agents],
  )

  /**
   * A slow ticker of sample events. It is clearly marked as simulated and it
   * never changes the dataset, so nothing here inflates the numbers above.
   */
  const simulated = useLiveFeed({
    intervalMs: 8000,
    limit: 6,
    generate: (current) => {
      const index = (((current[0]?.index ?? -1) + 1) % SIMULATED_EVENTS.length + SIMULATED_EVENTS.length) % SIMULATED_EVENTS.length
      const [source, description] = SIMULATED_EVENTS[index]
      return {
        id: `sim_${Date.now()}_${index}`,
        at: new Date().toISOString(),
        index,
        source,
        description,
      }
    },
  })

  const firstMonth = trend[0]?.leads ?? 0
  const lastMonth = trend[trend.length - 1]?.leads ?? 0
  const volumeDelta = firstMonth ? Math.round(((lastMonth - firstMonth) / firstMonth) * 100) : 0

  const convertedDelta = useMemo(() => {
    const converted = trend.map((bucket) => bucket.converted)
    const first = converted[0] ?? 0
    const last = converted[converted.length - 1] ?? 0
    return first ? Math.round(((last - first) / first) * 100) : 0
  }, [trend])

  return (
    <div className="flex flex-col gap-4">
      {/* Headline numbers */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          label="Total leads"
          value={stats.total}
          delta={volumeDelta}
          deltaLabel="vs the first month shown"
          tone="brand"
          spark={<Sparkline points={sparkCounts} color={CHART_COLORS.navy} />}
        />
        <StatCard
          label="New leads"
          value={stats.newLeads}
          tone="blue"
          hint="Not contacted yet"
        />
        <StatCard
          label="Hot leads"
          value={stats.hot}
          tone="danger"
          hint="Marked hot by the owner"
        />
        <StatCard
          label="Converted leads"
          value={stats.converted}
          delta={convertedDelta}
          deltaLabel="vs the first month shown"
          tone="success"
          spark={<Sparkline points={sparkConverted} color={CHART_COLORS.success} />}
        />
        <StatCard
          label="Pending follow-ups"
          value={stats.pendingFollowUps}
          tone="warning"
          hint="Waiting on a next step"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        {/* Conversion analytics */}
        <Panel
          title="Conversion analytics"
          subtitle="Leads created and leads converted, by month"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="font-display text-2xl leading-none font-bold text-ink">
                  {stats.conversionRate.toFixed(1)}%
                </p>
                <p className="mt-1.5 text-xs text-ink-faint">
                  Overall conversion across {stats.total} sample leads
                </p>
              </div>
              <div>
                <p className="font-display text-2xl leading-none font-bold text-ink">
                  {formatCompact(stats.pipelineValue)}
                </p>
                <p className="mt-1.5 text-xs text-ink-faint">
                  Open pipeline value, {formatCurrency(stats.pipelineValue)}
                </p>
              </div>
            </div>

            <LineChart
              series={[
                {
                  name: 'Leads created',
                  color: CHART_COLORS.navy,
                  points: trend.map((bucket) => ({ label: bucket.label, value: bucket.leads })),
                },
                {
                  name: 'Converted',
                  color: CHART_COLORS.accent,
                  points: trend.map((bucket) => ({ label: bucket.label, value: bucket.converted })),
                },
              ]}
              height={250}
            />

            <ChartLegend
              series={[
                { name: 'Leads created', color: CHART_COLORS.navy },
                { name: 'Converted', color: CHART_COLORS.accent },
              ]}
            />
          </div>
        </Panel>

        {/* Lead source analytics */}
        <Panel title="Lead source analytics" subtitle="Where the sample leads came from">
          <DonutChart
            data={sourceCounts}
            size={170}
            thickness={24}
            centerValue={stats.total}
            centerLabel="Leads"
          />

          <ul className="mt-5 flex flex-col gap-2.5">
            {sourceCounts.map((source) => {
              const share = stats.total ? (source.value / stats.total) * 100 : 0
              return (
                <li key={source.label} className="flex items-center gap-3 text-sm">
                  <span className="min-w-0 flex-1 truncate text-ink-soft">{source.label}</span>
                  <span className="font-display shrink-0 font-semibold text-ink">
                    {source.value}
                  </span>
                  <span className="w-12 shrink-0 text-right text-xs text-ink-faint">
                    {share.toFixed(0)}%
                  </span>
                </li>
              )
            })}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
        {/* Pipeline snapshot */}
        <Panel title="Pipeline snapshot" subtitle="Where the sample leads sit right now">
          <ul className="flex flex-col gap-3">
            {stageCounts.map((stage) => {
              const share = stats.total ? (stage.value / stats.total) * 100 : 0
              return (
                <li key={stage.label}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <StatusPill tone={STAGE_TONES[stage.label]}>{stage.label}</StatusPill>
                    <span className="font-display font-semibold text-ink">{stage.value}</span>
                  </div>
                  <ProgressBar
                    value={share}
                    className="mt-1.5"
                    label={`${stage.label}: ${share.toFixed(0)}% of leads`}
                  />
                </li>
              )
            })}
          </ul>
        </Panel>

        {/* Recent activities */}
        <Panel title="Recent activities" subtitle="The last few things logged">
          {recentActivities.length ? (
            <ul className="flex flex-col">
              {recentActivities.map((activity, index) => {
                const agent = agentById[activity.agentId]
                const lead = leads.find((item) => item.id === activity.leadId)
                return (
                  <li
                    key={activity.id}
                    className="flex gap-3 border-b border-line-soft py-3 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <Avatar name={agent?.name ?? 'CC'} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm leading-snug font-medium text-ink">
                        {activity.subject}
                      </p>
                      <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-ink-faint">
                        <span>{agent?.name ?? 'Unknown agent'}</span>
                        <span aria-hidden="true">·</span>
                        <span>{lead?.name ?? 'Unknown lead'}</span>
                        <span aria-hidden="true">·</span>
                        <span>{relativeTime(activity.at)}</span>
                      </p>
                    </div>
                    <StatusPill tone={ACTIVITY_TONES[activity.type] ?? 'neutral'} className="shrink-0">
                      {activity.type}
                    </StatusPill>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="text-sm text-ink-faint">Nothing has been logged yet.</p>
          )}
        </Panel>

        {/* Live activity */}
        <Panel
          title="Activity stream"
          subtitle="Simulated sample events, plus what you do in this demo"
          action={<StatusPill tone="warning">Simulated</StatusPill>}
        >
          <div className="flex flex-col gap-4">
            <div>
              <p className="mb-2 text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase">
                Sample events
              </p>
              {simulated.length ? (
                <ul className="flex flex-col gap-2">
                  {simulated.map((event) => (
                    <li
                      key={event.id}
                      className="rounded-xl border border-dashed border-brand-200 bg-brand-50/60 px-3 py-2.5"
                    >
                      <p className="text-sm leading-snug text-ink-soft">{event.description}</p>
                      <p className="mt-1 text-xs text-ink-faint">
                        {event.source} · {relativeTime(event.at)} · sample event
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-xl border border-dashed border-line px-3 py-4 text-xs text-ink-faint">
                  Sample events appear here every few seconds. They are generated by the page and
                  do not change any number on this dashboard.
                </p>
              )}
            </div>

            <div>
              <p className="mb-2 text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase">
                Your changes in this demo
              </p>
              {events.length ? (
                <ul className="flex flex-col gap-2">
                  {events.slice(0, 5).map((event) => (
                    <li key={event.id} className="flex items-start gap-2 text-sm">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block leading-snug text-ink">{event.title}</span>
                        <span className="mt-0.5 block text-xs text-ink-faint">
                          {relativeTime(event.at)}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-xl border border-dashed border-line px-3 py-4 text-xs text-ink-faint">
                  Add a lead or move one through the pipeline and it will show up here.
                </p>
              )}
            </div>
          </div>
        </Panel>
      </div>

      {/* Top agents */}
      <Panel title="Agent leaderboard" subtitle="By open pipeline value in the sample data">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {agents.map((agent) => {
            const owned = leads.filter((lead) => lead.ownerId === agent.id)
            const value = owned.reduce((sum, lead) => sum + (Number(lead.value) || 0), 0)
            const won = owned.filter((lead) => lead.status === 'Won').length

            return (
              <div
                key={agent.id}
                className="flex items-center gap-3 rounded-xl border border-line px-3.5 py-3"
              >
                <Avatar name={agent.name} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="font-display truncate text-sm font-bold text-ink">{agent.name}</p>
                  <p className="mt-0.5 truncate text-xs text-ink-faint">{agent.role}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-display text-sm font-bold text-ink">{formatValue(value)}</p>
                  <p className="mt-0.5 text-xs text-ink-faint">
                    {owned.length} leads · {won} won
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </Panel>
    </div>
  )
}
