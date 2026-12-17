import { motion, useReducedMotion } from 'motion/react'
import { Clock, Earth, Mail, MessageCircle } from 'lucide-react'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'

const POINTS = [
  {
    icon: Earth,
    title: 'One studio, many markets',
    description:
      'We are a single studio based in Coimbatore, building for clients in India and abroad. There are no offices we have not opened.',
  },
  {
    icon: Clock,
    title: 'Work in your hours',
    description:
      'We work remotely and aim to keep to your working hours where we can, so a call does not mean an early start or a late finish.',
  },
  {
    icon: Mail,
    title: 'Everything in writing',
    description:
      'Requirements, quotes and feedback all come in writing, so nothing gets lost when a call is time zones apart.',
  },
  {
    icon: MessageCircle,
    title: 'You speak to the builder',
    description:
      'Your messages go to the person writing the code, in Coimbatore, wherever you are.',
  },
]

/**
 * Global service coverage.
 *
 * Deliberately honest: one studio, remote work, no claim of offices elsewhere.
 */
export default function GlobalCoverage() {
  const reduceMotion = useReducedMotion()

  return (
    <Section tone="canvas" padding="md" id="coverage">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ---- Copy ---- */}
          <div>
            <Reveal>
              <p className="eyebrow mb-4">Where we work</p>
              <h2 className="text-3xl leading-[1.15] font-bold sm:text-4xl lg:text-[2.75rem]">
                Based in Coimbatore, Tamil Nadu. Building digital solutions for businesses
                worldwide.
              </h2>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-soft">
                CampusCreatives is a single studio in Tamil Nadu. We work with businesses
                across India and with clients further afield, and we build software that is
                used by people who have never heard of Coimbatore.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-soft">
                Distance turns into a practical problem for agencies, mainly around time
                zones and communication. We solve it by keeping one point of contact and
                writing everything down.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <p className="font-display text-[1.0625rem] font-semibold text-brand-900">
                From Coimbatore to the World.
              </p>
            </Reveal>
          </div>

          {/* ---- Points ---- */}
          <div className="grid gap-4 sm:grid-cols-2">
            {POINTS.map((point, index) => (
              <motion.div
                key={point.title}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-card border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                  <point.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[0.9375rem] font-bold text-ink">
                  {point.title}
                </h3>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-soft">
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
