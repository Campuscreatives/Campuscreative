import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ENDPOINTS, GROUPS, defaultBodyText, getEndpointById } from './catalog.js'
import {
  ALL_SCOPES,
  SANDBOX_BASE,
  mintQuickDemoToken,
  revokeToken,
  sandboxLogin,
  sandboxRequest,
} from './sandbox.js'
import EndpointRail, { MethodBadge } from './components/EndpointRail.jsx'
import RequestBuilder from './components/RequestBuilder.jsx'
import ResponseViewer from './components/ResponseViewer.jsx'
import DocsPanel from './components/DocsPanel.jsx'
import HistoryPanel from './components/HistoryPanel.jsx'
import AuthPanel from './components/AuthPanel.jsx'
import DemoShell from '../shared/DemoShell.jsx'
import { DemoNotice, Panel, Select, StatCard, StatusPill } from '../shared/ui.jsx'
import { usePersistentState } from '../shared/useStore.js'
import { useToast, ToastProvider } from '../shared/Toast.jsx'
import { getDemoApiBase } from '../../config/env.js'
import { useSeo } from '../../hooks/useSeo.js'

/**
 * The API Explorer demo.
 *
 * A working API client for a simulated backend: pick an endpoint, build the
 * request, send it, read the response. It exists because the point of the
 * MERN stack to a client is that the API is a real, documented thing and not
 * a black box.
 *
 * Everything runs in the browser against the sandbox in `./sandbox.js`. No
 * request leaves the page.
 */

const LIVE_BASE = getDemoApiBase()

const NAV = [
  { id: 'explorer', label: 'API Explorer' },
  { id: 'authentication', label: 'Authentication' },
  { id: 'documentation', label: 'Documentation' },
  { id: 'history', label: 'Request History' },
]

const ICONS = {
  explorer: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12 14-7-4 7 4 7z" />
    </svg>
  ),
  authentication: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  ),
  documentation: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22z" />
      <path d="M8 7h8M8 11h6" />
    </svg>
  ),
  history: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5M12 7v5l3 2" />
    </svg>
  ),
}

/** Builds the request state for an endpoint, using its own examples. */
function requestForEndpoint(endpoint) {
  if (!endpoint) return null

  const pathParams = {}
  const queryParams = []

  ;(endpoint.params ?? []).forEach((param) => {
    if (param.in === 'path') {
      pathParams[param.name] = param.example ?? ''
    } else {
      queryParams.push({
        name: param.name,
        value: param.example ?? '',
        enabled: param.name === 'page' || param.name === 'limit',
      })
    }
  })

  return {
    method: endpoint.method,
    pathParams,
    queryParams,
    headers: (endpoint.headers ?? []).map((header) => ({
      name: header.name,
      value: header.value,
      enabled: true,
    })),
    bodyText: defaultBodyText(endpoint),
  }
}

