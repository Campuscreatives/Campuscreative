import { useMemo, useState } from 'react'
import { cn } from '../../../lib/cn.js'
import JsonView from './JsonView.jsx'
import { Skeleton, StatusPill } from '../../shared/ui.jsx'

/**
 * The response viewer.
 *
 * Shows what came back: the status, how long it took, how large it was, the
 * headers and the body. The Test tab runs a handful of assertions against the
 * response, which is how a real client checks a payload before it relies on it.
 */

const TABS = [
  { value: 'response', label: 'Response' },
  { value: 'headers', label: 'Headers' },
  { value: 'tests', label: 'Tests' },
]

/**
 * The assertions a visitor can run against the last response.
 *
 * The expected status depends on the endpoint, so the list is rebuilt
 * whenever a different endpoint is selected.
 */
function buildAssertions(endpoint) {
  const expectedStatus = endpoint?.method === 'POST' ? 201 : 200

  return [
    {
      id: 'success',
      label: 'Status is 2xx',
      defaultEnabled: true,
      test: (response) => response.status >= 200 && response.status < 300,
    },
    {
      id: 'expected',
      label: `Status is ${expectedStatus}`,
      defaultEnabled: false,
      test: (response) => response.status === expectedStatus,
    },
    {
      id: 'json',
      label: 'Body parses as JSON',
      defaultEnabled: true,
      test: (response) => {
        try {
          JSON.parse(JSON.stringify(response.body))
          return true
        } catch {
          return false
        }
      },
    },
    {
      id: 'data',
      label: 'Body has a data property',
      defaultEnabled: true,
      test: (response) =>
        Boolean(response.body && typeof response.body === 'object' && 'data' in response.body),
    },
    {
      id: 'total',
      label: 'meta.total is greater than zero',
      defaultEnabled: false,
      test: (response) => Number(response.body?.meta?.total ?? 0) > 0,
    },
    {
      id: 'no-error',
      label: 'Body carries no error object',
      defaultEnabled: true,
      test: (response) => !response.body?.error,
    },
    {
      id: 'fast',
      label: 'Completed in under one second',
      defaultEnabled: true,
      test: (response) => response.duration < 1000,
    },
  ]
}

function statusTone(status) {
  if (status >= 500) return 'danger'
  if (status >= 400) return 'danger'
  if (status >= 300) return 'warning'
  if (status >= 200) return 'success'
  return 'neutral'
}

function byteSize(value) {
  const text = typeof value === 'string' ? value : JSON.stringify(value ?? '')
  if (text.length < 1024) return `${text.length} B`
  return `${(text.length / 1024).toFixed(1)} KB`
}

