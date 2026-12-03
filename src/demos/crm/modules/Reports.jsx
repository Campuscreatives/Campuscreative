import { useMemo, useState } from 'react'
import { useCrm, agentPerformance, countBy, monthlyConversion } from '../store.jsx'
import DataTable from '../../shared/DataTable.jsx'
import { Avatar, DemoNotice, Panel, Segmented, StatusPill } from '../../shared/ui.jsx'
import {
  BarChart,
  CHART_COLORS,
  ChartLegend,
  DonutChart,
  HBarChart,
  LineChart,
} from '../../shared/charts.jsx'
import { formatCurrency, formatPercent } from '../../shared/format.js'
import { SOURCES, STAGES, STAGE_TONES, formatValue } from '../utils.js'

/**
 * Reports and analytics.
 *
 * The numbers a manager would pull before a review, computed from the sample
 * dataset. The date range filter re-computes every figure on the page.
 */

const RANGES = [
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
  { value: '180', label: 'Last 6 months' },
  { value: 'all', label: 'All time' },
]

export default function Reports({ onOpenLead }) {
  const { leads, agents } = useCrm()

  const [range, setRange] = useState('180')

  const scoped = useMemo(() => {
    if (range === 'all') return leads
    const cutoff = new Date(Date.now() - Number(range) * 86400000).toISOString()
    return leads.filter((lead) => lead.createdAt >= cutoff)
  }, [leads, range])

  const total = scoped.length
  const won = scoped.filter((lead) => lead.status === 'Won')
  const lost = scoped.filter((lead) => lead.status === 'Lost')
  const open = scoped.filter((lead) => lead.status !== 'Won' && lead.status !== 'Lost')

  const totalValue = scoped.reduce((sum, lead) => sum + (Number(lead.value) || 0), 0)
  const wonValue = won.reduce((sum, lead) => sum + (Number(lead.value) || 0), 0)

  const conversionRate = total ? (won.length / total) * 100 : 0
  const winRate = won.length + lost.length ? (won.length / (won.length + lost.length)) * 100 : 0
  const averageValue = total ? totalValue / total : 0

  const trend = useMemo(() => monthlyConversion(scoped, 6), [scoped])

  const sourceData = useMemo(() => {
    const counts = countBy(scoped, 'source')
    return SOURCES.map((source) => ({
      label: source,
      value: counts.get(source) ?? 0,
    })).sort((a, b) => b.value - a.value)
  }, [scoped])

  const stageData = useMemo(() => {
    const counts = countBy(scoped, 'stage')
    return STAGES.map((stage) => ({
      label: stage,
      value: counts.get(stage) ?? 0,
    }))
  }, [scoped])

  const performance = useMemo(() => agentPerformance(scoped, agents), [scoped, agents])

  const topOpportunities = useMemo(
    () => [...open].sort((a, b) => (Number(b.value) || 0) - (Number(a.value) || 0)).slice(0, 8),
    [open],
  )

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
      key: 'stage',
      header: 'Stage',
      width: '8rem',
      render: (lead) => <StatusPill tone={STAGE_TONES[lead.stage]}>{lead.stage}</StatusPill>,
    },
    {
      key: 'value',
      header: 'Value',
      align: 'right',
      width: '8rem',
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
        Every figure on this page is calculated from the sample leads in your browser over the
        selected range. These are not CampusCreatives business figures.
      </DemoNotice>

      <Panel
        title="Reporting period"
        subtitle="Changing the range re-computes every chart and table below"
        action={<Segmented options={RANGES} value={range} onChange={setRange} size="sm" />}
      >
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {[
            { label: 'Leads in range', value: total, note: 'Created in the selected period' },
            {
              label: 'Conversion rate',
              value: formatPercent(conversionRate),
              note: `${won.length} converted from ${total} leads`,
            },
            {
              label: 'Win rate',
              value: formatPercent(winRate),
              note: 'Won as a share of decided leads',
            },
            {
              label: 'Pipeline value',
              value: formatCurrency(totalValue),
              note: `${formatValue(averageValue)} average per lead`,
            },
            {
              label: 'Closed won',
              value: formatCurrency(wonValue),
              note: `${won.length} deals signed`,
            },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-line px-4 py-3.5">
              <p className="text-xs font-medium text-ink-faint">{item.label}</p>
              <p className="font-display mt-1.5 text-xl leading-none font-bold text-ink">
                {item.value}
              </p>
              <p className="mt-1.5 text-[0.6875rem] leading-relaxed text-ink-faint">{item.note}</p>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel title="Conversion over time" subtitle="Leads created and leads converted, by month">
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
            className="mt-3"
            series={[
              { name: 'Leads created', color: CHART_COLORS.navy },
              { name: 'Converted', color: CHART_COLORS.accent },
            ]}
          />
        </Panel>

        <Panel title="Source mix" subtitle="Where the leads in range came from">
          <DonutChart
            data={sourceData}
            size={160}
            thickness={22}
            centerValue={total}
            centerLabel="Leads"
          />
          <HBarChart className="mt-5" data={sourceData} formatValue={(value) => `${value}`} />
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Stage funnel" subtitle="How many leads sit at each stage">
          <BarChart
            data={stageData.map((stage) => ({
              label: stage.label,
              value: stage.value,
              color:
                stage.label === 'Won'
                  ? CHART_COLORS.success
                  : stage.label === 'Lost'
                    ? CHART_COLORS.danger
                    : CHART_COLORS.blue,
            }))}
            height={230}
          />
        </Panel>

        <Panel title="Agent leaderboard" subtitle="Closed value in the selected range">
          <ul className="flex flex-col gap-3">
            {performance
              .slice()
              .sort((a, b) => b.wonValue - a.wonValue)
              .map((agent) => (
                <li key={agent.id} className="flex items-center gap-3">
                  <Avatar name={agent.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display truncate text-sm font-bold text-ink">{agent.name}</p>
                    <p className="mt-0.5 truncate text-xs text-ink-faint">{agent.role}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-display text-sm font-bold text-ink">
                      {formatValue(agent.wonValue)}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-faint">
                      {agent.wonCount} won · {agent.conversionRate.toFixed(0)}%
                    </p>
                  </div>
                </li>
              ))}
          </ul>
        </Panel>
      </div>

      <Panel
        title="Top open opportunities"
        subtitle="The largest sample leads still in the pipeline"
      >
        <DataTable
          columns={columns}
          rows={topOpportunities}
          rowKey={(lead) => lead.id}
          onRowClick={onOpenLead}
          empty={{
            title: 'Nothing open in this range',
            description: 'Change the reporting period to see more of the sample pipeline.',
          }}
        />
      </Panel>
    </div>
  )
}
