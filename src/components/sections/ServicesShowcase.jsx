import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, AnimatePresence } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container.jsx'
import Section from '../ui/Section.jsx'
import { BrowserWindow, Laptop, Phone } from '../visual/DeviceFrame.jsx'
import {
  LiveSiteScreen,
  CommerceScreen,
  AnalyticsScreen,
  SystemScreen,
  AutomationScreen,
  DesignScreen,
  BrandScreen,
} from '../visual/Screens.jsx'
import { services } from '../../data/services.js'

// The live product previews are code-split. They are only needed once a
// visitor reaches for one of the software products, and they carry the whole
// demo application with them.
const CrmAppPreview = lazy(() => import('../visual/previews/CrmAppPreview.jsx'))
const HrmAppPreview = lazy(() => import('../visual/previews/HrmAppPreview.jsx'))
const ApiAppPreview = lazy(() => import('../visual/previews/ApiAppPreview.jsx'))

/**
 * Which screen belongs to which service.
 *
 * The storefront screen shows a real live site we built. The software
 * products show the real applications, running, at `/demo/...`. The rest are
 * drawn interfaces, and each one carries a visible tag saying so.
 */
const SCREENS = {
  'website-development': {
    node: <LiveSiteScreen src="/projects/subwikhas-hub/homepage.webp" alt="A website we built" />,
    frame: 'browser',
    url: 'subwikha.campuscreatives.in',
    real: true,
  },
  'ecommerce-development': { node: <CommerceScreen />, frame: 'phone', real: false },
  'ui-ux-design': { node: <DesignScreen />, frame: 'browser', url: 'design.fig', real: false },
  'mern-stack-development': {
    node: <ApiAppPreview />,
    frame: 'browser',
    url: 'campuscreatives.in/demo/api',
    to: '/demo/api',
    label: 'API explorer',
  },
  'crm-development': {
    node: <CrmAppPreview />,
    frame: 'browser',
    url: 'campuscreatives.in/demo/crm',
    to: '/demo/crm',
    label: 'CRM',
  },
  'hrm-development': {
    node: <HrmAppPreview />,
    frame: 'browser',
    url: 'campuscreatives.in/demo/hrm',
    to: '/demo/hrm',
    label: 'HRM',
  },
  'custom-software-development': { node: <SystemScreen />, frame: 'browser', url: 'campuscreatives.in/system', real: false },
  'ai-integration-automation': { node: <AutomationScreen />, frame: 'browser', url: 'campuscreatives.in/automation', real: false },
  'digital-branding': { node: <BrandScreen />, frame: 'browser', url: 'brand/campuscreatives', real: false },
  'digital-solutions': { node: <AnalyticsScreen />, frame: 'browser', url: 'campuscreatives.in/insights', real: false },
}

/**
 * The services, shown as a set of real interfaces rather than a grid of
 * cards.
 *
 * On a wide screen the list sits beside the preview, and the preview
 * changes as you move through the list. On a phone the preview sits above
 * the list, because there is no room for two columns and the preview is what
 * tells you what the service actually is.
 */
/**
 * The placeholder shown while a live preview is being fetched.
 *
 * It is shaped like the laptop it replaces, so the layout does not jump.
 */
function PreviewLoading() {
  return (
    <div className="overflow-hidden rounded-[14px] bg-[#1b2230] p-[3%]">
      <div className="aspect-[4/3] animate-pulse rounded-[8px] bg-white/10" />
    </div>
  )
}

