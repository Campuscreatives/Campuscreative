import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal.jsx'
import ServiceCard from '../shared/ServiceCard.jsx'
import { services } from '../../data/services.js'

export default function ServicesOverview() {
  return (
    <Section tone="white" padding="md" id="services">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title="Nine services, one standard of work."
          description="Every service below is delivered by the same person, to the same quality bar, with the same care over the details that visitors actually notice."
          action={
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-display text-[0.9375rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
            >
              All services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
          {services.map((service) => (
            <RevealItem key={service.slug}>
              <ServiceCard service={service} />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-12 text-center">
          <p className="text-[0.9375rem] text-ink-soft">
            Every engagement starts with a conversation — no obligation, no sales script.
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}
