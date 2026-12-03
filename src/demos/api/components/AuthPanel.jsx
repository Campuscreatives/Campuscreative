import { useState } from 'react'
import { cn } from '../../../lib/cn.js'
import { ALL_SCOPES, DEMO_CREDENTIALS } from '../sandbox.js'
import { Field, StatusPill, TextInput } from '../../shared/ui.jsx'

/**
 * The authentication panel.
 *
 * It shows how the API authenticates a caller: sign in against the sandbox
 * identity store, receive a bearer token, then send it on every request.
 *
 * The token issued here is obviously fake, is generated in the browser and
 * grants nothing outside this simulator.
 */

export default function AuthPanel({ auth, onLogin, onQuickToken, onRevoke, sendAuth, onToggleSendAuth, className }) {
  const [email, setEmail] = useState(DEMO_CREDENTIALS.email)
  const [password, setPassword] = useState(DEMO_CREDENTIALS.password)
  const [scopes, setScopes] = useState(ALL_SCOPES)
  const [reveal, setReveal] = useState(false)
  const [error, setError] = useState('')

  const signedIn = Boolean(auth?.token)

  const toggleScope = (scope) => {
    setScopes((current) =>
      current.includes(scope)
        ? current.filter((item) => item !== scope)
        : [...current, scope],
    )
  }

  const submit = (event) => {
    event.preventDefault()
    const result = onLogin({ email, password, scopes })
    if (!result.ok) {
      setError(result.error.message)
      return
    }
    setError('')
  }

  return (
    <div className={cn('flex flex-col gap-5', className)}>
      <div className="rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-xs leading-relaxed text-brand-800">
        <p className="font-display font-bold">A sandbox identity store, not a real one.</p>
        <p className="mt-1">
          The token below is generated in your browser, is visibly fake, and gives access to nothing
          except the simulated dataset in this page. It is never sent anywhere.
        </p>
      </div>

      {signedIn ? (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <StatusPill tone="success" dot>
                Signed in
              </StatusPill>
              <span className="text-xs text-ink-faint">
                as {auth.user?.email} · {auth.user?.role}
              </span>
            </div>
            <button
              type="button"
              onClick={onRevoke}
              className="font-display inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-xs font-semibold text-ink-soft transition-colors hover:border-[#B42318]/40 hover:text-[#B42318]"
            >
              Sign out
            </button>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink-soft">Access token</span>
              <button
                type="button"
                onClick={() => setReveal((current) => !current)}
                className="text-xs font-semibold text-brand-700 hover:text-brand-900"
              >
                {reveal ? 'Hide' : 'Reveal'}
              </button>
            </div>
            <code className="block overflow-x-auto rounded-xl border border-line bg-brand-50/60 px-3 py-2.5 font-mono text-[0.6875rem] leading-relaxed break-all text-ink">
              {reveal ? auth.token : `${auth.token.slice(0, 18)}••••••••••••••••${auth.token.slice(-12)}`}
            </code>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {auth.scopes.map((scope) => (
              <span
                key={scope}
                className="rounded-md bg-brand-900 px-2 py-1 font-mono text-[0.625rem] font-semibold text-brand-100"
              >
                {scope}
              </span>
            ))}
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line px-3.5 py-3">
            <input
              type="checkbox"
              checked={sendAuth}
              onChange={(event) => onToggleSendAuth(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#245B91]"
            />
            <span>
              <span className="block text-sm font-semibold text-ink">Send the Authorization header</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-ink-faint">
                Uncheck it to see what a protected endpoint returns without a token: a 401 with an
                <code className="mx-1 font-mono">UNAUTHENTICATED</code> error.
              </span>
            </span>
          </label>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Email">
              <TextInput
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="username"
              />
            </Field>
            <Field label="Password">
              <TextInput
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
              />
            </Field>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-ink-soft">Scopes to request</p>
            <div className="flex flex-wrap gap-2">
              {ALL_SCOPES.map((scope) => {
                const active = scopes.includes(scope)
                return (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => toggleScope(scope)}
                    aria-pressed={active}
                    className={cn(
                      'rounded-lg border px-2.5 py-1.5 font-mono text-[0.6875rem] font-semibold transition-colors',
                      active
                        ? 'border-brand-700 bg-brand-700 text-white'
                        : 'border-line bg-white text-ink-soft hover:border-brand-300',
                    )}
                  >
                    {scope}
                  </button>
                )
              })}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink-faint">
              Leave <code className="font-mono">projects:write</code> out and the delete endpoint will
              answer with a 403.
            </p>
          </div>

          {error ? (
            <p className="rounded-lg border border-[#B42318]/20 bg-[#B42318]/5 px-3 py-2 text-xs leading-relaxed text-[#B42318]">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              className="font-display inline-flex h-10 items-center gap-2 rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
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
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
              </svg>
              Sign in
            </button>
            <button
              type="button"
              onClick={onQuickToken}
              className="font-display inline-flex h-10 items-center rounded-xl border border-line bg-white px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
            >
              Use a ready-made token
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
