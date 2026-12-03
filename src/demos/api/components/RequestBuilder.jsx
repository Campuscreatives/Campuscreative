import { useMemo, useState } from 'react'
import { cn } from '../../../lib/cn.js'
import { METHODS } from '../catalog.js'
import { MethodBadge } from './EndpointRail.jsx'
import AuthPanel from './AuthPanel.jsx'
import CodeSamples from './CodeSamples.jsx'
import { StatusPill } from '../../shared/ui.jsx'

/**
 * The request builder.
 *
 * Everything about the request the visitor is about to send is editable here:
 * the method, the path parameters, the query string, the headers and the
 * body. The Auth and Code tabs sit alongside them, because both are part of
 * building a request rather than part of running one.
 */

const TABS = [
  { value: 'params', label: 'Params' },
  { value: 'headers', label: 'Headers' },
  { value: 'body', label: 'Body' },
  { value: 'auth', label: 'Auth' },
  { value: 'code', label: 'Code' },
]

function RowField({ label, value, onChange, placeholder, type = 'text', ariaLabel }) {
  return (
    <input
      type={type}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel ?? label}
      className="min-w-0 flex-1 rounded-lg border border-line bg-white px-2.5 py-1.5 font-mono text-xs text-ink placeholder:text-ink-faint/60 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
    />
  )
}

