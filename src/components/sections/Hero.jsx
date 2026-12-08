import { lazy, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion, useTransform } from 'motion/react'
import { MousePointerClick } from 'lucide-react'
import Container from '../ui/Container.jsx'
import HeroCopy from '../hero/HeroCopy.jsx'
import SceneBoundary from '../../three/SceneBoundary.jsx'
import { useInView } from '../../three/useInView.js'
import { DeviceStage, Laptop, Phone, BrowserWindow } from '../visual/DeviceFrame.jsx'
import { LiveSiteScreen } from '../visual/Screens.jsx'
import { PipelineCard, PerformanceCard, PreviewCard } from '../visual/DashboardCards.jsx'

const EASE = [0.22, 1, 0.36, 1]

const HeroScene = lazy(() => import('../../three/HeroScene.jsx'))

/**
 * The hero for screens that do not get the pinned 3D story.
 *
 * A dark stage with the work itself on the hardware: a laptop running a real
 * live site we built, a phone running the same storefront, and a panel of
 * analytics above it. The devices tilt towards the pointer, which is the only
 * motion in the section that asks for attention.
 */
export default function Hero({ stage3d = false }) {
  const reduceMotion = useReducedMotion()
  const stageRef = useRef(null)
  const scenePointer = useRef({ x: 0, y: 0 })
  const [sceneFailed, setSceneFailed] = useState(false)
  const sceneInView = useInView(stageRef)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 20, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 20, mass: 0.6 })

  const tiltY = useTransform(smoothX, [-1, 1], [7, -7])
  const tiltX = useTransform(smoothY, [-1, 1], [-5, 5])
  const shiftX = useTransform(smoothX, [-1, 1], [-14, 14])
  const shiftY = useTransform(smoothY, [-1, 1], [-10, 10])

  const fine = typeof window !== 'undefined' && window.matchMedia?.('(pointer: fine)').matches

  function handlePointerMove(event) {
    if (reduceMotion || !fine || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    pointerX.set((event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2))
    pointerY.set((event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2))
    scenePointer.current = {
      x: (event.clientX / window.innerWidth) * 2 - 1,
      y: (event.clientY / window.innerHeight) * 2 - 1,
    }
  }

  function handlePointerLeave() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section
      className="relative isolate overflow-hidden bg-night pt-[72px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* ---- Light and texture ---- */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-400/40 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid items-center gap-16 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8 lg:py-24 xl:py-28">
          {/* ---- Copy ---- */}
          <div className="relative z-10">
            <HeroCopy />
          </div>

          {/* ---- The stage ---- */}
          <div ref={stageRef} className="relative lg:pl-6">
            {stage3d && !sceneFailed ? (
              <div className="aspect-[4/3] w-full" aria-hidden="true">
                <SceneBoundary onError={() => setSceneFailed(true)}>
                  <HeroScene
                    quality="low"
                    pointerRef={scenePointer}
                    active={sceneInView}
                  />
                </SceneBoundary>
              </div>
            ) : (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 40, rotateX: 14 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 1, delay: 0.15, ease: EASE }}
              >
                <DeviceStage rotate={false}>
                  <motion.div
                    style={reduceMotion ? undefined : { rotateX: tiltX, rotateY: tiltY }}
                    className="relative"
                  >
                    {/* The laptop, running a live site we built */}
                    <motion.div
                      style={reduceMotion ? undefined : { x: shiftX, y: shiftY }}
                      className="relative z-20 w-[88%] sm:w-[72%]"
                    >
                      <Laptop>
                        <BrowserWindow url="subwikha.campuscreatives.in">
                          <LiveSiteScreen
                            src="/projects/subwikhas-hub/homepage.webp"
                            alt="The live Subwikha's Hub storefront, built by CampusCreatives"
                          />
                        </BrowserWindow>
                      </Laptop>
                    </motion.div>

                    {/* The phone, running the same storefront. It stands clear of
                        the laptop on the right, rather than covering it. */}
                    <motion.div
                      style={reduceMotion ? undefined : { x: shiftX, y: shiftY }}
                      className="absolute bottom-[-13%] right-[5%] z-30 w-[15%] min-w-[74px] max-w-[106px]"
                    >
                      <Phone>
                        <LiveSiteScreen
                          src="/projects/subwikhas-hub/mobile-homepage.webp"
                          alt="The same Subwikha's Hub storefront on a phone"
                          fit="cover"
                        />
                      </Phone>
                    </motion.div>

                    {/* ---- The floating cards ----
                        They hang off the corners of the hardware rather than
                        sitting on top of it, so the site in the laptop stays
                        readable underneath. */}
                    <motion.div
                      style={reduceMotion ? undefined : { x: shiftX, y: shiftY }}
                      className="absolute -top-[24%] -left-[6%] z-30 hidden w-[28%] sm:block"
                      animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
                      transition={
                        reduceMotion
                          ? undefined
                          : { duration: 7.5, repeat: Infinity, ease: 'easeInOut' }
                      }
                    >
                      <PipelineCard />
                    </motion.div>

                    <motion.div
                      style={reduceMotion ? undefined : { x: shiftX, y: shiftY }}
                      className="absolute -top-[24%] right-[-4%] z-30 hidden w-[29%] md:block"
                      animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
                      transition={
                        reduceMotion
                          ? undefined
                          : { duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }
                      }
                    >
                      <PerformanceCard />
                    </motion.div>

                    <motion.div
                      style={reduceMotion ? undefined : { x: shiftX, y: shiftY }}
                      className="absolute -bottom-[3%] -left-[6%] z-30 hidden w-[34%] lg:block"
                      animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
                      transition={
                        reduceMotion
                          ? undefined
                          : { duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }
                      }
                    >
                      <PreviewCard
                        title="Subwikha's Hub"
                        category="E-commerce website"
                        screenshot="/projects/subwikhas-hub/homepage.webp"
                        mobile="/projects/subwikhas-hub/mobile-homepage.webp"
                      />
                    </motion.div>

                  </motion.div>
                </DeviceStage>
              </motion.div>
            )}
          </div>
        </div>
      </Container>

      {/* ---- Scroll indicator ---- */}
      <motion.a
        href="#services"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="group absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-brand-200/60 transition-colors hover:text-brand-100 lg:flex"
      >
        <span className="font-display text-[0.625rem] font-semibold tracking-[0.2em] uppercase">
          Scroll
        </span>
        <span className="relative block h-9 w-[1.5px] overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 block h-3 bg-brand-300"
            animate={reduceMotion ? undefined : { y: [-12, 36] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 1.9, repeat: Infinity, ease: 'easeInOut' }
            }
          />
        </span>
      </motion.a>

      {/* ---- Location line ---- */}
      <div className="relative border-t border-white/8">
        <Container>
          <div className="flex flex-col gap-3 py-5 text-[0.8125rem] text-brand-100/50 sm:flex-row sm:items-center sm:justify-between">
            <span>Based in Coimbatore, Tamil Nadu. Working with clients across India and worldwide.</span>
            <span className="hidden items-center gap-2 lg:inline-flex">
              <MousePointerClick className="h-3.5 w-3.5" aria-hidden="true" />
              Move your pointer across the devices
            </span>
          </div>
        </Container>
      </div>
    </section>
  )
}
