import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import Container from '../ui/Container.jsx'
import Section from '../ui/Section.jsx'
import Button from '../ui/Button.jsx'
import Badge from '../ui/Badge.jsx'
import Tilt from '../ui/Tilt.jsx'
import Unfold from '../ui/Unfold.jsx'
import { BrowserWindow, Laptop, Phone } from '../visual/DeviceFrame.jsx'
import DemoPreview from '../visual/DemoPreview.jsx'
import { allProjects } from '../../data/portfolio.js'

export default function WorkShowcase() {
  const reduceMotion = useReducedMotion()
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const real = allProjects.filter((p) => !p.isDemo)
  const demos = allProjects.filter((p) => p.isDemo)

  function scrollBy(direction) {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' })
  }

  function updateEdges() {
    const track = trackRef.current
    if (!track) return
    setAtStart(track.scrollLeft <= 8)
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 8)
  }

  return (
    <Section tone="night" padding="md" id="work" className="relative overflow-hidden">
      {/* Atmospheric glow */}
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[400px] w-[400px] rounded-full bg-brand-700/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[320px] w-[320px] rounded-full bg-brand-500/10 blur-[100px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow-light mb-4">Selected work</p>
            <h2 className="font-display text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[2.75rem]">
              A storefront built for a gift studio in Coimbatore.
            </h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-brand-100/65">
              Subwikha&apos;s Hub sells handmade, personalised gifts across India. We built the
              catalogue, the gift finder, the hamper builder and the checkout.
            </p>
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              disabled={atStart}
              aria-label="Scroll the work list backwards"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/50 transition-colors hover:border-brand-400/50 hover:text-white disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              disabled={atEnd}
              aria-label="Scroll the work list forwards"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/50 transition-colors hover:border-brand-400/50 hover:text-white disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ---- The confirmed project ---- */}
        {real.map((project) => (
          <motion.article
            key={project.slug}
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14"
          >
            <Unfold>
              <Tilt max={8} glare={false} className="group/mock pb-6">
                <Laptop>
                  <BrowserWindow url="subwikha.campuscreatives.in">
                    <img
                      src={project.image}
                      alt={`The live ${project.title} website`}
                      loading="lazy"
                      decoding="async"
                      width="1440"
                      height="1100"
                      className="h-full w-full object-cover object-top transition-[object-position] duration-[3500ms] ease-in-out group-hover/mock:object-bottom motion-reduce:transition-none"
                    />
                  </BrowserWindow>
                </Laptop>
                <div
                  className="absolute -right-2 bottom-0 w-[19%] max-w-[130px]"
                  style={{ transform: 'translateZ(60px)' }}
                >
                  <Phone>
                    <img
                      src="/projects/subwikhas-hub/mobile-homepage.webp"
                      alt={`The ${project.title} website on a phone`}
                      loading="lazy"
                      decoding="async"
                      width="390"
                      height="844"
                      className="h-full w-full object-cover object-top"
                    />
                  </Phone>
                </div>
              </Tilt>
            </Unfold>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-brand-400 uppercase">
                  {project.category}
                </span>
                <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden="true" />
                <span className="font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-brand-400 uppercase">
                  {project.year}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                {project.title}
              </h3>
              <p className="mt-2 font-display text-[1.0625rem] font-medium text-brand-400">
                {project.tagline}
              </p>

              <p className="mt-5 text-[1.0625rem] leading-relaxed text-brand-100/65">
                {project.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-display text-[0.75rem] font-medium text-brand-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href={project.url} size="md">
                  Visit the site
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to={`/portfolio/${project.slug}`} size="md" variant="outline">
                  How we built it
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </motion.article>
        ))}
      </Container>

      {/* ---- Demo concepts strip ---- */}
      <div className="mt-20">
        <Container className="relative">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <h3 className="font-display text-xl font-bold text-white">Concepts we have drawn</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-brand-100/60">
                Design and build ideas, made to show how we would approach a project of that
                shape. They are not client work, and no live site is attached to them.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 font-display text-[0.9375rem] font-semibold text-brand-300 transition-colors hover:text-white"
            >
              All work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>

        <div
          ref={trackRef}
          onScroll={updateEdges}
          className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:scroll-px-[calc((100vw_-_1200px)/2_+_2rem)] lg:px-[calc((100vw_-_1200px)/2_+_2rem)] [&::-webkit-scrollbar]:hidden"
        >
          {demos.map((project) => (
            <article key={project.slug} className="flex w-[78vw] shrink-0 snap-start sm:w-[380px]">
              <Tilt className="group flex w-full flex-col overflow-hidden rounded-card border border-white/10 bg-white/[0.03] hover:border-brand-500/30 hover:bg-white/[0.055] transition-all duration-300">
                <div className="relative h-[218px] overflow-hidden border-b border-white/8 bg-surface-dark">
                  <DemoPreview slug={project.slug} title={project.title} />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <Badge tone="demo" className="self-start">
                    Demo concept
                  </Badge>

                  <h4 className="mt-2.5 font-display text-[1.0625rem] leading-snug font-bold text-white">
                    {project.title}
                  </h4>

                  <p className="mt-2 line-clamp-3 text-[0.875rem] leading-relaxed text-brand-100/60">
                    {project.description}
                  </p>

                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-display text-[0.6875rem] font-medium text-brand-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 font-display text-[0.8125rem] font-semibold text-brand-400 transition-colors group-hover:text-white"
                  >
                    See the concept
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Tilt>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
