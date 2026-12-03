import { useMemo, useState } from 'react'
import { useHrm, attendanceRate } from '../store.jsx'
import DataTable from '../../shared/DataTable.jsx'
import {
  Avatar,
  DemoNotice,
  Panel,
  SearchInput,
  Select,
  StatusPill,
} from '../../shared/ui.jsx'
import { formatDate } from '../../shared/format.js'
import { EMPLOYEE_TONES, filterEmployees, formatSalary } from '../utils.js'

/**
 * The staff directory.
 *
 * Searchable and filterable, with a profile drawer behind every row.
 */

const BLANK_FILTERS = {
  search: '',
  departmentId: 'all',
  status: 'all',
  location: 'all',
}

export default function Employees({ onAddEmployee, onOpenEmployee }) {
  const { employees, departments, attendance } = useHrm()

  const [filters, setFilters] = useState(BLANK_FILTERS)

  const filtered = useMemo(() => filterEmployees(employees, filters), [employees, filters])

  const departmentById = useMemo(
    () => Object.fromEntries(departments.map((department) => [department.id, department])),
    [departments],
  )

  const locations = useMemo(
    () => Array.from(new Set(employees.map((employee) => employee.location))).sort(),
    [employees],
  )

  const filtersActive =
    filters.departmentId !== 'all' ||
    filters.status !== 'all' ||
    filters.location !== 'all' ||
    filters.search.trim().length > 0

  const columns = [
    {
      key: 'name',
      header: 'Employee',
      render: (employee) => (
        <div className="flex items-center gap-3">
          <Avatar name={employee.name} size="sm" />
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold text-ink">{employee.name}</p>
            <p className="truncate text-xs text-ink-faint">{employee.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'designation',
      header: 'Designation',
      render: (employee) => (
        <div className="min-w-0">
          <p className="truncate text-sm text-ink-soft">{employee.designation}</p>
          <p className="truncate text-xs text-ink-faint">{employee.location}</p>
        </div>
      ),
    },
    {
      key: 'department',
      header: 'Department',
      width: '11rem',
      render: (employee) => (
        <span className="text-sm text-ink-soft">
          {departmentById[employee.departmentId]?.name ?? '—'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      width: '7rem',
      render: (employee) => (
        <StatusPill tone={EMPLOYEE_TONES[employee.status] ?? 'neutral'} dot>
          {employee.status}
        </StatusPill>
      ),
    },
    {
      key: 'attendance',
      header: 'Attendance',
      align: 'right',
      width: '8rem',
      render: (employee) => (
        <span className="font-mono text-sm text-ink-soft">
          {attendanceRate(attendance, employee.id)}%
        </span>
      ),
    },
    {
      key: 'joined',
      header: 'Joined',
      width: '8rem',
      render: (employee) => (
        <span className="text-sm whitespace-nowrap text-ink-soft">
          {formatDate(employee.joinedAt)}
        </span>
      ),
    },
    {
      key: 'salary',
      header: 'Salary',
      align: 'right',
      width: '8rem',
      render: (employee) => (
        <span className="font-display text-sm font-semibold text-ink">
          {formatSalary(employee.monthlySalary)}
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        A sample staff directory. Adding someone here changes the sample counts across every
        module, and nothing is written to a real HR record.
      </DemoNotice>

      <Panel
        title="Directory"
        subtitle={`${filtered.length} of ${employees.length} people`}
        action={
          <button
            type="button"
            onClick={onAddEmployee}
            className="font-display inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-brand-800"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add an employee
          </button>
        }
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <SearchInput
              value={filters.search}
              onChange={(value) => setFilters((current) => ({ ...current, search: value }))}
              placeholder="Search name, email or designation"
              className="w-full sm:max-w-xs"
            />

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              <Select
                value={filters.departmentId}
                onChange={(event) =>
                  setFilters((current) => ({ ...current, departmentId: event.target.value }))
                }
                aria-label="Filter by department"
                className="h-10 w-full py-1.5 text-xs sm:w-auto"
              >
                <option value="all">All departments</option>
                {departments.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </Select>

              <Select
                value={filters.status}
                onChange={(event) =>
                  setFilters((current) => ({ ...current, status: event.target.value }))
                }
                aria-label="Filter by status"
                className="h-10 w-full py-1.5 text-xs sm:w-auto"
              >
                <option value="all">All statuses</option>
                {['Active', 'Probation', 'On Leave', 'Resigned'].map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </Select>

              <Select
                value={filters.location}
                onChange={(event) =>
                  setFilters((current) => ({ ...current, location: event.target.value }))
                }
                aria-label="Filter by location"
                className="h-10 w-full py-1.5 text-xs sm:w-auto"
              >
                <option value="all">All locations</option>
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </Select>
            </div>

            {filtersActive ? (
              <button
                type="button"
                onClick={() => setFilters(BLANK_FILTERS)}
                className="text-xs font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-900"
              >
                Clear filters
              </button>
            ) : null}
          </div>

          <DataTable
            columns={columns}
            rows={filtered}
            rowKey={(employee) => employee.id}
            onRowClick={onOpenEmployee}
            empty={{
              icon: (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9.5" cy="7" r="4" />
                </svg>
              ),
              title: 'No one matches those filters',
              description: 'Try a wider filter, or add someone to the sample directory.',
            }}
          />
        </div>
      </Panel>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {departments.map((department) => {
          const count = employees.filter(
            (employee) => employee.departmentId === department.id,
          ).length
          return (
            <div key={department.id} className="rounded-2xl border border-line bg-white p-4 shadow-soft">
              <p className="font-display text-sm font-bold text-ink">{department.name}</p>
              <p className="font-display mt-2 text-2xl leading-none font-bold text-ink">{count}</p>
              <p className="mt-1.5 text-xs text-ink-faint">
                {count === 1 ? 'person' : 'people'} · {department.location}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
