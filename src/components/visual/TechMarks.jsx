import { cn } from '../../lib/cn.js'

/**
 * Technology marks.
 *
 * Drawn as inline SVG rather than pulled from the internet: they stay sharp,
 * cost nothing to download, inherit the tile colour on hover, and sit
 * together as a single set instead of nine vendors' different artwork.
 *
 * These are simplified marks, not the official logos.
 */

const STROKE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

/** React: an atom, three orbits and a nucleus. */
function ReactMark() {
  return (
    <>
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" {...STROKE} />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" {...STROKE} />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" {...STROKE} />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </>
  )
}

/** Node.js: the hexagon. */
function NodeMark() {
  return (
    <path d="M12 2.6 20.1 7.3v9.4L12 21.4 3.9 16.7V7.3z" {...STROKE} />
  )
}

/** Express.js: the hexagon, with the letters inside. */
function ExpressMark() {
  return (
    <>
      <path d="M12 2.6 20.1 7.3v9.4L12 21.4 3.9 16.7V7.3z" {...STROKE} />
      <text
        x="12"
        y="15.4"
        textAnchor="middle"
        fontSize="8"
        fontFamily="Inter, sans-serif"
        fontWeight="700"
        fill="currentColor"
      >
        ex
      </text>
    </>
  )
}

/** MongoDB: the leaf. */
function MongoMark() {
  return (
    <>
      <path d="M12 2.5c4.1 3.1 6.2 6.6 6.2 10.1a6.2 6.2 0 0 1-12.4 0C5.8 9.1 7.9 5.6 12 2.5Z" {...STROKE} />
      <path d="M12 6.2v14.4" {...STROKE} />
    </>
  )
}

/** JavaScript and TypeScript: a tile with the initials. */
function InitialsMark({ letters }) {
  return (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" opacity="0.1" />
      <rect x="3" y="3" width="18" height="18" rx="4" {...STROKE} />
      <text
        x="12"
        y="16.2"
        textAnchor="middle"
        fontSize="9"
        fontFamily="Inter, sans-serif"
        fontWeight="700"
        fill="currentColor"
      >
        {letters}
      </text>
    </>
  )
}

/** Tailwind CSS: two overlapping waves. */
function TailwindMark() {
  return (
    <>
      <path
        d="M3.5 13.5c0-4.6 2.9-7.6 7.4-7.6 3.6 0 5.6 1.9 5.6 4.2 0 2.7-1.9 4.5-4.4 4.5-1.6 0-2.7-.9-2.7-2 0-1.2 1-2 2.2-2"
        {...STROKE}
      />
      <path
        d="M10.2 13.5c0-4.6 2.9-7.6 7.4-7.6 3.6 0 5.6 1.9 5.6 4.2 0 2.7-1.9 4.5-4.4 4.5-1.6 0-2.7-.9-2.7-2 0-1.2 1-2 2.2-2"
        {...STROKE}
        opacity="0.45"
      />
    </>
  )
}

/** Git: two commits, a branch and a merge. */
function GitMark() {
  return (
    <>
      <circle cx="7.5" cy="6" r="2.4" {...STROKE} />
      <circle cx="7.5" cy="18" r="2.4" {...STROKE} />
      <circle cx="16.8" cy="8.6" r="2.4" {...STROKE} />
      <path d="M7.5 8.4v7.2" {...STROKE} />
      <path d="M16.8 11c0 2.6-1.4 3.6-3.2 4.4-1.9.8-3.1 1.4-3.1 2.6" {...STROKE} />
    </>
  )
}

/** Docker: containers stacked on a hull. */
function DockerMark() {
  return (
    <>
      <rect x="2.6" y="12.4" width="4.6" height="4.6" rx="0.8" {...STROKE} />
      <rect x="8.2" y="12.4" width="4.6" height="4.6" rx="0.8" {...STROKE} />
      <rect x="13.8" y="12.4" width="4.6" height="4.6" rx="0.8" {...STROKE} />
      <rect x="8.2" y="7.2" width="4.6" height="4.6" rx="0.8" {...STROKE} />
      <path d="M1.8 18.6h19.4c-.4 1.8-1.8 2.9-3.6 2.9H5.2c-2 0-3.4-1.2-3.4-2.9Z" {...STROKE} />
    </>
  )
}

const MARKS = {
  react: <ReactMark />,
  node: <NodeMark />,
  express: <ExpressMark />,
  mongodb: <MongoMark />,
  javascript: <InitialsMark letters="JS" />,
  typescript: <InitialsMark letters="TS" />,
  tailwind: <TailwindMark />,
  git: <GitMark />,
  docker: <DockerMark />,
}

/** The mark for one technology, drawn in the tile's own colour. */
export default function TechMark({ id, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn('h-6 w-6', className)}
      aria-hidden="true"
      focusable="false"
    >
      {MARKS[id] ?? null}
    </svg>
  )
}
