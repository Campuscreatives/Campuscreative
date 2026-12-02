import { Quote, Star } from 'lucide-react'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal.jsx'
import ServiceIcon from '../shared/ServiceIcon.jsx'
import { COMMITMENTS, COMMITMENT_INTRO } from '../../data/commitments.js'
import { hasTestimonials, testimonials } from '../../data/testimonials.js'

/**
 * Real testimonials — rendered only when genuine quotes have been added to
 * `src/data/testimonials.js`.
 */
function TestimonialsSection() {
  return (
    <Section tone="white" padding="md" id="testimonials">
      <Container>
        <SectionHeading
          eyebrow="Client feedback"
          title="What our clients say."
          description="Real words from real projects."
          align="center"
        />

        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {testimonials.map((item) => (
            <RevealItem key={`${item.name}-${item.quote.slice(0, 12)}`}>
              <figure className="flex h-full flex-col rounded-card border border-line bg-canvas p-7">
                <Quote className="h-7 w-7 text-brand-300" aria-hidden="true" />

                {item.rating ? (
                  <div className="mt-4 flex gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4 w-4 fill-brand-500 text-brand-500"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                ) : null}

                <blockquote className="mt-4 flex-1 text-[1rem] leading-relaxed text-ink">
                  {item.quote}
                </blockquote>

                <figcaption className="mt-6 border-t border-line pt-4">
                  <span className="block font-display text-[0.9375rem] font-bold text-ink">
                    {item.name}
                  </span>
                  {item.role ? (
                    <span className="mt-0.5 block text-[0.8125rem] text-ink-soft">{item.role}</span>
                  ) : null}
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  )
}

/**
 * The default state: commitments we can be held to, standing in for
 * testimonials until genuine reviews exist.
 */
function CommitmentSection() {
  return (
    <Section tone="white" padding="md" id="commitments">
      <Container>
        <SectionHeading
          eyebrow="Our commitment"
          title="What we promise every client."
          description={COMMITMENT_INTRO}
          align="center"
        />

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {COMMITMENTS.map((item) => (
            <RevealItem key={item.title}>
              <div className="group h-full rounded-card border border-line bg-canvas p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-brand-700 shadow-soft transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                  <ServiceIcon name={item.icon} className="h-[1.35rem] w-[1.35rem]" />
                </span>
                <h3 className="mt-5 font-display text-[1.0625rem] leading-snug font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.12} className="mt-10">
          <p className="text-center text-[0.875rem] text-ink-faint">
            When genuine client reviews are available they will appear here, in place of this
            section.
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}

export default function Commitment() {
  return hasTestimonials() ? <TestimonialsSection /> : <CommitmentSection />
}
