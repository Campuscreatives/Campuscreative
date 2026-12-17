import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container.jsx'
import Button from '../ui/Button.jsx'
import { CTA, SITE } from '../../config/site.js'
import { WhatsAppIcon } from '../shared/BrandIcons.jsx'

/**
 * Closing call to action. Sits on the dark brand colour so it reads as the
 * end of the page rather than another white band.
 */
export default function CTABand({
  title = "Let's build something great.",
  description = 'Tell us what you are planning. We will give you an honest view of what it takes, how long it takes and what it costs, before you commit to anything.',
  primaryLabel = CTA.project.label,
  primaryTo = CTA.project.to,
}) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-brand-950">
      {/* Subtle diagonal gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgb(36 91 145 / 0.35) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      {/* Dot texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #93c4e8 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[500px] w-[500px] rounded-full bg-brand-700/35 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-0 h-[400px] w-[400px] rounded-full bg-brand-500/20 blur-[100px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-8 py-16 text-center sm:py-20 lg:py-24"
        >
          <h2 className="max-w-3xl text-3xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-brand-100/75 sm:text-[1.0625rem]">
            {description}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button to={primaryTo} size="lg" variant="onDark">
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl border border-white/25 px-6 font-display text-[0.9375rem] font-semibold text-white transition-colors duration-200 hover:bg-white/10 hover:border-white/45"
            >
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>

          <p className="text-[0.8125rem] text-brand-100/50">
            Or email us directly at{' '}
            <a
              href={`mailto:${SITE.email}`}
              className="font-medium text-brand-200 underline underline-offset-4 transition-colors hover:text-white"
            >
              {SITE.email}
            </a>
          </p>
        </motion.div>
      </Container>
    </section>
  )
}
