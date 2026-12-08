import { useParams, Link } from 'react-router-dom'
import { CircleExclamationPoint, ArrowRight, Check, Clock, Target } from 'lucide-react'
import PageHero from '../components/layout/PageHero.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal, { RevealGroup, RevealItem } from '../components/ui/Reveal.jsx'
import Button from '../components/ui/Button.jsx'
import FaqAccordion from '../components/shared/FaqAccordion.jsx'
import ServiceIcon from '../components/shared/ServiceIcon.jsx'
import ServiceVisual from '../components/visual/ServiceVisual.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import NotFound from './NotFound.jsx'
import { getServiceBySlug, services } from '../data/services.js'
import { useSeo } from '../hooks/useSeo.js'
import { breadcrumbSchema, faqSchema, serviceSchema } from '../config/seo.js'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  useSeo({
    title: service ? service.title : 'Service not found',
    description: service
      ? service.metaDescription
      : 'The service you were looking for could not be found on CampusCreatives.',
    canonical: service ? `/services/${service.slug}` : '/services',
    noindex: !service,
    jsonLd: service
      ? [
          serviceSchema(service),
          faqSchema(service.faqs),
          breadcrumbSchema([
            { label: 'Home', to: '/' },
            { label: 'Services', to: '/services' },
            { label: service.title, to: `/services/${service.slug}` },
          ]),
        ]
      : [],
  })

  if (!service) return <NotFound />

  const others = services.filter((item) => item.slug !== service.slug).slice(0, 4)

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: service.title, to: `/services/${service.slug}` },
  ]

  return (
    <PageTransition>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        description={service.tagline}
        breadcrumbs={breadcrumbs}
        aside={
          <ServiceVisual
            key={service.slug}
            service={service}
            active
            tone="dark"
            className="h-72 w-full"
          />
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button to="/contact" size="lg" variant="onDark">
            Request a quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/portfolio" size="lg" variant="onDarkOutline">
            See our work
          </Button>
        </div>
      </PageHero>

      {/* ---- Overview ---- */}
      <Section tone="white" padding="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Overview" title={`What ${service.shortTitle.replace(/[A-Z][a-z]+/g, (word) => word.toLowerCase())} means for your business.`} />

              <Reveal className="mt-7 space-y-4">
                {service.overview.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="text-[1.0625rem] leading-relaxed text-ink-soft">
                    {paragraph}
                  </p>
                ))}
              </Reveal>

              <Reveal delay={0.08} className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-3 text-[0.875rem] text-ink-soft">
                  <Clock className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  {service.timeline}
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-3 text-[0.875rem] text-ink-soft">
                  <Target className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  {service.deliverables.length} deliverables included
                </span>
              </Reveal>
            </div>

            {/* Problems solved */}
            <div className="lg:col-span-5">
              <Reveal delay={0.06}>
                <div className="rounded-card border border-line bg-canvas p-7">
                  <h2 className="font-display text-[1.0625rem] font-bold text-ink">
                    Problems it solves
                  </h2>
                  <ul className="mt-5 space-y-4">
                    {service.problems.map((problem) => (
                      <li key={problem.title} className="flex gap-3">
                        <CircleExclamationPoint
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-500"
                          aria-hidden="true"
                        />
                        <span>
                          <span className="block font-display text-[0.9375rem] font-semibold text-ink">
                            {problem.title}
                          </span>
                          <span className="mt-1 block text-[0.875rem] leading-relaxed text-ink-soft">
                            {problem.description}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---- Features & deliverables ---- */}
      <Section tone="canvas" padding="md">
        <Container>
          <SectionHeading
            eyebrow="Features & deliverables"
            title="What is included in this service."
            description="Everything below is part of the service as standard. Anything outside this list is discussed and agreed before work starts."
          />

          <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.05}>
            {service.features.map((feature) => (
              <RevealItem key={feature.title}>
                <div className="group h-full rounded-card border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                    <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[0.9375rem] leading-snug font-bold text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-soft">
                    {feature.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1} className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-card border border-line bg-white p-7">
              <h3 className="font-display text-[1.0625rem] font-bold text-ink">
                Deliverables you receive
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.875rem] text-ink-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card border border-line bg-white p-7">
              <h3 className="font-display text-[1.0625rem] font-bold text-ink">
                Technology approach
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg bg-canvas px-3 py-1.5 font-display text-[0.8125rem] font-medium text-ink-soft"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.875rem] leading-relaxed text-ink-soft">
                {service.techNote ||
                  'We reach for these because they make the finished work quick to load, quick to change and easy for you to keep. You get the source code for everything we build, with no proprietary builder, no per page licence fees and no dependency on us to make a change later.'}
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* ---- Customisation ---- */}
      {service.customisation?.length ? (
        <Section tone="white" padding="md">
          <Container>
            <SectionHeading
              eyebrow="Customisation"
              title="What we can change to suit you."
              description="Nothing here is fixed. These are the parts of the work we normally adapt, and the parts that end up being different on every project."
            />

            <RevealGroup
              className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              stagger={0.05}
            >
              {service.customisation.map((item) => (
                <RevealItem key={item.title}>
                  <div className="h-full rounded-card border border-line bg-canvas p-6 transition-colors duration-300 hover:border-brand-200 hover:bg-brand-50">
                    <h3 className="font-display text-[0.9375rem] leading-snug font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-soft">
                      {item.description}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </Section>
      ) : null}

      {/* ---- Process ---- */}
      <Section tone="white" padding="md">
        <Container>
          <SectionHeading
            eyebrow="Development process"
            title="How this service is delivered."
            description="The same five-stage process for every project, so you always know what happens next."
          />

          <RevealGroup className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5" stagger={0.07}>
            {service.process.map((step) => (
              <RevealItem key={step.step}>
                <div className="flex h-full flex-col rounded-card border border-line bg-canvas p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-900 font-display text-[0.875rem] font-bold text-white">
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-display text-[0.9375rem] leading-snug font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-soft">
                    {step.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* ---- FAQ ---- */}
      <Section tone="canvas" padding="md">
        <Container size="prose">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title={`Questions about ${service.shortTitle.toLowerCase()}.`}
          />

          <Reveal className="mt-10">
            <FaqAccordion items={service.faqs} defaultOpen={0} />
          </Reveal>
        </Container>
      </Section>

      {/* ---- Other services ---- */}
      <Section tone="white" padding="sm">
        <Container>
          <SectionHeading eyebrow="Also available" title="Other services we offer." />

          <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
            {others.map((item) => (
              <RevealItem key={item.slug}>
                <Link
                  to={`/services/${item.slug}`}
                  className="group flex h-full flex-col rounded-card border border-line bg-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-lift"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-brand-700 shadow-soft transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                    <ServiceIcon name={item.icon} className="h-[1.15rem] w-[1.15rem]" />
                  </span>
                  <span className="mt-4 font-display text-[0.9375rem] leading-snug font-bold text-ink">
                    {item.title}
                  </span>
                  <span className="mt-2 flex-1 text-[0.875rem] leading-relaxed text-ink-soft">
                    {item.tagline}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-display text-[0.8125rem] font-semibold text-brand-700">
                    Learn more
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CTABand
        title={`Ready to start with ${service.shortTitle.toLowerCase()}?`}
        description="Send us a few details about your project and we will come back with a clear scope, a realistic timeline and a fixed price."
        primaryLabel="Request a quote"
      />
    </PageTransition>
  )
}
