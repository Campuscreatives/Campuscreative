import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'
import ServiceIcon from '../shared/ServiceIcon.jsx'
import { PROCESS_STEPS, TESTING_CHECKLIST } from '../../data/process.js'

/**
 * How we work.
 *
 * A timeline you can move through. The rail runs across the page with a node
 * for each stage, and the line fills in as you move between them. The stage
 * you are on is written out underneath.
 *
 * The rail is horizontal on a wide screen and vertical on a phone, so the
 * line always connects the steps in the order they happen.
 */
export default function Process() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const step = PROCESS_STEPS[active]

  return (
    <Section tone="canvas" padding="md" id="process">
      <Container>
        <div className="max-w-2xl">
          <p className="eyebrow">How we work</p>
          <h2 className="mt-4 font-display text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-ink sm:text-[2.75rem]">
            Six stages, and you know which one we are in.
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-soft">
            No black boxes and no surprises at the end. Pick a stage to see what happens in it
            and what you are handed at the end of it.
          </p>
        </div>

        {/* ---- The rail, horizontal ---- */}
        <div className="mt-14 hidden md:block">
          <ol className="flex items-center">
            {PROCESS_STEPS.map((item, index) => (
              <li key={item.key} className="flex flex-1 items-center last:flex-none">
                <StageNode
                  step={item}
                  index={index}
                  active={index === active}
                  onSelect={() => setActive(index)}
                />
                {index < PROCESS_STEPS.length - 1 ? (
                  <Segment filled={index < active} />
                ) : null}
              </li>
            ))}
          </ol>
        </div>

        {/* ---- The rail, vertical ---- */}
        <ol className="mt-12 md:hidden">
          {PROCESS_STEPS.map((item, index) => (
            <li key={item.key} className="flex gap-4">
              <div className="flex flex-col items-center">
                <StageNode
                  step={item}
                  index={index}
                  active={index === active}
                  onSelect={() => setActive(index)}
                />
                {index < PROCESS_STEPS.length - 1 ? (
                  <span
                    className={`my-1 h-10 w-px ${index < active ? 'bg-brand-500' : 'bg-line'}`}
                    aria-hidden="true"
                  />
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setActive(index)}
                className="pb-8 text-left"
                aria-current={index === active ? 'step' : undefined}
              >
                <span className="block font-display text-[0.9375rem] font-bold text-ink">
                  {item.title}
                </span>
                <span className="mt-1 block text-[0.875rem] leading-relaxed text-ink-soft">
                  {item.heading}
                </span>
              </button>
            </li>
          ))}
        </ol>

        {/* ---- The stage in full ---- */}
        <div className="mt-10 md:mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.key}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-8 rounded-panel border border-line bg-white p-7 shadow-soft sm:p-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-900 text-white">
                    <ServiceIcon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-ink-faint uppercase">
                    Stage {String(step.step).padStart(2, '0')} · {step.title}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl leading-tight font-extrabold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                  {step.heading}
                </h3>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-soft">
                  {step.description}
                </p>
              </div>

              <div className="rounded-card bg-brand-50 p-6">
                <p className="font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-brand-700 uppercase">
                  {step.output}
                </p>
                <ul className="mt-4 space-y-3">
                  {step.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] text-ink-soft">
                      <span
                        className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800"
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
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ---- The quality check ---- */}
        <Reveal delay={0.12} className="mt-12">
          <div className="rounded-card border border-line bg-white p-7 sm:p-8">
            <h3 className="font-display text-[1.0625rem] font-bold text-ink">
              What the quality check covers
            </h3>
            <p className="mt-2 text-[0.9375rem] text-ink-soft">
              Before anything goes live, every build goes through this list.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {TESTING_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] text-ink-soft">
                  <span
                    className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800"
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
            </ul>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

/** One node on the rail. A button, so the timeline works from a keyboard. */
function StageNode({ step, index, active, onSelect }) {
  const reduceMotion = useReducedMotion()

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={active ? 'step' : undefined}
      className="group relative shrink-0"
    >
      <span
        className={`grid h-12 w-12 place-items-center rounded-full border text-[0.8125rem] font-display font-bold transition-all duration-300 ${
          active
            ? 'border-brand-600 bg-brand-900 text-white shadow-[0_0_0_6px_rgb(36_91_145/0.12)]'
            : 'border-line bg-white text-ink-faint group-hover:border-brand-300 group-hover:text-brand-700'
        }`}
      >
        {String(step.step).padStart(2, '0')}
      </span>

      <span
        className={`mt-3 hidden text-center font-display text-[0.8125rem] font-semibold transition-colors md:block ${
          active ? 'text-ink' : 'text-ink-faint group-hover:text-brand-700'
        }`}
      >
        {step.title}
      </span>

      {/* A ring that pulses on the stage in view */}
      {active ? (
        <motion.span
          className="pointer-events-none absolute inset-0 rounded-full border border-brand-400/60"
          initial={reduceMotion ? false : { opacity: 0.55, scale: 1 }}
          animate={{ opacity: 0, scale: 1.35 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          aria-hidden="true"
        />
      ) : null}
    </button>
  )
}

/** One section of the line between two nodes. */
function Segment({ filled }) {
  return (
    <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-line">
      <motion.span
        className="absolute inset-0 origin-left rounded-full bg-brand-500"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: filled ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </span>
  )
}