export function ApiExplorer({ embedded = false }) {
  const [module, setModule] = useState('explorer')
  const [endpointId, setEndpointId] = useState('projects-list')
  const [request, setRequest] = useState(() => requestForEndpoint(getEndpointById('projects-list')))
  const [auth, setAuth] = useState(null)
  const [sendAuth, setSendAuth] = useState(true)
  const [response, setResponse] = useState(null)
  const [sending, setSending] = useState(false)
  const [environment, setEnvironment] = useState('sandbox')
  const [history, setHistory] = usePersistentState('api-history', [], 1)

  const { toast } = useToast()

  const endpoint = useMemo(() => getEndpointById(endpointId), [endpointId])

  const resolvedPath = useMemo(() => {
    if (!endpoint || !request) return ''
    return endpoint.path.replace(/:([A-Za-z0-9_]+)/g, (_, name) => {
      const value = request.pathParams?.[name]
      return value ? encodeURIComponent(value) : `{${name}}`
    })
  }, [endpoint, request])

  const queryString = useMemo(() => {
    if (!request) return ''
    const parts = (request.queryParams ?? [])
      .filter((param) => param.enabled && param.name.trim())
      .map((param) => `${encodeURIComponent(param.name)}=${encodeURIComponent(param.value ?? '')}`)
    return parts.length ? `?${parts.join('&')}` : ''
  }, [request])

  const fullUrl = `${SANDBOX_BASE}${resolvedPath}${queryString}`

  const selectEndpoint = (id) => {
    const next = getEndpointById(id)
    setEndpointId(id)
    setRequest(requestForEndpoint(next))
    setResponse(null)
  }

  const patchRequest = (patch) => setRequest((current) => ({ ...current, ...patch }))

  const copy = async (value, label) => {
    const text = typeof value === 'string' ? value : JSON.stringify(value, null, 2)
    try {
      await navigator.clipboard.writeText(text)
      toast(`${label} copied to the clipboard.`, 'success')
    } catch {
      toast('This browser blocked the copy. Select the text and copy it manually.', 'warning')
    }
  }

  const login = ({ email, password, scopes }) => {
    const result = sandboxLogin({ email, password, scopes })
    if (!result.ok) return result

    setAuth({
      token: result.token,
      refreshToken: result.refreshToken,
      scopes: result.scope.split(' '),
      user: result.user,
    })
    toast('Signed in to the sandbox. The token carries no real permissions.', 'success')
    return result
  }

  const quickToken = () => {
    const token = mintQuickDemoToken(ALL_SCOPES)
    setAuth({
      token,
      refreshToken: null,
      scopes: ALL_SCOPES,
      user: { id: 'usr_104', name: 'Demo Operator', email: 'demo@campuscreatives.in', role: 'Administrator' },
    })
    setSendAuth(true)
    toast('A sandbox token was issued. Try a protected endpoint.', 'success')
  }

  const signOut = () => {
    if (auth?.token) revokeToken(auth.token)
    setAuth(null)
    toast('Signed out. The sandbox token was revoked.', 'info')
  }

  const send = async () => {
    if (!endpoint || !request) return

    setSending(true)
    setResponse(null)

    const headers = {}
    request.headers
      .filter((header) => header.enabled && header.name.trim())
      .forEach((header) => {
        headers[header.name.trim().toLowerCase()] = header.value
      })

    let body = null
    if (request.bodyText.trim()) {
      try {
        body = JSON.parse(request.bodyText)
      } catch {
        body = null
      }
    }

    const result = await sandboxRequest({
      method: request.method,
      path: `${resolvedPath}${queryString}`,
      headers,
      body,
      token: sendAuth ? auth?.token ?? null : null,
    })

    setResponse(result)
    setSending(false)

    setHistory((current) => [
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
        method: request.method,
        path: `${resolvedPath}${queryString}`,
        status: result.status,
        duration: result.duration,
        at: result.at,
        endpointId: endpoint.id,
        request: { ...request, bodyText: request.bodyText },
      },
      ...current,
    ].slice(0, 40))
  }

  const restoreHistory = (entry) => {
    setModule('explorer')
    setEndpointId(entry.endpointId)
    setRequest(entry.request)
    setResponse(null)
  }

  const stats = useMemo(() => {
    const total = history.length
    const successes = history.filter((entry) => entry.status >= 200 && entry.status < 300).length
    const averageLatency = total
      ? Math.round(history.reduce((sum, entry) => sum + entry.duration, 0) / total)
      : 0
    return { total, successes, averageLatency }
  }, [history])

  return (
    <DemoShell
      product={{ initials: 'API', name: 'CampusCreatives API', subtitle: 'Explorer · sandbox' }}
      nav={NAV.map((item) => ({ ...item, icon: ICONS[item.id] }))}
      active={module}
      onSelect={setModule}
      embedded={embedded}
      title={NAV.find((item) => item.id === module)?.label ?? 'API Explorer'}
      subtitle={`${ENDPOINTS.length} documented endpoints in the sandbox catalogue`}
      actions={
        <label className="hidden sm:block">
          <span className="sr-only">Environment</span>
          <Select
            value={environment}
            onChange={(event) => setEnvironment(event.target.value)}
            className="h-9 w-auto py-1 text-xs"
          >
            <option value="sandbox">Sandbox</option>
            <option value="live" disabled={!LIVE_BASE}>
              Live {LIVE_BASE ? '' : '(not configured)'}
            </option>
          </Select>
        </label>
      }
    >
      <div className="flex flex-col gap-5">
        <DemoNotice>
          This is a <strong>sandbox</strong>. Every request is served by a simulated backend running
          inside your browser, so nothing is sent to a server and nothing here is a real
          CampusCreatives record. The token, the projects and the people are all sample data.
        </DemoNotice>

        {environment === 'live' && !LIVE_BASE ? (
          <Panel title="Live environment">
            <p className="text-sm leading-relaxed text-ink-soft">
              No live API is configured for this site, so the explorer stays in the sandbox. The
              website exposes no read-only public API by design, and its one server function sends
              email, so it must never be called from a public demo.
            </p>
          </Panel>
        ) : null}

        {module === 'explorer' ? (
          <>
            {/* Endpoint picker for small screens */}
            <div className="xl:hidden">
              <label htmlFor="endpoint-picker" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                Endpoint
              </label>
              <Select
                id="endpoint-picker"
                value={endpointId}
                onChange={(event) => selectEndpoint(event.target.value)}
              >
                {GROUPS.map((group) => (
                  <optgroup key={group.key} label={group.label}>
                    {ENDPOINTS.filter((item) => item.group === group.key).map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.method} {item.path}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </Select>
            </div>

            <div className="grid gap-4 xl:grid-cols-[15rem_minmax(0,1fr)] 2xl:grid-cols-[15rem_minmax(0,1fr)_24rem]">
              {/* Catalogue */}
              <aside className="hidden xl:sticky xl:top-20 xl:block xl:self-start">
                <div className="h-[calc(100vh-8rem)] overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
                  <EndpointRail
                    activeId={endpointId}
                    onSelect={selectEndpoint}
                    className="h-full"
                  />
                </div>
              </aside>

              {/* Builder */}
              <div className="flex min-w-0 flex-col gap-4">
                <RequestBuilder
                  endpoint={endpoint}
                  request={request}
                  onPatch={patchRequest}
                  resolvedPath={resolvedPath}
                  fullUrl={fullUrl}
                  auth={auth}
                  onLogin={login}
                  onQuickToken={quickToken}
                  onRevoke={signOut}
                  sendAuth={sendAuth}
                  onToggleSendAuth={setSendAuth}
                  onSend={send}
                  onReset={() => setRequest(requestForEndpoint(endpoint))}
                  sending={sending}
                  onCopy={copy}
                />
              </div>

              {/* Response. Sits under the builder until there is room for a
                  third column on a wide screen. */}
              <div className="xl:col-start-2 2xl:col-start-3">
                <ResponseViewer
                  response={response}
                  sending={sending}
                  endpoint={endpoint}
                  onCopy={copy}
                />
              </div>
            </div>

            {/* Session statistics */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Endpoints available" value={ENDPOINTS.length} tone="brand" />
              <StatCard label="Requests this session" value={stats.total} tone="blue" />
              <StatCard label="Average latency" value={`${stats.averageLatency} ms`} tone="brand" />
              <StatCard
                label="Success rate"
                value={stats.total ? `${Math.round((stats.successes / stats.total) * 100)}%` : '—'}
                tone={stats.total && stats.successes === stats.total ? 'success' : 'warning'}
              />
            </div>
          </>
        ) : null}

        {module === 'authentication' ? (
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <Panel
              title="Sign in to the sandbox"
              subtitle="How the API authenticates a caller"
            >
              <AuthPanel
                auth={auth}
                onLogin={login}
                onQuickToken={quickToken}
                onRevoke={signOut}
                sendAuth={sendAuth}
                onToggleSendAuth={setSendAuth}
              />
            </Panel>

            <Panel title="Scopes" subtitle="What each permission allows">
              <ul className="flex flex-col gap-3 text-sm">
                {[
                  ['projects:read', 'Read projects and their milestones.'],
                  ['projects:write', 'Create, update and archive projects.'],
                  ['leads:read', 'Read leads and the reporting endpoints.'],
                  ['leads:write', 'Create and update leads.'],
                ].map(([scope, description]) => (
                  <li key={scope}>
                    <code className="font-mono text-xs font-semibold text-brand-700">{scope}</code>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">{description}</p>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        ) : null}

        {module === 'documentation' ? (
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <Panel
              title={endpoint ? endpoint.summary : 'Documentation'}
              subtitle={endpoint ? `${endpoint.method} ${endpoint.path}` : 'Select an endpoint'}
              action={
                endpoint ? (
                  <StatusPill tone={endpoint.auth ? 'brand' : 'neutral'}>
                    {endpoint.auth ? 'Auth required' : 'Public'}
                  </StatusPill>
                ) : null
              }
            >
              <DocsPanel endpoint={endpoint} />
            </Panel>

            <Panel title="Catalogue" subtitle={`${ENDPOINTS.length} endpoints`}>
              <ul className="flex flex-col gap-1">
                {ENDPOINTS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        selectEndpoint(item.id)
                        setModule('documentation')
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-brand-50"
                    >
                      <MethodBadge method={item.method} />
                      <span className="min-w-0 flex-1 truncate font-mono text-[0.6875rem] text-ink-soft">
                        {item.path}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        ) : null}

        {module === 'history' ? (
          <div className="grid gap-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
            <Panel title="Request history" bodyClassName="p-0">
              <HistoryPanel
                history={history}
                onSelect={restoreHistory}
                onClear={() => setHistory([])}
              />
            </Panel>

            <Panel title="What was sent" subtitle="The most recent request in full">
              {history.length ? (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <MethodBadge method={history[0].method} />
                    <code className="font-mono text-xs text-ink">{history[0].path}</code>
                    <StatusPill
                      tone={
                        history[0].status >= 400
                          ? 'danger'
                          : history[0].status >= 300
                            ? 'warning'
                            : 'success'
                      }
                    >
                      {history[0].status}
                    </StatusPill>
                    <span className="font-mono text-xs text-ink-faint">{history[0].duration} ms</span>
                  </div>
                  <pre className="overflow-x-auto rounded-xl bg-brand-950 p-4 font-mono text-xs leading-[1.7] text-brand-100">
                    <code>
                      {[
                        `${history[0].method} ${history[0].path}`,
                        ...history[0].request.headers
                          .filter((header) => header.enabled && header.name.trim())
                          .map((header) => `${header.name}: ${header.value}`),
                        history[0].request.bodyText
                          ? `\n${history[0].request.bodyText}`
                          : '',
                      ].join('\n')}
                    </code>
                  </pre>
                  <button
                    type="button"
                    onClick={() => {
                      restoreHistory(history[0])
                      toast('The request was loaded back into the explorer.', 'info')
                    }}
                    className="font-display inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
                  >
                    Load into the explorer
                  </button>
                </div>
              ) : (
                <motion.p className="text-sm text-ink-soft">
                  Nothing has been sent yet. Run a request from the explorer and it will appear here.
                </motion.p>
              )}
            </Panel>
          </div>
        ) : null}
      </div>
    </DemoShell>
  )
}

export default function ApiDemo() {
  useSeo({
    title: 'API Explorer Demo | CampusCreatives',
    description:
      'An interactive API explorer showing how the MERN stack APIs CampusCreatives builds are designed, documented, authenticated and consumed.',
    canonical: '/demo/api',
  })

  return (
    <ToastProvider>
      <ApiExplorer />
    </ToastProvider>
  )
}
