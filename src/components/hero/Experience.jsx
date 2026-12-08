import { useState } from 'react'
import { getTier } from '../../three/capability.js'
import Hero from '../sections/Hero.jsx'
import ScrollStory from '../sections/ScrollStory.jsx'
import CinematicHero from './CinematicHero.jsx'

/**
 * Which opening this visitor gets. Decided once, before first paint, so the
 * page never reshuffles itself afterwards.
 *
 *   cinematic  desktop with room to spare: the pinned 3D story
 *   light      tablets and modest machines: a smaller 3D stage, then the story
 *   static     phones, reduced motion, no WebGL: CSS devices, no three.js
 */
function chooseMode() {
  const tier = getTier()
  if (tier === 'none') return 'static'
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'static'
  if (tier === 'high' && window.innerHeight >= 620) return 'cinematic'
  return window.innerWidth >= 768 ? 'light' : 'static'
}

export default function Experience() {
  const [mode, setMode] = useState(chooseMode)

  if (mode === 'cinematic') return <CinematicHero onError={() => setMode('static')} />

  return (
    <>
      <Hero stage3d={mode === 'light'} />
      <ScrollStory />
    </>
  )
}
