import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import PageHero from '../components/layout/PageHero.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Unfold from '../components/ui/Unfold.jsx'
import ProjectThumb from '../components/shared/ProjectThumb.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import NotFound from './NotFound.jsx'
import { allProjects, getProjectBySlug } from '../data/portfolio.js'
import { useSeo } from '../hooks/useSeo.js'
import { breadcrumbSchema } from '../config/seo.js'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  useSeo({
    title: project ? project.title : 'Project not found',
    description: project
      ? project.description
      : 'The project you were looking for could not be found on campuscreatives.in.',
    canonical: project ? `/portfolio/${project.slug}` : '/portfolio',
    noindex: !project,
    jsonLd: project
      ? [
          breadcrumbSchema([
            { label: 'Home', to: '/' },
            { label: 'Portfolio', to: '/portfolio' },
            { label: project.title, to: `/portfolio/${project.slug}` },
          ]),
        ]
      : [],
  })

  if (!project) return <NotFound />

  const related = allProjects.filter((item) => item.slug !== project.slug).slice(0, 3)

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: project.title, to: `/portfolio/${project.slug}` },
  ]

  return (
    <PageTransition>
      <PageHero
        eyebrow={project.category}
        title={project.title}
        description={project.description}
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-wrap items-center gap-3">
          {project.isDemo ? <Badge tone="demo">Demo concept</Badge> : null}
          {project.url ? (
            <Button href={project.url} size="md" variant="onDark">
              Visit live site
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : null}
          <Button to="/contact" size="md" variant="onDarkOutline">
            Start a similar project
          </Button>
        </div>
      </PageHero>

      <Section tone="white" padding="md">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <Unfold>
                <div className="overflow-hidden rounded-panel border border-line shadow-lift">
                  <ProjectThumb project={project} aspect="aspect-[16/9]" />
                </div>
              </Unfold>

              {project.pendingDetails ? (
                <Reveal delay={0.06} className="mt-6">
                  <div className="rounded-card border border-line bg-canvas p-5">
                    <p className="font-display text-[0.9375rem] font-bold text-ink">
                      A fuller write-up is on its way
                    </p>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                      This project is live and the details above are accurate. A complete
                      description of the build and the features implemented is being
                      written, so nothing here is guesswork in the meantime.
                    </p>
                  </div>
                </Reveal>
              ) : null}

              {project.isDemo ? (
                <Reveal delay={0.06} className="mt-6">
                  <div className="rounded-card border border-brand-200 border-dashed bg-brand-50 p-5">
                    <p className="font-display text-[0.9375rem] font-bold text-brand-900">
                      This is a demo concept
                    </p>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-brand-900/80">
                      It was created to demonstrate our design and development approach. It is
                      not a client project and no live site is attached. Completed client work
                      will be published here as it is delivered.
                    </p>
                  </div>
                </Reveal>
              ) : null}

              {project.highlights?.length ? (
                <Reveal delay={0.08} className="mt-8">
                  <h2 className="font-display text-xl font-bold text-ink">What it does</h2>
                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5 text-ink-soft">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}

              {project.features?.length ? (
                <Reveal delay={0.1} className="mt-12">
                  <h2 className="font-display text-xl font-bold text-ink">How it was built</h2>
                  <div className="mt-6 space-y-8">
                    {project.features.map((feature) => (
                      <div key={feature.title} className="border-l-2 border-brand-100 pl-5">
                        <h3 className="font-display text-[1.0625rem] font-bold text-ink">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                          {feature.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              ) : null}

              {project.gallery?.length ? (
                <Reveal delay={0.12} className="mt-12">
                  <h2 className="font-display text-xl font-bold text-ink">Screens</h2>
                  <p className="mt-2 text-[0.9375rem] text-ink-soft">
                    Captured from the live site.
                  </p>

                  <div className="mt-6 space-y-8">
                    {project.gallery.map((shot) => (
                      <figure key={shot.src}>
                        <Unfold angle={14}>
                        <div className="overflow-hidden rounded-panel border border-line bg-canvas shadow-soft">
                          <img
                            src={shot.src}
                            alt={shot.caption}
                            loading="lazy"
                            decoding="async"
                            width="1440"
                            height="900"
                            className="h-auto w-full"
                          />
                        </div>
                        </Unfold>
                        <figcaption className="mt-3 text-[0.875rem] leading-relaxed text-ink-faint">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </Reveal>
              ) : null}
            </div>

            <aside className="lg:col-span-4">
              <Reveal delay={0.06}>
                <div className="surface-card p-6">
                  <h2 className="font-display text-[1.0625rem] font-bold text-ink">Project details</h2>

                  <dl className="mt-5 space-y-4 text-[0.9375rem]">
                    <div>
                      <dt className="font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                        Category
                      </dt>
                      <dd className="mt-1 text-ink">{project.category}</dd>
                    </div>
                    {project.year ? (
                      <div>
                        <dt className="font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                          Year
                        </dt>
                        <dd className="mt-1 text-ink">{project.year}</dd>
                      </div>
                    ) : null}
                    {project.role ? (
                      <div>
                        <dt className="font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                          Role
                        </dt>
                        <dd className="mt-1 text-ink">{project.role}</dd>
                      </div>
                    ) : null}
                    {project.tech?.length ? (
                      <div>
                        <dt className="font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                          Technology
                        </dt>
                        <dd className="mt-2 flex flex-wrap gap-1.5">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-canvas px-2 py-1 text-[0.75rem] font-medium text-ink-soft"
                            >
                              {tech}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ) : null}
                    {project.facts?.length ? (
                      <div>
                        <dt className="font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
                          At a glance
                        </dt>
                        <dd className="mt-3 space-y-2.5">
                          {project.facts.map((fact) => (
                            <div key={fact.label} className="flex items-baseline justify-between gap-4">
                              <span className="text-[0.8125rem] text-ink-faint">{fact.label}</span>
                              <span className="text-right text-[0.875rem] font-medium text-ink">
                                {fact.value}
                              </span>
                            </div>
                          ))}
                        </dd>
                      </div>
                    ) : null}
                  </dl>

                  {project.url ? (
                    <Button href={project.url} className="mt-6 w-full">
                      Visit live site
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  ) : null}

                  <Link
                    to="/portfolio"
                    className="mt-4 flex items-center justify-center gap-1.5 font-display text-[0.8125rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Back to all work
                  </Link>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </Section>

      {related.length ? (
        <Section tone="canvas" padding="md">
          <Container>
            <SectionHeading
              eyebrow="More work"
              title="Other projects."
              action={
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 font-display text-[0.9375rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
                >
                  View all
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />

            <Reveal className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/portfolio/${item.slug}`}
                  className="group overflow-hidden rounded-card border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <ProjectThumb project={item} />
                  <div className="p-5">
                    {item.isDemo ? <Badge tone="demo">Demo concept</Badge> : null}
                    <h3 className="mt-2 font-display text-[1rem] leading-snug font-bold text-ink transition-colors group-hover:text-brand-700">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[0.875rem] leading-relaxed text-ink-soft">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </Reveal>
          </Container>
        </Section>
      ) : null}

      <CTABand />
    </PageTransition>
  )
}
