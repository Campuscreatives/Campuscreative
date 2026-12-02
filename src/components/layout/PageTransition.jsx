import { motion, useReducedMotion } from 'motion/react'

/**
 * Page entrance transition.
 *
 * Each route fades and lifts into place. An exit animation is deliberately
 * not used: with client-side routing, an exit phase keeps the outgoing route
 * mounted, and the incoming route's content renders into it immediately —
 * which produces a visible flash. An entrance-only transition reads the same
 * to a visitor and cannot glitch.
 */
export default function PageTransition({ children, className }) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
