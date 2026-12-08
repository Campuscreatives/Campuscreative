import { lazy, useRef } from 'react'
import SceneBoundary from '../../three/SceneBoundary.jsx'
import { useInView } from '../../three/useInView.js'

const ContactScene = lazy(() => import('../../three/ContactScene.jsx'))

export default function ContactBackdrop() {
  const ref = useRef(null)
  const inView = useInView(ref)

  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      <SceneBoundary fallback={<div className="floor-grid" />}>
        <ContactScene active={inView} />
      </SceneBoundary>
      <div className="absolute inset-0 bg-linear-to-r from-brand-900 via-brand-900/70 to-transparent" />
    </div>
  )
}
