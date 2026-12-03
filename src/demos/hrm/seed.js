import { isoDayOffset, isoOffset } from '../shared/format.js'

/**
 * Sample data for the HRM demo.
 *
 * A fictional studio of twenty-eight people across seven departments, with
 * six weeks of attendance, a leave book and a set of review ratings. Every
 * name, salary and figure here is invented.
 */

export const DEPARTMENTS = [
  {
    id: 'dep_eng',
    name: 'Engineering',
    headName: 'Hemalekha',
    location: 'Coimbatore',
    budget: 7200000,
    openRoles: 2,
    description:
      'Builds and runs the web applications, the APIs and the deployments that the studio hands over.',
  },
  {
    id: 'dep_sales',
    name: 'Sales',
    headName: 'Rahul Menon',
    location: 'Chennai',
    budget: 3400000,
    openRoles: 1,
    description:
      'Finds the work, qualifies it and keeps the client informed between the sale and the handover.',
  },
  {
    id: 'dep_mkt',
    name: 'Marketing',
    headName: 'Sneha Joshi',
    location: 'Coimbatore',
    budget: 2100000,
    openRoles: 0,
    description:
      'Handles the website content, the search visibility and the campaigns that bring enquiries in.',
  },
  {
    id: 'dep_hr',
    name: 'Human Resources',
    headName: 'Fathima Ali',
    location: 'Coimbatore',
    budget: 1400000,
    openRoles: 1,
    description:
      'Looks after hiring, attendance, leave, payroll and everything else that keeps a team working well.',
  },
  {
    id: 'dep_fin',
    name: 'Finance',
    headName: 'Vivek Sharma',
    location: 'Coimbatore',
    budget: 1600000,
    openRoles: 0,
    description:
      'Invoices, expenses, payroll runs and the numbers the studio reports on.',
  },
  {
    id: 'dep_sup',
    name: 'Customer Support',
    headName: 'Fathima Ali',
    location: 'Kochi',
    budget: 1900000,
    openRoles: 1,
    description:
      'Answers for the clients who have already bought something, and keeps the handover smooth.',
  },
  {
    id: 'dep_des',
    name: 'Design',
    headName: 'Ganesh Raj',
    location: 'Coimbatore',
    budget: 2600000,
    openRoles: 0,
    description:
      'Designs the interfaces, the brand and the documents that go out with a project.',
  },
]

export const EMPLOYEE_STATUSES = ['Active', 'Probation', 'On Leave', 'Resigned']

export const ATTENDANCE_STATUSES = [
  'Present',
  'Work From Home',
  'On Leave',
  'Half Day',
  'Absent',
]

export const LEAVE_TYPES = ['Sick', 'Casual', 'Earned', 'Parental', 'Loss of Pay']

/**
 * name, department index, designation, location, status, joined years ago,
 * monthly salary, performance rating out of five.
 */
