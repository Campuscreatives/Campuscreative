import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal.jsx'
import ServiceIcon from '../shared/ServiceIcon.jsx'
import { PROCESS_STEPS, TESTING_CHECKLIST } from '../../data/process.js'

export default function Process() {
  return (
    <Section tone="canvas" padding="md" id="process">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title="A process you can follow."
          description="Five stages, and you know which one we are in at every point. No black boxes, no surprises at the end."
        />

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-5" stagger={0.08}>
          {PROCESS_STEPS.map((step) => (
            <RevealItem key={step.step} className="relative">
              <div className="group flex h-full flex-col rounded-card border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                    <ServiceIcon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-3xl font-extrabold text-brand-100 transition-colors duration-300 group-hover:text-brand-200">
                    {String(step.step).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[1rem] leading-snug font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.875rem] leading-relaxed text-ink-soft">
                  {step.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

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
