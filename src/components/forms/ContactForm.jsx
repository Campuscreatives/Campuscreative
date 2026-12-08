import { useEffect, useRef, useState } from 'react'
import { CircleCheckBig, CircleExclamationPoint, LoaderCircle, Send } from 'lucide-react'
import { TextField, TextAreaField, SelectField, RadioGroup, PhoneField } from '../ui/Field.jsx'
import Button from '../ui/Button.jsx'
import { services } from '../../data/services.js'
import { COUNTRY_REGIONS, DEFAULT_COUNTRY, getCountry, getDialCode } from '../../data/countries.js'
import { SITE } from '../../config/site.js'
import { mailtoLink, whatsappLink } from '../../lib/links.js'
import { cn } from '../../lib/cn.js'

const BUDGET_OPTIONS = [
  { value: 'Under ₹25,000', label: 'Under ₹25,000' },
  { value: '₹25,000 to ₹75,000', label: '₹25,000 to ₹75,000' },
  { value: '₹75,000 to ₹1,50,000', label: '₹75,000 to ₹1,50,000' },
  { value: '₹1,50,000 to ₹3,00,000', label: '₹1,50,000 to ₹3,00,000' },
  { value: '₹3,00,000+', label: '₹3,00,000 and above' },
  { value: 'Not sure yet', label: 'Not sure yet, please advise' },
]

const CONTACT_METHODS = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone call' },
  { value: 'whatsapp', label: 'WhatsApp' },
]

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  businessName: '',
  service: '',
  budget: '',
  description: '',
  preferredContact: 'email',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

/** Country options, grouped by region. */
const COUNTRY_GROUPS = COUNTRY_REGIONS.map((group) => ({
  label: group.region,
  options: group.countries.map(([code, name]) => ({ value: code, label: name })),
}))

/** Client side validation. The server validates again, never trust the client. */
function validate(values) {
  const errors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Please tell us your name.'
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address, for example name@company.com.'
  }

  const digits = values.phone.replace(/\D/g, '')
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.'
  } else if (digits.length < 5 || digits.length > 14) {
    errors.phone = 'Please enter a valid phone number for the country you selected.'
  }

  if (!values.service) {
    errors.service = 'Please choose the service you need.'
  }

  if (!values.description.trim()) {
    errors.description = 'Please tell us a little about your project.'
  } else if (values.description.trim().length < 20) {
    errors.description = 'A little more detail would help, at least 20 characters.'
  }

  if (!values.preferredContact) {
    errors.preferredContact = 'Please choose how you would prefer to be contacted.'
  }

  return errors
}

/**
 * Enquiry form.
 *
 * Submissions are POSTed to `/api/contact`, a Vercel serverless function that
 * delivers them through Resend. The API key lives in the server environment
 * and is never shipped to the browser.
 *
 * The form reports success only when the server confirms the message was
 * accepted. Every other outcome shows an honest error with a working
 * alternative.
 */