const EMPLOYEE_ROWS = [
  ['Hemalekha', 0, 'Founder and MERN Stack Developer', 'Coimbatore', 'Active', 2.6, 120000, 4.9],
  ['Arun Kumar', 0, 'Senior Full-Stack Developer', 'Coimbatore', 'Active', 2.2, 85000, 4.6],
  ['Priya Suresh', 0, 'Backend Engineer', 'Coimbatore', 'Active', 1.8, 72000, 4.8],
  ['Naveen Ramesh', 0, 'Frontend Engineer', 'Coimbatore', 'Active', 1.1, 58000, 4.1],
  ['Kavya Pillai', 0, 'DevOps Engineer', 'Coimbatore', 'Active', 0.7, 64000, 4.3],
  ['Suresh Babu', 0, 'QA Engineer', 'Coimbatore', 'Probation', 0.2, 45000, 4.0],
  ['Rahul Menon', 1, 'Sales Manager', 'Chennai', 'Active', 1.9, 78000, 4.5],
  ['Priya Menon', 1, 'Business Development Executive', 'Chennai', 'Active', 1.4, 52000, 4.2],
  ['Arjun Suresh', 1, 'Account Executive', 'Coimbatore', 'Active', 1.0, 48000, 3.9],
  ['Deepa Krishnan', 1, 'Sales Associate', 'Coimbatore', 'Active', 0.5, 38000, 3.8],
  ['Sneha Joshi', 2, 'Content and SEO Lead', 'Coimbatore', 'Active', 1.7, 58000, 4.4],
  ['Meera Ravi', 2, 'Marketing Executive', 'Coimbatore', 'Active', 0.9, 42000, 4.0],
  ['Aakash Jain', 2, 'Digital Marketing Executive', 'Coimbatore', 'Probation', 0.3, 36000, 3.7],
  ['Fathima Ali', 3, 'Head of People', 'Coimbatore', 'Active', 2.1, 76000, 4.7],
  ['Ritu Sharma', 3, 'HR Executive', 'Coimbatore', 'Active', 0.8, 40000, 4.1],
  ['Vivek Sharma', 4, 'Accounts Lead', 'Coimbatore', 'Active', 1.6, 68000, 4.3],
  ['Lakshmi Prasad', 4, 'Accounts Executive', 'Coimbatore', 'Active', 0.6, 44000, 3.9],
  ['Naveen Iyer', 4, 'Finance Associate', 'Coimbatore', 'Probation', 0.2, 34000, 3.6],
  ['Ganesh Raj', 6, 'Lead Designer', 'Coimbatore', 'Active', 1.5, 72000, 4.6],
  ['Aishwarya Menon', 6, 'UI Designer', 'Coimbatore', 'Active', 0.7, 48000, 4.2],
  ['Vishal Pandian', 6, 'Graphic Designer', 'Coimbatore', 'Active', 0.4, 38000, 3.8],
  ['Anjali Vijayan', 6, 'Content Designer', 'Coimbatore', 'Probation', 0.1, 34000, 3.5],
  ['Imran Khan', 5, 'Support Lead', 'Kochi', 'Active', 1.9, 62000, 4.3],
  ['Divya George', 5, 'Customer Support Specialist', 'Kochi', 'Active', 1.0, 36000, 4.0],
  ['Sarath Kumar', 5, 'Support Executive', 'Coimbatore', 'Active', 0.5, 32000, 3.8],
  ['Keerthana Nair', 5, 'Technical Support Specialist', 'Kochi', 'Active', 0.3, 34000, 3.9],
]

/** Leave requests, relative to today. */
const LEAVE_ROWS = [
  ['emp_004', 'Sick', -2, -1, 'Post-operative recovery advised by the doctor.', 'Approved'],
  ['emp_008', 'Casual', 3, 3, 'Family function out of town.', 'Pending'],
  ['emp_009', 'Earned', 6, 10, 'Personal travel already planned.', 'Pending'],
  ['emp_014', 'Casual', 8, 9, 'Sister’s wedding.', 'Pending'],
  ['emp_023', 'Sick', -4, -4, 'Fever with a doctor’s advice note.', 'Approved'],
  ['emp_016', 'Loss of Pay', -12, -11, 'Unplanned medical situation at home.', 'Rejected'],
  ['emp_010', 'Earned', -20, -18, 'Annual leave, taken during the quiet week.', 'Approved'],
  ['emp_018', 'Casual', 14, 14, 'Moving house.', 'Pending'],
  ['emp_025', 'Sick', 1, 2, 'Not well, advised to rest.', 'Approved'],
  ['emp_021', 'Parental', 30, 44, 'Parental leave.', 'Approved'],
  ['emp_002', 'Casual', -30, -30, 'Attended a family wedding in Ooty.', 'Approved'],
  ['emp_011', 'Earned', 21, 23, 'Short break before the busy season.', 'Pending'],
]

/**
 * A small deterministic hash, so the same attendance always comes out the
 * same way. A demo that reshuffles itself on every reload is hard to talk
 * about.
 */
function hash(value) {
  let result = 2166136261
  const text = String(value)
  for (let index = 0; index < text.length; index += 1) {
    result ^= text.charCodeAt(index)
    result = Math.imul(result, 16777619)
  }
  return Math.abs(result)
}