export default function RequestBuilder({
  endpoint,
  request,
  onPatch,
  resolvedPath,
  fullUrl,
  auth,
  onLogin,
  onQuickToken,
  onRevoke,
  sendAuth,
  onToggleSendAuth,
  onSend,
  onReset,
  sending,
  onCopy,
}) {
  const [tab, setTab] = useState('params')

  const pathParams = useMemo(
    () => (endpoint?.params ?? []).filter((param) => param.in === 'path'),
    [endpoint],
  )
  const queryParams = useMemo(
    () => (endpoint?.params ?? []).filter((param) => param.in === 'query'),
    [endpoint],
  )

  const bodyError = useMemo(() => {
    if (!request.bodyText.trim()) return ''
    try {
      JSON.parse(request.bodyText)
      return ''
    } catch (error) {
      return `That body is not valid JSON: ${error.message}`
    }
  }, [request.bodyText])

  const setPathParam = (name, value) =>
    onPatch({ pathParams: { ...request.pathParams, [name]: value } })

  const setQueryParam = (index, key, value) => {
    const next = request.queryParams.map((param, position) =>
      position === index ? { ...param, [key]: value } : param,
    )
    onPatch({ queryParams: next })
  }

  const toggleQueryParam = (index) => {
    const next = request.queryParams.map((param, position) =>
      position === index ? { ...param, enabled: !param.enabled } : param,
    )
    onPatch({ queryParams: next })
  }

  const removeQueryParam = (index) => {
    onPatch({ queryParams: request.queryParams.filter((_, position) => position !== index) })
  }

  const addQueryParam = () => {
    onPatch({ queryParams: [...request.queryParams, { name: '', value: '', enabled: true }] })
  }

  const setHeader = (index, key, value) => {
    const next = request.headers.map((header, position) =>
      position === index ? { ...header, [key]: value } : header,
    )
    onPatch({ headers: next })
  }

  const toggleHeader = (index) => {
    const next = request.headers.map((header, position) =>
      position === index ? { ...header, enabled: !header.enabled } : header,
    )
    onPatch({ headers: next })
  }

  const removeHeader = (index) => {
    onPatch({ headers: request.headers.filter((_, position) => position !== index) })
  }

  const addHeader = () => {
    onPatch({ headers: [...request.headers, { name: '', value: '', enabled: true }] })
  }

  return (
    <section className="flex min-h-0 flex-col rounded-2xl border border-line bg-white shadow-soft">
      {/* Request bar */}
      <div className="border-b border-line p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <label htmlFor="api-method" className="sr-only">
              HTTP method
            </label>
            <select
              id="api-method"
              value={request.method}
              onChange={(event) => onPatch({ method: event.target.value })}
              className="h-10 cursor-pointer rounded-xl border border-line bg-white px-2.5 font-mono text-xs font-bold text-ink focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
            >
              {METHODS.map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </select>
            <MethodBadge method={request.method} />
          </div>

          <div className="min-w-0 flex-1 rounded-xl border border-line bg-brand-50/60 px-3 py-2.5">
            <code className="block truncate font-mono text-xs text-ink">{resolvedPath}</code>
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={onReset}
              className="font-display inline-flex h-10 items-center rounded-xl border border-line bg-white px-3.5 text-sm font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={onSend}
              disabled={sending || Boolean(bodyError)}
              className="font-display inline-flex h-10 items-center gap-2 rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? (
                <span
                  className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white"
                  aria-hidden="true"
                />
              ) : (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 14-7-4 7 4 7z" />
                </svg>
              )}
              {sending ? 'Sending' : 'Send'}
            </button>
          </div>
        </div>

        {endpoint ? (
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{endpoint.summary}</p>
        ) : null}
      </div>

      {/* Tabs */}
      <div className="border-b border-line px-4">
        <div role="tablist" aria-label="Request sections" className="flex gap-1 overflow-x-auto">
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
                  'font-display relative shrink-0 px-3 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors',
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

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        {tab === 'params' ? (
          <div className="flex flex-col gap-5">
            {pathParams.length ? (
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.08em] text-ink-faint uppercase">
                  Path parameters
                </p>
                <div className="flex flex-col gap-2">
                  {pathParams.map((param) => (
                    <div key={param.name} className="flex items-center gap-2">
                      <span className="w-24 shrink-0 font-mono text-xs font-semibold text-brand-700">
                        {param.name}
                      </span>
                      <RowField
                        label={param.name}
                        value={request.pathParams[param.name] ?? ''}
                        onChange={(value) => setPathParam(param.name, value)}
                        placeholder={param.example}
                        ariaLabel={`Path parameter ${param.name}`}
                      />
                      {param.required ? (
                        <StatusPill tone="warning">required</StatusPill>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-[0.08em] text-ink-faint uppercase">
                  Query parameters
                </p>
                <button
                  type="button"
                  onClick={addQueryParam}
                  className="font-display inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-white px-2.5 text-[0.6875rem] font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
                >
                  Add
                </button>
              </div>

              {request.queryParams.length ? (
                <div className="flex flex-col gap-2">
                  {request.queryParams.map((param, index) => (
                    <div key={`${param.name}-${index}`} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={param.enabled}
                        onChange={() => toggleQueryParam(index)}
                        aria-label={`Include ${param.name || 'parameter'}`}
                        className="h-3.5 w-3.5 shrink-0 accent-[#245B91]"
                      />
                      <RowField
                        label="Query parameter name"
                        value={param.name}
                        onChange={(value) => setQueryParam(index, 'name', value)}
                        placeholder="name"
                      />
                      <RowField
                        label="Query parameter value"
                        value={param.value}
                        onChange={(value) => setQueryParam(index, 'value', value)}
                        placeholder="value"
                      />
                      <button
                        type="button"
                        onClick={() => removeQueryParam(index)}
                        aria-label={`Remove ${param.name || 'parameter'}`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink-faint transition-colors hover:bg-[#B42318]/10 hover:text-[#B42318]"
                      >
                        <svg
                          className="h-3.5 w-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-dashed border-line bg-brand-50/40 px-3 py-4 text-xs text-ink-faint">
                  {queryParams.length
                    ? 'No query parameters added. This endpoint accepts none by default.'
                    : 'This endpoint takes no query parameters.'}
                </p>
              )}

              {queryParams.length ? (
                <ul className="mt-3 flex flex-col gap-1.5">
                  {queryParams.map((param) => (
                    <li key={param.name} className="text-xs leading-relaxed text-ink-faint">
                      <span className="font-mono font-semibold text-ink-soft">{param.name}</span>
                      {' — '}
                      {param.description}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        ) : null}

        {tab === 'headers' ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-[0.08em] text-ink-faint uppercase">
                Request headers
              </p>
              <button
                type="button"
                onClick={addHeader}
                className="font-display inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-white px-2.5 text-[0.6875rem] font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
              >
                Add
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {request.headers.map((header, index) => (
                <div key={`${header.name}-${index}`} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={header.enabled}
                    onChange={() => toggleHeader(index)}
                    aria-label={`Include header ${header.name || 'header'}`}
                    className="h-3.5 w-3.5 shrink-0 accent-[#245B91]"
                  />
                  <RowField
                    label="Header name"
                    value={header.name}
                    onChange={(value) => setHeader(index, 'name', value)}
                    placeholder="Header"
                  />
                  <RowField
                    label="Header value"
                    value={header.value}
                    onChange={(value) => setHeader(index, 'value', value)}
                    placeholder="Value"
                  />
                  <button
                    type="button"
                    onClick={() => removeHeader(index)}
                    aria-label={`Remove header ${header.name || 'header'}`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink-faint transition-colors hover:bg-[#B42318]/10 hover:text-[#B42318]"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <p className="text-xs leading-relaxed text-ink-faint">
              The Authorization header is added separately from the Auth tab, so it is easy to see
              what happens to a protected endpoint without one.
            </p>
          </div>
        ) : null}

        {tab === 'body' ? (
          <div className="flex flex-col gap-3">
            {endpoint?.body ? (
              <p className="text-xs leading-relaxed text-ink-soft">{endpoint.body.description}</p>
            ) : (
              <p className="rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-3 text-xs leading-relaxed text-brand-800">
                This endpoint does not normally take a request body. You can still send one, and the
                sandbox will ignore it.
              </p>
            )}

            <div>
              <label htmlFor="api-body" className="sr-only">
                Request body
              </label>
              <textarea
                id="api-body"
                value={request.bodyText}
                onChange={(event) => onPatch({ bodyText: event.target.value })}
                spellCheck="false"
                placeholder="{ }"
                className="min-h-56 w-full resize-y rounded-xl border border-line bg-brand-950 px-4 py-3 font-mono text-xs leading-[1.7] text-brand-100 placeholder:text-brand-300/50 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
              />
            </div>

            {bodyError ? (
              <p className="rounded-lg border border-[#B42318]/20 bg-[#B42318]/5 px-3 py-2 text-xs leading-relaxed text-[#B42318]">
                {bodyError}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  try {
                    const parsed = JSON.parse(request.bodyText)
                    onPatch({ bodyText: JSON.stringify(parsed, null, 2) })
                  } catch {
                    // The inline error already tells the visitor what is wrong.
                  }
                }}
                className="font-display inline-flex h-8 items-center rounded-lg border border-line bg-white px-3 text-xs font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
              >
                Format JSON
              </button>
              <button
                type="button"
                onClick={() =>
                  onPatch({
                    bodyText: JSON.stringify({ forceError: true }, null, 2),
                  })
                }
                className="font-display inline-flex h-8 items-center rounded-lg border border-line bg-white px-3 text-xs font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
                title="Sends a request that deliberately triggers a server error, so you can see the error state"
              >
                Show a 500 response
              </button>
            </div>
          </div>
        ) : null}

        {tab === 'auth' ? (
          <AuthPanel
            auth={auth}
            onLogin={onLogin}
            onQuickToken={onQuickToken}
            onRevoke={onRevoke}
            sendAuth={sendAuth}
            onToggleSendAuth={onToggleSendAuth}
          />
        ) : null}

        {tab === 'code' ? (
          <CodeSamples
            request={request}
            fullUrl={fullUrl}
            token={auth?.token}
            sendAuth={sendAuth}
            onCopy={onCopy}
          />
        ) : null}
      </div>
    </section>
  )
}
