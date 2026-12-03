import { createContext, useContext, useMemo } from 'react'
import { createSeed, SEED_VERSION } from './seed.js'
import { usePersistentState } from '../shared/useStore.js'

/**
 * The HRM demo store.
 *
 * The staff directory, the attendance book, the leave queue and the
 * departments. Everything is computed in the browser from sample data and
 * nothing is sent anywhere.
 */

const HrmContext = createContext(null)

export const HRM_EVENTS = {
  EMPLOYEE_ADDED: 'employee-added',
  EMPLOYEE_UPDATED: 'employee-updated',
  ATTENDANCE_RECORDED: 'attendance-recorded',
  LEAVE_SUBMITTED: 'leave-submitted',
  LEAVE_DECIDED: 'leave-decided',
}

function pushEvent(events, event) {
  const list = events ?? []
  return [
    { id: `evt_${Date.now()}_${list.length}`, at: new Date().toISOString(), ...event },
    ...list,
  ].slice(0, 40)
}

function reducer(state, action) {
  switch (action.type) {
    case 'employee/add': {
      const employee = {
        id: `emp_${Date.now().toString(36)}`,
        name: action.payload.name,
        email: action.payload.email,
        phone: action.payload.phone ?? '',
        departmentId: action.payload.departmentId,
        designation: action.payload.designation,
        location: action.payload.location,
        status: action.payload.status ?? 'Active',
        joinedAt: action.payload.joinedAt,
        managerName: action.payload.managerName ?? null,
        monthlySalary: Number(action.payload.monthlySalary) || 0,
        performanceRating: 0,
        leaveBalance: 15,
      }

      return {
        ...state,
        employees: [employee, ...state.employees],
        events: pushEvent(state.events, {
          type: HRM_EVENTS.EMPLOYEE_ADDED,
          title: `${employee.name} added to the directory`,
          detail: employee.designation,
        }),
      }
    }

    case 'employee/update': {
      const { id, changes } = action.payload
      const employee = state.employees.find((item) => item.id === id)
      return {
        ...state,
        employees: state.employees.map((item) =>
          item.id === id ? { ...item, ...changes } : item,
        ),
        events: pushEvent(state.events, {
          type: HRM_EVENTS.EMPLOYEE_UPDATED,
          title: `${employee?.name ?? 'An employee'} was updated`,
          detail: Object.keys(changes).join(', '),
        }),
      }
    }

    case 'attendance/record': {
      const record = action.payload
      const existing = state.attendance.find(
        (item) => item.employeeId === record.employeeId && item.date === record.date,
      )

      const next = {
        id: existing?.id ?? `att_${record.employeeId}_${record.date}`,
        hours:
          record.status === 'Half Day'
            ? 4
            : record.status === 'Present' || record.status === 'Work From Home'
              ? 8
              : 0,
        checkIn: record.status === 'Absent' || record.status === 'On Leave' ? null : '09:30',
        checkOut: record.status === 'Absent' || record.status === 'On Leave' ? null : '18:30',
        ...record,
      }

      return {
        ...state,
        attendance: existing
          ? state.attendance.map((item) => (item.id === existing.id ? next : item))
          : [...state.attendance, next],
        events: pushEvent(state.events, {
          type: HRM_EVENTS.ATTENDANCE_RECORDED,
          title: 'Attendance recorded',
          detail: `${record.date} · ${record.status}`,
        }),
      }
    }

    case 'leave/create': {
      const leave = {
        id: `lv_${Date.now().toString(36)}`,
        employeeId: action.payload.employeeId,
        type: action.payload.type,
        from: action.payload.from,
        to: action.payload.to,
        days: action.payload.days,
        reason: action.payload.reason ?? '',
        status: 'Pending',
        appliedAt: new Date().toISOString(),
        decidedBy: null,
        decidedAt: null,
        note: '',
      }

      return {
        ...state,
        leaves: [leave, ...state.leaves],
        events: pushEvent(state.events, {
          type: HRM_EVENTS.LEAVE_SUBMITTED,
          title: `Leave request filed for ${leave.days} day${leave.days === 1 ? '' : 's'}`,
          detail: `${leave.type} · ${leave.from} to ${leave.to}`,
        }),
      }
    }

    case 'leave/decide': {
      const { id, status, note } = action.payload
      const leave = state.leaves.find((item) => item.id === id)

      const attendance =
        status === 'Approved'
          ? state.attendance.map((record) =>
              record.employeeId === leave.employeeId &&
              record.date >= leave.from &&
              record.date <= leave.to &&
              record.status !== 'On Leave'
                ? { ...record, status: 'On Leave', hours: 0, checkIn: null, checkOut: null }
                : record,
            )
          : state.attendance

      return {
        ...state,
        attendance,
        leaves: state.leaves.map((item) =>
          item.id === id
            ? {
                ...item,
                status,
                note: note ?? item.note,
                decidedBy: 'Fathima Ali',
                decidedAt: new Date().toISOString(),
              }
            : item,
        ),
        events: pushEvent(state.events, {
          type: HRM_EVENTS.LEAVE_DECIDED,
          title: `Leave request ${status.toLowerCase()}`,
          detail: `${leave?.type ?? ''} · ${leave?.days ?? 0} day${leave?.days === 1 ? '' : 's'}`,
        }),
      }
    }

    case 'reset':
      return { ...createSeed(), events: [] }

    default:
      return state
  }
}

