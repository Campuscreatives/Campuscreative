import { useMemo, useState } from 'react'
import {
  useHrm,
  attendanceTrends,
  departmentDistribution,
  employeeAttendance,
  todayStats,
} from '../store.jsx'
import { Avatar, DemoNotice, Panel, ProgressBar, StatCard, StatusPill } from '../../shared/ui.jsx'
import { ChartLegend, DonutChart, LineChart, CHART_COLORS } from '../../shared/charts.jsx'
import { formatPercent, relativeTime } from '../../shared/format.js'
import { ATTENDANCE_TONES, LEAVE_TYPE_TONES } from '../utils.js'
import { useToast } from '../../shared/Toast.jsx'

/**
 * The HRM overview.
 *
 * The figures an HR lead checks first thing in the morning: how many people
 * are in, how many are working, who is away and what is waiting for a
 * decision.
 */

export default function Overview({ onOpenEmployee }) {
  const { employees, departments, attendance, leaves, decideLeave } = useHrm()
  const { toast } = useToast()

  const [rejecting, setRejecting] = useState(null)
  const [reason, setReason] = useState('')

  const stats = useMemo(() => todayStats(attendance), [attendance])

  const activeEmployees = useMemo(
    () => employees.filter((employee) => employee.status !== 'Resigned'),
    [employees],
  )

  const distribution = useMemo(
    () => departmentDistribution(employees, departments),
    [employees, departments],
  )

  const trends = useMemo(() => attendanceTrends(attendance, 6), [attendance])

  const pending = useMemo(
    () =>
      leaves
        .filter((leave) => leave.status === 'Pending')
        .sort((a, b) => (a.appliedAt < b.appliedAt ? 1 : -1)),
    [leaves],
  )

  const employeeById = useMemo(
    () => Object.fromEntries(employees.map((employee) => [employee.id, employee])),
    [employees],
  )

  const approve = (leave) => {
    decideLeave(leave.id, 'Approved')
    toast(
      `Leave approved for ${employeeById[leave.employeeId]?.name ?? 'the employee'}.`,
      'success',
    )
  }

  const reject = () => {
    if (!rejecting) return
    decideLeave(rejecting.id, 'Rejected', reason.trim())
    toast(
      `Leave rejected for ${employeeById[rejecting.employeeId]?.name ?? 'the employee'}.`,
      'info',
    )
    setRejecting(null)
    setReason('')
  }

  const pendingByStatus = useMemo(() => {
    const counts = { Pending: 0, Approved: 0, Rejected: 0 }
    leaves.forEach((leave) => {
      if (counts[leave.status] !== undefined) counts[leave.status] += 1
    })
    return counts
  }, [leaves])

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        Sample workforce data. Every number below is calculated from the people, attendance and
        leave records held in your browser.
      </DemoNotice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total employees"
          value={activeEmployees.length}
          tone="brand"
          hint={`${employees.length - activeEmployees.length} no longer active`}
        />
        <StatCard
          label="Present today"
          value={stats.present}
          tone="success"
          hint={`${stats.workFromHome} working from home · ${stats.halfDay} on a half day`}
        />
        <StatCard
          label="Absent today"
          value={stats.absent}
          tone="danger"
          hint={`${stats.total} attendance records for today`}
        />
        <StatCard
          label="On leave today"
          value={stats.onLeave}
          tone="blue"
          hint={`${stats.rate}% attendance rate today`}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel title="Attendance trends" subtitle="Present and absent by week, from the sample book">
          <LineChart
            series={[
              {
                name: 'Present',
                color: CHART_COLORS.navy,
                points: trends.map((bucket) => ({ label: bucket.label, value: bucket.present })),
              },
              {
                name: 'Absent',
                color: CHART_COLORS.danger,
                points: trends.map((bucket) => ({ label: bucket.label, value: bucket.absent })),
              },
              {
                name: 'On leave',
                color: CHART_COLORS.accent,
                points: trends.map((bucket) => ({ label: bucket.label, value: bucket.onLeave })),
              },
            ]}
            height={250}
          />
          <ChartLegend
            className="mt-3"
            series={[
              { name: 'Present', color: CHART_COLORS.navy },
              { name: 'Absent', color: CHART_COLORS.danger },
              { name: 'On leave', color: CHART_COLORS.accent },
            ]}
          />
        </Panel>

        <Panel title="Department distribution" subtitle="Where the sample team sits">
          <DonutChart
            data={distribution}
            size={170}
            thickness={24}
            centerValue={activeEmployees.length}
            centerLabel="People"
          />

          <ul className="mt-5 flex flex-col gap-2.5">
            {distribution.map((entry) => {
              const share = activeEmployees.length
                ? (entry.value / activeEmployees.length) * 100
                : 0
              return (
                <li key={entry.id} className="flex items-center gap-3 text-sm">
                  <span className="min-w-0 flex-1 truncate text-ink-soft">{entry.label}</span>
                  <span className="font-display shrink-0 font-semibold text-ink">{entry.value}</span>
                  <span className="w-12 shrink-0 text-right text-xs text-ink-faint">
                    {share.toFixed(0)}%
                  </span>
                </li>
              )
            })}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel
          title="Pending leave requests"
          subtitle={`${pending.length} waiting for a decision`}
          action={
            <StatusPill tone="warning">
              {pendingByStatus.Pending} pending
            </StatusPill>
          }
        >
          {pending.length ? (
            <ul className="flex flex-col gap-3">
              {pending.map((leave) => {
                const employee = employeeById[leave.employeeId]
                const records = employeeAttendance(attendance, leave.employeeId)

                return (
                  <li key={leave.id} className="rounded-xl border border-line p-3.5">
                    <div className="flex flex-wrap items-start gap-3">
                      <Avatar name={employee?.name ?? 'CC'} size="md" />

                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => employee && onOpenEmployee(employee)}
                          className="font-display truncate text-left text-sm font-bold text-ink hover:text-brand-700"
                        >
                          {employee?.name ?? 'Unknown employee'}
                        </button>
                        <p className="mt-0.5 truncate text-xs text-ink-faint">
                          {employee?.designation ?? '—'}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <StatusPill tone={LEAVE_TYPE_TONES[leave.type] ?? 'neutral'}>
                            {leave.type}
                          </StatusPill>
                          <StatusPill tone="outline">
                            {leave.from} to {leave.to}
                          </StatusPill>
                          <StatusPill tone="outline">
                            {leave.days} day{leave.days === 1 ? '' : 's'}
                          </StatusPill>
                        </div>

                        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{leave.reason}</p>
                        <p className="mt-1 text-xs text-ink-faint">
                          Applied {relativeTime(leave.appliedAt)} ·{' '}
                          {records.length} days on record
                        </p>
                      </div>

                      <div className="flex shrink-0 gap-2">
                        <button
                          type="button"
                          onClick={() => approve(leave)}
                          className="font-display inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-brand-800"
                        >
                          <svg
                            className="h-3.5 w-3.5"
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
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setRejecting(leave)
                            setReason('')
                          }}
                          className="font-display inline-flex h-9 items-center rounded-lg border border-line bg-white px-3 text-xs font-semibold text-ink-soft transition-colors hover:border-[#B42318]/40 hover:text-[#B42318]"
                        >
                          Reject
                        </button>
                      </div>
                    </div>

                    {rejecting?.id === leave.id ? (
                      <div className="mt-3 flex flex-col gap-2 border-t border-line-soft pt-3 sm:flex-row sm:items-center">
                        <label className="min-w-0 flex-1">
                          <span className="sr-only">Reason for rejecting this request</span>
                          <input
                            type="text"
                            value={reason}
                            onChange={(event) => setReason(event.target.value)}
                            placeholder="Why is this being rejected?"
                            className="h-9 w-full rounded-lg border border-line bg-white px-3 text-sm text-ink placeholder:text-ink-faint/70 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={reject}
                          disabled={!reason.trim()}
                          className="font-display inline-flex h-9 items-center justify-center rounded-lg bg-[#B42318] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#8f1c13] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Confirm rejection
                        </button>
                        <button
                          type="button"
                          onClick={() => setRejecting(null)}
                          className="font-display inline-flex h-9 items-center rounded-lg border border-line bg-white px-3 text-xs font-semibold text-ink-soft transition-colors hover:border-brand-300"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="rounded-xl border border-dashed border-line bg-brand-50/40 px-3.5 py-8 text-center text-sm text-ink-faint">
              Nothing is waiting for a decision. Submit a request from Leave Management to see it
              here.
            </p>
          )}
        </Panel>

        <Panel title="Today's attendance" subtitle="Everyone on the book for today">
          <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Present', stats.present, 'success'],
              ['From home', stats.workFromHome, 'brand'],
              ['Half day', stats.halfDay, 'warning'],
              ['Absent', stats.absent, 'danger'],
            ].map(([label, value, tone]) => (
              <div key={label} className="rounded-xl border border-line px-3 py-2.5">
                <p className="text-[0.6875rem] text-ink-faint">{label}</p>
                <p className="font-display mt-1 text-lg leading-none font-bold text-ink">{value}</p>
                <ProgressBar
                  value={stats.total ? (value / stats.total) * 100 : 0}
                  className="mt-2"
                  tone={tone}
                  label={`${label} today`}
                />
              </div>
            ))}
          </div>

          <p className="mb-2 text-sm text-ink-soft">
            Attendance rate today:{' '}
            <span className="font-display font-bold text-ink">{formatPercent(stats.rate)}</span>
          </p>
          <ProgressBar
            value={stats.rate}
            tone={stats.rate >= 85 ? 'success' : 'brand'}
            label="Attendance rate today"
          />

          <ul className="mt-5 flex flex-col divide-y divide-line-soft">
            {attendance
              .filter((record) => record.date === stats.today)
              .slice(0, 10)
              .map((record) => {
                const employee = employeeById[record.employeeId]
                return (
                  <li key={record.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                    <Avatar name={employee?.name ?? 'CC'} size="xs" />
                    <span className="min-w-0 flex-1 truncate text-sm text-ink">
                      {employee?.name ?? 'Unknown'}
                    </span>
                    <StatusPill tone={ATTENDANCE_TONES[record.status] ?? 'neutral'}>
                      {record.status}
                    </StatusPill>
                  </li>
                )
              })}
          </ul>
        </Panel>
      </div>
    </div>
  )
}
