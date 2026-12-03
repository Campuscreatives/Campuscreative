import { cn } from '../../../lib/cn.js'

/**
 * A JSON viewer.
 *
 * The response is printed with the key, the string, the number and the
 * punctuation in different colours, so a response can be read at a glance
 * without a syntax highlighting library.
 */

const TOKEN = /("(?:\\.|[^"\\])*"\s*:)|("(?:\\.|[^"\\])*")|(\b-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|(\btrue\b|\bfalse\b)|(\bnull\b)/g

function highlight(line) {
  const parts = []
  let lastIndex = 0
  let match

  TOKEN.lastIndex = 0

  while ((match = TOKEN.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index))
    }

    if (match[1]) {
      parts.push(
        <span key={match.index} className="text-brand-600">
          {match[1]}
        </span>,
      )
    } else if (match[2]) {
      parts.push(
        <span key={match.index} className="text-[#12704F]">
          {match[2]}
        </span>,
      )
    } else if (match[3]) {
      parts.push(
        <span key={match.index} className="text-[#A35C00]">
          {match[3]}
        </span>,
      )
    } else if (match[4]) {
      parts.push(
        <span key={match.index} className="text-[#245B91]">
          {match[4]}
        </span>,
      )
    } else if (match[5]) {
      parts.push(
        <span key={match.index} className="text-ink-faint">
          {match[5]}
        </span>,
      )
    }

    lastIndex = match.index + match[0].length
  }

  if (lastIndex < line.length) parts.push(line.slice(lastIndex))

  return parts
}

export default function JsonView({ value, className, emptyLabel = 'No content' }) {
  const text =
    typeof value === 'string' ? value : JSON.stringify(value ?? null, null, 2)

  if (!text || text === 'null') {
    return <p className={cn('font-mono text-xs text-ink-faint', className)}>{emptyLabel}</p>
  }

  return (
    <pre
      className={cn(
        'overflow-x-auto font-mono text-xs leading-[1.7] text-ink',
        className,
      )}
    >
      <code>
        {text.split('\n').map((line, index) => (
          <div key={index} className="flex">
            <span
              className="mr-4 w-6 shrink-0 text-right text-ink-faint/50 select-none"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <span className="min-w-0 whitespace-pre">{highlight(line)}</span>
          </div>
        ))}
      </code>
    </pre>
  )
}
