import { useMemo, useState } from 'react'
import { useHrm } from '../store.jsx'
import { Avatar, DemoNotice, Panel, ProgressBar, StatCard, StatusPill } from '../../shared/ui.jsx'
import { BarChart, CHART_COLORS, ChartLegend, DonutChart } from '../../shared/charts.jsx'
import { useToast } from '../../shared/Toast.jsx'

/**
 * Performance.
 *
 * The review cycle: how the sample team is rated, who is doing well, and
 * where the ratings need a second look.
 */

const BANDS = [
  { label: 'Needs support', min: 0, max: 2.9, color: CHART_COLORS.danger },
  { label: 'Developing', min: 3, max: 3.9, color: CHART_COLORS.warning },
  { label: 'Strong', min: 4, max: 4.4, color: CHART_COLORS.blue },
  { label: 'Outstanding', min: 4.5, max: 5, color: CHART_COLORS.success },
]

export default function Performance({ onOpenEmployee }) {
  const { employees, updateEmployee } = useHrm()
  const { toast } = useToast()

  const [editingId, setEditingId] = useState(null)
  const [draftRating, setDraftRating] = useState('4')

  const rated = useMemo(
    () => employees.filter((employee) => employee.performanceRating > 0),
    [employees],
  )

  const average = useMemo(() => {
    if (!rated.length) return 0
    return rated.reduce((sum, employee) => sum + employee.performanceRating, 0) / rated.length
  }, [rated])

  const bandCounts = useMemo(
    () =>
      BANDS.map((band) => ({
        label: band.label,
        value: rated.filter(
          (employee) =>
            employee.performanceRating >= band.min && employee.performanceRating <= band.max,
        ).length,
        color: band.color,
      })),
    [rated],
  )

  const topPerformers = useMemo(
    () => [...rated].sort((a, b) => b.performanceRating - a.performanceRating).slice(0, 5),
    [rated],
  )

  const needsAttention = useMemo(
    () => [...rated].sort((a, b) => a.performanceRating - b.performanceRating).slice(0, 5),
    [rated],
  )

  const histogram = useMemo(() => {
    const buckets = [
      { label: '3.0', value: 0 },
      { label: '3.5', value: 0 },
      { label: '4.0', value: 0 },
      { label: '4.5', value: 0 },
      { label: '5.0', value: 0 },
    ]

    rated.forEach((employee) => {
      const index = Math.min(4, Math.max(0, Math.round((employee.performanceRating - 3) / 0.5)))
      buckets[index].value += 1
    })

    return buckets
  }, [rated])

  const saveRating = (employee) => {
    const rating = Math.min(5, Math.max(0, Number(draftRating) || 0))
    updateEmployee(employee.id, { performanceRating: rating })
    toast(`${employee.name}'s rating was set to ${rating}.`, 'success')
    setEditingId(null)
  }

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        Sample review data. Ratings are illustrative and belong to no real person or team.
      </DemoNotice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="People rated" value={rated.length} tone="brand" />
        <StatCard
          label="Average rating"
          value={average.toFixed(2)}
          tone="blue"
          hint="Out of five"
        />
        <StatCard
          label="Rated 4.5 and above"
          value={rated.filter((employee) => employee.performanceRating >= 4.5).length}
          tone="success"
        />
        <StatCard
          label="Needs a conversation"
          value={rated.filter((employee) => employee.performanceRating < 3.5).length}
          tone="warning"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="Rating distribution" subtitle="How the sample team is rated">
          <BarChart
            data={histogram.map((bucket) => ({
              label: bucket.label,
              value: bucket.value,
              color: CHART_COLORS.blue,
            }))}
            height={220}
          />
          <ChartLegend
            className="mt-3"
            series={[{ name: 'People at each rating', color: CHART_COLORS.blue }]}
          />
        </Panel>

        <Panel title="Rating bands" subtitle="Where the sample ratings sit">
          <DonutChart
            data={bandCounts}
            size={160}
            thickness={22}
            centerValue={rated.length}
            centerLabel="Rated"
          />
          <ul className="mt-5 flex flex-col gap-2.5">
            {bandCounts.map((band) => (
              <li key={band.label} className="flex items-center gap-3 text-sm">
                <span className="min-w-0 flex-1 truncate text-ink-soft">{band.label}</span>
                <span className="font-display shrink-0 font-semibold text-ink">{band.value}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Top performers" subtitle="The highest rated in the sample team">
          <ul className="flex flex-col gap-3">
            {topPerformers.map((employee, index) => (
              <li key={employee.id} className="flex items-center gap-3">
                <span className="font-display w-5 shrink-0 text-center text-xs font-bold text-ink-faint">
                  {index + 1}
                </span>
                <Avatar name={employee.name} size="sm" />
                <button
                  type="button"
                  onClick={() => onOpenEmployee(employee)}
                  className="min-w-0 flex-1 truncate text-left"
                >
                  <p className="truncate text-sm font-medium text-ink hover:text-brand-700">
                    {employee.name}
                  </p>
                  <p className="truncate text-xs text-ink-faint">{employee.designation}</p>
                </button>
                <div className="w-24 shrink-0">
                  <ProgressBar
                    value={(employee.performanceRating / 5) * 100}
                    tone="success"
                    label={`${employee.name} rating`}
                  />
                </div>
                <span className="font-display w-10 shrink-0 text-right text-sm font-bold text-ink">
                  {employee.performanceRating.toFixed(1)}
                </span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Needs a conversation" subtitle="The lowest rated in the sample team">
          <ul className="flex flex-col gap-3">
            {needsAttention.map((employee) => (
              <li key={employee.id} className="flex items-center gap-3">
                <Avatar name={employee.name} size="sm" />
                <button
                  type="button"
                  onClick={() => onOpenEmployee(employee)}
                  className="min-w-0 flex-1 truncate text-left"
                >
                  <p className="truncate text-sm font-medium text-ink hover:text-brand-700">
                    {employee.name}
                  </p>
                  <p className="truncate text-xs text-ink-faint">{employee.designation}</p>
                </button>
                <div className="w-24 shrink-0">
                  <ProgressBar
                    value={(employee.performanceRating / 5) * 100}
                    tone="warning"
                    label={`${employee.name} rating`}
                  />
                </div>
                <span className="font-display w-10 shrink-0 text-right text-sm font-bold text-ink">
                  {employee.performanceRating.toFixed(1)}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel
        title="Review cycle"
        subtitle="Adjust a sample rating and watch the charts move"
        action={<StatusPill tone="brand">Cycle in progress</StatusPill>}
      >
        <ul className="flex flex-col divide-y divide-line-soft">
          {rated.slice(0, 12).map((employee) => (
            <li key={employee.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
              <Avatar name={employee.name} size="sm" />
              <button
                type="button"
                onClick={() => onOpenEmployee(employee)}
                className="min-w-0 flex-1 truncate text-left"
              >
                <p className="truncate text-sm font-medium text-ink hover:text-brand-700">
                  {employee.name}
                </p>
                <p className="truncate text-xs text-ink-faint">{employee.designation}</p>
              </button>

              {editingId === employee.id ? (
                <div className="flex items-center gap-2">
                  <label className="sr-only" htmlFor={`rating-${employee.id}`}>
                    Rating for {employee.name}
                  </label>
                  <input
                    id={`rating-${employee.id}`}
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={draftRating}
                    onChange={(event) => setDraftRating(event.target.value)}
                    className="h-8 w-20 rounded-lg border border-line bg-white px-2 font-mono text-xs text-ink focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => saveRating(employee)}
                    className="font-display inline-flex h-8 items-center rounded-lg bg-brand-900 px-2.5 text-[0.6875rem] font-semibold text-white transition-colors hover:bg-brand-800"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="font-display inline-flex h-8 items-center rounded-lg border border-line bg-white px-2.5 text-[0.6875rem] font-semibold text-ink-soft transition-colors hover:border-brand-300"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-24 shrink-0">
                    <ProgressBar
                      value={(employee.performanceRating / 5) * 100}
                      tone={employee.performanceRating >= 4 ? 'success' : 'brand'}
                      label={`${employee.name} rating`}
                    />
                  </div>
                  <span className="font-display w-10 shrink-0 text-right text-sm font-bold text-ink">
                    {employee.performanceRating.toFixed(1)}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(employee.id)
                      setDraftRating(String(employee.performanceRating))
                    }}
                    className="font-display inline-flex h-7 shrink-0 items-center rounded-lg border border-line bg-white px-2.5 text-[0.6875rem] font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
                  >
                    Change
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
