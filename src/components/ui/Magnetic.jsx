import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/cn.js'

/**
 * Magnetic wrapper.
 *
 * The child drifts towards the pointer while it is nearby, then springs back.
 * The effect is subtle on purpose: it should be felt rather than watched.
 *
 * It only runs for fine pointers, so a phone never pays for it, and it is
 * switched off entirely when the visitor has asked for reduced motion.
 */
export default function Magnetic({ children, strength = 0.28, className }) {
  const reduceMotion = useReducedMotion()
  const ref = useRef(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  const fine = typeof window !== 'undefined' && window.matchMedia?.('(pointer: fine)').matches

  if (reduceMotion || !fine) {
    return <span className={cn('inline-flex', className)}>{children}</span>
  }

  function handleMove(event) {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    x.set(dx * strength)
    y.set(dy * strength)
  }

  function handleLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={cn('inline-flex', className)}
    >
      {children}
    </motion.span>
  )
}
