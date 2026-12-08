import { Link } from 'react-router-dom'
import { ArrowUpRight, Eye } from 'lucide-react'
import Card from '../ui/Card.jsx'
import Badge from '../ui/Badge.jsx'
import ProjectThumb from './ProjectThumb.jsx'
import Tilt from '../ui/Tilt.jsx'

/**
 * Portfolio project card.
 *
 * Demo concepts are visually badged so they can never be mistaken for
 * completed client work.
 */
export default function ProjectCard({ project }) {
  return (
    <Tilt className="h-full rounded-card">
    <Card hover className="group flex h-full flex-col overflow-hidden">
      <ProjectThumb project={project} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          {project.isDemo ? <Badge tone="demo">Demo concept</Badge> : null}
          <Badge tone="neutral">{project.category}</Badge>
          {project.pendingDetails ? <Badge tone="outline">Write-up in progress</Badge> : null}
          {project.year ? (
            <span className="ml-auto font-display text-[0.75rem] font-semibold text-ink-faint">
              {project.year}
            </span>
          ) : null}
        </div>

        <h3 className="mt-4 font-display text-lg leading-snug font-bold text-ink">
          <Link to={`/portfolio/${project.slug}`} className="transition-colors hover:text-brand-700">
            {project.title}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
          {project.description}
        </p>

        {project.highlights?.length ? (
          <ul className="mt-4 space-y-1.5">
            {project.highlights.slice(0, 3).map((highlight) => (
              <li key={highlight} className="flex gap-2 text-[0.8125rem] text-ink-soft">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>
        ) : null}

        {project.tech?.length ? (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-canvas px-2 py-1 text-[0.6875rem] font-medium text-ink-soft"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-6 flex items-center justify-between border-t border-line-soft pt-4">
          <Link
            to={`/portfolio/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-display text-[0.8125rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            View details
          </Link>

          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-display text-[0.8125rem] font-semibold text-ink-soft transition-colors hover:text-brand-700"
              aria-label={`Open ${project.title} live site in a new tab`}
            >
              Live site
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </Card>
    </Tilt>
  )
}
