import { Link } from 'react-router-dom'
import { ArrowRight, Compass, HeartHandshake, Lightbulb, Repeat, Wrench } from 'lucide-react'
import PageHero from '../components/layout/PageHero.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal, { RevealGroup, RevealItem } from '../components/ui/Reveal.jsx'
import Button from '../components/ui/Button.jsx'
import ServiceIcon from '../components/shared/ServiceIcon.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import DepthType from '../components/visual/DepthType.jsx'
import Unfold from '../components/ui/Unfold.jsx'
import Tilt from '../components/ui/Tilt.jsx'
import TeamCard from '../components/shared/TeamCard.jsx'
import { services } from '../data/services.js'
import { TEAM } from '../data/team.js'
import { useSeo } from '../hooks/useSeo.js'
import { breadcrumbSchema } from '../config/seo.js'

const PRINCIPLES = [
  {
    icon: Compass,
    title: 'Start with the business',
    description:
      'Before design or code, we work out what you sell, who buys it and what you want the website to change. Everything after that is a consequence of that answer.',
  },
  {
    icon: Lightbulb,
    title: 'Clarity over decoration',
    description:
      'A visitor should understand what you do within seconds. If a design choice does not help them decide, we leave it out, however good it looks.',
  },
  {
    icon: Wrench,
    title: 'Built to be maintained',
    description:
      'We write readable, well-structured code and document what we hand over. A website you can maintain is worth more than a beautiful one you cannot.',
  },
  {
    icon: HeartHandshake,
    title: 'Say the honest thing',
    description:
      'If a smaller site will do the job, we will say so. If something will not work as you hope, we will tell you before you pay for it.',
  },
  {
    icon: Repeat,
    title: 'Ownership from day one',
    description:
      'Your domain, your code, your content. We work on your behalf, but nothing we build is held back from you.',
  },
]

const TECH = [
  { name: 'React', note: 'Interface and page components' },
  { name: 'Vite', note: 'Build tooling and bundling' },
  { name: 'Tailwind CSS', note: 'Design system and layout' },
  { name: 'Node.js', note: 'Server-side runtime' },
  { name: 'Express', note: 'REST API layer' },
  { name: 'MongoDB', note: 'Database and data models' },
  { name: 'Motion', note: 'Interaction and animation' },
  { name: 'Vercel', note: 'Deployment and hosting' },
]

