import PageHero from '../components/layout/PageHero.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import ProjectExplorer from '../components/shared/ProjectExplorer.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import { allProjects } from '../data/portfolio.js'
import { useSeo } from '../hooks/useSeo.js'
import { breadcrumbSchema } from '../config/seo.js'

export default function Portfolio() {
  useSeo({
    title: 'Portfolio',
    description:
      'Selected website projects from CampusCreatives — business sites, e-commerce stores, portfolios, landing pages and web applications. Filter by category.',
    canonical: '/portfolio',
    jsonLd: [
      breadcrumbSchema([
        { label: 'Home', to: '/' },
        { label: 'Portfolio', to: '/portfolio' },
      ]),
    ],
  })

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Portfolio', to: '/portfolio' },
  ]

  return (
    <PageTransition>
      <PageHero
        eyebrow="Our work"
        title="A look at what we build."
        description="Filter by category to see how we approach different kinds of website. Demo concepts are clearly labelled as such — we never present concept work as a completed client project."
        breadcrumbs={breadcrumbs}
      />

      <Section tone="canvas" padding="md">
        <Container>
          <Reveal>
            <ProjectExplorer projects={allProjects} />
          </Reveal>
        </Container>
      </Section>

      <CTABand
        title="Want something like this for your business?"
        description="Tell us what you are working on and we will walk you through the right approach, the realistic timeline and what it costs."
      />
    </PageTransition>
  )
}