export default function ResponseViewer({ response, sending, endpoint, onCopy, className }) {
  const [tab, setTab] = useState('response')
  const [overrides, setOverrides] = useState({})

  const assertions = useMemo(() => buildAssertions(endpoint), [endpoint])

  const isEnabled = (assertion) =>
    overrides[assertion.id] === undefined ? assertion.defaultEnabled : overrides[assertion.id]

  const toggle = (assertion) => {
    setOverrides((current) => ({
      ...current,
      [assertion.id]: !isEnabled(assertion),
    }))
  }

  if (sending) {
    return (
      <section
        className={cn('rounded-2xl border border-line bg-white p-5 shadow-soft', className)}
        aria-busy="true"
      >
        <div className="flex items-center gap-2 text-sm text-ink-soft">
          <span
            className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-brand-200 border-t-brand-700"
            aria-hidden="true"
          />
          Waiting for the sandbox to answer…
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-11/12" />
          <Skeleton className="h-3 w-4/5" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </section>
    )
  }

  if (!response) {
    return (
      <section
        className={cn(
          'flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-white/60 px-6 py-16 text-center',
          className,
        )}
      >
        <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />
          </svg>
        </span>
        <p className="font-display text-sm font-bold text-ink">No response yet</p>
        <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ink-soft">
          Choose an endpoint, fill in the parameters and press Send. The answer appears here.
        </p>
      </section>
    )
  }

  const isError = response.status >= 400
  const results = assertions
    .filter((assertion) => isEnabled(assertion))
    .map((assertion) => ({ ...assertion, passed: assertion.test(response) }))

  return (
    <section className={cn('rounded-2xl border border-line bg-white shadow-soft', className)}>
      <header className="border-b border-line px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <StatusPill tone={statusTone(response.status)}>
              {response.status} {statusText(response.status)}
            </StatusPill>
            <span className="font-mono text-xs text-ink-soft">{response.duration} ms</span>
            <span className="font-mono text-xs text-ink-faint">{byteSize(response.body)}</span>
          </div>

          <button
            type="button"
            onClick={() => onCopy(response.body, 'Response')}
            className="font-display inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-xs font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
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
              <rect x="9" y="9" width="12" height="12" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            Copy response
          </button>
        </div>

        <p className="mt-2 text-xs text-ink-faint">
          Requested at {new Date(response.at).toLocaleTimeString('en-IN', { hour12: true })}
        </p>
      </header>

      <div className="border-b border-line px-5">
        <div role="tablist" aria-label="Response sections" className="flex gap-1">
          {TABS.map((item) => {
            const active = tab === item.value
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.value)}
                className={cn(
                  'font-display relative px-3 py-2.5 text-xs font-semibold transition-colors',
                  active ? 'text-brand-800' : 'text-ink-faint hover:text-brand-700',
                )}
              >
                {item.label}
                {active ? (
                  <span
                    className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand-600"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            )
          })}
        </div>
      </div>

      <div className="p-5">
        {tab === 'response' ? (
          isError && response.body?.error ? (
            <div className="flex flex-col gap-3">
              <div className="rounded-xl border border-[#B42318]/20 bg-[#B42318]/5 px-4 py-3">
                <p className="font-mono text-xs font-bold text-[#B42318]">
                  {response.body.error.code}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink">
                  {response.body.error.message}
                </p>
              </div>
              {response.body.error.details ? (
                <JsonView value={response.body.error.details} />
              ) : null}
            </div>
          ) : (
            <JsonView value={response.body} />
          )
        ) : null}

        {tab === 'headers' ? (
          <div className="overflow-hidden rounded-xl border border-line">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-line bg-brand-50/60">
                  <th
                    scope="col"
                    className="px-4 py-2.5 text-left text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase"
                  >
                    Header
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2.5 text-left text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase"
                  >
                    Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(response.headers ?? {}).map(([name, value]) => (
                  <tr key={name} className="border-b border-line-soft last:border-b-0">
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-ink">{name}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-ink-soft">{String(value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {tab === 'tests' ? (
          <div className="flex flex-col gap-4">
            <p className="text-xs leading-relaxed text-ink-soft">
              Switch an assertion on to run it against the last response.
            </p>

            <ul className="flex flex-col gap-2">
              {assertions.map((assertion) => {
                const result = results.find((item) => item.id === assertion.id)
                return (
                  <li
                    key={assertion.id}
                    className="flex items-center gap-3 rounded-xl border border-line px-3.5 py-2.5"
                  >
                    <input
                      type="checkbox"
                      checked={isEnabled(assertion)}
                      onChange={() => toggle(assertion)}
                      aria-label={`Run assertion: ${assertion.label}`}
                      className="h-3.5 w-3.5 shrink-0 accent-[#245B91]"
                    />
                    <span className="min-w-0 flex-1 text-sm text-ink">{assertion.label}</span>
                    {isEnabled(assertion) ? (
                      <StatusPill tone={result?.passed ? 'success' : 'danger'}>
                        {result?.passed ? 'Passed' : 'Failed'}
                      </StatusPill>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function statusText(status) {
  if (status === 200) return 'OK'
  if (status === 201) return 'Created'
  if (status === 204) return 'No Content'
  if (status === 400) return 'Bad Request'
  if (status === 401) return 'Unauthorised'
  if (status === 403) return 'Forbidden'
  if (status === 404) return 'Not Found'
  if (status === 409) return 'Conflict'
  if (status === 422) return 'Unprocessable'
  if (status === 500) return 'Server Error'
  return ''
}
