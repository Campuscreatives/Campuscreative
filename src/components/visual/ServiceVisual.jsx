import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { getTier } from '../../three/capability.js'
import { useInView } from '../../three/useInView.js'
import ServiceIcon from '../shared/ServiceIcon.jsx'

/** Phones and browsers without WebGL get the icon tile and download no 3D. */
const canDraw = () => getTier() !== 'none' && window.innerWidth >= 768

/**
 * The 3D object for one service.
 *
 * It renders once when it scrolls into view and animates only while `active`
 * (hovered or focused), so a page of ten costs nothing at rest.
 */
export default function ServiceVisual({ service, active = false, tone = 'light', className = '' }) {
  const reduceMotion = useReducedMotion()
  const holder = useRef(null)
  const canvas = useRef(null)
  const clock = useRef(0)
  const [enabled] = useState(() => typeof window !== 'undefined' && canDraw())
  const [engine, setEngine] = useState(null)
  const [failed, setFailed] = useState(false)
  const inView = useInView(holder, '200px')

  useEffect(() => {
    if (!enabled || !inView || engine || failed) return undefined
    let cancelled = false
    import('../../three/thumbRenderer.js')
      .then((module) => {
        if (!cancelled) setEngine(module)
      })
      .catch(() => setFailed(true))
    return () => {
      cancelled = true
    }
  }, [enabled, inView, engine, failed])

  useEffect(() => {
    if (!engine) return undefined
    engine.retain()
    return () => engine.release()
  }, [engine])

  useEffect(() => {
    const node = canvas.current
    if (!engine || !node || !inView || !engine.has(service.slug)) return undefined

    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    node.width = Math.round(holder.current.clientWidth * ratio)
    node.height = Math.round(holder.current.clientHeight * ratio)

    let frame
    let previous
    const paint = () => {
      try {
        engine.draw(service.slug, node, {
          time: clock.current,
          turn: Math.sin(clock.current * 0.9) * 0.45,
        })
      } catch {
        setFailed(true)
      }
    }

    if (active && !reduceMotion) {
      const loop = (now) => {
        clock.current += previous ? Math.min((now - previous) / 1000, 0.05) : 0
        previous = now
        paint()
        frame = requestAnimationFrame(loop)
      }
      frame = requestAnimationFrame(loop)
    } else {
      clock.current = 0
      paint()
    }

    return () => cancelAnimationFrame(frame)
  }, [engine, active, inView, reduceMotion, service.slug])

  // A service added without an object of its own keeps the icon tile.
  const drawing = enabled && !failed && (!engine || engine.has(service.slug))

  return (
    <div ref={holder} className={`relative ${className}`} aria-hidden="true">
      {drawing ? <canvas ref={canvas} className="absolute inset-0 h-full w-full" /> : null}
      {!drawing || !engine ? (
        <span className="absolute inset-0 grid place-items-center">
          <span
            className={`grid h-12 w-12 place-items-center rounded-2xl ${
              tone === 'dark'
                ? 'bg-white/10 text-brand-200'
                : 'bg-brand-900 text-white shadow-[0_6px_0_var(--color-brand-200)]'
            }`}
          >
            <ServiceIcon name={service.icon} className="h-5 w-5" />
          </span>
        </span>
      ) : null}
    </div>
  )
}
