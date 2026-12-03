import { motion, useReducedMotion } from 'motion/react'
import Container from '../ui/Container.jsx'
import Section from '../ui/Section.jsx'
import TechMark from '../visual/TechMarks.jsx'
import { TECH_STACK } from '../../data/tech.js'

/**
 * The stack.
 *
 * Three columns, one per layer of the system, so the section reads as a
 * diagram rather than a list of badges. Every tile carries its own colour and
 * lights up on hover.
 *
 * The section sits on the dark ground, which is where the rest of the page's
 * interface work already lives.
 */
export default function TechStack() {
  const reduceMotion = useReducedMotion()

  return (
    <Section tone="night" padding="md" id="stack" className="relative overflow-hidden">
      {/* Light and texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[26rem] w-[26rem] rounded-full bg-brand-700/25 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-brand-500/15 blur-[120px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="max-w-2xl">
          <p className="font-display text-[0.75rem] font-bold tracking-[0.12em] text-brand-300 uppercase">
            The stack
          </p>
          <h2 className="mt-4 font-display text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[2.75rem]">
            Nine tools, one language, and a codebase you can read.
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-brand-100/65">
            JavaScript runs from the database to the screen. That means one language to learn,
            one set of tools, and a handover that does not need a translator.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3 lg:gap-6">
          {TECH_STACK.map((layer, layerIndex) => (
            <div key={layer.layer} className="relative">
              {/* The layer head */}
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[0.6875rem] font-semibold tracking-[0.2em] text-brand-400 uppercase">
                  {String(layerIndex + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-[1.0625rem] font-bold text-white">
                  {layer.layer}
                </h3>
              </div>
              <p className="mt-1.5 text-[0.8125rem] text-brand-100/45">{layer.summary}</p>

              {/* A rule that carries down into the tiles */}
              <div
                className="mt-5 h-px w-full bg-linear-to-r from-brand-400/50 to-brand-400/10"
                aria-hidden="true"
              />

              <ul className="mt-5 space-y-3">
                {layer.items.map((tech, index) => (
                  <motion.li
                    key={tech.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{
                      duration: 0.5,
                      delay: layerIndex * 0.08 + index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative"
                  >
                    {/* The glow behind the tile, in the tool's own colour */}
                    <span
                      className="pointer-events-none absolute -inset-px rounded-[14px] opacity-0 blur-[16px] transition-opacity duration-300 group-hover:opacity-40"
                      style={{ backgroundColor: tech.colour }}
                      aria-hidden="true"
                    />

                    <div className="relative flex items-center gap-3.5 rounded-[13px] border border-white/10 bg-white/[0.035] px-4 py-3.5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-white/20 group-hover:bg-white/[0.06]">
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-white/10 bg-night transition-all duration-300 group-hover:scale-105 group-hover:border-transparent"
                        style={{ color: tech.colour }}
                      >
                        <TechMark id={tech.id} className="h-[22px] w-[22px]" />
                      </span>

                      <span className="min-w-0">
                        <span className="block font-display text-[0.9375rem] leading-tight font-semibold text-white/90">
                          {tech.name}
                        </span>
                        <span className="mt-0.5 block text-[0.8125rem] leading-tight text-brand-100/50">
                          {tech.role}
                        </span>
                      </span>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-2xl text-[0.9375rem] leading-relaxed text-brand-100/55">
          You get all of it. The repository, the database schema, the deployment files and the
          documentation. There is no licence to renew and nobody to call before you can change
          something.
        </p>
      </Container>
    </Section>
  )
}
