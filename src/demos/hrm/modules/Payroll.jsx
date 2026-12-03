import { useMemo, useState } from 'react'
import { useHrm, departmentCost, payrollFigures } from '../store.jsx'
import DataTable from '../../shared/DataTable.jsx'
import { Avatar, DemoNotice, Panel, Segmented, StatusPill } from '../../shared/ui.jsx'
import { BarChart, CHART_COLORS, HBarChart } from '../../shared/charts.jsx'
import { formatCurrency, formatPercent } from '../../shared/format.js'
import { formatSalary } from '../utils.js'

/**
 * Payroll overview.
 *
 * A monthly view of what the sample team costs, what is deducted and what
 * lands in the bank. The month selector changes the figures, because a
 * payroll view that only ever shows one month is not much of a view.
 */

const MONTHS = ['2026-08', '2026-09', '2026-10', '2026-11', '2026-12']

/** A sample month shifts the numbers slightly, so the months are not copies. */
function monthFactor(monthKey) {
  const index = Math.max(0, MONTHS.indexOf(monthKey))
  return 1 + index * 0.012
}

export default function Payroll() {
  const { employees, departments } = useHrm()

  const [month, setMonth] = useState(MONTHS[MONTHS.length - 1])

  const factor = monthFactor(month)

  const figures = useMemo(() => {
    const base = payrollFigures(employees, month)
    return {
      ...base,
      gross: Math.round(base.gross * factor),
      pf: Math.round(base.pf * factor),
      professionalTax: Math.round(base.professionalTax * factor),
      incomeTax: Math.round(base.incomeTax * factor),
      deductions: Math.round(base.deductions * factor),
      net: Math.round(base.net * factor),
    }
  }, [employees, month, factor])

  const cost = useMemo(
    () =>
      departmentCost(employees, departments).map((entry) => ({
        ...entry,
        value: Math.round(entry.value * factor),
      })),
    [employees, departments, factor],
  )

  const distribution = useMemo(() => {
    const bands = [
      { label: 'Under 40K', value: 0 },
      { label: '40K – 60K', value: 0 },
      { label: '60K – 80K', value: 0 },
      { label: '80K and above', value: 0 },
    ]

    employees
      .filter((employee) => employee.status !== 'Resigned')
      .forEach((employee) => {
        const salary = employee.monthlySalary
        if (salary < 40000) bands[0].value += 1
        else if (salary < 60000) bands[1].value += 1
        else if (salary < 80000) bands[2].value += 1
        else bands[3].value += 1
      })

    return bands
  }, [employees])

  const departmentById = useMemo(
    () => Object.fromEntries(departments.map((department) => [department.id, department])),
    [departments],
  )

  const rows = useMemo(
    () =>
      employees
        .filter((employee) => employee.status !== 'Resigned')
        .map((employee) => {
          const gross = Math.round(employee.monthlySalary * factor)
          const pf = Math.round(gross * 0.12)
          const professionalTax = Math.round(gross * 0.02)
          const incomeTax = Math.round(gross * 0.08)
          const deductions = pf + professionalTax + incomeTax

          return {
            id: employee.id,
            name: employee.name,
            department: departmentById[employee.departmentId]?.name ?? '—',
            gross,
            deductions,
            net: gross - deductions,
          }
        })
        .sort((a, b) => b.gross - a.gross),
    [employees, departmentById, factor],
  )

  const columns = [
    {
      key: 'name',
      header: 'Employee',
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <p className="truncate font-display text-sm font-bold text-ink">{row.name}</p>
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
      key: 'gross',
      header: 'Gross',
      align: 'right',
      width: '8rem',
      render: (row) => (
        <span className="font-mono text-sm text-ink-soft">{formatCurrency(row.gross)}</span>
      ),
    },
    {
      key: 'deductions',
      header: 'Deductions',
      align: 'right',
      width: '8rem',
      render: (row) => (
        <span className="font-mono text-sm text-[#B42318]">
          −{formatCurrency(row.deductions)}
        </span>
      ),
    },
    {
      key: 'net',
      header: 'Net pay',
      align: 'right',
      width: '8rem',
      render: (row) => (
        <span className="font-display text-sm font-semibold text-ink">
          {formatCurrency(row.net)}
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        Sample payroll figures calculated from the salaries in this demo. They are not real pay
        data and nothing here is a payroll run.
      </DemoNotice>

      <Panel
        title="Payroll period"
        subtitle="Changing the month changes every figure on this page"
        action={
          <Segmented
            options={MONTHS.map((monthKey) => ({
              value: monthKey,
              label: new Date(`${monthKey}-01`).toLocaleDateString('en-IN', {
                month: 'short',
                year: '2-digit',
              }),
            }))}
            value={month}
            onChange={setMonth}
            size="sm"
          />
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {[
            { label: 'People on payroll', value: figures.headcount, note: 'Active and on probation' },
            { label: 'Gross pay', value: formatCurrency(figures.gross), note: 'Before deductions' },
            { label: 'Provident fund', value: formatCurrency(figures.pf), note: '12% of gross' },
            {
              label: 'Total deductions',
              value: formatCurrency(figures.deductions),
              note: 'PF, professional tax and income tax',
            },
            { label: 'Net pay', value: formatCurrency(figures.net), note: 'What lands in the bank' },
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

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Cost by department" subtitle="Monthly payroll cost per team">
          <HBarChart
            data={cost}
            color={CHART_COLORS.blue}
            formatValue={(value) => formatCurrency(value)}
          />
        </Panel>

        <Panel title="Salary distribution" subtitle="How the sample team is paid">
          <BarChart
            data={distribution.map((band) => ({
              label: band.label,
              value: band.value,
              color: CHART_COLORS.accent,
            }))}
            height={220}
          />
          <p className="mt-3 text-xs text-ink-faint">
            The median salary in the sample team is{' '}
            {formatSalary(
              Math.round(
                employees
                  .filter((employee) => employee.status !== 'Resigned')
                  .map((employee) => employee.monthlySalary)
                  .sort((a, b) => a - b)[
                  Math.floor(
                    employees.filter((employee) => employee.status !== 'Resigned').length / 2,
                  )] ?? 0,
              ),
            )}
            .
          </p>
        </Panel>
      </div>

      <Panel
        title="Payroll statement"
        subtitle={`${rows.length} people on the sample payroll for ${month}`}
        action={
          <StatusPill tone="outline">
            {formatPercent(figures.gross ? (figures.deductions / figures.gross) * 100 : 0)} deducted
          </StatusPill>
        }
      >
        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(row) => row.id}
          empty={{ title: 'Nobody on the payroll', description: 'Add an employee to see them here.' }}
        />
      </Panel>
    </div>
  )
}
