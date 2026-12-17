import { ArrowRight, Layers, Handshake, UserRound, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'
import { services } from '../../data/services.js'

const PILLARS = [
  {
    value: '1+ Year',
    label: 'of MERN Stack development',
    icon: Layers,
    colour: '#65a9dd',
  },
  {
    value: String(services.length),
    label: 'service areas',
    icon: Handshake,
    colour: '#93c4e8',
  },
  {
    value: 'Direct',
    label: 'you talk to the builder',
    icon: UserRound,
    colour: '#bbd8f0',
  },
  {
    value: 'Global',
    label: 'based in India, working worldwide',
    icon: MapPin,
    colour: '#65a9dd',
  },
]

export default function Intro() {
  const reduceMotion = useReducedMotion()

  return (
    <Section tone="night" padding="md" id="about-intro" className="relative overflow-hidden">
      {/* Atmospheric background glows */}
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-brand-700/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-[360px] w-[360px] rounded-full bg-brand-500/10 blur-[100px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">

          {/* ---- Left: copy ---- */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow-light mb-5">About CampusCreatives</p>
              <h2 className="font-display text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[2.6rem] lg:text-[3rem]">
                A{' '}
                <span className="text-gradient-light">small studio</span>
                {' '}that builds carefully.
              </h2>
            </Reveal>

            <Reveal delay={0.07} className="mt-7 space-y-4">
              <p className="text-[1.0625rem] leading-relaxed text-brand-100/70">
                CampusCreatives was started by Hemalekha, a MERN Stack developer in
                Coimbatore, to build websites and custom software for businesses, startups
                and individuals.
              </p>
              <p className="text-[1.0625rem] leading-relaxed text-brand-100/70">
                You talk to the person designing and building your project. No account
                manager, nobody passing your requirements down a chain. We work with React,
                Node and MongoDB because it produces software that is quick, modern and
                straightforward to improve later.
              </p>
              <p className="text-[1.0625rem] leading-relaxed text-brand-100/70">
                Every project starts from your business: what you sell, who you sell it to,
                and what you want the website or system to actually do for you.
              </p>
            </Reveal>

            <Reveal delay={0.13} className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-display text-[0.9375rem] font-semibold text-brand-300 transition-colors hover:text-white"
              >
                More about how we work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 backdrop-blur-sm">
                <p className="font-display text-[0.8125rem] font-semibold text-brand-300">
                  Not sure what you need yet?
                </p>
                <Link
                  to="/pricing"
                  className="mt-1 inline-flex items-center gap-1 font-display text-[0.8125rem] text-white/60 transition-colors hover:text-white"
                >
                  See how we quote <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* ---- Right: stats grid ---- */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {PILLARS.map((pillar, i) => (
                <motion.div
                  key={pillar.label}
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 + i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="surface-glass group flex flex-col p-5 transition-all duration-300 hover:-translate-y-1"
                >
                  <span
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5"
                    style={{ color: pillar.colour }}
                  >
                    <pillar.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className="mt-4 font-display text-2xl font-extrabold tracking-tight"
                    style={{ color: pillar.colour }}
                  >
                    {pillar.value}
                  </span>
                  <span className="mt-1 text-[0.8125rem] leading-snug text-brand-100/55">
                    {pillar.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </Section>
  )
}
