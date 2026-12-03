import { useState } from 'react'
import { Modal } from '../../shared/Overlay.jsx'
import { Field, Select, TextInput } from '../../shared/ui.jsx'
import { EMPLOYEE_STATUSES } from '../utils.js'

/**
 * The form for adding an employee to the sample directory.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

export default function EmployeeFormModal({ open, onClose, onSave, departments = [] }) {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    departmentId: departments[0]?.id ?? '',
    designation: '',
    location: 'Coimbatore',
    status: 'Active',
    joinedAt: new Date().toISOString().slice(0, 10),
    monthlySalary: '',
  })
  const [errors, setErrors] = useState({})

  const set = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'A name is required.'
    if (!values.email.trim()) nextErrors.email = 'An email address is required.'
    else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'That email address does not look right.'
    }
    if (!values.designation.trim()) nextErrors.designation = 'A designation is required.'
    if (!values.departmentId) nextErrors.departmentId = 'Choose a department.'
    if (values.monthlySalary !== '' && Number.isNaN(Number(values.monthlySalary))) {
      nextErrors.monthlySalary = 'The salary must be a number.'
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    onSave({
      ...values,
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      designation: values.designation.trim(),
      monthlySalary: values.monthlySalary === '' ? 0 : Number(values.monthlySalary),
    })

    setValues((current) => ({ ...current, name: '', email: '', phone: '', designation: '', monthlySalary: '' }))
    setErrors({})
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add a demo employee"
      description="The employee is added to the sample directory in your browser. Nothing is sent to a server."
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="font-display inline-flex h-10 items-center rounded-xl border border-line bg-white px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="employee-form"
            className="font-display inline-flex h-10 items-center rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
          >
            Add employee
          </button>
        </>
      }
    >
      <form id="employee-form" onSubmit={submit} className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" error={errors.name}>
            <TextInput
              value={values.name}
              onChange={set('name')}
              placeholder="Anita Desai"
              aria-invalid={Boolean(errors.name)}
            />
          </Field>
          <Field label="Email" error={errors.email}>
            <TextInput
              type="email"
              value={values.email}
              onChange={set('email')}
              placeholder="anita@campuscreatives.in"
              aria-invalid={Boolean(errors.email)}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Designation" error={errors.designation}>
            <TextInput
              value={values.designation}
              onChange={set('designation')}
              placeholder="Frontend Engineer"
              aria-invalid={Boolean(errors.designation)}
            />
          </Field>
          <Field label="Phone" hint="Optional">
            <TextInput value={values.phone} onChange={set('phone')} placeholder="+91 98765 43210" />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Department" error={errors.departmentId}>
            <Select value={values.departmentId} onChange={set('departmentId')}>
              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Location">
            <Select value={values.location} onChange={set('location')}>
              {['Coimbatore', 'Chennai', 'Kochi', 'Remote'].map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Status">
            <Select value={values.status} onChange={set('status')}>
              {EMPLOYEE_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Joined on">
            <TextInput type="date" value={values.joinedAt} onChange={set('joinedAt')} />
          </Field>
          <Field label="Monthly salary" error={errors.monthlySalary}>
            <TextInput
              type="number"
              min="0"
              value={values.monthlySalary}
              onChange={set('monthlySalary')}
              placeholder="45000"
              aria-invalid={Boolean(errors.monthlySalary)}
            />
          </Field>
        </div>
      </form>
    </Modal>
  )
}
