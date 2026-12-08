import { lazy, Suspense, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  useSpring,
} from 'motion/react'
import { BrowserWindow, Laptop, Phone, DeviceStage } from '../visual/DeviceFrame.jsx'
import {
  LiveSiteScreen,
  CommerceScreen,
  AnalyticsScreen,
} from '../visual/Screens.jsx'
import Container from '../ui/Container.jsx'
import { SCENES } from '../../data/story.js'

// The live product previews. They carry the whole demo application, so they
// are only fetched when the story reaches them.
const CrmAppPreview = lazy(() => import('../visual/previews/CrmAppPreview.jsx'))
const HrmAppPreview = lazy(() => import('../visual/previews/HrmAppPreview.jsx'))

/**
 * Maps the scroll progress onto the entry and exit of one scene.
 *
 * A scene fades in over the first quarter of its window, holds, and then
 * fades out across the first quarter of the next one. The two overlap, so
 * there is never a scroll position where the stage is empty.
 */
function sceneRange(index, total) {
  const width = 1 / total
  const start = index * width
  return [start, start + width * 0.25, start + width, start + width * 1.25]
}

/**
 * The scroll story.
 *
 * A tall section with a sticky stage. The scroll position drives which scene
 * is on screen, and each device has its own entry and exit, so the hardware
 * arrives and leaves rather than sitting there moving.
 */
export default function ScrollStory() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 })

  const total = SCENES.length

  /**
   * Which scene the reader is currently on.
   *
   * The two software scenes carry a whole demo application, so they are only
   * mounted once the story is close to them. That keeps the homepage from
   * downloading the CRM and the HRM before anyone has asked to see them.
   */
  const [activeScene, setActiveScene] = useState(0)

  useMotionValueEvent(progress, 'change', (value) => {
    const index = Math.min(total - 1, Math.max(0, Math.floor(value * total)))
    setActiveScene((current) => (current === index ? current : index))
  })

  // The stage itself drifts back as the story runs, so the scenes feel deeper.
  const stageScale = useTransform(progress, [0, 0.5, 1], [0.94, 1, 0.94])
  const stageRotate = useTransform(progress, [0, 1], [-6, 6])

  return (
    <section
      ref={sectionRef}
      className="relative bg-night"
      style={{ height: reduceMotion ? 'auto' : `${total * 90}vh` }}
      aria-label="How the work comes together"
    >
      <div className={reduceMotion ? 'relative' : 'sticky top-0 h-screen overflow-hidden'}>
        <Container className="relative flex h-full items-center">
          <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            {/* ---- Copy ---- */}
            <div className="relative min-h-[15rem] lg:min-h-[20rem]">
              {/* The full story for screen readers and for reduced motion */}
              <div className={reduceMotion ? 'grid gap-10 py-20' : 'sr-only'}>
                {SCENES.map((scene) => (
                  <section key={scene.key}>
                    <h2 className="font-display text-2xl font-extrabold text-white">{scene.title}</h2>
                    <p className="mt-3 max-w-md leading-relaxed text-brand-100/70">{scene.body}</p>
                  </section>
                ))}
              </div>

              {!reduceMotion ? (
                <div aria-hidden="true">
                  {SCENES.map((scene, index) => (
                    <SceneCopy
                      key={scene.key}
                      scene={scene}
                      index={index}
                      total={total}
                      progress={progress}
                    />
                  ))}
                </div>
              ) : null}
            </div>

            {/* ---- The devices ---- */}
            <div
              className={`relative h-[24rem] items-center justify-center sm:h-[30rem] lg:h-[34rem] ${reduceMotion ? 'hidden' : 'flex'}`}
            >
              <motion.div
                style={reduceMotion ? undefined : { scale: stageScale, rotate: stageRotate }}
                className="relative w-full max-w-2xl"
              >
                <DeviceStage rotate={false}>
                  {/* Scene one: the live site on a laptop */}
                  <SceneLayer
                    index={0}
                    total={total}
                    progress={progress}
                    caption="A live site we built, running at subwikha.campuscreatives.in."
                  >
                    <div className="relative z-20 w-[82%] shrink-0">
                      <Laptop>
                        <BrowserWindow url="subwikha.campuscreatives.in">
                          <LiveSiteScreen
                            src="/projects/subwikhas-hub/homepage.webp"
                            alt="The live Subwikha's Hub storefront"
                          />
                        </BrowserWindow>
                      </Laptop>
                    </div>
                  </SceneLayer>

                  {/* Scene two: the same storefront on a phone */}
                  <SceneLayer
                    index={1}
                    total={total}
                    progress={progress}
                    caption="The same catalogue on a phone, which is where most orders are placed."
                  >
                    <div className="relative z-20 mx-auto w-[30%] shrink-0 min-w-[150px] max-w-[220px]">
                      <Phone>
                        <CommerceScreen />
                      </Phone>
                    </div>
                  </SceneLayer>

                  {/* Scene three: the CRM, running */}
                  <SceneLayer
                    index={2}
                    total={total}
                    progress={progress}
                    caption="A working CRM, running with sample data."
                  >
                    <div className="relative z-20 aspect-[16/10] w-[86%] shrink-0 overflow-hidden rounded-[12px] border border-white/12 bg-brand-50 shadow-device-deep">
                      {activeScene >= 1 && activeScene <= 3 ? (
                        <Suspense
                          fallback={<div className="h-full w-full animate-pulse bg-brand-100/60" />}
                        >
                          <CrmAppPreview />
                        </Suspense>
                      ) : null}
                    </div>
                  </SceneLayer>

                  {/* Scene four: the HRM, running */}
                  <SceneLayer
                    index={3}
                    total={total}
                    progress={progress}
                    caption="A working HRM, running with sample data."
                  >
                    <div className="relative z-20 aspect-[16/10] w-[86%] shrink-0 overflow-hidden rounded-[12px] border border-white/12 bg-brand-50 shadow-device-deep">
                      {activeScene >= 2 ? (
                        <Suspense
                          fallback={<div className="h-full w-full animate-pulse bg-brand-100/60" />}
                        >
                          <HrmAppPreview />
                        </Suspense>
                      ) : null}
                    </div>
                  </SceneLayer>

                  {/* Scene five: everything together */}
                  <SceneLayer
                    index={4}
                    total={total}
                    progress={progress}
                    caption="The storefront, the phone and the reporting, in one system."
                  >
                    <div className="relative z-20 w-[78%] shrink-0">
                      <Laptop>
                        <BrowserWindow url="subwikha.campuscreatives.in">
                          <LiveSiteScreen
                            src="/projects/subwikhas-hub/homepage.webp"
                            alt="The live Subwikha's Hub storefront"
                          />
                        </BrowserWindow>
                      </Laptop>
                    </div>
                    <div className="absolute -right-2 -bottom-[10%] z-30 w-[20%] min-w-[96px] max-w-[150px]">
                      <Phone>
                        <CommerceScreen />
                      </Phone>
                    </div>
                    <div className="absolute -top-[16%] right-[4%] z-30 hidden w-[34%] overflow-hidden rounded-[10px] border border-white/12 bg-night shadow-device-deep sm:block">
                      <AnalyticsScreen />
                    </div>
                  </SceneLayer>
                </DeviceStage>
              </motion.div>
            </div>
          </div>
        </Container>

        {/* ---- Progress rail ---- */}
        {!reduceMotion ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-8">
            <Container>
              <div className="flex items-center gap-3">
                {SCENES.map((scene, index) => (
                  <RailSegment
                    key={scene.key}
                    index={index}
                    total={total}
                    progress={progress}
                  />
                ))}
              </div>
            </Container>
          </div>
        ) : null}
      </div>
    </section>
  )
}

