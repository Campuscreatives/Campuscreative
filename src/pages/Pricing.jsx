import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock3, FileText, IndianRupee, Layers, LifeBuoy, MessageSquare, PencilRuler } from 'lucide-react'
import PageHero from '../components/layout/PageHero.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal, { RevealGroup, RevealItem } from '../components/ui/Reveal.jsx'
import Button from '../components/ui/Button.jsx'
import FaqAccordion from '../components/shared/FaqAccordion.jsx'
import ServiceIcon from '../components/shared/ServiceIcon.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import { services } from '../data/services.js'
import { generalFaqs } from '../data/faq.js'
import { useSeo } from '../hooks/useSeo.js'
import { breadcrumbSchema, faqSchema } from '../config/seo.js'

const COST_FACTORS = [
  {
    icon: Layers,
    title: 'Scope and complexity',
    description:
      'The number of pages, the features involved and how much custom behaviour is required. A five-page brochure site and a booking system with accounts are very different pieces of work.',
  },
  {
    icon: PencilRuler,
    title: 'Design effort',
    description:
      'Whether we are creating a distinctive visual direction from scratch or working within an existing brand and design system.',
  },
  {
    icon: FileText,
    title: 'Content preparation',
    description:
      'Writing, editing and structuring copy takes real time. If you would rather provide finished content, that changes the quote, in your favour.',
  },
  {
    icon: Clock3,
    title: 'Deadlines',
    description:
      'A standard timeline is the most efficient way to work, and it is what we quote by default. Compressed deadlines are possible and are priced accordingly.',
  },
  {
    icon: MessageSquare,
    title: 'Integrations',
    description:
      'Payment gateways, CRMs, booking platforms, email services, analytics and anything else that has to talk to the site.',
  },
  {
    icon: LifeBuoy,
    title: 'Ongoing support',
    description:
      'A one-off build and a monthly arrangement are different products. If you want ongoing changes, monitoring and updates, that is quoted separately and clearly.',
  },
]

const INCLUDED = [
  'Responsive design for mobile, tablet and desktop',
  'A clean, documented React codebase you own',
  'SEO foundations: metadata, structured data, sitemap',
  'Contact form with validation and spam protection',
  'Performance optimisation and lazy-loaded assets',
  'Accessibility basics: keyboard navigation and focus states',
  'Deployment to your hosting or a platform we set up',
  'A handover walkthrough and documentation',
]

const QUOTE_STEPS = [
  {
    step: 1,
    title: 'You tell us what you need',
    description:
      'A short form or a message. What the site is for, what it needs to do, and anything you already know about scope or timeline.',
  },
  {
    step: 2,
    title: 'We talk it through',
    description:
      'Usually within one working day. We ask about your business and your customers, and tell you if what you have in mind is the right approach.',
  },
  {
    step: 3,
    title: 'You get a written quote',
    description:
      'Scope, deliverables, timeline and a fixed price, in writing. No obligation and no expiry games. The quote stays valid as long as it is accurate.',
  },
  {
    step: 4,
    title: 'We build and keep you posted',
    description:
      'Once you approve, work starts. You get progress updates, a preview to review before launch, and the finished site with everything handed over.',
  },
]

