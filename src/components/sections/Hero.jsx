import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion, useTransform } from 'motion/react'
import { ArrowRight, ArrowUpRight, MousePointerClick } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import Magnetic from '../ui/Magnetic.jsx'
import { DeviceStage, Laptop, Phone, BrowserWindow } from '../visual/DeviceFrame.jsx'
import { LiveSiteScreen, CommerceScreen } from '../visual/Screens.jsx'
import { PipelineCard, PerformanceCard, PreviewCard } from '../visual/DashboardCards.jsx'

const EASE = [0.22, 1, 0.36, 1]

/** The headline, set as three deliberate lines rather than left to wrap. */
const HEADLINE = [
  { text: 'We turn ideas', accent: false },
  { text: 'into digital', accent: false },
  { text: 'experiences.', accent: true },
]

/**
 * The hero.
 *
 * A dark stage with the work itself on the hardware: a laptop running a real
 * live site we built, a phone running the same storefront, and a panel of
 * analytics above it. The devices tilt towards the pointer, which is the only
 * motion in the section that asks for attention.
 */
export default function Hero() {
  const reduceMotion = useReducedMotion()
  const stageRef = useRef(null)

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
        className="pointer-events-none absolute -left-32 top-[-10rem] h-[36rem] w-[36rem] rounded-full bg-brand-700/25 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-[-14rem] h-[34rem] w-[34rem] rounded-full bg-brand-500/20 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-400/40 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid items-center gap-16 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8 lg:py-24 xl:py-28">
          {/* ---- Copy ---- */}
          <div className="relative z-10 max-w-xl">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-brand-200 uppercase backdrop-blur-sm"
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-300" />
              </span>
              An independent studio in Coimbatore
            </motion.p>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
              className="mt-7 font-display text-[2.6rem] leading-[0.98] font-extrabold tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.25rem]"
            >
              {HEADLINE.map((line) => (
                <span key={line.text} className="block">
                  <span className={line.accent ? 'text-brand-300' : 'text-white'}>
                    {line.text}
                  </span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
              className="mt-7 max-w-lg text-[1.0625rem] leading-relaxed text-brand-100/70 sm:text-lg"
            >
              We design, develop and build digital solutions that help businesses grow,
              operate smarter and stand out.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26, ease: EASE }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Magnetic>
                <Button to="/portfolio" size="lg" variant="onDark">
                  Explore Our Work
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Magnetic>

              <Magnetic strength={0.2}>
                <Button to="/contact" size="lg" variant="onDarkOutline">
                  Let&apos;s Discuss Your Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Magnetic>
            </motion.div>

            <motion.ul
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 text-[0.8125rem] text-brand-100/55"
            >
              {[
                'MERN Stack, built to be handed over',
                'Fast on a phone on mobile data',
                'Search ready from the first day',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    className="grid h-4 w-4 place-items-center rounded-full border border-brand-400/50 text-brand-300"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
                      <path
                        d="M2.5 6.2 5 8.6l4.5-5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* ---- The stage ---- */}
          <div ref={stageRef} className="relative lg:pl-6">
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

                  {/* The light the hardware sits in */}
                  <div
                    className="pointer-events-none absolute -inset-x-10 -bottom-24 top-16 -z-10 rounded-[50%] bg-brand-400/10 blur-[90px]"
                    aria-hidden="true"
                  />
                </motion.div>
              </DeviceStage>
            </motion.div>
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
            <span className="inline-flex items-center gap-2">
              <MousePointerClick className="h-3.5 w-3.5" aria-hidden="true" />
              Move your pointer across the devices
            </span>
          </div>
        </Container>
      </div>
    </section>
  )
}
