import { ArrowRight, Handshake, Layers, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'

const PILLARS = [
  {
    value: '1 year',
    label: 'Hands-on MERN Stack development experience',
    icon: Layers,
  },
  {
    value: '9',
    label: 'Services covering design, build and launch',
    icon: Handshake,
  },
  {
    value: 'Hemalekha',
    label: 'Founder, and the developer on your project',
    icon: UserRound,
  },
  {
    value: 'Coimbatore',
    label: 'Based in Tamil Nadu, working with clients across India',
    icon: ArrowRight,
  },
]

export default function Intro() {
  return (
    <Section tone="canvas" padding="md" id="about-intro">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Welcome to CampusCreatives"
              title="A focused studio with a practical approach to building websites."
              description="Founded by Hemalekha, a MERN Stack developer based in Coimbatore, CampusCreatives focuses on building modern and practical digital experiences using contemporary web technologies."
            />

            <Reveal delay={0.08} className="mt-7 space-y-4">
              <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                That belief shapes everything about how we work. You speak directly to the
                person designing and building your website — no account managers, no
                hand-offs, and nobody relaying your requirements through a chain of people
                who have never met you.
              </p>
              <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                We build on the MERN Stack — MongoDB, Express, React and Node — because it
                produces sites that are fast, modern and straightforward to extend. And we
                start every project from your business: what you sell, who you sell it to,
                and what you want the website to make happen.
              </p>
              <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                What we have not yet built is a long list of completed projects — and we
                would rather show you honest work than a wall of claims. What we can show
                you is how carefully we build, how clearly we communicate, and a codebase
                that is genuinely yours at the end of it.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-display text-[0.9375rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
              >
                More about how we work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="surface-card divide-y divide-line overflow-hidden">
                {PILLARS.map((pillar) => (
                  <div key={pillar.label} className="flex items-center gap-5 p-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                      <pillar.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="font-display text-xl font-extrabold tracking-tight text-brand-900">
                        {pillar.value}
                      </span>
                      <span className="mt-0.5 text-[0.875rem] leading-snug text-ink-soft">
                        {pillar.label}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18} className="mt-6">
              <div className="rounded-card border border-brand-100 bg-brand-50 p-6">
                <p className="font-display text-[0.9375rem] leading-relaxed font-semibold text-brand-900">
                  Not sure what you need yet?
                </p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-brand-800/80">
                  Tell us about your business and we will tell you honestly which service
                  fits — even if the answer is the smaller one.
                </p>
                <Button to="/pricing" variant="secondary" size="sm" className="mt-5">
                  See how we quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  )
}