export default function About() {
  useSeo({
    title: 'About',
    description:
      'CampusCreatives is a collaborative digital studio combining web development and SEO expertise. We build modern, business-focused websites and get them found through search.',
    canonical: '/about',
    jsonLd: [
      breadcrumbSchema([
        { label: 'Home', to: '/' },
        { label: 'About', to: '/about' },
      ]),
    ],
  })

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
  ]

  return (
    <PageTransition>
      <PageHero
        eyebrow="About CampusCreatives"
        title="A small studio that builds websites carefully — and gets them found."
        description="CampusCreatives brings together web development and SEO under one roof. We build sites that work, then make sure the right people can find them."
        breadcrumbs={breadcrumbs}
        aside={<DepthType words={['Design', 'Build', 'Hand over']} className="mx-auto" />}
      />

      {/* ---- Story ---- */}
      <Section tone="white" padding="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Our story"
                title="A note from Hemalekha, the founder."
              />

              <Reveal className="mt-7 space-y-4">
                <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                  Hi, I&rsquo;m Hemalekha, the founder of CampusCreatives. I work with
                  MERN Stack technologies and I enjoy building websites and applications
                  that solve practical business problems. I started CampusCreatives to help
                  individuals and businesses bring their ideas online.
                </p>
                <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                  I spent a year learning the stack properly, MongoDB, Express, React and
                  Node, by building websites rather than collecting certificates. That year
                  taught me how to make a site fast, how to structure it so it can grow, and
                  how much of a website is decided before a single line of code is written.
                </p>
                <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                  What came out of that was a studio with a particular shape. A direct line of
                  communication, a preference for doing a small number of projects properly rather
                  than a large number quickly, and the right collaborators brought in when the work
                  calls for it.
                </p>
                <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                  We are early in our journey and we would rather say so plainly than dress
                  it up. We have not run an agency for a decade. What we have is a solid
                  technical foundation, a clear process, and the kind of attention that only
                  happens when the person you speak to is the person doing the work.
                </p>
                <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                  Over time, our published work and our clients&rsquo; own experience of us
                  will tell that story better than we can right now.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Unfold>
                <div className="rounded-card border border-line bg-canvas p-7 shadow-lift">
                  <h2 className="font-display text-[1.0625rem] font-bold text-ink">
                    The studio in brief
                  </h2>
                  <dl className="mt-5 space-y-4 text-[0.9375rem]">
                    <div className="flex gap-3 border-b border-line pb-4">
                      <dt className="w-32 shrink-0 font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                        Founder
                      </dt>
                      <dd className="text-ink">Hemalekha, MERN Stack developer</dd>
                    </div>
                    <div className="flex gap-3 border-b border-line pb-4">
                      <dt className="w-32 shrink-0 font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                        Based in
                      </dt>
                      <dd className="text-ink">Coimbatore, Tamil Nadu, India</dd>
                    </div>
                    <div className="flex gap-3 border-b border-line pb-4">
                      <dt className="w-32 shrink-0 font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                        Founded
                      </dt>
                      <dd className="text-ink">As an independent studio in India</dd>
                    </div>
                    <div className="flex gap-3 border-b border-line pb-4">
                      <dt className="w-32 shrink-0 font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                        Focus
                      </dt>
                      <dd className="text-ink">
                        Websites, custom software and SEO for businesses, startups and
                        individuals
                      </dd>
                    </div>
                    <div className="flex gap-3 border-b border-line pb-4">
                      <dt className="w-32 shrink-0 font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                        Stack
                      </dt>
                      <dd className="text-ink">MERN Stack: MongoDB, Express, React, Node</dd>
                    </div>
                    <div className="flex gap-3 border-b border-line pb-4">
                      <dt className="w-32 shrink-0 font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                        Experience
                      </dt>
                      <dd className="text-ink">One year of hands-on MERN Stack development</dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-32 shrink-0 font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                        Working with
                      </dt>
                      <dd className="text-ink">Clients across India and worldwide, remotely</dd>
                    </div>
                  </dl>
                </div>
              </Unfold>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---- Principles ---- */}
      <Section tone="canvas" padding="md">
        <Container>
          <SectionHeading
            eyebrow="What we believe"
            title="Five things we hold to on every project."
            align="center"
          />

          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {PRINCIPLES.map((principle) => (
              <RevealItem key={principle.title}>
                <Tilt className="group h-full rounded-card border border-line bg-white p-7 hover:border-brand-200 hover:shadow-lift">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                    <principle.icon className="h-[1.35rem] w-[1.35rem]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.0625rem] font-bold text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {principle.description}
                  </p>
                </Tilt>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* ---- Team ---- */}
      <Section tone="white" padding="md" id="team">
        <Container>
          <SectionHeading
            eyebrow="The team"
            title="Meet the minds behind CampusCreatives."
            description="A focused studio built on collaboration. Each project gets the right expertise, working together from brief to delivery."
            align="center"
          />
          <RevealGroup className="mt-12 flex flex-wrap justify-center gap-6" stagger={0.08}>
            {TEAM.filter((m) => m.showOnSite).map((member) => (
              <RevealItem key={member.id}>
                <TeamCard member={member} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* ---- Technology ---- */}
      <Section tone="canvas" padding="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Technology"
                title="Modern tools, chosen for a reason."
                description="Every technology we use is picked because it makes the finished website faster, easier to maintain or easier for you to own, not because it is fashionable."
              />
              <Reveal delay={0.08} className="mt-7">
                <Button to="/contact" variant="outline">
                  Talk to us about your project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <RevealGroup className="grid gap-3 sm:grid-cols-2" stagger={0.05}>
                {TECH.map((item) => (
                  <RevealItem key={item.name}>
                    <div className="rounded-card border border-line bg-canvas px-5 py-4 transition-colors duration-300 hover:border-brand-200 hover:bg-brand-50">
                      <p className="font-display text-[0.9375rem] font-bold text-brand-900">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[0.8125rem] text-ink-soft">{item.note}</p>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---- Services recap ---- */}
      <Section tone="canvas" padding="md">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title={`${services.length} services, from a business website to a full application.`}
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

          <RevealGroup className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stagger={0.04}>
            {services.map((service) => (
              <RevealItem key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex items-center gap-3.5 rounded-card border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
                    <ServiceIcon name={service.icon} className="h-[1.15rem] w-[1.15rem]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.9375rem] leading-snug font-bold text-ink">
                      {service.title}
                    </span>
                  </span>
                  <ArrowRight
                    className="ml-auto h-4 w-4 shrink-0 text-ink-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand-700"
                    aria-hidden="true"
                  />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CTABand
        title="Let's build something worth putting your name on."
        description="Whether you need a single landing page or a full application, the first step is the same: a conversation about what you are trying to achieve."
      />
    </PageTransition>
  )
}
