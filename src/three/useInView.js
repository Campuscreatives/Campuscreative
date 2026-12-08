import { useEffect, useState } from 'react'

/** True while the element is on (or near) screen and the tab is visible. */
export function useInView(ref, rootMargin = '120px') {
  const [intersecting, setIntersecting] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      { rootMargin },
    )
    observer.observe(node)

    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [ref, rootMargin])

  return intersecting && !hidden
}