export function HrmProvider({ children }) {
  const [state, setState] = usePersistentState('hrm', createSeed, SEED_VERSION)

  const value = useMemo(() => {
    const dispatch = (action) => setState((current) => reducer(current, action))

    return {
      employees: state.employees ?? [],
      departments: state.departments ?? [],
      attendance: state.attendance ?? [],
      leaves: state.leaves ?? [],
      events: state.events ?? [],
      dispatch,
      addEmployee: (employee) => dispatch({ type: 'employee/add', payload: employee }),
      updateEmployee: (id, changes) =>
        dispatch({ type: 'employee/update', payload: { id, changes } }),
      recordAttendance: (record) => dispatch({ type: 'attendance/record', payload: record }),
      createLeave: (leave) => dispatch({ type: 'leave/create', payload: leave }),
      decideLeave: (id, status, note) =>
        dispatch({ type: 'leave/decide', payload: { id, status, note } }),
      resetDemo: () => dispatch({ type: 'reset' }),
    }
  }, [state, setState])

  return <HrmContext.Provider value={value}>{children}</HrmContext.Provider>
}

export function useHrm() {
  const context = useContext(HrmContext)
  if (!context) throw new Error('useHrm must be used inside an HrmProvider')
  return context
}

// ---------------------------------------------------------------------------
// Derived selectors
// ---------------------------------------------------------------------------

/** Today's date, as the seed and the widgets both use. */
export function todayIso() {
  return new Date().toISOString().slice(0, 10)
}

/** The attendance numbers for today. */
export function todayStats(attendance = []) {
  const today = todayIso()
  const records = attendance.filter((record) => record.date === today)

  const present = records.filter((record) => record.status === 'Present').length
  const workFromHome = records.filter((record) => record.status === 'Work From Home').length
  const onLeave = records.filter((record) => record.status === 'On Leave').length
  const halfDay = records.filter((record) => record.status === 'Half Day').length
  const absent = records.filter((record) => record.status === 'Absent').length

  const working = records.length - onLeave
  const rate = working ? ((present + workFromHome + halfDay * 0.5) / working) * 100 : 0

  return {
    today,
    total: records.length,
    present,
    workFromHome,
    onLeave,
    halfDay,
    absent,
    rate: Number(rate.toFixed(1)),
  }
}

/** How many people sit in each department. */
export function departmentDistribution(employees = [], departments = []) {
  return departments
    .map((department) => ({
      label: department.name,
      value: employees.filter((employee) => employee.departmentId === department.id).length,
      id: department.id,
    }))
    .filter((entry) => entry.value > 0)
}

/** Weekly attendance totals, oldest first. */
export function attendanceTrends(attendance = [], weeks = 6) {
  const buckets = new Map()

  for (let index = weeks - 1; index >= 0; index -= 1) {
    const end = new Date()
    end.setDate(end.getDate() - index * 7)
    const start = new Date(end)
    start.setDate(start.getDate() - 6)

    buckets.set(end.toISOString().slice(0, 10), {
      label: `w/c ${start.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}`,
      from: start.toISOString().slice(0, 10),
      to: end.toISOString().slice(0, 10),
      present: 0,
      absent: 0,
      onLeave: 0,
      total: 0,
    })
  }

  const ranges = Array.from(buckets.values())

  attendance.forEach((record) => {
    const bucket = ranges.find((range) => record.date >= range.from && record.date <= range.to)
    if (!bucket) return
    bucket.total += 1
    if (record.status === 'Present') bucket.present += 1
    else if (record.status === 'Absent') bucket.absent += 1
    else if (record.status === 'On Leave') bucket.onLeave += 1
  })

  return ranges.map((bucket) => ({
    label: bucket.label,
    present: bucket.present,
    absent: bucket.absent,
    onLeave: bucket.onLeave,
    rate: bucket.total ? Number(((bucket.present / bucket.total) * 100).toFixed(1)) : 0,
  }))
}

/** One person's attendance record, newest first. */
export function employeeAttendance(attendance = [], employeeId) {
  return attendance
    .filter((record) => record.employeeId === employeeId)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

/** A person's attendance rate over the records we hold. */
export function attendanceRate(attendance = [], employeeId) {
  const records = attendance.filter((record) => record.employeeId === employeeId)
  if (!records.length) return 0
  const worked = records.filter((record) => record.status !== 'On Leave' && record.status !== 'Absent')
  return Number(((worked.length / records.length) * 100).toFixed(1))
}

/** The payroll figures for a month, computed from the salaries we hold. */
export function payrollFigures(employees = [], monthKey) {
  const staff = employees.filter((employee) => employee.status !== 'Resigned')

  const gross = staff.reduce((sum, employee) => sum + employee.monthlySalary, 0)
  const pf = gross * 0.12
  const professionalTax = gross * 0.02
  const incomeTax = gross * 0.08
  const deductions = pf + professionalTax + incomeTax

  return {
    monthKey,
    headcount: staff.length,
    gross,
    pf,
    professionalTax,
    incomeTax,
    deductions,
    net: gross - deductions,
  }
}

/** Cost per department for the month. */
export function departmentCost(employees = [], departments = []) {
  return departments
    .map((department) => {
      const staff = employees.filter(
        (employee) => employee.departmentId === department.id && employee.status !== 'Resigned',
      )
      return {
        label: department.name,
        id: department.id,
        value: staff.reduce((sum, employee) => sum + employee.monthlySalary, 0),
        headcount: staff.length,
      }
    })
    .sort((a, b) => b.value - a.value)
}
