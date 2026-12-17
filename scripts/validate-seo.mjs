/**
 * Post-build SEO validation script.
 *
 * Reads every prerendered HTML file in dist/ and checks that:
 *   ✔ Exactly one <title> tag with non-generic content
 *   ✔ One <meta name="description"> with content
 *   ✔ One <link rel="canonical"> with absolute URL
 *   ✔ One <h1> in the body (or SSR body for metadata-only pages)
 *   ✔ OG title, description, url, image present
 *   ✔ At least one <script type="application/ld+json"> that parses
 *   ✔ No duplicate <title> or canonical tags
 *   ✔ data-ssr="true" on #root for body-rendered pages
 *
 * Usage: node scripts/validate-seo.mjs
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, relative, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const DIST = join(ROOT, 'dist')

// Routes that deliberately have no H1 in initial HTML (metadata-only)
const METADATA_ONLY = new Set([
  'demos/aurelle',
  'demos/savora',
  'demos/estora',
  'demos/vitalora',
  'demos/edvanta',
  'demos/wayora',
])

// ── HTML file discovery ────────────────────────────────────────────────────
function findHtmlFiles(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) {
      findHtmlFiles(full, files)
    } else if (entry === 'index.html') {
      files.push(full)
    }
  }
  return files
}

// ── Simple HTML extractor helpers ─────────────────────────────────────────
function getAll(html, pattern) {
  return [...html.matchAll(pattern)]
}

function getAttr(tag, attr) {
  const m = tag.match(new RegExp(`${attr}="([^"]*)"`, 'i'))
  return m ? m[1] : null
}

// ── Validate a single HTML file ────────────────────────────────────────────
function validateFile(filePath) {
  const rel = relative(DIST, filePath).replace(/\\/g, '/')
  const routeKey = rel === 'index.html' ? '' : rel.replace('/index.html', '')
  const isMetaOnly = METADATA_ONLY.has(routeKey)
  const html = readFileSync(filePath, 'utf8')
  const issues = []

  // ── Title ────────────────────────────────────────────────────────────
  const titles = getAll(html, /<title>([^<]*)<\/title>/gi)
  if (titles.length === 0) issues.push('MISSING title')
  else if (titles.length > 1) issues.push(`DUPLICATE title (×${titles.length})`)
  else if (!titles[0][1].includes('CampusCreatives') && !titles[0][1].includes('Aurelle') && !titles[0][1].includes('Savora') && !titles[0][1].includes('Estora') && !titles[0][1].includes('Vitalora') && !titles[0][1].includes('Edvanta') && !titles[0][1].includes('Wayora')) {
    issues.push(`GENERIC title: "${titles[0][1].substring(0, 60)}"`)
  }

  // ── Description ──────────────────────────────────────────────────────
  const desc = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)
  if (!desc) issues.push('MISSING meta description')
  else if (desc[1].length < 50) issues.push(`SHORT description (${desc[1].length} chars)`)

  // ── Canonical ────────────────────────────────────────────────────────
  const canonicals = getAll(html, /<link\s+rel="canonical"\s+href="([^"]+)"/gi)
  if (canonicals.length === 0) issues.push('MISSING canonical')
  else if (canonicals.length > 1) issues.push(`DUPLICATE canonical (×${canonicals.length})`)
  else if (!canonicals[0][1].startsWith('https://campuscreatives.in')) {
    issues.push(`RELATIVE canonical: "${canonicals[0][1]}"`)
  }

  // ── hreflang ─────────────────────────────────────────────────────────
  if (!html.includes('hreflang="en"')) issues.push('MISSING hreflang="en"')
  if (!html.includes('hreflang="x-default"')) issues.push('MISSING hreflang="x-default"')

  // ── OG tags ──────────────────────────────────────────────────────────
  const ogProps = ['og:title', 'og:description', 'og:url', 'og:image']
  for (const prop of ogProps) {
    if (!html.includes(`property="${prop}"`)) issues.push(`MISSING ${prop}`)
  }

  // ── Twitter tags ─────────────────────────────────────────────────────
  if (!html.includes('name="twitter:card"')) issues.push('MISSING twitter:card')

  // ── JSON-LD ───────────────────────────────────────────────────────────
  const ldBlocks = getAll(html, /<script type="application\/ld\+json">([^<]*)<\/script>/gi)
  if (ldBlocks.length === 0) issues.push('MISSING JSON-LD')
  else {
    for (const [, content] of ldBlocks) {
      try { JSON.parse(content) } catch { issues.push('INVALID JSON-LD (parse error)') }
    }
  }

  // ── H1 (body content check) ───────────────────────────────────────────
  if (!isMetaOnly) {
    const ssrRoot = html.match(/data-ssr="true"/)
    if (!ssrRoot) issues.push('MISSING data-ssr on #root (body not prerendered)')
    const h1s = getAll(html, /<h1[^>]*>/gi)
    if (h1s.length === 0) issues.push('MISSING H1 in body')
    else if (h1s.length > 1) issues.push(`MULTIPLE H1s (×${h1s.length})`)
  }

  return { routeKey: routeKey || '/', isMetaOnly, issues }
}

// ── Main ───────────────────────────────────────────────────────────────────
if (!existsSync(DIST)) {
  console.error('❌  dist/ directory not found. Run `npm run build` first.')
  process.exit(1)
}

const htmlFiles = findHtmlFiles(DIST)
const results = htmlFiles.map(validateFile)

let passed = 0
let warned = 0
let errors = 0

console.log(`\n🔍  SEO Validation — ${results.length} HTML files\n`)

for (const { routeKey, isMetaOnly, issues } of results) {
  const route = `/${routeKey}`.replace('//', '/')
  const tag = isMetaOnly ? '[meta]' : '[full]'

  if (issues.length === 0) {
    console.log(`  ✓  ${tag}  ${route}`)
    passed++
  } else {
    console.log(`  ✗  ${tag}  ${route}`)
    for (const issue of issues) {
      console.log(`       → ${issue}`)
    }
    errors++
  }
}

console.log(`
  Passed : ${passed}
  Failed : ${errors}
  Total  : ${results.length}
`)

if (errors > 0) {
  console.log('⚠️   Some pages have SEO issues. Review the report above.')
  process.exit(1)
} else {
  console.log('✅  All prerendered pages pass SEO validation.')
}
