import { useMemo, useState } from 'react'
import { useHrm, attendanceTrends, attendanceRate } from '../store.jsx'
import DataTable from '../../shared/DataTable.jsx'
import { Avatar, DemoNotice, Panel, Segmented, StatusPill } from '../../shared/ui.jsx'
import {
  BarChart,
  CHART_COLORS,
  ChartLegend,
  HBarChart,
  LineChart,
} from '../../shared/charts.jsx'
import { formatPercent } from '../../shared/format.js'
import { LEAVE_TYPE_TONES } from '../utils.js'

/**
 * Reports.
 *
 * The people and process numbers, over a period you choose. Everything is
 * computed from the sample data in your browser.
 */

const PERIODS = [
  { value: '4', label: 'Last 4 weeks' },
  { value: '8', label: 'Last 8 weeks' },
  { value: '12', label: 'Last 12 weeks' },
]

export default function Reports({ onOpenEmployee }) {
  const { employees, departments, attendance, leaves } = useHrm()

  const [period, setPeriod] = useState('8')

  const trends = useMemo(() => attendanceTrends(attendance, Number(period)), [attendance, period])

  const departmentById = useMemo(
    () => Object.fromEntries(departments.map((department) => [department.id, department])),
    [departments],
  )

  const absenteeism = useMemo(
    () =>
      departments
        .map((department) => {
          const staff = employees.filter(
            (employee) => employee.departmentId === department.id,
          )
          const ids = new Set(staff.map((employee) => employee.id))
          const records = attendance.filter((record) => ids.has(record.employeeId))
          const absent = records.filter((record) => record.status === 'Absent').length

          return {
            label: department.name,
            value: records.length ? Number(((absent / records.length) * 100).toFixed(1)) : 0,
            headcount: staff.length,
          }
        })
        .sort((a, b) => b.value - a.value),
    [departments, employees, attendance],
  )

  const leaveUtilisation = useMemo(() => {
    const types = ['Sick', 'Casual', 'Earned', 'Parental', 'Loss of Pay']
    return types.map((type) => {
      const rows = leaves.filter((leave) => leave.type === type)
      return {
        label: type,
        value: rows.reduce((sum, leave) => sum + leave.days, 0),
        requests: rows.length,
      }
    })
  }, [leaves])

  const summary = useMemo(() => {
    const records = attendance
    const absent = records.filter((record) => record.status === 'Absent').length
    const onLeave = records.filter((record) => record.status === 'On Leave').length
    const present = records.filter((record) => record.status === 'Present').length
    const wfh = records.filter((record) => record.status === 'Work From Home').length
    const half = records.filter((record) => record.status === 'Half Day').length
    const totalHours = records.reduce((sum, record) => sum + (record.hours || 0), 0)

    return {
      total: records.length,
      absent,
      onLeave,
      present,
      wfh,
      half,
      totalHours: Math.round(totalHours),
      absenteeRate: records.length ? (absent / records.length) * 100 : 0,
    }
  }, [attendance])

  const people = useMemo(
    () =>
      employees
        .map((employee) => {
          const records = attendance.filter((record) => record.employeeId === employee.id)
          const absent = records.filter((record) => record.status === 'Absent').length
          const leaveDays = leaves
            .filter((leave) => leave.employeeId === employee.id && leave.status === 'Approved')
            .reduce((sum, leave) => sum + leave.days, 0)

          return {
            id: employee.id,
            name: employee.name,
            department: departmentById[employee.departmentId]?.name ?? '—',
            designation: employee.designation,
            rate: attendanceRate(attendance, employee.id),
            absent,
            leaveDays,
          }
        })
        .sort((a, b) => a.rate - b.rate),
    [employees, attendance, leaves, departmentById],
  )

  const columns = [
    {
      key: 'name',
      header: 'Employee',
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold text-ink">{row.name}</p>
            <p className="truncate text-xs text-ink-faint">{row.designation}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'department',
      header: 'Department',
      width: '11rem',
      render: (row) => <span className="text-sm text-ink-soft">{row.department}</span>,
    },
    {
      key: 'rate',
      header: 'Attendance',
      align: 'right',
      width: '8rem',
      render: (row) => (
        <span className="font-mono text-sm text-ink-soft">{formatPercent(row.rate)}</span>
      ),
    },
    {
      key: 'absent',
      header: 'Absent days',
      align: 'right',
      width: '8rem',
      render: (row) => (
        <span className="font-mono text-sm text-ink-soft">{row.absent}</span>
      ),
    },
    {
      key: 'leave',
      header: 'Leave taken',
      align: 'right',
      width: '8rem',
      render: (row) => (
        <span className="font-mono text-sm text-ink-soft">{row.leaveDays}</span>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        A report over the sample records in your browser. These are illustrative figures for a
        fictional studio, not real workforce data.
      </DemoNotice>

      <Panel
        title="Reporting period"
        subtitle="Changing the period re-computes every chart and table below"
        action={<Segmented options={PERIODS} value={period} onChange={setPeriod} size="sm" />}
      >
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Attendance records', value: summary.total, note: 'Days on record' },
            {
              label: 'Absentee rate',
              value: formatPercent(summary.absenteeRate),
              note: `${summary.absent} absent days`,
            },
            {
              label: 'Hours logged',
              value: summary.totalHours.toLocaleString('en-IN'),
              note: 'Across the whole sample team',
            },
            {
              label: 'Leave taken',
              value: `${summary.onLeave}`,
              note: 'Days recorded as on leave',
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

      <Panel title="Attendance trend" subtitle="Present and absent, week by week">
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
          ]}
          height={250}
        />
        <ChartLegend
          className="mt-3"
          series={[
            { name: 'Present', color: CHART_COLORS.navy },
            { name: 'Absent', color: CHART_COLORS.danger },
          ]}
        />
      </Panel>

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Absenteeism by department" subtitle="Percentage of days marked absent">
          <BarChart
            data={absenteeism.map((entry) => ({
              label: entry.label,
              value: entry.value,
              color: CHART_COLORS.warning,
            }))}
            height={220}
            valueSuffix="%"
          />
        </Panel>

        <Panel title="Leave utilisation" subtitle="Days taken by leave type">
          <HBarChart
            data={leaveUtilisation}
            color={CHART_COLORS.blue}
            formatValue={(value) => `${value} days`}
          />
          <ul className="mt-4 flex flex-wrap gap-2">
            {leaveUtilisation.map((entry) => (
              <li key={entry.label}>
                <StatusPill tone={LEAVE_TYPE_TONES[entry.label] ?? 'neutral'}>
                  {entry.label}: {entry.requests} request{entry.requests === 1 ? '' : 's'}
                </StatusPill>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel
        title="Attendance summary"
        subtitle="Everyone in the sample team, lowest attendance first"
      >
        <DataTable
          columns={columns}
          rows={people}
          rowKey={(row) => row.id}
          onRowClick={(row) => {
            const employee = employees.find((item) => item.id === row.id)
            if (employee) onOpenEmployee(employee)
          }}
          empty={{ title: 'Nobody to report on', description: 'Add an employee to the sample team.' }}
        />
      </Panel>
    </div>
  )
}
