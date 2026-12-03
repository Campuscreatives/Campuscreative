import { useState } from 'react'
import { Modal } from '../../shared/Overlay.jsx'
import { Field, Select, TextInput, Textarea } from '../../shared/ui.jsx'
import { SOURCES, TEMPERATURES } from '../utils.js'

/**
 * The form for adding a lead.
 *
 * The email is checked for shape and the required fields are checked for
 * emptiness before anything is saved, because a CRM that accepts half a lead
 * is worse than no CRM at all.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

export default function LeadFormModal({ open, onClose, onSave, agents = [], defaultOwnerId }) {
  const [values, setValues] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    source: 'Website',
    temperature: 'Warm',
    value: '',
    ownerId: defaultOwnerId ?? agents[0]?.id ?? '',
    notes: '',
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
    if (!values.name.trim()) nextErrors.name = 'A contact name is required.'
    if (!values.company.trim()) nextErrors.company = 'A company name is required.'
    if (!values.email.trim()) nextErrors.email = 'An email address is required.'
    else if (!EMAIL_PATTERN.test(values.email.trim())) nextErrors.email = 'That email address does not look right.'
    if (values.value !== '' && Number.isNaN(Number(values.value))) {
      nextErrors.value = 'The value must be a number.'
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    onSave({
      name: values.name.trim(),
      company: values.company.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      source: values.source,
      temperature: values.temperature,
      value: values.value === '' ? 0 : Number(values.value),
      ownerId: values.ownerId,
      notes: values.notes.trim(),
    })

    setValues({
      name: '',
      company: '',
      email: '',
      phone: '',
      source: 'Website',
      temperature: 'Warm',
      value: '',
      ownerId: defaultOwnerId ?? agents[0]?.id ?? '',
      notes: '',
    })
    setErrors({})
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add a demo lead"
      description="This lead is added to the sample pipeline in your browser. Nothing is sent to a server."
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
            form="lead-form"
            className="font-display inline-flex h-10 items-center rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
          >
            Add lead
          </button>
        </>
      }
    >
      <form id="lead-form" onSubmit={submit} className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Contact name" error={errors.name}>
            <TextInput
              value={values.name}
              onChange={set('name')}
              placeholder="Anita Desai"
              aria-invalid={Boolean(errors.name)}
            />
          </Field>
          <Field label="Company" error={errors.company}>
            <TextInput
              value={values.company}
              onChange={set('company')}
              placeholder="Northwind Retail"
              aria-invalid={Boolean(errors.company)}
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email" error={errors.email}>
            <TextInput
              type="email"
              value={values.email}
              onChange={set('email')}
              placeholder="anita@northwind.example"
              aria-invalid={Boolean(errors.email)}
            />
          </Field>
          <Field label="Phone" hint="Optional">
            <TextInput
              value={values.phone}
              onChange={set('phone')}
              placeholder="+91 98765 43210"
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Source">
            <Select value={values.source} onChange={set('source')}>
              {SOURCES.map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Temperature">
            <Select value={values.temperature} onChange={set('temperature')}>
              {TEMPERATURES.map((temperature) => (
                <option key={temperature} value={temperature}>
                  {temperature}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Deal value in rupees" error={errors.value}>
            <TextInput
              type="number"
              min="0"
              value={values.value}
              onChange={set('value')}
              placeholder="420000"
              aria-invalid={Boolean(errors.value)}
            />
          </Field>
          <Field label="Assign to">
            <Select value={values.ownerId} onChange={set('ownerId')}>
              {agents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field label="Notes" hint="Optional">
          <Textarea
            value={values.notes}
            onChange={set('notes')}
            placeholder="What is this lead looking for?"
          />
        </Field>
      </form>
    </Modal>
  )
}