/** The words for one scene, fading in and out with the scroll. */
function SceneCopy({ scene, index, total, progress }) {
  const [a, b, c, d] = sceneRange(index, total)
  const opacity = useTransform(progress, [a, b, c, d], [0, 1, 1, 0])
  // The outgoing scene lifts away as the incoming one rises, so the two
  // never sit on top of each other.
  const y = useTransform(progress, [a, b, c, d], [52, 0, 0, -104])

  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0">
      <p className="font-display text-[0.6875rem] font-semibold tracking-[0.22em] text-brand-400">
        {scene.index}
      </p>
      <p className="mt-4 font-display text-[2.1rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-white sm:text-[2.75rem]">
        {scene.title}
      </p>
      <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-brand-100/65">
        {scene.body}
      </p>
    </motion.div>
  )
}

/** One segment of the progress rail. */
function RailSegment({ index, total, progress }) {
  const width = 1 / total
  const fill = useTransform(progress, [index * width, (index + 1) * width], [0, 1])

  return (
    <div className="flex-1">
      <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/12">
        <motion.div
          style={{ scaleX: fill, transformOrigin: 'left' }}
          className="h-full bg-brand-300"
        />
      </div>
    </div>
  )
}

/**
 * One scene's layer.
 *
 * Each layer fades in as its scene approaches and out as it leaves, so only
 * one thing is moving at a time.
 */
function SceneLayer({ index, total, progress, caption, children }) {
  const reduceMotion = useReducedMotion()
  const [a, b, c, d] = sceneRange(index, total)

  const opacity = useTransform(progress, [a, b, c, d], [0, 1, 1, 0])
  const scale = useTransform(progress, [a, b, c, d], [0.9, 1, 1, 0.94])
  const rotateY = useTransform(progress, [a, b, c, d], [7, 0, 0, -7])

  if (reduceMotion) {
    return <div className="hidden">{children}</div>
  }

  return (
    <motion.div
      style={{ opacity, scale, rotateY }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-5"
      aria-hidden="true"
    >
      {children}

      <p className="flex shrink-0 items-center gap-2 text-center text-[0.75rem] text-brand-100/45">
        {caption}
      </p>
    </motion.div>
  )
}
