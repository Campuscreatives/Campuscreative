import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'
import ServiceIcon from '../shared/ServiceIcon.jsx'
import { PROCESS_STEPS, TESTING_CHECKLIST } from '../../data/process.js'

/**
 * How we work.
 *
 * A journey across a floor seen in perspective: one raised platform per stage,
 * joined by a track that fills as you advance. Scrolling walks through the
 * stages until the reader picks one, after which the choice is theirs. The
 * stage you are on is written out underneath.
 *
 * The rail is horizontal on a wide screen and vertical on a phone, so the
 * line always connects the steps in the order they happen.
 */
export default function Process() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const step = PROCESS_STEPS[active]

  const journeyRef = useRef(null)
  const picked = useRef(false)
  const { scrollYProgress } = useScroll({ target: journeyRef, offset: ['start 80%', 'start 12%'] })

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    // Desktop only: on a phone the panel changing under a thumb is a nuisance.
    if (picked.current || reduceMotion || window.innerWidth < 768) return
    setActive(Math.min(PROCESS_STEPS.length - 1, Math.floor(value * PROCESS_STEPS.length)))
  })

  const select = (index) => {
    picked.current = true
    setActive(index)
  }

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

        {/* ---- The journey, in perspective ---- */}
        <div ref={journeyRef} className="mt-10 hidden md:block" style={{ perspective: 1100 }}>
          <ol
            className="flex items-center rounded-panel border border-line bg-linear-to-b from-white to-brand-100/50 px-8 py-14"
            style={{ transform: 'rotateX(34deg)', transformStyle: 'preserve-3d' }}
          >
            {PROCESS_STEPS.map((item, index) => (
              <li
                key={item.key}
                className="flex flex-1 items-center last:flex-none"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Platform
                  step={item}
                  active={index === active}
                  done={index < active}
                  onSelect={() => select(index)}
                />
                {index < PROCESS_STEPS.length - 1 ? <Segment filled={index < active} /> : null}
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
                  onSelect={() => select(index)}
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
                onClick={() => select(index)}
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

/**
 * One stage as a raised platform. It stands up out of the tilted floor, and
 * the one you are on stands higher. A button, so it works from a keyboard.
 */
function Platform({ step, active, done, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={active ? 'step' : undefined}
      className="group relative shrink-0"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <span
        className={`grid h-16 w-16 place-items-center rounded-2xl border font-display text-[0.9375rem] font-bold transition-all duration-500 lg:h-20 lg:w-20 ${
          active
            ? '-translate-y-4 border-brand-700 bg-brand-900 text-white shadow-[0_14px_0_#245b91,0_30px_30px_rgb(16_44_80/0.35)]'
            : done
              ? 'border-brand-300 bg-brand-100 text-brand-900 shadow-[0_8px_0_#93c4e8,0_18px_20px_rgb(16_44_80/0.18)]'
              : 'border-line bg-white text-ink-faint shadow-[0_8px_0_#cbd8e8,0_18px_20px_rgb(16_44_80/0.14)] group-hover:-translate-y-1.5'
        }`}
      >
        {String(step.step).padStart(2, '0')}
      </span>
      <span
        className={`absolute top-full left-1/2 mt-6 -translate-x-1/2 font-display text-[0.875rem] font-semibold whitespace-nowrap ${
          active ? 'text-ink' : 'text-ink-faint'
        }`}
      >
        {step.title}
      </span>
    </button>
  )
}

/** One node on the vertical rail used on phones. */
function StageNode({ step, active, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={active ? 'step' : undefined}
      aria-label={step.title}
      className="shrink-0"
    >
      <span
        className={`grid h-12 w-12 place-items-center rounded-xl border font-display text-[0.8125rem] font-bold transition-all duration-300 ${
          active
            ? 'border-brand-700 bg-brand-900 text-white shadow-[0_5px_0_#245b91]'
            : 'border-line bg-white text-ink-faint shadow-[0_5px_0_#cbd8e8]'
        }`}
      >
        {String(step.step).padStart(2, '0')}
      </span>
    </button>
  )
}

/** One section of the line between two nodes. */
function Segment({ filled }) {
  return (
    <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-line">
      <motion.span
        className="absolute inset-0 origin-left rounded-full bg-brand-500"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: filled ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </span>
  )
}
