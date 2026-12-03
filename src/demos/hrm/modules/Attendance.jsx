import { useMemo, useState } from 'react'
import { useHrm, todayStats } from '../store.jsx'
import DataTable from '../../shared/DataTable.jsx'
import {
  Avatar,
  DemoNotice,
  Field,
  Panel,
  SearchInput,
  Select,
  StatusPill,
} from '../../shared/ui.jsx'
import { Modal } from '../../shared/Overlay.jsx'
import { formatPercent } from '../../shared/format.js'
import { ATTENDANCE_STATUSES, ATTENDANCE_TONES } from '../utils.js'
import { useToast } from '../../shared/Toast.jsx'

/**
 * Attendance.
 *
 * The daily book, filtered by status, department, person and date. An entry
 * can be recorded or corrected, and the change is reflected everywhere.
 */

export default function Attendance({ onOpenEmployee }) {
  const { employees, departments, attendance, recordAttendance } = useHrm()
  const { toast } = useToast()

  const [status, setStatus] = useState('all')
  const [departmentId, setDepartmentId] = useState('all')
  const [employeeId, setEmployeeId] = useState('all')
  const [search, setSearch] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  const [editing, setEditing] = useState(null)
  const [editStatus, setEditStatus] = useState('Present')
  const [editDate, setEditDate] = useState('')

  const employeeById = useMemo(
    () => Object.fromEntries(employees.map((employee) => [employee.id, employee])),
    [employees],
  )

  const departmentById = useMemo(
    () => Object.fromEntries(departments.map((department) => [department.id, department])),
    [departments],
  )

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase()

    return attendance
      .filter((record) => {
        if (status !== 'all' && record.status !== status) return false
        if (employeeId !== 'all' && record.employeeId !== employeeId) return false

        const employee = employeeById[record.employeeId]
        if (departmentId !== 'all' && employee?.departmentId !== departmentId) return false

        if (from && record.date < from) return false
        if (to && record.date > to) return false

        if (needle) {
          const haystack = `${employee?.name ?? ''} ${employee?.designation ?? ''}`.toLowerCase()
          if (!haystack.includes(needle)) return false
        }

        return true
      })
      .sort((a, b) => {
        if (a.date === b.date) return a.employeeId < b.employeeId ? 1 : -1
        return a.date < b.date ? 1 : -1
      })
  }, [attendance, status, departmentId, employeeId, from, to, search, employeeById])

  const stats = useMemo(() => todayStats(attendance), [attendance])

  const summary = useMemo(() => {
    const counts = {}
    filtered.forEach((record) => {
      counts[record.status] = (counts[record.status] ?? 0) + 1
    })
    const working = filtered.filter(
      (record) => record.status !== 'On Leave' && record.status !== 'Absent',
    ).length
    return {
      counts,
      rate: filtered.length ? (working / filtered.length) * 100 : 0,
    }
  }, [filtered])

  const openEditor = (record) => {
    setEditing(record)
    setEditStatus(record.status)
    setEditDate(record.date)
  }

  const save = () => {
    if (!editing) return
    recordAttendance({
      employeeId: editing.employeeId,
      date: editDate,
      status: editStatus,
    })
    toast(
      `Attendance updated to ${editStatus} for ${employeeById[editing.employeeId]?.name ?? 'the employee'}.`,
      'success',
    )
    setEditing(null)
  }

  const columns = [
    {
      key: 'employee',
      header: 'Employee',
      render: (record) => {
        const employee = employeeById[record.employeeId]
        return (
          <div className="flex items-center gap-3">
            <Avatar name={employee?.name ?? 'CC'} size="sm" />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-ink">
                {employee?.name ?? 'Unknown'}
              </p>
              <p className="truncate text-xs text-ink-faint">
                {departmentById[employee?.departmentId]?.name ?? '—'}
              </p>
            </div>
          </div>
        )
      },
    },
    {
      key: 'date',
      header: 'Date',
      width: '8rem',
      render: (record) => (
        <span className="text-sm whitespace-nowrap text-ink-soft">{record.date}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      width: '8rem',
      render: (record) => (
        <StatusPill tone={ATTENDANCE_TONES[record.status] ?? 'neutral'} dot>
          {record.status}
        </StatusPill>
      ),
    },
    {
      key: 'hours',
      header: 'In and out',
      width: '10rem',
      render: (record) => (
        <span className="font-mono text-xs text-ink-soft">
          {record.checkIn ? `${record.checkIn} – ${record.checkOut}` : '—'}
        </span>
      ),
    },
    {
      key: 'worked',
      header: 'Hours',
      align: 'right',
      width: '6rem',
      render: (record) => (
        <span className="font-mono text-sm text-ink-soft">{record.hours || '—'}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '6rem',
      align: 'right',
      render: (record) => (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            openEditor(record)
          }}
          className="font-display inline-flex h-7 items-center rounded-lg border border-line bg-white px-2.5 text-[0.6875rem] font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
        >
          Edit
        </button>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        The sample attendance book. Editing an entry updates the overview counts, the attendance
        rate and the reports.
      </DemoNotice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-line bg-white p-4 shadow-soft">
          <p className="text-xs text-ink-faint">Present today</p>
          <p className="font-display mt-1.5 text-2xl leading-none font-bold text-ink">
            {stats.present}
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-4 shadow-soft">
          <p className="text-xs text-ink-faint">Absent today</p>
          <p className="font-display mt-1.5 text-2xl leading-none font-bold text-ink">
            {stats.absent}
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-4 shadow-soft">
          <p className="text-xs text-ink-faint">On leave today</p>
          <p className="font-display mt-1.5 text-2xl leading-none font-bold text-ink">
            {stats.onLeave}
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-4 shadow-soft">
          <p className="text-xs text-ink-faint">Attendance rate today</p>
          <p className="font-display mt-1.5 text-2xl leading-none font-bold text-ink">
            {formatPercent(stats.rate)}
          </p>
        </div>
      </div>

      <Panel
        title="Attendance book"
        subtitle={`${filtered.length} sample entries · ${formatPercent(summary.rate)} attendance in this view`}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search by name"
                className="w-full sm:max-w-xs"
              />

              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                <Select
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  aria-label="Filter by status"
                  className="h-10 w-full py-1.5 text-xs sm:w-auto"
                >
                  <option value="all">All statuses</option>
                  {ATTENDANCE_STATUSES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </Select>

                <Select
                  value={departmentId}
                  onChange={(event) => setDepartmentId(event.target.value)}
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
                  value={employeeId}
                  onChange={(event) => setEmployeeId(event.target.value)}
                  aria-label="Filter by employee"
                  className="h-10 w-full py-1.5 text-xs sm:w-auto"
                >
                  <option value="all">Everyone</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="flex flex-wrap items-end gap-3">
              <Field label="From" className="w-full sm:w-40">
                <TextDateInput value={from} onChange={setFrom} />
              </Field>
              <Field label="To" className="w-full sm:w-40">
                <TextDateInput value={to} onChange={setTo} />
              </Field>
              {from || to ? (
                <button
                  type="button"
                  onClick={() => {
                    setFrom('')
                    setTo('')
                  }}
                  className="mb-1 text-xs font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-900"
                >
                  Clear dates
                </button>
              ) : null}
            </div>
          </div>

          <DataTable
            columns={columns}
            rows={filtered}
            rowKey={(record) => record.id}
            onRowClick={(record) => {
              const employee = employeeById[record.employeeId]
              if (employee) onOpenEmployee(employee)
            }}
            empty={{
              title: 'No attendance matches',
              description: 'Widen the filters to see more of the sample book.',
            }}
          />
        </div>
      </Panel>

      <Modal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title="Record attendance"
        description={
          editing
            ? `Change the entry for ${employeeById[editing.employeeId]?.name ?? 'this employee'}.`
            : undefined
        }
        footer={
          <>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="font-display inline-flex h-10 items-center rounded-xl border border-line bg-white px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={save}
              className="font-display inline-flex h-10 items-center rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              Save entry
            </button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Field label="Date">
            <TextDateInput value={editDate} onChange={setEditDate} />
          </Field>
          <Field label="Status">
            <Select value={editStatus} onChange={(event) => setEditStatus(event.target.value)}>
              {ATTENDANCE_STATUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </Modal>
    </div>
  )
}

/** A date input, kept local so the date styling stays consistent. */
function TextDateInput({ value, onChange }) {
  return (
    <input
      type="date"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
    />
  )
}
