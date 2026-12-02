import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import ProjectExplorer from '../shared/ProjectExplorer.jsx'
import { allProjects } from '../../data/portfolio.js'

export default function FeaturedWork() {
  return (
    <Section tone="canvas" padding="md" id="work">
      <Container>
        <SectionHeading
          eyebrow="Selected work"
          title="Work that shows how we think."
          description="Filter by category to see how we approach different kinds of website — from a single landing page to a full e-commerce store."
          action={
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 font-display text-[0.9375rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
            >
              Full portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10">
          <ProjectExplorer projects={allProjects} limit={6} />
        </div>
      </Container>
    </Section>
  )
}
