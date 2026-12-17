/**
 * ContactBackdrop — moving perspective grid
 *
 * Canvas 2D implementation: no Three.js, no extra dependencies.
 * Uses GSAP (already installed) for the entrance fade and smooth
 * mouse-parallax. Falls back to the static `.floor-grid` CSS class
 * when animation is unavailable or reduced-motion is set.
 *
 * Visual: vanishing-point grid (lines converge at horizon, horizontal
 * lines scroll continuously toward the viewer). Mouse shifts the
 * vanishing point subtly and trails a radial glow.
 */

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { getTier } from '../../three/capability.js'

// ── Design tokens ────────────────────────────────────────────────────────────
const C = [56, 189, 248]          // cyan-400 RGB — matches brand accent
const VP_Y  = 0.38                // vanishing point Y (fraction of canvas height)
const SPREAD = Math.PI / 2.9     // half-angle of vertical line fan
const SPEED_BASE  = 0.018        // horizontal-line scroll speed (high tier)
const SPEED_LOW   = 0.012        // scroll speed for low/medium tier (mobile)

// Line counts (high / low tier)
const N_VERT_HI = 22
const N_VERT_LO = 12
const N_HORIZ_HI = 24
const N_HORIZ_LO = 14

// ── Canvas drawing ────────────────────────────────────────────────────────────
function drawFrame(ctx, W, H, offset, mx, my, hi) {
  ctx.clearRect(0, 0, W, H)

  const vpX = W * 0.5 + (mx - 0.5) * 24  // slight horizontal VP shift with mouse
  const vpY = H * VP_Y

  const nV = hi ? N_VERT_HI : N_VERT_LO
  const nH = hi ? N_HORIZ_HI : N_HORIZ_LO

  // ── Vertical lines radiating from VP ──────────────────────────────────────
  const len = Math.hypot(W, H) * 1.4   // long enough to reach any edge

  for (let i = -nV; i <= nV; i++) {
    const t    = i / nV                                    // -1 … +1
    const ang  = t * SPREAD
    const ex   = vpX + Math.sin(ang) * len
    const ey   = vpY + Math.cos(ang) * len

    // Lines closer to centre are slightly brighter
    const alpha = 0.06 + 0.11 * (1 - Math.abs(t) * 0.75)
    ctx.strokeStyle = `rgba(${C},${alpha.toFixed(3)})`
    ctx.lineWidth   = 0.5 + (1 - Math.abs(t)) * 0.5

    ctx.beginPath()
    ctx.moveTo(vpX, vpY)
    ctx.lineTo(ex, ey)
    ctx.stroke()
  }

  // ── Horizontal lines scrolling from VP toward viewer ──────────────────────
  for (let i = 0; i < nH; i++) {
    // raw ∈ [0,1) — 0 means at horizon, approaching 1 means near viewer
    const raw = ((i + offset) % nH) / nH
    // Quadratic ease: lines cluster near horizon (perspective compression)
    const p   = raw * raw

    const y = vpY + p * (H - vpY + 100)
    if (y > H + 10 || y < vpY - 2) continue

    // X extents: where this horizontal line intersects the outer spread angle
    const xR = vpX + Math.tan(SPREAD) * (y - vpY)
    const xL = vpX - Math.tan(SPREAD) * (y - vpY)

    const alpha = 0.05 + 0.32 * p * p
    ctx.strokeStyle = `rgba(${C},${alpha.toFixed(3)})`
    ctx.lineWidth   = 0.3 + p * 1.1

    ctx.beginPath()
    ctx.moveTo(xL, y)
    ctx.lineTo(xR, y)
    ctx.stroke()
  }

  // ── Horizon glow — a soft bright seam at the vanishing point ─────────────
  const hg = ctx.createLinearGradient(0, vpY - 24, 0, vpY + 48)
  hg.addColorStop(0,   `rgba(${C},0)`)
  hg.addColorStop(0.4, `rgba(${C},0.07)`)
  hg.addColorStop(1,   `rgba(${C},0)`)
  ctx.fillStyle = hg
  ctx.fillRect(0, vpY - 24, W, 72)

  // ── Mouse radial glow (hi-tier only) ─────────────────────────────────────
  if (hi) {
    const gx = mx * W
    const gy = vpY + (my * 0.55 + 0.12) * (H - vpY)
    const r  = W * 0.42
    const mg = ctx.createRadialGradient(gx, gy, 0, gx, gy, r)
    mg.addColorStop(0,   `rgba(${C},0.07)`)
    mg.addColorStop(0.5, `rgba(${C},0.025)`)
    mg.addColorStop(1,   `rgba(${C},0)`)
    ctx.fillStyle = mg
    ctx.fillRect(0, 0, W, H)
  }
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function ContactBackdrop() {
  const wrapRef   = useRef(null)
  const canvasRef = useRef(null)
  const rafRef    = useRef(null)
  const stateRef  = useRef({ offset: 0, mx: 0.5, my: 0.5, mxTarget: 0.5, myTarget: 0.5 })

  useEffect(() => {
    const canvas  = canvasRef.current
    const wrap    = wrapRef.current
    if (!canvas || !wrap) return

    const ctx     = canvas.getContext('2d')
    const tier    = getTier()
    const hi      = tier === 'high'
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const speed   = hi ? SPEED_BASE : SPEED_LOW

    // ── Size canvas to devicePixelRatio ──────────────────────────────────────
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, hi ? 2 : 1.5)
      const rect = wrap.getBoundingClientRect()
      canvas.width  = rect.width  * dpr
      canvas.height = rect.height * dpr
      canvas.style.width  = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      ctx.scale(dpr, dpr)

      if (reduced) {
        const s = stateRef.current
        drawFrame(ctx, rect.width, rect.height, 0, s.mx, s.my, hi)
      }
    }
    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    if (reduced) return () => ro.disconnect()

    // ── Mouse tracking (smooth lerp each frame) ───────────────────────────────
    function onMouse(e) {
      const rect = wrap.getBoundingClientRect()
      stateRef.current.mxTarget = (e.clientX - rect.left) / rect.width
      stateRef.current.myTarget = (e.clientY - rect.top)  / rect.height
    }
    window.addEventListener('pointermove', onMouse, { passive: true })

    // ── Animation loop ────────────────────────────────────────────────────────
    let last = performance.now()
    function tick(now) {
      const dt   = Math.min((now - last) / 16.67, 3)   // cap at 3 frames lag
      last = now
      const s    = stateRef.current
      const W    = canvas.width  / (Math.min(window.devicePixelRatio || 1, hi ? 2 : 1.5))
      const H    = canvas.height / (Math.min(window.devicePixelRatio || 1, hi ? 2 : 1.5))

      // Smooth mouse lerp
      s.mx += (s.mxTarget - s.mx) * 0.06 * dt
      s.my += (s.myTarget - s.my) * 0.06 * dt

      s.offset = (s.offset + speed * dt) % (hi ? N_HORIZ_HI : N_HORIZ_LO)

      drawFrame(ctx, W, H, s.offset, s.mx, s.my, hi)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    // ── Entrance: fade in the whole canvas wrapper ────────────────────────────
    gsap.fromTo(
      wrap,
      { opacity: 0 },
      { opacity: 1, duration: 1.4, ease: 'power2.out', delay: 0.1 },
    )

    // ── Subtle parallax on the wrapper itself ─────────────────────────────────
    if (hi) {
      const qx = gsap.quickTo(wrap, 'x', { duration: 1.2, ease: 'power1.out' })
      const qy = gsap.quickTo(wrap, 'y', { duration: 1.2, ease: 'power1.out' })

      function onParallax(e) {
        const rx = (e.clientX / window.innerWidth  - 0.5) * -8
        const ry = (e.clientY / window.innerHeight - 0.5) * -4
        qx(rx)
        qy(ry)
      }
      window.addEventListener('pointermove', onParallax, { passive: true })

      return () => {
        cancelAnimationFrame(rafRef.current)
        window.removeEventListener('pointermove', onMouse)
        window.removeEventListener('pointermove', onParallax)
        ro.disconnect()
        gsap.killTweensOf(wrap)
      }
    }

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('pointermove', onMouse)
      ro.disconnect()
      gsap.killTweensOf(wrap)
    }
  }, [])

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Canvas grid — hidden when JS/Canvas unavailable, floor-grid shows instead */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        style={{ display: 'block' }}
      />

      {/* Static CSS fallback rendered behind canvas; canvas clears to transparent */}
      <div className="floor-grid pointer-events-none" />

      {/* Gradient overlay: dark left-to-right so text stays readable */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgb(16 44 80 / 0.88) 0%, rgb(16 44 80 / 0.55) 55%, rgb(16 44 80 / 0.15) 100%)',
        }}
      />

      {/* Top vignette so horizon doesn't look cut off */}
      <div
        className="absolute inset-x-0 top-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgb(16 44 80 / 0.6), transparent)' }}
      />
    </div>
  )
}
