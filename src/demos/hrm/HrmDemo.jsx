import { useState } from 'react'
import { HrmProvider, useHrm } from './store.jsx'
import DemoShell from '../shared/DemoShell.jsx'
import EmployeeFormModal from './components/EmployeeFormModal.jsx'
import EmployeeDrawer from './components/EmployeeDrawer.jsx'
import LeaveModal from './components/LeaveModal.jsx'
import Overview from './modules/Overview.jsx'
import Employees from './modules/Employees.jsx'
import Attendance from './modules/Attendance.jsx'
import Leave from './modules/Leave.jsx'
import Departments from './modules/Departments.jsx'
import Payroll from './modules/Payroll.jsx'
import Performance from './modules/Performance.jsx'
import Reports from './modules/Reports.jsx'
import { useToast, ToastProvider } from '../shared/Toast.jsx'
import { useSeo } from '../../hooks/useSeo.js'

/**
 * The HRM product demo.
 *
 * A working people system: a directory, an attendance book, a leave queue,
 * the department structure, payroll, performance and reporting. Every module
 * reads from the same store, so approving a leave changes the attendance
 * book and the reports.
 *
 * All of it runs in the browser against sample data. There is no HR backend
 * behind this demo and no real employee record is touched.
 */

const MODULES = [
  { id: 'overview', label: 'Overview' },
  { id: 'employees', label: 'Employees' },
  { id: 'attendance', label: 'Attendance' },
  { id: 'leave', label: 'Leave Management' },
  { id: 'departments', label: 'Departments' },
  { id: 'payroll', label: 'Payroll Overview' },
  { id: 'performance', label: 'Performance' },
  { id: 'reports', label: 'Reports' },
]

const ICONS = {
  overview: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  ),
  employees: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6M22 11h-6" />
    </svg>
  ),
  attendance: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
      <path d="m9 15 2 2 4-4" />
    </svg>
  ),
  leave: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 6v6l4 2" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
  departments: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  payroll: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  ),
  performance: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="m7 14 3.5-4 3 2.5L18 6" />
      <path d="M18 6h-4M18 6v4" />
    </svg>
  ),
  reports: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h16v14H4zM4 9h16M9 13h6" />
    </svg>
  ),
}

function HrmWorkspace() {
  const {
    employees,
    departments,
    attendance,
    leaves,
    addEmployee,
    createLeave,
    resetDemo,
  } = useHrm()

  const { toast } = useToast()

  const [module, setModule] = useState('overview')
  const [addOpen, setAddOpen] = useState(false)
  const [leaveOpen, setLeaveOpen] = useState(false)
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null)

  const selectedEmployee = employees.find((employee) => employee.id === selectedEmployeeId) ?? null
  const selectedDepartment = departments.find(
    (department) => department.id === selectedEmployee?.departmentId,
  )

  const pendingCount = leaves.filter((leave) => leave.status === 'Pending').length

  const nav = MODULES.map((item) => ({
    ...item,
    icon: ICONS[item.id],
    badge:
      item.id === 'employees'
        ? employees.length
        : item.id === 'leave'
          ? pendingCount
          : undefined,
  }))

  const activeLabel = MODULES.find((item) => item.id === module)?.label ?? 'Overview'

  return (
    <>
      <DemoShell
        product={{ initials: 'HRM', name: 'CampusCreatives HRM', subtitle: 'People operations' }}
        nav={nav}
        active={module}
        onSelect={setModule}
        title={activeLabel}
        subtitle={`${employees.length} sample employees · ${departments.length} departments`}
        actions={
          <button
            type="button"
            onClick={() => {
              resetDemo()
              setSelectedEmployeeId(null)
              toast('The sample data has been restored to its starting state.', 'info')
            }}
            className="font-display inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-xs font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span className="hidden sm:inline">Reset demo</span>
            <span className="sr-only sm:hidden">Reset the demo data</span>
          </button>
        }
      >
        {module === 'overview' ? (
          <Overview onOpenEmployee={(employee) => setSelectedEmployeeId(employee.id)} />
        ) : null}
        {module === 'employees' ? (
          <Employees
            onAddEmployee={() => setAddOpen(true)}
            onOpenEmployee={(employee) => setSelectedEmployeeId(employee.id)}
          />
        ) : null}
        {module === 'attendance' ? (
          <Attendance onOpenEmployee={(employee) => setSelectedEmployeeId(employee.id)} />
        ) : null}
        {module === 'leave' ? (
          <Leave
            onOpenEmployee={(employee) => setSelectedEmployeeId(employee.id)}
            onSubmitRequest={() => setLeaveOpen(true)}
          />
        ) : null}
        {module === 'departments' ? (
          <Departments onOpenEmployee={(employee) => setSelectedEmployeeId(employee.id)} />
        ) : null}
        {module === 'payroll' ? <Payroll /> : null}
        {module === 'performance' ? (
          <Performance onOpenEmployee={(employee) => setSelectedEmployeeId(employee.id)} />
        ) : null}
        {module === 'reports' ? (
          <Reports onOpenEmployee={(employee) => setSelectedEmployeeId(employee.id)} />
        ) : null}
      </DemoShell>

      <EmployeeFormModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        departments={departments}
        onSave={(employee) => {
          addEmployee(employee)
          setAddOpen(false)
          toast(`${employee.name} was added to the sample directory.`, 'success')
        }}
      />

      <LeaveModal
        open={leaveOpen}
        onClose={() => setLeaveOpen(false)}
        employees={employees}
        onSave={(leave) => {
          createLeave(leave)
          setLeaveOpen(false)
          toast('The leave request was filed and is waiting for approval.', 'success')
        }}
      />

      <EmployeeDrawer
        open={Boolean(selectedEmployee)}
        onClose={() => setSelectedEmployeeId(null)}
        employee={selectedEmployee}
        department={selectedDepartment}
        attendance={attendance}
        leaves={leaves}
      />
    </>
  )
}

export default function HrmDemo() {
  useSeo({
    title: 'HRM Product Demo | CampusCreatives',
    description:
      'An interactive demonstration of the HRM systems CampusCreatives builds: employee records, attendance, leave management, departments, payroll, performance and reporting.',
    canonical: '/demo/hrm',
  })

  return (
    <HrmProvider>
      <ToastProvider>
        <HrmWorkspace />
      </ToastProvider>
    </HrmProvider>
  )
}
