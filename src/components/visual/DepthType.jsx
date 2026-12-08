import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

const LAYERS = 9

/**
 * Words set as solid objects: each is stacked in depth so it has visible
 * sides, and the whole block turns with the scroll and the pointer.
 *
 * Decorative. The same ideas are written out in the page's real text.
 */
export default function DepthType({ words, className = '' }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const pointer = useSpring(0, { stiffness: 60, damping: 18 })
  const fromScroll = useTransform(scrollY, [0, 500], [-24, 8])
  const rotateY = useTransform(() => fromScroll.get() + pointer.get())

  useEffect(() => {
    if (reduceMotion) return undefined
    const move = (event) => {
      if (event.pointerType === 'mouse') pointer.set((event.clientX / window.innerWidth - 0.5) * 18)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [pointer, reduceMotion])

  return (
    <div ref={ref} className={`select-none ${className}`} style={{ perspective: 900 }} aria-hidden="true">
      <motion.div
        style={{
          rotateX: 10,
          rotateY: reduceMotion ? -18 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="grid gap-3 font-display text-[3.5rem] leading-none font-extrabold tracking-[-0.03em] uppercase"
      >
        {words.map((word, row) => (
          <span
            key={word}
            className="relative block"
            style={{ transformStyle: 'preserve-3d', transform: `translateZ(${row * 34 - 34}px)` }}
          >
            {Array.from({ length: LAYERS }, (_, layer) => (
              <span
                key={layer}
                className={layer === 0 ? 'relative block' : 'absolute inset-0'}
                style={{
                  transform: `translateZ(${-layer * 3}px)`,
                  color: layer === 0 ? (row === 1 ? '#93c4e8' : '#ffffff') : '#245b91',
                  opacity: layer === 0 ? 1 : 1 - layer * 0.08,
                }}
              >
                {word}
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