export default function ServicesShowcase() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)

  const service = services[active]
  const screen = SCREENS[service.slug] ?? SCREENS['website-development']

  return (
    <Section tone="canvas" padding="md" id="services">
      <Container>
        <div className="max-w-2xl">
          <p className="eyebrow">What we build</p>
          <h2 className="mt-4 font-display text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-ink sm:text-[2.75rem]">
            Ten ways we can help, each one built to be used rather than admired.
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-soft">
            Pick a service to see what it looks like in practice. Some of these are live: a site we
            built, or one of the software products running with sample data. The rest are
            interfaces drawn to show you the shape of the work.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          {/* ---- The preview ---- */}
          <div className="lg:order-2 lg:sticky lg:top-28 lg:self-start">
            <div className="relative">
              {/* Key light behind the hardware */}
              <div
                className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-brand-200/50 blur-[90px]"
                aria-hidden="true"
              />

              <Suspense fallback={<PreviewLoading />}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={service.slug}
                    initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -14, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {screen.frame === 'phone' ? (
                      <div className="mx-auto w-[46%] max-w-[220px]">
                        <Phone>{screen.node}</Phone>
                      </div>
                    ) : screen.to ? (
                      <Link
                        to={screen.to}
                        className="group block rounded-xl transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1"
                      >
                        <Laptop>
                          <BrowserWindow url={screen.url}>{screen.node}</BrowserWindow>
                        </Laptop>
                      </Link>
                    ) : (
                      <Laptop>
                        <BrowserWindow url={screen.url}>{screen.node}</BrowserWindow>
                      </Laptop>
                    )}
                  </motion.div>
                </AnimatePresence>
              </Suspense>

              {/* The ribbon on the software products, so a visitor knows the
                  window on screen is the real application. */}
              {screen.to ? (
                <span className="absolute -top-3 right-2 z-10 inline-flex items-center gap-1.5 rounded-full bg-brand-900 px-3 py-1 font-display text-[0.625rem] font-bold tracking-[0.12em] text-white uppercase shadow-lift sm:right-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden="true" />
                  Live demo
                </span>
              ) : null}

              <p className="mt-5 text-center text-[0.8125rem] leading-relaxed text-ink-faint">
                {screen.real ? (
                  'A live site built by CampusCreatives.'
                ) : screen.to ? (
                  <>
                    The {screen.label} demo, running with sample data.{' '}
                    <Link
                      to={screen.to}
                      className="font-display font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
                    >
                      Open it
                    </Link>
                    .
                  </>
                ) : (
                  'An interface concept, drawn to show what we build.'
                )}
              </p>
            </div>
          </div>

          {/* ---- The list ---- */}
          <div className="lg:order-1">
            <ul className="divide-y divide-line border-y border-line">
              {services.map((item, index) => {
                const isActive = index === active

                return (
                  <li key={item.slug}>
                    <div
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      className="group flex items-start gap-4 py-6"
                    >
                      <span
                        className={
                          isActive
                            ? 'mt-1.5 font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-brand-600'
                            : 'mt-1.5 font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-ink-faint transition-colors group-hover:text-brand-500'
                        }
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="min-w-0 flex-1">
                        <Link
                          to={`/services/${item.slug}`}
                          onFocus={() => setActive(index)}
                          className={
                            isActive
                              ? 'block font-display text-[1.25rem] leading-snug font-bold text-ink'
                              : 'block font-display text-[1.25rem] leading-snug font-semibold text-ink-soft transition-colors group-hover:text-ink'
                          }
                        >
                          {item.title}
                        </Link>

                        <span
                          className={
                            isActive
                              ? 'mt-2 block text-[0.9375rem] leading-relaxed text-ink-soft'
                              : 'mt-2 hidden text-[0.9375rem] leading-relaxed text-ink-faint sm:block'
                          }
                        >
                          {item.tagline}
                        </span>
                      </span>

                      <Link
                        to={`/services/${item.slug}`}
                        className="mt-1.5 inline-flex shrink-0 items-center gap-1.5 font-display text-[0.8125rem] font-semibold text-brand-700 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                      >
                        Details
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </li>
                )
              })}
            </ul>

            <p className="mt-8 text-[0.9375rem] leading-relaxed text-ink-soft">
              Not sure which one you need?{' '}
              <Link
                to="/contact"
                className="font-display font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
              >
                Describe the problem
              </Link>{' '}
              and we will tell you which of these fits, including when the answer is the smaller
              and cheaper one.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
