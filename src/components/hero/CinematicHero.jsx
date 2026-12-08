import { lazy, useRef, useState } from 'react'
import { SCENES } from '../../data/story.js'
import SceneBoundary from '../../three/SceneBoundary.jsx'
import { useInView } from '../../three/useInView.js'
import { useScrollProgress } from '../../three/useScrollProgress.js'
import Container from '../ui/Container.jsx'
import HeroCopy from './HeroCopy.jsx'

const HeroScene = lazy(() => import('../../three/HeroScene.jsx'))

const CHAPTERS = SCENES.length + 1

/**
 * The desktop opening: one 3D workspace, pinned while the camera walks from
 * the whole bench to the website, the phone, the CRM, the HR system and back.
 *
 * Every word is ordinary DOM text. The canvas is decoration behind it.
 */
export default function CinematicHero({ onError }) {
  const sectionRef = useRef(null)
  const progressRef = useRef(0)
  const pointerRef = useRef({ x: 0, y: 0 })
  const [chapter, setChapter] = useState(0)
  const [ready, setReady] = useState(false)
  const [markReady] = useState(() => () => setReady(true))
  const inView = useInView(sectionRef)

  useScrollProgress(sectionRef, (progress) => {
    progressRef.current = progress
    setChapter(Math.round(progress * (CHAPTERS - 1)))
  })

  function handlePointerMove(event) {
    pointerRef.current = {
      x: (event.clientX / window.innerWidth) * 2 - 1,
      y: (event.clientY / window.innerHeight) * 2 - 1,
    }
  }

  const shown = (index) =>
    `col-start-1 row-start-1 self-center transition duration-500 ease-out ${
      chapter === index
        ? 'translate-y-0 opacity-100'
        : `pointer-events-none opacity-0 ${chapter > index ? '-translate-y-8' : 'translate-y-8'}`
    }`

  return (
    <section
      ref={sectionRef}
      className="relative bg-night"
      style={{ height: `${CHAPTERS * 95}vh` }}
      onPointerMove={handlePointerMove}
      aria-label="CampusCreatives and how the work comes together"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden="true"
        >
          <SceneBoundary onError={onError}>
            <HeroScene
              progressRef={progressRef}
              pointerRef={pointerRef}
              active={inView}
              onReady={markReady}
            />
          </SceneBoundary>
        </div>

        {/* Keeps the copy legible where the scene passes behind it. */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-3/5 bg-linear-to-r from-night via-night/75 to-transparent"
          aria-hidden="true"
        />

        <Container className="relative h-full">
          <div className="grid h-full pt-[72px] pb-16">
            <div className={shown(0)} inert={chapter !== 0}>
              <HeroCopy />
            </div>
            {SCENES.map((scene, i) => (
              <div key={scene.key} className={`${shown(i + 1)} max-w-md`}>
                <p className="font-display text-[0.75rem] font-semibold tracking-[0.22em] text-brand-300">
                  {scene.index}
                </p>
                <h2 className="mt-4 font-display text-[2.75rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-white">
                  {scene.title}
                </h2>
                <p className="mt-5 text-[1.0625rem] leading-relaxed text-brand-100/70">
                  {scene.body}
                </p>
              </div>
            ))}
          </div>
        </Container>

        <div className="pointer-events-none absolute inset-x-0 bottom-6">
          <Container>
            <div className="flex items-center gap-3" aria-hidden="true">
              {Array.from({ length: CHAPTERS }, (_, i) => (
                <span
                  key={i}
                  className={`h-[2px] flex-1 transition-colors duration-500 ${i <= chapter ? 'bg-brand-300' : 'bg-white/12'}`}
                />
              ))}
            </div>
            <p className="mt-3 flex justify-between gap-4 text-[0.75rem] text-brand-100/45">
              <span>
                Based in Coimbatore, Tamil Nadu. Working with clients across India and worldwide.
              </span>
              <span className="flex gap-5">
                <span>Business screens show sample data.</span>
                <a
                  href="#services"
                  className="pointer-events-auto font-display font-semibold text-brand-200 underline underline-offset-4 hover:text-white"
                >
                  Skip to services
                </a>
              </span>
            </p>
          </Container>
        </div>
      </div>
    </section>
  )
}
