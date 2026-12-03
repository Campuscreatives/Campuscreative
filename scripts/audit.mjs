/**
 * A layout and console audit.
 *
 * Drives headless Chrome over the DevTools Protocol and, for each route and
 * each viewport width, reports:
 *
 *   - any console error or warning, and any uncaught page error
 *   - any horizontal overflow, with the elements responsible
 *
 * The device metrics are set before the page is measured, so the numbers are
 * for the width asked for rather than for whatever window Chrome opened.
 *
 * Usage:
 *   node scripts/audit.mjs [width,...] [route,...]
 *
 * Examples:
 *   node scripts/audit.mjs
 *   node scripts/audit.mjs 390,768,1440
 *   node scripts/audit.mjs 390 /services/ui-ux-design /portfolio
 */

import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const CHROME_PATHS = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
]

const BASE = process.env.AUDIT_BASE ?? 'http://127.0.0.1:4173'

const args = process.argv.slice(2)
const widths = (args.find((a) => /^\d+(,\d+)*$/.test(a)) ?? '390,768,1440')
  .split(',')
  .map(Number)
const routes = args.filter((a) => a.startsWith('/'))
const targets = routes.length
  ? routes
  : [
      '/',
      '/services',
      '/services/ui-ux-design',
      '/services/digital-branding',
      '/portfolio',
      '/portfolio/subwikhas-hub',
      '/about',
      '/pricing',
      '/blog',
      '/contact',
    ]

const chromePath = CHROME_PATHS.find((p) => existsSync(p))
if (!chromePath) {
  console.error('No Chrome or Edge found.')
  process.exit(1)
}

const port = 9700 + Math.floor(Math.random() * 200)
const profile = join(tmpdir(), `cc-audit-${process.pid}`)

const chrome = spawn(
  chromePath,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-sandbox',
    '--no-first-run',
    '--disable-extensions',
    `--user-data-dir=${profile}`,
    `--remote-debugging-port=${port}`,
    '--window-size=1440,1000',
    'about:blank',
  ],
  { stdio: 'ignore' },
)

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function findTarget() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`)
      const targets = await res.json()
      const page = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl)
      if (page) return page
    } catch {
      /* chrome is not listening yet */
    }
    await sleep(250)
  }
  throw new Error('Chrome did not expose a debugging target.')
}

const target = await findTarget()
const ws = new WebSocket(target.webSocketDebuggerUrl)

await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true })
  ws.addEventListener('error', reject, { once: true })
})

let nextId = 0
const pending = new Map()
let consoleLog = []

ws.addEventListener('message', (event) => {
  const message = JSON.parse(event.data)

  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id)
    pending.delete(message.id)
    if (message.error) reject(new Error(message.error.message))
    else resolve(message.result)
    return
  }

  if (message.method === 'Runtime.consoleAPICalled') {
    const type = message.params.type
    if (type === 'error' || type === 'warning') {
      const text = (message.params.args ?? [])
        .map((arg) => arg.value ?? arg.description ?? arg.type)
        .join(' ')
      consoleLog.push({ kind: type, text: text.slice(0, 220) })
    }
  }

  if (message.method === 'Runtime.exceptionThrown') {
    const details = message.params.exceptionDetails
    consoleLog.push({
      kind: 'exception',
      text: (details.exception?.description ?? details.text ?? '').slice(0, 220),
    })
  }

  if (message.method === 'Log.entryAdded') {
    const entry = message.params.entry
    if (entry.level === 'error') {
      consoleLog.push({
        kind: 'network',
        text: `${String(entry.text).slice(0, 160)} ${entry.url ?? ''}`.slice(0, 220),
      })
    }
  }
})

function send(method, params = {}) {
  const id = ++nextId
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })
}

async function evaluate(expression) {
  const result = await send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
  })
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description ?? 'evaluate failed')
  }
  return result.result?.value
}

/** Everything on the page that sticks out sideways, ignoring clipped areas. */
const OVERFLOW_PROBE = `(() => {
  const vw = document.documentElement.clientWidth

  // Can the page actually be scrolled sideways? That is the thing that
  // matters. A document wider than the viewport is fine if the overflow is
  // clipped, and it is not fine if the reader can drag it.
  window.scrollTo(400, window.scrollY)
  const canScroll = window.scrollX
  window.scrollTo(0, window.scrollY)

  const wide = []
  document.querySelectorAll('body *').forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    if (rect.right <= vw + 1) return

    // An element inside anything that clips or scrolls sideways is not
    // something the reader can reach.
    let node = el.parentElement
    let contained = false
    while (node && node !== document.documentElement) {
      const style = getComputedStyle(node)
      if (style.overflowX !== 'visible') { contained = true; break }
      node = node.parentElement
    }
    if (contained) return

    const style = getComputedStyle(el)
    if (style.position === 'fixed') return

    const cls = typeof el.className === 'string' ? el.className : ''
    wide.push({
      tag: el.tagName,
      cls: cls.slice(0, 70),
      right: Math.round(rect.right),
      width: Math.round(rect.width),
    })
  })

  return {
    viewport: vw,
    doc: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    canScroll,
    wide: wide.slice(0, 6),
  }
})()`

const report = []

try {
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Log.enable')

  for (const width of widths) {
    for (const route of targets) {
      consoleLog = []

      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height: 900,
        deviceScaleFactor: 1,
        mobile: false,
      })

      await send('Page.navigate', { url: `${BASE}${route}` })

      for (let attempt = 0; attempt < 60; attempt += 1) {
        const ready = await evaluate('document.readyState')
        if (ready === 'complete') break
        await sleep(200)
      }
      await sleep(1200)

      // Scroll the page so lazy content and in-view reveals have run.
      await evaluate(`(async () => {
        const step = window.innerHeight
        const max = document.body.scrollHeight
        for (let y = 0; y < Math.min(max, 9000); y += step) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 90))
        }
        window.scrollTo(0, 0)
        await new Promise((r) => setTimeout(r, 250))
        return true
      })()`)
      await sleep(600)

      const overflow = await evaluate(OVERFLOW_PROBE)

      const overflowBy = overflow.canScroll
        ? Math.max(overflow.doc - overflow.viewport, overflow.body - overflow.viewport)
        : 0

      report.push({ width, route, overflow, overflowBy, consoleLog: [...consoleLog] })
    }
  }
} finally {
  ws.close()
  chrome.kill()
}

let problems = 0

for (const entry of report) {
  const issues = []

  if (entry.overflowBy > 1) {
    issues.push(`overflows by ${entry.overflowBy}px`)
  }

  if (entry.consoleLog.length) {
    issues.push(`${entry.consoleLog.length} console message(s)`)
  }

  if (!issues.length) continue
  problems += 1

  console.log(`\n✗ ${entry.route} @ ${entry.width}px — ${issues.join(', ')}`)

  for (const item of entry.overflow.wide) {
    console.log(`    overflow: <${item.tag} class="${item.cls}"> right=${item.right} w=${item.width}`)
  }

  for (const item of entry.consoleLog) {
    console.log(`    ${item.kind}: ${item.text}`)
  }
}

console.log(
  problems
    ? `\n${problems} of ${report.length} checks found something.`
    : `\nAll ${report.length} checks passed.`,
)
