import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal.jsx'
import ServiceIcon from '../shared/ServiceIcon.jsx'
import { WHY_US } from '../../data/whyUs.js'

export default function WhyUs() {
  return (
    <Section tone="white" padding="md" id="why-us">
      <Container>
        <SectionHeading
          eyebrow="Why choose us"
          title="Straight answers to the questions you actually have."
          description="No padded claims about agency size or years in business. Just the things that genuinely change how your website performs for you."
          align="center"
        />

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {WHY_US.map((item) => (
            <RevealItem key={item.title}>
              <div className="group h-full rounded-card border border-line bg-canvas p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-brand-700 shadow-soft transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                  <ServiceIcon name={item.icon} className="h-[1.35rem] w-[1.35rem]" />
                </span>
                <h3 className="mt-5 font-display text-[1.0625rem] font-bold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-10">
          <p className="text-center text-[0.9375rem] text-ink-soft">
            Every one of these is included as standard — not sold as an upgrade.
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}
