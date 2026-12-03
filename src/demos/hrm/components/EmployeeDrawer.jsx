import { useMemo } from 'react'
import { Drawer } from '../../shared/Overlay.jsx'
import { Avatar, ProgressBar, StatusPill } from '../../shared/ui.jsx'
import { Sparkline, CHART_COLORS } from '../../shared/charts.jsx'
import { formatDate, relativeTime } from '../../shared/format.js'
import { ATTENDANCE_TONES, EMPLOYEE_TONES, LEAVE_TONES, formatSalary } from '../utils.js'

/**
 * The employee profile drawer.
 *
 * One person: their details, their attendance record, their leave history
 * and their performance rating.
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

export default function EmployeeDrawer({
  open,
  onClose,
  employee,
  department,
  attendance = [],
  leaves = [],
}) {
  const records = useMemo(
    () =>
      attendance
        .filter((record) => record.employeeId === employee?.id)
        .sort((a, b) => (a.date < b.date ? 1 : -1)),
    [attendance, employee?.id],
  )

  const recent = records.slice(0, 10)

  const employeeLeaves = useMemo(
    () =>
      leaves
        .filter((leave) => leave.employeeId === employee?.id)
        .sort((a, b) => (a.appliedAt < b.appliedAt ? 1 : -1)),
    [leaves, employee?.id],
  )

  if (!employee) return null

  const worked = records.filter(
    (record) => record.status !== 'Absent' && record.status !== 'On Leave',
  ).length
  const rate = records.length ? (worked / records.length) * 100 : 0
  const averageHours = records.length
    ? records.reduce((sum, record) => sum + (record.hours || 0), 0) / records.length
    : 0

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={employee.name}
      description={`${employee.designation} · ${department?.name ?? 'No department'}`}
      footer={
        <button
          type="button"
          onClick={onClose}
          className="font-display inline-flex h-10 items-center rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
        >
          Close
        </button>
      }
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-start gap-3">
          <Avatar name={employee.name} size="lg" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-base font-bold text-ink">{employee.name}</p>
            <p className="mt-0.5 truncate text-sm text-ink-soft">{employee.email}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <StatusPill tone={EMPLOYEE_TONES[employee.status] ?? 'neutral'} dot>
                {employee.status}
              </StatusPill>
              <StatusPill tone="outline">{employee.location}</StatusPill>
              {employee.performanceRating ? (
                <StatusPill tone="brand">Rated {employee.performanceRating} / 5</StatusPill>
              ) : null}
            </div>
          </div>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <Detail label="Designation">{employee.designation}</Detail>
          <Detail label="Department">{department?.name ?? '—'}</Detail>
          <Detail label="Manager">{employee.managerName ?? 'None'}</Detail>
          <Detail label="Joined on">{formatDate(employee.joinedAt)}</Detail>
          <Detail label="Phone">{employee.phone || '—'}</Detail>
          <Detail label="Monthly salary">{formatSalary(employee.monthlySalary)}</Detail>
        </dl>

        <div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-display text-sm font-bold text-ink">Attendance rate</p>
            <p className="font-display text-sm font-bold text-ink">{rate.toFixed(1)}%</p>
          </div>
          <ProgressBar
            value={rate}
            className="mt-2"
            tone={rate >= 90 ? 'success' : rate >= 75 ? 'brand' : 'warning'}
            label={`${employee.name} attendance rate`}
          />
          <p className="mt-2 text-xs text-ink-faint">
            {records.length} days on record · {averageHours.toFixed(1)} hours a day on average ·{' '}
            {employee.leaveBalance} days of leave left
          </p>
        </div>

        {recent.length ? (
          <div>
            <p className="font-display mb-2 text-sm font-bold text-ink">Recent attendance</p>
            <div className="rounded-xl border border-line p-3">
              <Sparkline
                points={[...recent].reverse().map((record) => record.hours || 0)}
                color={CHART_COLORS.blue}
              />
            </div>
            <ul className="mt-3 flex flex-col divide-y divide-line-soft">
              {recent.map((record) => (
                <li key={record.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                  <span className="w-24 shrink-0 text-sm text-ink-soft">{record.date}</span>
                  <StatusPill tone={ATTENDANCE_TONES[record.status] ?? 'neutral'}>
                    {record.status}
                  </StatusPill>
                  <span className="ml-auto font-mono text-xs text-ink-faint">
                    {record.checkIn ? `${record.checkIn} – ${record.checkOut}` : '—'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div>
          <p className="font-display mb-2 text-sm font-bold text-ink">Leave history</p>
          {employeeLeaves.length ? (
            <ul className="flex flex-col divide-y divide-line-soft">
              {employeeLeaves.map((leave) => (
                <li key={leave.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-bold text-ink">{leave.type}</span>
                    <StatusPill tone={LEAVE_TONES[leave.status]}>{leave.status}</StatusPill>
                    <span className="text-xs text-ink-faint">
                      {leave.from} to {leave.to}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{leave.reason}</p>
                  <p className="mt-1 text-xs text-ink-faint">
                    {leave.days} day{leave.days === 1 ? '' : 's'} · applied{' '}
                    {relativeTime(leave.appliedAt)}
                    {leave.decidedBy ? ` · decided by ${leave.decidedBy}` : ''}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-dashed border-line bg-brand-50/40 px-3.5 py-4 text-sm text-ink-faint">
              No leave has been requested for this person in the sample data.
            </p>
          )}
        </div>
      </div>
    </Drawer>
  )
}
