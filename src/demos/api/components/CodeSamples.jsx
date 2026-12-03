import { useState } from 'react'
import { cn } from '../../../lib/cn.js'
import { Segmented } from '../../shared/ui.jsx'

/**
 * Code samples for the request the visitor has built.
 *
 * The samples are generated from the request as it stands, so they are always
 * in step with what the Send button will do.
 */

const LANGUAGES = [
  { value: 'curl', label: 'cURL' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
]

function buildCurl({ method, url, headers, bodyText }) {
  const lines = [`curl -X ${method} '${url}'`]
  headers.forEach((header) => {
    lines.push(`  -H '${header.name}: ${header.value}'`)
  })
  if (bodyText) {
    lines.push(`  -d '${bodyText.replace(/\n/g, '')}'`)
  }
  return lines.join(' \\\n')
}

function buildJavaScript({ method, url, headers, body }) {
  const headerEntries = headers
    .map((header) => `    '${header.name}': '${header.value}',`)
    .join('\n')

  return [
    `const response = await fetch('${url}', {`,
    `  method: '${method}',`,
    `  headers: {`,
    headerEntries || '    // no headers',
    `  },`,
    body ? `  body: ${JSON.stringify(body)},` : null,
    `})`,
    ``,
    `const data = await response.json()`,
    `console.log(response.status, data)`,
  ]
    .filter((line) => line !== null)
    .join('\n')
}

/** Turns the JSON body into a Python dict literal. */
function toPythonLiteral(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value)
  if (Array.isArray(value)) {
    return `[${value.map(toPythonLiteral).join(', ')}]`
  }
  const entries = Object.entries(value).map(
    ([key, item]) => `"${key}": ${toPythonLiteral(item)}`,
  )
  return `{${entries.join(', ')}}`
}

function buildPython({ method, url, headers, body }) {
  const headerEntries = headers
    .map((header) => `        "${header.name}": "${header.value}",`)
    .join('\n')

  // A JSON object is almost a Python dict literal. The three keywords that
  // differ are converted so the snippet runs as printed.
  const payload = body ? toPythonLiteral(body) : null

  return [
    `import requests`,
    ``,
    `response = requests.${method.toLowerCase()}(`,
    `    "${url}",`,
    `    headers={`,
    headerEntries || '        # no headers',
    `    },`,
    payload ? `    json=${payload},` : null,
    `)`,
    ``,
    `print(response.status_code, response.json())`,
  ]
    .filter((line) => line !== null)
    .join('\n')
}

export default function CodeSamples({ request, fullUrl, token, sendAuth, onCopy, className }) {
  const [language, setLanguage] = useState('curl')

  const headers = [
    ...request.headers.filter((header) => header.enabled && header.name.trim()),
    ...(sendAuth && token
      ? [{ name: 'Authorization', value: `Bearer ${token}` }]
      : []),
  ]

  let body = null
  if (['POST', 'PUT', 'PATCH'].includes(request.method) && request.bodyText.trim()) {
    try {
      body = JSON.parse(request.bodyText)
    } catch {
      body = request.bodyText
    }
  }

  const bodyText = body && typeof body === 'string' ? body : body ? JSON.stringify(body) : null

  const sample = {
    method: request.method,
    url: fullUrl,
    headers,
    // The parsed object for the JavaScript and Python samples, and the raw
    // text for cURL.
    body: body && typeof body !== 'string' ? body : null,
    bodyText,
  }

  const code =
    language === 'curl'
      ? buildCurl(sample)
      : language === 'javascript'
        ? buildJavaScript(sample)
        : buildPython(sample)

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented options={LANGUAGES} value={language} onChange={setLanguage} size="sm" />
        <button
          type="button"
          onClick={() => onCopy(code, `${language === 'curl' ? 'cURL' : language === 'javascript' ? 'JavaScript' : 'Python'} snippet`)}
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
          Copy snippet
        </button>
      </div>

      <pre className="overflow-x-auto rounded-xl bg-brand-950 p-4 font-mono text-xs leading-[1.7] text-brand-100">
        <code>{code}</code>
      </pre>
    </div>
  )
}