function statusFor(employeeId, date) {
  const seed = hash(`${employeeId}:${date}`) % 100

  // Some people are simply more regular than others.
  const present = 72 + (hash(employeeId) % 9)

  if (seed < present) return 'Present'
  if (seed < present + 8) return 'Work From Home'
  if (seed < present + 12) return 'Half Day'
  if (seed < present + 15) return 'On Leave'
  return 'Absent'
}

function checkInFor(status, seed) {
  if (status === 'Absent' || status === 'On Leave') return null
  const minutes = 25 + (seed % 45)
  return `09:${String(minutes).padStart(2, '0')}`
}

function checkOutFor(status, seed) {
  if (status === 'Absent' || status === 'On Leave') return null
  if (status === 'Half Day') return `14:${String(10 + (seed % 40)).padStart(2, '0')}`
  const minutes = 5 + (seed % 50)
  return `18:${String(minutes).padStart(2, '0')}`
}

/** The working days the attendance book covers, ending today. */
function workingDays(count) {
  const days = []
  let offset = 1

  while (days.length < count) {
    const date = new Date()
    date.setDate(date.getDate() - offset)
    const day = date.getDay()
    if (day !== 0 && day !== 6) days.push(date.toISOString().slice(0, 10))
    offset += 1
  }

  days.reverse()

  // Today is always in the book, so the attendance widgets always have
  // something to report on.
  days.push(new Date().toISOString().slice(0, 10))

  return days
}

export function createSeed() {
  const employees = EMPLOYEE_ROWS.map((row, index) => {
    const [name, departmentIndex, designation, location, status, yearsAgo, salary, rating] = row
    const joined = new Date()
    joined.setFullYear(joined.getFullYear() - Math.floor(yearsAgo))
    joined.setMonth(joined.getMonth() - Math.round((yearsAgo % 1) * 12))

    return {
      id: `emp_${String(index + 1).padStart(3, '0')}`,
      name,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@campuscreatives.in`,
      phone: `+91 9${String(800000000 + index * 1234567).slice(0, 9)}`,
      departmentId: DEPARTMENTS[departmentIndex].id,
      designation,
      location,
      status,
      joinedAt: joined.toISOString().slice(0, 10),
      managerName:
        index === 0
          ? null
          : DEPARTMENTS[departmentIndex].name === 'Engineering'
            ? 'Hemalekha'
            : DEPARTMENTS[departmentIndex].headName,
      monthlySalary: salary,
      performanceRating: rating,
      leaveBalance: 6 + (hash(name) % 12),
    }
  })

  const days = workingDays(31)

  const attendance = []
  employees.forEach((employee, employeeIndex) => {
    days.forEach((date, dayIndex) => {
      const seed = hash(`${employee.id}:${date}:check`)
      const status = statusFor(employee.id, date)

      attendance.push({
        id: `att_${employeeIndex}_${dayIndex}`,
        employeeId: employee.id,
        date,
        status,
        checkIn: checkInFor(status, seed),
        checkOut: checkOutFor(status, seed),
        hours:
          status === 'Present' || status === 'Work From Home'
            ? 8 + (seed % 12) / 10
            : status === 'Half Day'
              ? 4 + (seed % 6) / 10
              : 0,
      })
    })
  })

  const leaves = LEAVE_ROWS.map((row, index) => {
    const [employeeId, type, fromOffset, toOffset, reason, status] = row
    const appliedAt = isoOffset(fromOffset - 4, -3)

    return {
      id: `lv_${6100 + index}`,
      employeeId,
      type,
      from: isoDayOffset(fromOffset),
      to: isoDayOffset(toOffset),
      days: Math.max(1, toOffset - fromOffset + 1),
      reason,
      status,
      appliedAt,
      decidedBy: status === 'Pending' ? null : 'Fathima Ali',
      decidedAt: status === 'Pending' ? null : isoOffset(fromOffset - 3),
      note: status === 'Rejected' ? 'Please use the sick leave balance for this.' : '',
    }
  })

  return { employees, departments: DEPARTMENTS, attendance, leaves, events: [] }
}

export const SEED_VERSION = 3
