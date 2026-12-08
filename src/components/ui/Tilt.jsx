import { useRef } from 'react'

/**
 * Tips its content towards the pointer in real perspective, with a highlight
 * that follows the cursor like a light on a surface.
 *
 * Mouse only; touch devices and reduced motion see a flat card. It writes CSS
 * variables directly, so moving the pointer causes no React renders.
 */
export default function Tilt({ children, max = 6, className = '', glare = true, ...props }) {
  const ref = useRef(null)

  function move(event) {
    if (event.pointerType !== 'mouse') return
    const node = ref.current
    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    node.style.setProperty('--rx', `${(0.5 - y) * max}deg`)
    node.style.setProperty('--ry', `${(x - 0.5) * max}deg`)
    node.style.setProperty('--gx', `${x * 100}%`)
    node.style.setProperty('--gy', `${y * 100}%`)
  }

  function reset() {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      className={`tilt ${glare ? 'tilt-glare' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
