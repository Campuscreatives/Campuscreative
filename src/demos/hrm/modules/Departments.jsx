import { useMemo, useState } from 'react'
import { useHrm, attendanceRate } from '../store.jsx'
import { Avatar, DemoNotice, Panel, ProgressBar, StatusPill } from '../../shared/ui.jsx'
import { HBarChart, CHART_COLORS } from '../../shared/charts.jsx'
import { formatCurrency } from '../../shared/format.js'
import { EMPLOYEE_TONES, formatSalary } from '../utils.js'

/**
 * Departments.
 *
 * What each team in the sample studio does, who leads it, how many people it
 * has and how its attendance has been running.
 */

export default function Departments({ onOpenEmployee }) {
  const { employees, departments, attendance } = useHrm()

  const [selectedId, setSelectedId] = useState(departments[0]?.id ?? null)

  const detail = useMemo(() => {
    const staff = employees.filter((employee) => employee.departmentId === selectedId)
    const rates = staff.map((employee) => attendanceRate(attendance, employee.id))
    const average = rates.length ? rates.reduce((sum, rate) => sum + rate, 0) / rates.length : 0
    const payroll = staff.reduce((sum, employee) => sum + employee.monthlySalary, 0)

    return { staff, average, payroll }
  }, [employees, attendance, selectedId])

  const headcounts = useMemo(
    () =>
      departments.map((department) => ({
        label: department.name,
        value: employees.filter((employee) => employee.departmentId === department.id).length,
      })),
    [departments, employees],
  )

  const selected = departments.find((department) => department.id === selectedId)

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        The sample department structure. Headcounts, budgets and attendance rates are computed
        from the people in your browser.
      </DemoNotice>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid gap-4 sm:grid-cols-2">
          {departments.map((department) => {
            const staff = employees.filter(
              (employee) => employee.departmentId === department.id,
            )
            const isSelected = department.id === selectedId

            return (
              <button
                key={department.id}
                type="button"
                onClick={() => setSelectedId(department.id)}
                aria-pressed={isSelected}
                className={`flex flex-col gap-3 rounded-2xl border p-5 text-left shadow-soft transition-[border-color,box-shadow] duration-200 ${
                  isSelected
                    ? 'border-brand-300 bg-white shadow-lift'
                    : 'border-line bg-white hover:border-brand-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-ink">{department.name}</p>
                    <p className="mt-0.5 text-xs text-ink-faint">{department.location}</p>
                  </div>
                  <StatusPill tone="outline">{staff.length} people</StatusPill>
                </div>

                <p className="text-sm leading-relaxed text-ink-soft">{department.description}</p>

                <dl className="grid grid-cols-2 gap-3 border-t border-line-soft pt-3">
                  <div>
                    <dt className="text-[0.625rem] tracking-[0.08em] text-ink-faint uppercase">
                      Head
                    </dt>
                    <dd className="mt-1 truncate text-sm font-medium text-ink">
                      {department.headName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.625rem] tracking-[0.08em] text-ink-faint uppercase">
                      Monthly budget
                    </dt>
                    <dd className="mt-1 truncate text-sm font-medium text-ink">
                      {formatCurrency(department.budget)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.625rem] tracking-[0.08em] text-ink-faint uppercase">
                      Open roles
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink">{department.openRoles}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.625rem] tracking-[0.08em] text-ink-faint uppercase">
                      Payroll cost
                    </dt>
                    <dd className="mt-1 truncate text-sm font-medium text-ink">
                      {formatCurrency(
                        staff.reduce((sum, employee) => sum + employee.monthlySalary, 0),
                      )}
                    </dd>
                  </div>
                </dl>
              </button>
            )
          })}
        </div>

        <div className="flex flex-col gap-4">
          <Panel title="Headcount by department" subtitle="Where the sample team sits">
            <HBarChart data={headcounts} color={CHART_COLORS.blue} formatValue={(value) => `${value}`} />
          </Panel>

          {selected ? (
            <Panel title={selected.name} subtitle="The people in this team">
              <div className="mb-4 rounded-xl border border-line bg-brand-50/50 px-3.5 py-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs text-ink-soft">Attendance rate</span>
                  <span className="font-display text-sm font-bold text-ink">
                    {detail.average.toFixed(1)}%
                  </span>
                </div>
                <ProgressBar
                  value={detail.average}
                  className="mt-2"
                  tone={detail.average >= 90 ? 'success' : 'brand'}
                  label={`${selected.name} attendance rate`}
                />
                <p className="mt-2 text-xs text-ink-faint">
                  {detail.staff.length} people · {formatCurrency(detail.payroll)} a month
                </p>
              </div>

              {detail.staff.length ? (
                <ul className="flex flex-col divide-y divide-line-soft">
                  {detail.staff.map((employee) => (
                    <li key={employee.id} className="py-2.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => onOpenEmployee(employee)}
                        className="flex w-full items-center gap-3 text-left"
                      >
                        <Avatar name={employee.name} size="sm" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-ink">{employee.name}</p>
                          <p className="truncate text-xs text-ink-faint">{employee.designation}</p>
                        </div>
                        <StatusPill tone={EMPLOYEE_TONES[employee.status] ?? 'neutral'}>
                          {employee.status}
                        </StatusPill>
                        <span className="w-16 shrink-0 text-right font-mono text-xs text-ink-faint">
                          {formatSalary(employee.monthlySalary)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-xl border border-dashed border-line px-3.5 py-6 text-center text-sm text-ink-faint">
                  No one is in this department in the sample data.
                </p>
              )}
            </Panel>
          ) : null}
        </div>
      </div>
    </div>
  )
}
