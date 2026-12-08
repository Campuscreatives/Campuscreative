import { useEffect, useRef } from 'react'

/**
 * Reports how far a tall section has been scrolled, 0 to 1, through GSAP
 * ScrollTrigger. GSAP is fetched on demand so pages without a scroll scene
 * never pay for it. The section is held with CSS `sticky`, not ScrollTrigger
 * pinning, so the page transition's transform cannot break it.
 */
export function useScrollProgress(ref, onProgress, enabled = true) {
  const callback = useRef(onProgress)

  useEffect(() => {
    callback.current = onProgress
  })

  useEffect(() => {
    if (!enabled || !ref.current) return undefined
    let trigger
    let cancelled = false

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return
        gsap.registerPlugin(ScrollTrigger)
        const report = (self) => callback.current(self.progress)
        trigger = ScrollTrigger.create({
          trigger: ref.current,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: report,
          onRefresh: report,
        })
        report(trigger)
      },
    )

    return () => {
      cancelled = true
      trigger?.kill()
    }
  }, [ref, enabled])
}
