import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Gauge, Layers, Search } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import CCMark from '../../brand/CCMark.jsx'
import { CTA, LOGO_ASSETS, LOGO_SOURCE } from '../../config/site.js'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Decorative browser mockup. Purely presentational, so every element is
 * hidden from assistive technology and it does not read as content.
 */
function BrowserMockup({ reduceMotion }) {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      {/* Soft glow behind the mockup */}
      <div
        className="absolute -inset-8 rounded-[40px] bg-brand-500/20 blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 30, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
        className="relative overflow-hidden rounded-panel border border-white/15 bg-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)]"
        aria-hidden="true"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-line bg-canvas px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e4e9ef]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e4e9ef]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e4e9ef]" />
          <span className="ml-3 flex-1 truncate rounded-md bg-white px-2.5 py-1 text-[0.625rem] text-ink-faint ring-1 ring-line">
            campuscreatives.in
          </span>
        </div>

        {/* Fake page */}
        <div className="space-y-3 bg-white p-5">
          <div className="flex items-center justify-between">
            {LOGO_SOURCE === 'badge' ? (
              <span className="grid h-8 w-8 place-items-center overflow-hidden rounded-[26%] bg-brand-900 p-1">
                <img
                  src={LOGO_ASSETS.badge.monogram}
                  alt=""
                  width="24"
                  height="24"
                  className="h-full w-full object-contain"
                />
              </span>
            ) : (
              <CCMark className="h-6 w-6 text-brand-900" />
            )}
            <div className="flex gap-2">
              <div className="h-2 w-10 rounded-full bg-line" />
              <div className="h-2 w-10 rounded-full bg-line" />
              <div className="h-2 w-12 rounded-full bg-brand-100" />
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <div className="h-5 w-3/4 rounded-full bg-brand-900" />
            <div className="h-5 w-1/2 rounded-full bg-brand-600/70" />
            <div className="h-2.5 w-full rounded-full bg-line" />
            <div className="h-2.5 w-11/12 rounded-full bg-line" />
          </div>

          <div className="flex gap-2 pt-2">
            <div className="h-7 w-20 rounded-lg bg-brand-900" />
            <div className="h-7 w-16 rounded-lg border border-line bg-white" />
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3">
            {[0, 1, 2].map((item) => (
              <div key={item} className="space-y-2 rounded-xl border border-line bg-canvas p-3">
                <div className="h-7 w-7 rounded-lg bg-brand-100" />
                <div className="h-2 w-full rounded-full bg-line" />
                <div className="h-2 w-2/3 rounded-full bg-line" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating accents */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.65, ease: EASE }}
        className="absolute -left-3 top-1/3 flex items-center gap-2 rounded-xl border border-white/20 bg-white/95 px-3 py-2 shadow-lift backdrop-blur sm:-left-8"
        aria-hidden="true"
      >
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-700">
          <Gauge className="h-4 w-4" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-display text-[0.6875rem] font-bold text-ink">Fast loads</span>
          <span className="text-[0.625rem] text-ink-faint">On mobile data</span>
        </span>
      </motion.div>

      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-2 bottom-8 flex items-center gap-2 rounded-xl border border-white/20 bg-white/95 px-3 py-2 shadow-lift backdrop-blur sm:-right-6"
        aria-hidden="true"
      >
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-100 text-brand-800">
          <Search className="h-4 w-4" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-display text-[0.6875rem] font-bold text-ink">Search ready</span>
          <span className="text-[0.625rem] text-ink-faint">Built in</span>
        </span>
      </motion.div>

      <motion.div
        animate={reduceMotion ? undefined : { y: [0, 12, 0] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }
        }
        className="absolute -top-5 right-8 hidden items-center gap-2 rounded-xl border border-white/20 bg-white/95 px-3 py-2 shadow-lift backdrop-blur sm:flex"
        aria-hidden="true"
      >
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-900 text-white">
          <Layers className="h-4 w-4" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-display text-[0.6875rem] font-bold text-ink">MERN Stack</span>
          <span className="text-[0.625rem] text-ink-faint">Modern build</span>
        </span>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-brand-900 pt-[72px]">
      {/* Background layers */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 top-10 h-[32rem] w-[32rem] rounded-full bg-brand-700/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-brand-500/25 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:gap-10 lg:py-28">
          {/* ---- Copy ---- */}
          <div>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-brand-200 uppercase backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-300" aria-hidden="true" />
              Websites, custom software and business systems
            </motion.p>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              className="mt-6 text-[2.25rem] leading-[1.12] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
            >
              Need a{' '}
              <span className="bg-linear-to-r from-white via-brand-100 to-brand-300 bg-clip-text text-transparent">
                Website or Software
              </span>{' '}
              for Your Business?
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-brand-100/80 sm:text-lg"
            >
              We build websites and custom software for businesses, startups and individuals.
              Whether you need an online store, a company website, a CRM or an HRM system, we
              can help you plan and build it.
            </motion.p>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
              className="mt-4 flex items-start gap-2 text-[0.9375rem] text-brand-200/90"
            >
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400"
                aria-hidden="true"
              />
              Based in Coimbatore, Tamil Nadu. Working with clients across India and
              worldwide.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button to={CTA.primary.to} size="lg" variant="onDark">
                {CTA.primary.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to={CTA.secondary.to} size="lg" variant="onDarkOutline">
                {CTA.secondary.label}
              </Button>
            </motion.div>

            <motion.ul
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.8125rem] text-brand-100/65"
            >
              {[
                'MERN Stack development',
                'Works on every device',
                'Search friendly from the start',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    className="grid h-4 w-4 place-items-center rounded-full border border-brand-400/60 text-brand-200"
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

          {/* ---- Visual ---- */}
          <div className="lg:pl-6">
            <BrowserMockup reduceMotion={reduceMotion} />
          </div>
        </div>
      </Container>

      {/* Fade into the next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-canvas to-transparent"
        aria-hidden="true"
      />
    </section>
  )
}
