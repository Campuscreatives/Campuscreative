import { cn } from '../../../lib/cn.js'
import JsonView from './JsonView.jsx'
import { StatusPill } from '../../shared/ui.jsx'

/**
 * The documentation panel.
 *
 * Everything a developer would want to know before calling an endpoint: what
 * it does, what it takes, what it returns and what it does when it goes
 * wrong.
 */

function DefinitionList({ items }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border border-line px-3.5 py-3">
          <dt className="text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase">
            {item.label}
          </dt>
          <dd className="mt-1 text-sm leading-relaxed text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function DocsPanel({ endpoint, className }) {
  if (!endpoint) {
    return (
      <p className={cn('text-sm text-ink-soft', className)}>
        Select an endpoint to read its documentation.
      </p>
    )
  }

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <header>
        <h3 className="font-display text-base font-bold text-ink">{endpoint.summary}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{endpoint.description}</p>
      </header>

      <DefinitionList
        items={[
          { label: 'Method and path', value: `${endpoint.method} ${endpoint.path}` },
          {
            label: 'Authentication',
            value: endpoint.auth
              ? `Required. The token must carry ${endpoint.scopes?.length ? endpoint.scopes.join(', ') : 'any signed-in scope'}.`
              : 'Not required. This endpoint can be called anonymously.',
          },
          { label: 'Rate limit', value: endpoint.rateLimit },
        ]}
      />

      {endpoint.params?.length ? (
        <section>
          <h4 className="font-display mb-2 text-sm font-bold text-ink">Parameters</h4>
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-line bg-brand-50/60">
                  {['Name', 'In', 'Type', 'Description'].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="px-4 py-2.5 text-left text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {endpoint.params.map((param) => (
                  <tr key={param.name} className="border-b border-line-soft last:border-b-0">
                    <td className="px-4 py-3 align-top">
                      <code className="font-mono text-xs font-semibold text-brand-700">
                        {param.name}
                      </code>
                      {param.required ? (
                        <span className="mt-1 block text-[0.625rem] font-semibold text-[#A35C00]">
                          required
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 align-top text-xs text-ink-soft">{param.in}</td>
                    <td className="px-4 py-3 align-top text-xs text-ink-soft">{param.type}</td>
                    <td className="px-4 py-3 align-top text-xs leading-relaxed text-ink-soft">
                      {param.description}
                      {param.example ? (
                        <span className="mt-1 block font-mono text-[0.6875rem] text-ink-faint">
                          e.g. {param.example}
                        </span>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {endpoint.body ? (
        <section>
          <h4 className="font-display mb-2 text-sm font-bold text-ink">Request body</h4>
          <p className="mb-2 text-sm leading-relaxed text-ink-soft">{endpoint.body.description}</p>
          <div className="overflow-hidden rounded-xl border border-line bg-brand-50/40 p-4">
            <JsonView value={endpoint.body.example} />
          </div>
        </section>
      ) : null}

      <section>
        <h4 className="font-display mb-2 text-sm font-bold text-ink">Response</h4>
        <p className="mb-2 text-sm leading-relaxed text-ink-soft">
          The shape of a successful response.
        </p>
        <code className="block overflow-x-auto rounded-xl border border-line bg-brand-950 px-4 py-3 font-mono text-xs leading-relaxed text-brand-100">
          {endpoint.responseSchema}
        </code>

        {endpoint.responseExample ? (
          <div className="mt-3 overflow-hidden rounded-xl border border-line">
            <p className="border-b border-line bg-brand-50/60 px-4 py-2 text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-faint uppercase">
              Example response
            </p>
            <div className="p-4">
              <JsonView value={endpoint.responseExample} />
            </div>
          </div>
        ) : (
          <p className="mt-3 text-xs leading-relaxed text-ink-faint">
            Send the request to see a live response body from the sandbox.
          </p>
        )}
      </section>

      {endpoint.errors?.length ? (
        <section>
          <h4 className="font-display mb-2 text-sm font-bold text-ink">Errors</h4>
          <ul className="flex flex-col gap-2">
            {endpoint.errors.map((error) => (
              <li
                key={`${error.status}-${error.code}`}
                className="flex flex-col gap-1 rounded-xl border border-line px-3.5 py-3 sm:flex-row sm:items-start sm:gap-4"
              >
                <span className="shrink-0">
                  <StatusPill tone={error.status >= 500 ? 'danger' : 'warning'}>{error.status}</StatusPill>
                </span>
                <span className="min-w-0">
                  <code className="font-mono text-xs font-semibold text-ink">{error.code}</code>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                    {error.message}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
