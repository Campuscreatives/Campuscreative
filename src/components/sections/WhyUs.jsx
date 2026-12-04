import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal.jsx'
import ServiceIcon from '../shared/ServiceIcon.jsx'
import { WHY_US } from '../../data/whyUs.js'

/**
 * Why choose us.
 *
 * A bento rather than a plain grid: the first reason is the big one, and the
 * other five sit around it. The featured card is dark so the section has a
 * focal point instead of six identical boxes.
 */
export default function WhyUs() {
  const [featured, ...rest] = WHY_US
  const last = rest[rest.length - 1]

  return (
    <Section tone="white" padding="md" id="why-us">
      <Container>
        <SectionHeading
          eyebrow="Why choose us"
          title="Straight answers to the questions you actually have."
          description="No padded claims about agency size or years in business. Just the things that genuinely change how your website performs for you."
          align="center"
        />

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
          {/* The big one */}
          <RevealItem className="sm:col-span-2 lg:col-span-2 lg:row-span-2">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-brand-900 p-7 text-white transition-transform duration-300 hover:-translate-y-1 sm:p-9">
              {/* A light behind the card */}
              <span
                className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-brand-500/25 blur-3xl"
                aria-hidden="true"
              />

              <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-brand-200 transition-colors duration-300 group-hover:bg-white/15">
                <ServiceIcon name={featured.icon} className="h-6 w-6" />
              </span>

              <h3 className="relative mt-6 font-display text-2xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-[1.75rem]">
                {featured.title}
              </h3>
              <p className="relative mt-3 max-w-lg text-[1.0625rem] leading-relaxed text-brand-100/70">
                {featured.description}
              </p>

              <p className="relative mt-auto pt-10 font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-brand-300 uppercase">
                The difference you can see
              </p>
            </article>
          </RevealItem>

          {/* Four reasons, as a block beside it */}
          {rest.slice(0, 4).map((item) => (
            <RevealItem key={item.title}>
              <article className="group h-full rounded-card border border-line bg-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-lift sm:p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-brand-700 shadow-soft transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                  <ServiceIcon name={item.icon} className="h-[1.35rem] w-[1.35rem]" />
                </span>
                <h3 className="mt-5 font-display text-[1.0625rem] font-bold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </article>
            </RevealItem>
          ))}

          {/* The last one, as a strip across the bottom */}
          <RevealItem className="sm:col-span-2 lg:col-span-4">
            <article className="group flex h-full flex-col gap-5 rounded-card border border-line bg-canvas p-6 transition-all duration-300 hover:border-brand-200 hover:bg-white hover:shadow-lift sm:flex-row sm:items-center sm:p-7">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-brand-700 shadow-soft transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                <ServiceIcon name={last.icon} className="h-[1.35rem] w-[1.35rem]" />
              </span>
              <span className="min-w-0">
                <h3 className="font-display text-[1.0625rem] font-bold text-ink">{last.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {last.description}
                </p>
              </span>
            </article>
          </RevealItem>
        </RevealGroup>

        <Reveal delay={0.1} className="mt-10">
          <p className="text-center text-[0.9375rem] text-ink-soft">
            Every one of these is included as standard, not sold as an upgrade.
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}
