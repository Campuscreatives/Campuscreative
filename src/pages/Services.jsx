import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import PageHero from '../components/layout/PageHero.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Button from '../components/ui/Button.jsx'
import FaqAccordion from '../components/shared/FaqAccordion.jsx'
import ServiceIcon from '../components/shared/ServiceIcon.jsx'
import ServiceBlockVisual from '../components/visual/ServiceBlockVisual.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import { services } from '../data/services.js'
import { generalFaqs } from '../data/faq.js'
import { useSeo } from '../hooks/useSeo.js'
import { breadcrumbSchema } from '../config/seo.js'

export default function Services() {
  useSeo({
    title: 'Services',
    description:
      'Websites, online stores, CRM and HRM systems, custom applications and SEO from CampusCreatives in Coimbatore, working with clients across India and worldwide.',
    canonical: '/services',
    jsonLd: [
      breadcrumbSchema([
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/services' },
      ]),
    ],
  })

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
  ]

  return (
    <PageTransition>
      <PageHero
        eyebrow="Our services"
        title="Everything you need to build a website that works."
        description="Ten service areas, each with a clear scope, an agreed price and a delivery process you can follow. Start with the one that matches where you are right now."
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button to="/contact" size="lg" variant="onDark">
            Get a quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/pricing" size="lg" variant="onDarkOutline">
            How pricing works
          </Button>
        </div>
      </PageHero>

      {/* ---- Service blocks ---- */}
      <Section tone="white" padding="md">
        <Container>
          <div className="space-y-6">
            {services.map((service, index) => {
              const isEven = index % 2 === 0

              return (
                <Reveal key={service.slug}>
                  <article
                    id={service.slug}
                    className="scroll-mt-28 overflow-hidden rounded-panel border border-line bg-canvas"
                  >
                    <div className="grid lg:grid-cols-12">
                      {/* Copy */}
                      <div
                        className={`p-7 sm:p-10 lg:col-span-7 ${
                          isEven ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-900 text-white">
                            <ServiceIcon name={service.icon} className="h-5 w-5" />
                          </span>
                          <span className="font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-ink-faint uppercase">
                            Service {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>

                        <h2 className="mt-6 font-display text-2xl leading-tight font-bold text-ink sm:text-3xl">
                          {service.title}
                        </h2>

                        <p className="mt-3 text-[1.0625rem] leading-relaxed font-medium text-brand-700">
                          {service.tagline}
                        </p>

                        <div className="mt-5 space-y-4">
                          {service.overview.slice(0, 2).map((paragraph) => (
                            <p key={paragraph.slice(0, 32)} className="leading-relaxed text-ink-soft">
                              {paragraph}
                            </p>
                          ))}
                        </div>

                        <div className="mt-7">
                          <Link
                            to={`/services/${service.slug}`}
                            className="inline-flex items-center gap-2 font-display text-[0.9375rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
                          >
                            See full service details
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>

                      {/* Deliverables */}
                      <div
                        className={`border-line bg-white p-7 sm:p-10 lg:col-span-5 ${
                          isEven ? 'lg:order-2 lg:border-l' : 'lg:order-1 lg:border-r'
                        } border-t lg:border-t-0`}
                      >
                        <ServiceBlockVisual service={service} />
                        <h3 className="font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-ink-faint uppercase">
                          What you get
                        </h3>
                        <ul className="mt-5 space-y-3">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] text-ink-soft">
                              <span
                                className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800"
                                aria-hidden="true"
                              >
                                <Check className="h-3 w-3" strokeWidth={3} />
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-7 border-t border-line pt-5">
                          <p className="font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-ink-faint uppercase">
                            Typical timeline
                          </p>
                          <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                            {service.timeline}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* ---- FAQ ---- */}
      <Section tone="canvas" padding="md">
        <Container size="prose">
          <SectionHeading
            eyebrow="Common questions"
            title="Before you get in touch."
            description="The things people ask us most often. If your question is not here, ask us directly and we will answer honestly."
          />

          <Reveal className="mt-10">
            <FaqAccordion items={generalFaqs} defaultOpen={0} />
          </Reveal>
        </Container>
      </Section>

      <CTABand
        title="Not sure which service you need?"
        description="Describe your business and what you want the website to achieve. We will tell you which service fits, including when the answer is the smaller and cheaper one."
        primaryLabel="Talk to us"
      />
    </PageTransition>
  )
}
