import { useMemo, useState } from 'react'
import { useHrm } from '../store.jsx'
import DataTable from '../../shared/DataTable.jsx'
import {
  Avatar,
  DemoNotice,
  Panel,
  Segmented,
  SearchInput,
  Select,
  StatusPill,
} from '../../shared/ui.jsx'
import { formatDateTime, relativeTime } from '../../shared/format.js'
import { LEAVE_TONES, LEAVE_TYPE_TONES } from '../utils.js'
import { useToast } from '../../shared/Toast.jsx'

/**
 * Leave management.
 *
 * The approval queue and the full leave history. A request can be submitted
 * here, approved or rejected, and the decision reaches the attendance book
 * as soon as it is approved.
 */

const STATUS_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'Pending', label: 'Pending' },
  { value: 'Approved', label: 'Approved' },
  { value: 'Rejected', label: 'Rejected' },
]

export default function Leave({ onOpenEmployee, onSubmitRequest }) {
  const { leaves, employees, decideLeave } = useHrm()
  const { toast } = useToast()

  const [status, setStatus] = useState('all')
  const [type, setType] = useState('all')
  const [search, setSearch] = useState('')
  const [rejecting, setRejecting] = useState(null)
  const [reason, setReason] = useState('')

  const employeeById = useMemo(
    () => Object.fromEntries(employees.map((employee) => [employee.id, employee])),
    [employees],
  )

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase()

    return leaves
      .filter((leave) => {
        if (status !== 'all' && leave.status !== status) return false
        if (type !== 'all' && leave.type !== type) return false

        if (needle) {
          const employee = employeeById[leave.employeeId]
          const haystack = `${employee?.name ?? ''} ${leave.reason}`.toLowerCase()
          if (!haystack.includes(needle)) return false
        }

        return true
      })
      .sort((a, b) => (a.appliedAt < b.appliedAt ? 1 : -1))
  }, [leaves, status, type, search, employeeById])

  const counts = useMemo(() => {
    const pending = leaves.filter((leave) => leave.status === 'Pending').length
    const approved = leaves.filter((leave) => leave.status === 'Approved').length
    const rejected = leaves.filter((leave) => leave.status === 'Rejected').length
    const days = leaves
      .filter((leave) => leave.status === 'Approved')
      .reduce((sum, leave) => sum + leave.days, 0)
    return { pending, approved, rejected, days }
  }, [leaves])

  const approve = (leave) => {
    decideLeave(leave.id, 'Approved')
    toast(`Leave approved for ${employeeById[leave.employeeId]?.name ?? 'the employee'}.`, 'success')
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

  const columns = [
    {
      key: 'employee',
      header: 'Employee',
      render: (leave) => {
        const employee = employeeById[leave.employeeId]
        return (
          <div className="flex items-center gap-3">
            <Avatar name={employee?.name ?? 'CC'} size="sm" />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-ink">
                {employee?.name ?? 'Unknown'}
              </p>
              <p className="truncate text-xs text-ink-faint">{employee?.designation ?? '—'}</p>
            </div>
          </div>
        )
      },
    },
    {
      key: 'type',
      header: 'Type',
      width: '8rem',
      render: (leave) => (
        <StatusPill tone={LEAVE_TYPE_TONES[leave.type] ?? 'neutral'}>{leave.type}</StatusPill>
      ),
    },
    {
      key: 'dates',
      header: 'Dates',
      width: '13rem',
      render: (leave) => (
        <span className="text-sm whitespace-nowrap text-ink-soft">
          {leave.from} to {leave.to}
        </span>
      ),
    },
    {
      key: 'days',
      header: 'Days',
      align: 'right',
      width: '5rem',
      render: (leave) => (
        <span className="font-display text-sm font-semibold text-ink">{leave.days}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      width: '8rem',
      render: (leave) => (
        <StatusPill tone={LEAVE_TONES[leave.status]} dot>
          {leave.status}
        </StatusPill>
      ),
    },
    {
      key: 'applied',
      header: 'Applied',
      width: '9rem',
      render: (leave) => (
        <span className="text-sm whitespace-nowrap text-ink-soft">
          {relativeTime(leave.appliedAt)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '12rem',
      align: 'right',
      render: (leave) =>
        leave.status === 'Pending' ? (
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                approve(leave)
              }}
              className="font-display inline-flex h-7 items-center rounded-lg bg-brand-900 px-2.5 text-[0.6875rem] font-semibold text-white transition-colors hover:bg-brand-800"
            >
              Approve
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                setRejecting(leave)
                setReason('')
              }}
              className="font-display inline-flex h-7 items-center rounded-lg border border-line bg-white px-2.5 text-[0.6875rem] font-semibold text-ink-soft transition-colors hover:border-[#B42318]/40 hover:text-[#B42318]"
            >
              Reject
            </button>
          </div>
        ) : (
          <span className="text-xs text-ink-faint">
            {leave.decidedBy ? `by ${leave.decidedBy}` : ''}
          </span>
        ),
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <DemoNotice>
        The sample leave book. Approving a request marks the person as on leave in the attendance
        register for those dates.
      </DemoNotice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-line bg-white p-4 shadow-soft">
          <p className="text-xs text-ink-faint">Pending</p>
          <p className="font-display mt-1.5 text-2xl leading-none font-bold text-ink">
            {counts.pending}
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-4 shadow-soft">
          <p className="text-xs text-ink-faint">Approved</p>
          <p className="font-display mt-1.5 text-2xl leading-none font-bold text-ink">
            {counts.approved}
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-4 shadow-soft">
          <p className="text-xs text-ink-faint">Rejected</p>
          <p className="font-display mt-1.5 text-2xl leading-none font-bold text-ink">
            {counts.rejected}
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-4 shadow-soft">
          <p className="text-xs text-ink-faint">Days approved</p>
          <p className="font-display mt-1.5 text-2xl leading-none font-bold text-ink">
            {counts.days}
          </p>
        </div>
      </div>

      <Panel
        title="Leave requests"
        subtitle={`${filtered.length} of ${leaves.length} sample requests`}
        action={
          <button
            type="button"
            onClick={onSubmitRequest}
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
            Submit a request
          </button>
        }
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search by name or reason"
              className="w-full sm:max-w-xs"
            />

            <Segmented options={STATUS_FILTERS} value={status} onChange={setStatus} size="sm" />

            <Select
              value={type}
              onChange={(event) => setType(event.target.value)}
              aria-label="Filter by leave type"
              className="h-9 w-full py-1 text-xs sm:w-auto"
            >
              <option value="all">All types</option>
              {['Sick', 'Casual', 'Earned', 'Parental', 'Loss of Pay'].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          </div>

          {rejecting ? (
            <div className="flex flex-col gap-2 rounded-xl border border-line bg-brand-50/50 px-3.5 py-3 sm:flex-row sm:items-center">
              <label className="min-w-0 flex-1">
                <span className="sr-only">Reason for rejection</span>
                <input
                  type="text"
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                  placeholder="Why is this request being rejected?"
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

          <DataTable
            columns={columns}
            rows={filtered}
            rowKey={(leave) => leave.id}
            onRowClick={(leave) => {
              const employee = employeeById[leave.employeeId]
              if (employee) onOpenEmployee(employee)
            }}
            empty={{
              title: 'No leave requests match',
              description: 'Widen the filters, or submit a request to see it here.',
            }}
          />
        </div>
      </Panel>

      <Panel title="Recent decisions" subtitle="What has been decided on the sample book">
        {leaves.filter((leave) => leave.status !== 'Pending').length ? (
          <ul className="flex flex-col divide-y divide-line-soft">
            {leaves
              .filter((leave) => leave.status !== 'Pending')
              .slice(0, 6)
              .map((leave) => {
                const employee = employeeById[leave.employeeId]
                return (
                  <li key={leave.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
                    <Avatar name={employee?.name ?? 'CC'} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">
                        {employee?.name ?? 'Unknown'} · {leave.type}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-ink-faint">
                        {leave.from} to {leave.to} · {formatDateTime(leave.decidedAt)}
                      </p>
                    </div>
                    <StatusPill tone={LEAVE_TONES[leave.status]}>{leave.status}</StatusPill>
                  </li>
                )
              })}
          </ul>
        ) : (
          <p className="text-sm text-ink-faint">Nothing has been decided yet.</p>
        )}
      </Panel>
    </div>
  )
}
