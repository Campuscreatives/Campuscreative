import { ATTENDANCE_STATUSES, EMPLOYEE_STATUSES, LEAVE_TYPES } from './seed.js'

/**
 * Colours and helpers shared by the HRM modules.
 */

export const ATTENDANCE_TONES = {
  Present: 'success',
  'Work From Home': 'brand',
  'Half Day': 'warning',
  'On Leave': 'blue',
  Absent: 'danger',
}

export const EMPLOYEE_TONES = {
  Active: 'success',
  Probation: 'warning',
  'On Leave': 'blue',
  Resigned: 'neutral',
}

export const LEAVE_TONES = {
  Pending: 'warning',
  Approved: 'success',
  Rejected: 'danger',
}

export const LEAVE_TYPE_TONES = {
  Sick: 'danger',
  Casual: 'blue',
  Earned: 'success',
  Parental: 'brand',
  'Loss of Pay': 'neutral',
}

export { ATTENDANCE_STATUSES, EMPLOYEE_STATUSES, LEAVE_TYPES }

/** A salary, in the format Indian payroll statements use. */
export function formatSalary(value) {
  const amount = Number(value) || 0
  return `₹${amount.toLocaleString('en-IN')}`
}

/** Working days between two dates, inclusive. */
export function workingDaysBetween(from, to) {
  const start = new Date(from)
  const end = new Date(to)

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0
  if (end < start) return 0

  let count = 0
  const cursor = new Date(start)
  while (cursor <= end) {
    const day = cursor.getDay()
    if (day !== 0 && day !== 6) count += 1
    cursor.setDate(cursor.getDate() + 1)
  }
  return count
}

/** Filters the employee list understands. */
export function filterEmployees(employees, filters) {
  const needle = filters.search.trim().toLowerCase()

  return employees.filter((employee) => {
    if (filters.departmentId !== 'all' && employee.departmentId !== filters.departmentId) return false
    if (filters.status !== 'all' && employee.status !== filters.status) return false
    if (filters.location !== 'all' && employee.location !== filters.location) return false

    if (needle) {
      const haystack = `${employee.name} ${employee.email} ${employee.designation}`.toLowerCase()
      if (!haystack.includes(needle)) return false
    }

    return true
  })
}
