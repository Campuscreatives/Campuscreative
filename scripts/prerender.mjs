/**
 * Static HTML prerendering script for CampusCreatives.
 *
 * For every public route this script:
 *   1. Renders the full React page to an HTML string (via entry-server.jsx)
 *   2. Injects the correct per-page <head> metadata
 *   3. Writes dist/{route}/index.html
 *
 * Full-screen brand demo routes (/demos/aurelle etc.) receive metadata-only
 * prerendering — the correct head is injected but the body is kept as the
 * SPA shell, since these pages rely on WebGL and heavy client JS.
 *
 * Usage: node scripts/prerender.mjs
 *   (called automatically by `npm run build`)
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

// ── Paths ──────────────────────────────────────────────────────────────────
const TEMPLATE_PATH = join(ROOT, 'dist', 'index.html')
const ENTRY_SERVER_PATH = join(ROOT, 'dist-ssr', 'entry-server.js')
const HEAD_DATA_PATH = join(ROOT, 'dist-ssr', 'head-data.js')
const OUT_DIR = join(ROOT, 'dist')
const SITE_URL = 'https://campuscreatives.in'

// ── Load artefacts ─────────────────────────────────────────────────────────
let template
try {
  template = readFileSync(TEMPLATE_PATH, 'utf8')
} catch {
  console.error('❌  dist/index.html not found. Run `vite build` before prerendering.')
  process.exit(1)
}

let renderPage, getHeadData, getAllRoutes, METADATA_ONLY_ROUTES
try {
  const entryModule = await import(pathToFileURL(ENTRY_SERVER_PATH).href)
  renderPage = entryModule.render
} catch (err) {
  console.error('❌  dist-ssr/entry-server.js not found or failed to load:', err.message)
  console.error('    Run `vite build --config vite.ssr.config.js` first.')
  process.exit(1)
}

try {
  const headModule = await import(pathToFileURL(HEAD_DATA_PATH).href)
  getHeadData = headModule.getHeadData
  getAllRoutes = headModule.getAllRoutes
  METADATA_ONLY_ROUTES = headModule.METADATA_ONLY_ROUTES
} catch (err) {
  console.error('❌  dist-ssr/head-data.js failed to load:', err.message)
  process.exit(1)
}

// ── Head HTML builder ──────────────────────────────────────────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildHeadHtml(data) {
  const { title, description, canonical, image, type = 'website', robots, jsonLd = [] } = data

  const lines = [
    `  <title>${escapeHtml(title)}</title>`,
    `  <meta name="description" content="${escapeHtml(description)}" />`,
    `  <meta name="robots" content="${robots || 'index, follow, max-image-preview:large'}" />`,
    `  <link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `  <link rel="alternate" hreflang="en" href="${escapeHtml(canonical)}" />`,
    `  <link rel="alternate" hreflang="x-default" href="${escapeHtml(SITE_URL + '/')}" />`,
    `  <meta property="og:type" content="${type}" />`,
    `  <meta property="og:site_name" content="CampusCreatives" />`,
    `  <meta property="og:title" content="${escapeHtml(title)}" />`,
    `  <meta property="og:description" content="${escapeHtml(description)}" />`,
    `  <meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `  <meta property="og:image" content="${escapeHtml(image)}" />`,
    `  <meta property="og:image:alt" content="CampusCreatives, website development and SEO services for businesses in Coimbatore and worldwide" />`,
    `  <meta property="og:locale" content="en" />`,
    `  <meta name="twitter:card" content="summary_large_image" />`,
    `  <meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `  <meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `  <meta name="twitter:image" content="${escapeHtml(image)}" />`,
  ]

  for (const schema of jsonLd) {
    if (schema) {
      lines.push(
        `  <script type="application/ld+json">${JSON.stringify(schema)}</script>`,
      )
    }
  }

  return lines.join('\n')
}

// ── Template injection ─────────────────────────────────────────────────────
/**
 * Replace the home-page-specific head tags in the template with per-page
 * metadata, and insert the server-rendered body HTML.
 */
function injectIntoTemplate(headHtml, bodyHtml) {
  // 1. Remove the static home-page title and meta tags that index.html ships.
  //    We replace everything between <head> and the first <link rel="preconnect">.
  let html = template

  // Strip the static title + meta block from index.html
  html = html.replace(
    /<title>[\s\S]*?<\/title>\n?/,
    '',
  )
  html = html.replace(
    /<meta\s+name="description"[^>]*>\n?/,
    '',
  )
  html = html.replace(
    /<link\s+rel="canonical"[^>]*>\n?/,
    '',
  )
  // Remove static OG/Twitter block (from og:type to twitter:image)
  html = html.replace(
    /<meta property="og:type"[\s\S]*?<meta name="twitter:image"[^>]*>/,
    '',
  )

  // 2. Insert per-page head after <meta name="theme-color" ...>
  html = html.replace(
    /(<meta name="theme-color"[^>]*>)/,
    `$1\n${headHtml}`,
  )

  // 3. Inject server-rendered body into #root
  if (bodyHtml) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root" data-ssr="true">${bodyHtml}</div>`,
    )
  }

  return html
}

// ── Write route ────────────────────────────────────────────────────────────
function writeRoute(urlPath, html) {
  const filePath =
    urlPath === '/'
      ? join(OUT_DIR, 'index.html')
      : join(OUT_DIR, urlPath.replace(/^\//, ''), 'index.html')

  mkdirSync(dirname(filePath), { recursive: true })
  writeFileSync(filePath, html, 'utf8')
}

// ── Main ───────────────────────────────────────────────────────────────────
const routes = getAllRoutes()
let success = 0
let metaOnly = 0
let failed = 0

console.log(`\n🏗   Prerendering ${routes.length} routes…\n`)

for (const route of routes) {
  const headData = getHeadData(route)
  if (!headData) {
    console.log(`  SKIP   ${route}  (no head data)`)
    continue
  }

  const headHtml = buildHeadHtml(headData)
  const isMetaOnly = METADATA_ONLY_ROUTES.has(route)

  let bodyHtml = ''
  if (!isMetaOnly) {
    try {
      bodyHtml = renderPage(route)
    } catch (err) {
      console.log(`  FAIL   ${route}  — ${err.message}`)
      // Write metadata-only on render failure (better than nothing)
      failed++
      const html = injectIntoTemplate(headHtml, '')
      writeRoute(route, html)
      continue
    }
  }

  const html = injectIntoTemplate(headHtml, bodyHtml)
  writeRoute(route, html)

  if (isMetaOnly) {
    metaOnly++
    console.log(`  meta   ${route}`)
  } else {
    success++
    console.log(`  ok     ${route}  (${bodyHtml.length.toLocaleString()} chars body)`)
  }
}

console.log(`
✔  ${success} routes fully prerendered`)
if (metaOnly) console.log(`✔  ${metaOnly} routes prerendered (metadata only)`)
if (failed) console.log(`✘  ${failed} routes failed (metadata-only fallback used)`)
console.log(`   Total: ${routes.length} routes written to dist/`)
