import { useState } from 'react'
import ServiceVisual from './ServiceVisual.jsx'

/** A larger service object that comes alive when the pointer is over it. */
export default function ServiceBlockVisual({ service }) {
  const [active, setActive] = useState(false)

  return (
    <div
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      className="mb-7 hidden overflow-hidden rounded-xl bg-linear-to-b from-canvas to-brand-100/60 md:block"
    >
      <ServiceVisual service={service} active={active} className="h-48 w-full" />
    </div>
  )
}
