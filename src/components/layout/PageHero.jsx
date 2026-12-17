import { motion, useReducedMotion } from 'motion/react'
import Container from '../ui/Container.jsx'
import Breadcrumbs from '../shared/Breadcrumbs.jsx'

/**
 * Dark hero used at the top of every inner page. Carries the breadcrumb
 * trail, the page title and an optional action slot.
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  children,
  aside,
  backdrop,
  className = '',
}) {
  const reduceMotion = useReducedMotion()

  return (
    <section className={`relative overflow-hidden bg-brand-900 ${className}`}>
      {backdrop ?? (
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 70% 60% at 30% 0%, rgb(36 91 145 / 0.22), transparent)' }}
          aria-hidden="true"
        />
      )}

      <Container className="relative">
        {aside ? (
          <div className="pointer-events-none absolute inset-y-0 right-4 hidden w-[26rem] items-center pt-16 lg:flex">
            {aside}
          </div>
        ) : null}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`relative pb-16 pt-[104px] sm:pb-20 sm:pt-28 ${aside ? 'lg:max-w-[60%]' : ''}`}
        >
          {breadcrumbs.length ? (
            <Breadcrumbs items={breadcrumbs} tone="dark" className="mb-7" />
          ) : null}

          {eyebrow ? (
            <p className="mb-4 font-display text-[0.6875rem] font-semibold tracking-[0.16em] text-brand-300 uppercase">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="max-w-3xl text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[3rem]">
            {title}
          </h1>

          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-100/75 sm:text-lg">
              {description}
            </p>
          ) : null}

          {children ? <div className="mt-8">{children}</div> : null}
        </motion.div>
      </Container>

    </section>
  )
}
