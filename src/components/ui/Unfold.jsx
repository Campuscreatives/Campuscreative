import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

/**
 * A surface that lies back in perspective and stands up as it is scrolled
 * into view. Tied to the scroll position, so it moves only when the reader does.
 */
export default function Unfold({ children, angle = 22, className = '' }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 100%', 'start 35%'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [angle, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1])

  return (
    <div ref={ref} className={className} style={{ perspective: 1200 }}>
      <motion.div style={reduceMotion ? undefined : { rotateX, scale, transformOrigin: '50% 100%' }}>
        {children}
      </motion.div>
    </div>
  )
}
