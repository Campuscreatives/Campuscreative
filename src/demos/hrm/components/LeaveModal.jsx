import { useMemo, useState } from 'react'
import { Modal } from '../../shared/Overlay.jsx'
import { Field, Select, Textarea, TextInput } from '../../shared/ui.jsx'
import { LEAVE_TYPES, workingDaysBetween } from '../utils.js'

/**
 * The form for submitting a leave request.
 *
 * The number of days is worked out from the dates and the working week, and
 * it updates as the dates are typed, so the request is never filed with a
 * number that does not add up.
 */

export default function LeaveModal({ open, onClose, onSave, employees = [], defaultEmployeeId }) {
  const [values, setValues] = useState({
    employeeId: defaultEmployeeId ?? employees[0]?.id ?? '',
    type: 'Casual',
    from: new Date().toISOString().slice(0, 10),
    to: new Date().toISOString().slice(0, 10),
    reason: '',
  })
  const [errors, setErrors] = useState({})

  const days = useMemo(() => workingDaysBetween(values.from, values.to), [values.from, values.to])

  const set = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!values.employeeId) nextErrors.employeeId = 'Choose an employee.'
    if (!values.from) nextErrors.from = 'A start date is required.'
    if (!values.to) nextErrors.to = 'An end date is required.'
    if (values.from && values.to && new Date(values.to) < new Date(values.from)) {
      nextErrors.to = 'The end date cannot fall before the start date.'
    }
    if (!days) nextErrors.to = 'That range contains no working days.'
    if (!values.reason.trim()) nextErrors.reason = 'Please give a reason for the leave.'

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    onSave({
      employeeId: values.employeeId,
      type: values.type,
      from: values.from,
      to: values.to,
      days,
      reason: values.reason.trim(),
    })

    setValues((current) => ({ ...current, reason: '' }))
    setErrors({})
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Submit a leave request"
      description="The request lands in the approval queue in your browser. It is not sent to anyone."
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
            form="leave-form"
            className="font-display inline-flex h-10 items-center rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
          >
            Submit request
          </button>
        </>
      }
    >
      <form id="leave-form" onSubmit={submit} className="flex flex-col gap-4">
        <Field label="Employee" error={errors.employeeId}>
          <Select value={values.employeeId} onChange={set('employeeId')}>
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.name} · {employee.designation}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Leave type">
          <Select value={values.type} onChange={set('type')}>
            {LEAVE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="From" error={errors.from}>
            <TextInput type="date" value={values.from} onChange={set('from')} />
          </Field>
          <Field label="To" error={errors.to}>
            <TextInput type="date" value={values.to} onChange={set('to')} />
          </Field>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-3">
          <span className="text-sm text-brand-800">Working days in this range</span>
          <span className="font-display text-lg font-bold text-brand-900">{days}</span>
        </div>

        <Field label="Reason" error={errors.reason}>
          <Textarea
            value={values.reason}
            onChange={set('reason')}
            placeholder="Why is the leave needed?"
          />
        </Field>
      </form>
    </Modal>
  )
}
