/**
 * Full-page screenshots of a live website, driven through the Chrome
 * DevTools Protocol.
 *
 * Chrome's `--screenshot` flag cannot interact with the page, so anything
 * that overlays the content (welcome modals, cookie banners) ends up in the
 * shot. This script talks to Chrome over CDP instead, so it can dismiss
 * those overlays and then capture the whole page rather than one viewport.
 *
 * Node 22+ has a built-in WebSocket client, so there is no dependency to
 * install.
 *
 * Usage:
 *   node scripts/screenshot.mjs <url> <output.png> [width] [--hide=text]
 */

import { spawn } from 'node:child_process'
import { writeFileSync, mkdtempSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const CHROME_PATHS = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
]

const url = process.argv[2]
const output = process.argv[3]
const width = Number(process.argv[4]) || 1440
const hideArg = process.argv.find((arg) => arg.startsWith('--hide='))
const hideText = hideArg
  ? hideArg.slice('--hide='.length).replace(/\+/g, ' ')
  : null
const heightArg = process.argv.find((arg) => arg.startsWith('--height='))
const viewportHeight = heightArg ? Number(heightArg.slice('--height='.length)) : 900
const fullPage = process.argv.includes('--full')
const clickArg = process.argv.find((arg) => arg.startsWith('--click='))
const clickText = clickArg ? clickArg.slice('--click='.length) : null
const gotoArg = process.argv.find((arg) => arg.startsWith('--goto='))
const gotoUrl = gotoArg ? gotoArg.slice('--goto='.length) : null
const scrollArg = process.argv.find((arg) => arg.startsWith('--scroll='))
const scrollTo = scrollArg ? Number(scrollArg.slice('--scroll='.length)) : null

if (!url || !output) {
  console.error('Usage: node scripts/screenshot.mjs <url> <output.png> [width] [--hide=text]')
  process.exit(1)
}

const chromePath = CHROME_PATHS.find((p) => existsSync(p))
if (!chromePath) {
  console.error('No Chrome or Edge found.')
  process.exit(1)
}

const port = 9333 + Math.floor(Math.random() * 400)
const profile = mkdtempSync(join(tmpdir(), 'cc-shot-'))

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
    `--window-size=${width},1200`,
    url,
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

ws.addEventListener('message', (event) => {
  const message = JSON.parse(event.data)
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id)
    pending.delete(message.id)
    if (message.error) reject(new Error(message.error.message))
    else resolve(message.result)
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
  return result.result?.value
}

try {
  await send('Page.enable')
  await send('Runtime.enable')

  // Set the viewport before anything is measured or scrolled, so a later
  // reflow cannot move the page out from under the shot.
  await send('Emulation.setDeviceMetricsOverride', {
    width,
    height: viewportHeight,
    deviceScaleFactor: 1,
    mobile: false,
  })

  // Wait for the document to finish, then give lazy images a moment.
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const ready = await evaluate('document.readyState')
    if (ready === 'complete') break
    await sleep(250)
  }
  await sleep(2500)

  // Scroll the whole page so anything lazy-loaded has rendered.
  await evaluate(`(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    const max = document.body.scrollHeight;
    for (let y = 0; y < max; y += step) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
    await new Promise(r => setTimeout(r, 300));
    return true;
  })()`)
  await sleep(800)

  if (clickText) {
    const clicked = await evaluate(`(() => {
      const needle = ${JSON.stringify(clickText.toLowerCase())};
      const nodes = [...document.querySelectorAll('button, a, [role="button"]')];
      const target = nodes.find(el => (el.textContent || '').trim().toLowerCase().includes(needle));
      if (!target) return 'not found';
      target.scrollIntoView({ block: 'center' });
      target.click();
      return (target.textContent || '').trim().slice(0, 40);
    })()`)
    console.log(`clicked: ${clicked}`)
    await sleep(2500)
  }

  if (gotoUrl) {
    await send('Page.navigate', { url: gotoUrl })
    for (let attempt = 0; attempt < 40; attempt += 1) {
      const ready = await evaluate('document.readyState')
      if (ready === 'complete') break
      await sleep(250)
    }
    await sleep(2500)
  }

  if (scrollTo !== null) {
    await evaluate(`window.scrollTo(0, ${scrollTo}); true`)
    await sleep(1600)
  }

  const evalArg = process.argv.find((arg) => arg.startsWith('--eval='))
  if (evalArg) {
    const result = await evaluate(evalArg.slice('--eval='.length))
    console.log(typeof result === 'string' ? result : JSON.stringify(result, null, 1))
    await sleep(1400)
  }

  if (hideText) {
    const hidden = await evaluate(`(() => {
      const needle = ${JSON.stringify(hideText.toLowerCase())};
      let count = 0;

      const leaves = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
      while (walker.nextNode()) {
        const el = walker.currentNode;
        if (el.children.length === 0 && (el.textContent || '').toLowerCase().includes(needle)) {
          leaves.push(el);
        }
      }

      const viewportCentre = window.innerWidth / 2;

      for (const leaf of leaves) {
        // Walk up until we find the centred panel that holds the text.
        let node = leaf;
        for (let depth = 0; depth < 12 && node.parentElement; depth += 1) {
          node = node.parentElement;
          const rect = node.getBoundingClientRect();
          const style = getComputedStyle(node);
          const centred = Math.abs((rect.left + rect.width / 2) - viewportCentre) < 120;
          const panelSize = rect.width > 180 && rect.width < 1100 && rect.height > 120 && rect.height < 1100;
          if (centred && panelSize && style.position !== 'static') {
            node.remove();
            count += 1;
            break;
          }
        }
      }

      // Remove any full-screen backdrop left behind by the dismissed panel.
      document.querySelectorAll('body *').forEach((el) => {
        const style = getComputedStyle(el);
        if (style.position !== 'fixed') return;
        const rect = el.getBoundingClientRect();
        const coversScreen = rect.width >= window.innerWidth * 0.9 && rect.height >= window.innerHeight * 0.9;
        const hasBackground = style.backgroundColor && style.backgroundColor !== 'rgba(0, 0, 0, 0)';
        if (coversScreen && hasBackground && Number(style.zIndex || 0) > 10) {
          el.remove();
          count += 1;
        }
      });

      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';

      return count;
    })()`)
    console.log(`hidden ${hidden} overlay(s)`)
    await sleep(600)
  }

  const pageHeight = await evaluate(
    'Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)',
  )
  const height = fullPage ? Math.min(pageHeight, 4000) : Math.min(viewportHeight, pageHeight)

  if (fullPage) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false,
    })
    await sleep(800)
  }

  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: fullPage,
  })

  writeFileSync(output, Buffer.from(shot.data, 'base64'))
  console.log(`✔ ${output} (${width}×${height})`)
} finally {
  ws.close()
  chrome.kill()
}