export default function Pricing() {
  useSeo({
    title: 'Pricing & Quotation',
    description:
      'CampusCreatives quotes every project individually. See what affects the cost of a website, what is included in every quote, and how our four-step quoting process works.',
    canonical: '/pricing',
    jsonLd: [
      breadcrumbSchema([
        { label: 'Home', to: '/' },
        { label: 'Pricing', to: '/pricing' },
      ]),
      faqSchema(generalFaqs.slice(0, 5)),
    ],
  })

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Pricing', to: '/pricing' },
  ]

  return (
    <PageTransition>
      <PageHero
        eyebrow="Pricing & quotation"
        title="Every project is quoted individually."
        description="We do not publish price lists, because a price list cannot know what your website actually needs to do. What we do instead is give you a clear, fixed quote in writing, before any work begins."
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button to="/contact" size="lg" variant="onDark">
            Request a quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/services" size="lg" variant="onDarkOutline">
            Browse services
          </Button>
        </div>
      </PageHero>

      {/* ---- How pricing works ---- */}
      <Section tone="white" padding="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="How we price"
                title="Why there is no price list here."
              />
              <Reveal className="mt-7 space-y-4">
                <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                  Two businesses asking for &ldquo;a five-page website&rdquo; can end up with
                  completely different projects. One might need a simple brochure with a
                  contact form; the other might need a members&rsquo; area, a booking flow and
                  a connection to an accounting system. Publishing a single number for both
                  would be dishonest, to you and to us.
                </p>
                <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                  So we quote per project. The process is straightforward: you tell us what you
                  need, we ask a few questions, and you get a written quote covering scope,
                  deliverables, timeline and price. That price is fixed. If the scope changes
                  because you change your mind, we re-quote openly. We do not quietly add cost
                  at the end.
                </p>
                <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                  What you will not get from us is a number that looks precise but means
                  nothing. A quote should tell you exactly what you are paying for.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <div className="rounded-card border border-brand-100 bg-brand-50 p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-brand-700 shadow-soft">
                    <IndianRupee className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-[1.0625rem] font-bold text-brand-900">
                    A rough guide, if it helps
                  </h2>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-brand-900/80">
                    Every project falls into one of these bands. They are indicative only.
                    Your quote may sit lower or higher depending on the factors below.
                  </p>
                  <ul className="mt-5 space-y-3 text-[0.9375rem] text-brand-900/85">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                      Landing page: a single focused page with one action
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                      Business website: a multi-page site with an enquiry flow
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                      E-commerce store: catalogue, cart and checkout
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                      CRM or HRM system: records, workflows and dashboards
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                      Custom application: accounts, integrations and data
                    </li>
                  </ul>
                  <p className="mt-5 text-[0.8125rem] text-brand-900/65">
                    Exact figures are confirmed in your written quote.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---- Cost factors ---- */}
      <Section tone="canvas" padding="md">
        <Container>
          <SectionHeading
            eyebrow="What affects the cost"
            title="Six things that change the number."
            description="This is the honest list. Knowing which of these apply to you is usually enough to work out whether we are in the right range."
          />

          <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {COST_FACTORS.map((factor) => (
              <RevealItem key={factor.title}>
                <div className="group h-full rounded-card border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                    <factor.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[1rem] font-bold text-ink">{factor.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {factor.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* ---- Included + services ---- */}
      <Section tone="white" padding="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Always included"
                title="What every quote covers."
                description="These are never optional extras. They are part of how we build, whatever the project."
              />
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {INCLUDED.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-line bg-canvas px-4 py-3.5 text-[0.9375rem] text-ink-soft"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---- Services list ---- */}
      <Section tone="canvas" padding="md">
        <Container>
          <SectionHeading
            eyebrow="What we quote for"
            title="Services available for quotation."
            action={
              <Link
                to="/services"
                className="inline-flex items-center gap-2 font-display text-[0.9375rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
              >
                Full details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <RevealGroup className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stagger={0.04}>
            {services.map((service) => (
              <RevealItem key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex h-full items-start gap-3.5 rounded-card border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                    <ServiceIcon name={service.icon} className="h-[1.15rem] w-[1.15rem]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.9375rem] leading-snug font-bold text-ink">
                      {service.title}
                    </span>
                    <span className="mt-1.5 block text-[0.8125rem] leading-relaxed text-ink-soft">
                      {service.tagline}
                    </span>
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* ---- Quote process ---- */}
      <Section tone="white" padding="md">
        <Container>
          <SectionHeading
            eyebrow="The quoting process"
            title="Four steps from enquiry to written quote."
          />

          <RevealGroup className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {QUOTE_STEPS.map((item) => (
              <RevealItem key={item.step}>
                <div className="flex h-full flex-col rounded-card border border-line bg-canvas p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-900 font-display text-[0.875rem] font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-[1rem] leading-snug font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {item.description}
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
          <SectionHeading eyebrow="Common questions" title="About cost and quotes." />
          <Reveal className="mt-10">
            <FaqAccordion items={generalFaqs.slice(0, 5)} defaultOpen={0} />
          </Reveal>
        </Container>
      </Section>

      <CTABand
        title="Ready for a quote?"
        description="Send us the details and we will come back with a fixed price and a realistic timeline, usually within one working day and with no obligation on you."
        primaryLabel="Request a quote"
        primaryTo="/contact"
      />
    </PageTransition>
  )
}
