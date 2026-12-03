import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, AnimatePresence } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container.jsx'
import Section from '../ui/Section.jsx'
import { BrowserWindow, Laptop, Phone } from '../visual/DeviceFrame.jsx'
import {
  LiveSiteScreen,
  CommerceScreen,
  CrmScreen,
  HrmScreen,
  AnalyticsScreen,
  CodeScreen,
  SystemScreen,
  AutomationScreen,
} from '../visual/Screens.jsx'
import { services } from '../../data/services.js'

/**
 * Which screen belongs to which service.
 *
 * The storefront screens show a real live site we built. The rest are drawn
 * interfaces, and each one carries a visible tag saying so.
 */
const SCREENS = {
  'website-development': {
    node: <LiveSiteScreen src="/projects/subwikhas-hub/homepage.webp" alt="A website we built" />,
    frame: 'browser',
    url: 'subwikha.campuscreatives.in',
    real: true,
  },
  'ecommerce-development': { node: <CommerceScreen />, frame: 'phone', real: false },
  'mern-stack-development': { node: <CodeScreen />, frame: 'browser', url: 'api/contact.js', real: false },
  'crm-development': { node: <CrmScreen />, frame: 'browser', url: 'campuscreatives.in/crm', real: false },
  'hrm-development': { node: <HrmScreen />, frame: 'browser', url: 'campuscreatives.in/people', real: false },
  'custom-software-development': { node: <SystemScreen />, frame: 'browser', url: 'campuscreatives.in/system', real: false },
  'ai-integration-automation': { node: <AutomationScreen />, frame: 'browser', url: 'campuscreatives.in/automation', real: false },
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
            Eight ways we can help, each one built to be used rather than admired.
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-soft">
            Pick a service to see what it looks like in practice. The screens below are either a
            live site we built, or an interface drawn to show you the shape of the work.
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
                  ) : (
                    <Laptop>
                      <BrowserWindow url={screen.url}>{screen.node}</BrowserWindow>
                    </Laptop>
                  )}
                </motion.div>
              </AnimatePresence>

              <p className="mt-5 text-center text-[0.8125rem] text-ink-faint">
                {screen.real
                  ? 'A live site built by CampusCreatives.'
                  : 'An interface concept, drawn to show what we build.'}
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