export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [country, setCountry] = useState(DEFAULT_COUNTRY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle, submitting, success, error
  const [errorMessage, setErrorMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')

  const formStartedAt = useRef(Date.now())
  const statusRef = useRef(null)

  const dialCode = getDialCode(country)

  useEffect(() => {
    if (status === 'success' && statusRef.current) {
      statusRef.current.focus()
    }
  }, [status])

  const setValue = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    const fieldErrors = validate({ ...values, [name]: value })
    setErrors((current) => {
      const next = { ...current }
      if (fieldErrors[name]) next[name] = fieldErrors[name]
      else delete next[name]
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const fieldErrors = validate(values)
    setErrors(fieldErrors)

    if (Object.keys(fieldErrors).length > 0) {
      document.querySelector('[aria-invalid="true"]')?.focus()
      return
    }

    // Spam protection, applied on the client as well as the server.
    if (honeypot.trim() !== '') {
      setStatus('error')
      setErrorMessage(
        'We could not send that just now. Please reach us on WhatsApp or by email and we will pick it up straight away.',
      )
      return
    }

    if (Date.now() - formStartedAt.current < 2500) {
      setStatus('error')
      setErrorMessage(
        'That was sent a little too quickly for us to accept it. Please try again, or message us directly on WhatsApp.',
      )
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    // Assemble the full international number from the country and the
    // national number the visitor typed.
    const nationalDigits = values.phone.replace(/\D/g, '')
    const fullPhone = `${dialCode}${nationalDigits}`

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          country,
          countryName: getCountry(country).name,
          dialCode,
          phone: fullPhone,
          website: honeypot,
          startedAt: formStartedAt.current,
        }),
      })

      let data = {}
      try {
        data = await response.json()
      } catch {
        data = {}
      }

      if (!response.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors)
        }
        setStatus('error')
        setErrorMessage(
          data.message ||
            'We could not send your enquiry just now. Please try again, or message us on WhatsApp or by email.',
        )
        return
      }

      setStatus('success')
      setValues(INITIAL_VALUES)
      setHoneypot('')
      formStartedAt.current = Date.now()
    } catch {
      setStatus('error')
      setErrorMessage(
        'We could not reach the server, so your enquiry was not sent. Please check your connection and try again, or message us on WhatsApp.',
      )
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Success state                                                         */
  /* ---------------------------------------------------------------------- */
  if (status === 'success') {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-card border border-success/25 bg-success/[0.06] p-8 text-center focus:outline-none sm:p-10"
      >
        <CircleCheckBig className="mx-auto h-12 w-12 text-success" aria-hidden="true" />
        <h3 className="mt-5 font-display text-xl font-bold text-ink">Thanks, we have it</h3>
        <p className="mx-auto mt-3 max-w-md text-[0.9375rem] leading-relaxed text-ink-soft">
          Your enquiry has arrived at {SITE.email}. We read every message ourselves and
          usually reply within one working day.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={whatsappLink()} variant="outline" size="md">
            Continue on WhatsApp
          </Button>
          <Button onClick={() => setStatus('idle')} variant="ghost" size="md">
            Send another enquiry
          </Button>
        </div>
      </div>
    )
  }

  const isSubmitting = status === 'submitting'

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-card relative p-6 sm:p-8"
      aria-labelledby="contact-form-heading"
    >
      <h3 id="contact-form-heading" className="font-display text-xl font-bold text-ink">
        Tell us about your project
      </h3>
      <p className="mt-2 text-[0.9375rem] text-ink-soft">
        Fields marked <span className="text-danger">*</span> are required. We reply to every
        enquiry personally, wherever you are.
      </p>

      {/* Honeypot, hidden from people but tempting to bots */}
      <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <TextField
          id="fullName"
          label="Full name"
          name="fullName"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          value={values.fullName}
          onChange={(event) => setValue('fullName', event.target.value)}
          onBlur={handleBlur}
          error={errors.fullName}
          required
        />

        <TextField
          id="email"
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
          value={values.email}
          onChange={(event) => setValue('email', event.target.value)}
          onBlur={handleBlur}
          error={errors.email}
          required
        />

        <SelectField
          id="country"
          label="Country"
          name="country"
          value={country}
          onChange={(event) => {
            setCountry(event.target.value)
            setErrors((current) => {
              const next = { ...current }
              delete next.phone
              return next
            })
          }}
          optionGroups={COUNTRY_GROUPS}
          placeholder="Select your country"
          required
        />

        <PhoneField
          id="phone"
          label="Phone number"
          name="phone"
          dialCode={dialCode}
          placeholder="98765 43210"
          value={values.phone}
          onChange={(event) => setValue('phone', event.target.value)}
          onBlur={handleBlur}
          error={errors.phone}
          hint="Include your area code if it is not the default for your country."
          required
        />

        <TextField
          id="businessName"
          label="Business name"
          name="businessName"
          type="text"
          autoComplete="organization"
          placeholder="Your business or brand"
          value={values.businessName}
          onChange={(event) => setValue('businessName', event.target.value)}
          onBlur={handleBlur}
          error={errors.businessName}
        />

        <SelectField
          id="service"
          label="Which service do you need?"
          name="service"
          value={values.service}
          onChange={(event) => setValue('service', event.target.value)}
          onBlur={handleBlur}
          error={errors.service}
          required
          options={[
            ...services.map((service) => ({
              value: service.title,
              label: service.title,
            })),
            { value: 'Website + SEO Package', label: 'Website + SEO Package' },
          ]}
        />

        <SelectField
          id="budget"
          label="Project budget"
          name="budget"
          value={values.budget}
          onChange={(event) => setValue('budget', event.target.value)}
          onBlur={handleBlur}
          error={errors.budget}
          options={BUDGET_OPTIONS}
        />
      </div>

      <div className="mt-5">
        <TextAreaField
          id="description"
          label="Project requirements"
          name="description"
          placeholder="What are you building, who is it for, and is there a deadline you are working towards?"
          value={values.description}
          onChange={(event) => setValue('description', event.target.value)}
          onBlur={handleBlur}
          error={errors.description}
          required
        />
      </div>

      <div className="mt-5">
        <RadioGroup
          id="preferredContact"
          legend="Preferred communication method"
          name="preferredContact"
          options={CONTACT_METHODS}
          value={values.preferredContact}
          onChange={(value) => setValue('preferredContact', value)}
          error={errors.preferredContact}
        />
      </div>

      {status === 'error' && errorMessage ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl border border-danger/25 bg-danger/[0.05] p-4"
        >
          <CircleExclamationPoint
            className="mt-0.5 h-5 w-5 shrink-0 text-danger"
            aria-hidden="true"
          />
          <div className="text-[0.875rem] leading-relaxed">
            <p className="font-medium text-danger">{errorMessage}</p>
            <div className="mt-2.5 flex flex-wrap gap-3">
              <a
                href={whatsappLink(
                  `Hi CampusCreatives, I'd like to discuss a project.\n\nService: ${values.service}\n\n${values.description}`,
                )}
                target="_blank"
                rel="noreferrer noopener"
                className="font-semibold text-danger underline underline-offset-4 hover:text-ink"
              >
                Message on WhatsApp
              </a>
              <a
                href={mailtoLink(
                  'Website enquiry',
                  `Service: ${values.service}\n\n${values.description}`,
                )}
                className="font-semibold text-danger underline underline-offset-4 hover:text-ink"
              >
                Send by email instead
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.8125rem] text-ink-faint">
          We never share your details with anyone.
        </p>

        <Button type="submit" size="lg" disabled={isSubmitting} className={cn('sm:min-w-[13rem]')}>
          {isSubmitting ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send enquiry
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
