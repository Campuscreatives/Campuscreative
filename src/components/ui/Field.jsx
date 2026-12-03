import { CircleExclamationPoint } from 'lucide-react'
import { cn } from '../../lib/cn.js'

const CONTROL =
  'w-full rounded-xl border bg-white px-4 py-3 text-[0.9375rem] text-ink placeholder:text-ink-faint ' +
  'transition-[border-color,box-shadow] duration-200 focus:outline-none ' +
  'focus:ring-4 disabled:cursor-not-allowed disabled:bg-canvas disabled:text-ink-faint'

const CONTROL_OK = 'border-line focus:border-brand-500 focus:ring-brand-100'
const CONTROL_ERROR = 'border-danger focus:border-danger focus:ring-danger/15'

function FieldShell({ id, label, error, hint, required, optionalLabel, children, className }) {
  return (
    <div className={cn('flex flex-col', className)}>
      {label ? (
        <label htmlFor={id} className="mb-1.5 font-display text-[0.875rem] font-semibold text-ink">
          {label}
          {required ? (
            <span className="ml-1 text-danger" aria-hidden="true">
              *
            </span>
          ) : optionalLabel ? (
            <span className="ml-1.5 text-[0.75rem] font-medium text-ink-faint normal-case">
              {optionalLabel}
            </span>
          ) : null}
        </label>
      ) : null}

      {children}

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] font-medium text-danger"
        >
          <CircleExclamationPoint className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.8125rem] text-ink-faint">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

/* -------------------------------------------------------------------------- */

export function TextField({
  id,
  label,
  error,
  hint,
  required = false,
  optionalLabel = '(optional)',
  className,
  inputClassName,
  ...rest
}) {
  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      hint={hint}
      required={required}
      optionalLabel={optionalLabel}
      className={className}
    >
      <input
        id={id}
        name={rest.name ?? id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        aria-required={required || undefined}
        className={cn(CONTROL, error ? CONTROL_ERROR : CONTROL_OK, inputClassName)}
        {...rest}
      />
    </FieldShell>
  )
}

export function TextAreaField({
  id,
  label,
  error,
  hint,
  required = false,
  optionalLabel = '(optional)',
  className,
  inputClassName,
  rows = 5,
  ...rest
}) {
  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      hint={hint}
      required={required}
      optionalLabel={optionalLabel}
      className={className}
    >
      <textarea
        id={id}
        name={rest.name ?? id}
        rows={rows}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        aria-required={required || undefined}
        className={cn(CONTROL, 'resize-y', error ? CONTROL_ERROR : CONTROL_OK, inputClassName)}
        {...rest}
      />
    </FieldShell>
  )
}

export function SelectField({
  id,
  label,
  error,
  hint,
  required = false,
  optionalLabel = '(optional)',
  className,
  inputClassName,
  placeholder = 'Please select',
  options = [],
  optionGroups = null,
  ...rest
}) {
  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      hint={hint}
      required={required}
      optionalLabel={optionalLabel}
      className={className}
    >
      <div className="relative">
        <select
          id={id}
          name={rest.name ?? id}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          aria-required={required || undefined}
          className={cn(
            CONTROL,
            'appearance-none pr-10',
            error ? CONTROL_ERROR : CONTROL_OK,
            inputClassName,
          )}
          {...rest}
        >
          <option value="">{placeholder}</option>

          {optionGroups
            ? optionGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </optgroup>
              ))
            : options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
        </select>
        <svg
          className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-ink-faint"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="m4 6 4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </FieldShell>
  )
}

/**
 * Phone field with the dialling code fixed alongside it.
 *
 * The country code is shown, not typed, so people cannot leave it out or
 * mistype it. The full international number is assembled on submit.
 */
export function PhoneField({
  id,
  label,
  error,
  hint,
  required = false,
  optionalLabel = '(optional)',
  dialCode = '+91',
  className,
  inputClassName,
  ...rest
}) {
  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      hint={hint}
      required={required}
      optionalLabel={optionalLabel}
      className={className}
    >
      <div className="flex">
        <span className="inline-flex shrink-0 items-center rounded-l-xl border border-r-0 border-line bg-canvas px-3.5 font-display text-sm font-semibold text-ink-soft">
          {dialCode}
        </span>
        <input
          id={id}
          name={rest.name ?? id}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          aria-required={required || undefined}
          className={cn(
            CONTROL,
            'rounded-l-none',
            error ? CONTROL_ERROR : CONTROL_OK,
            inputClassName,
          )}
          {...rest}
        />
      </div>
    </FieldShell>
  )
}

export function RadioGroup({
  id,
  legend,
  error,
  options = [],
  value,
  onChange,
  name,
  className,
}) {
  return (
    <fieldset className={cn('flex flex-col', className)}>
      <legend className="mb-2.5 font-display text-[0.875rem] font-semibold text-ink">
        {legend}
        <span className="ml-1 text-danger" aria-hidden="true">
          *
        </span>
      </legend>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {options.map((option) => {
          const optionId = `${id}-${option.value}`
          const checked = value === option.value

          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className={cn(
                'flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-[0.875rem] font-medium transition-colors duration-200',
                checked
                  ? 'border-brand-500 bg-brand-50 text-brand-900'
                  : 'border-line bg-white text-ink-soft hover:border-brand-300 hover:text-ink',
              )}
            >
              <input
                type="radio"
                id={optionId}
                name={name}
                value={option.value}
                checked={checked}
                onChange={(event) => onChange(event.target.value)}
                className="h-4 w-4 shrink-0 accent-brand-700"
              />
              {option.label}
            </label>
          )
        })}
      </div>

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-[0.8125rem] font-medium text-danger"
        >
          <CircleExclamationPoint className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </fieldset>
  )
}
