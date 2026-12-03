import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/cn.js'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { ApiPreview, CrmPreview, HrmPreview } from './ProductPreviews.jsx'

/**
 * The software section.
 *
 * Three products, each with a preview of the interface and a link into the
 * live demo. The demo is the point: a client should be able to open the CRM
 * and use it before they ever pick up the phone.
 *
 * The previews are drawn, not photographed, so they always match the real
 * application.
 */

const PRODUCTS = [
  {
    id: 'api',
    name: 'API & MERN Applications',
    to: '/demo/api',
    description:
      'REST APIs and full-stack applications on MongoDB, Express, React and Node. Designed with the endpoints documented, the authentication worked out and the source code handed over.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    preview: ApiPreview,
    accent: 'API',
  },
  {
    id: 'crm',
    name: 'CRM Solutions',
    to: '/demo/crm',
    description:
      'A CRM built around the way a team actually sells: leads, a pipeline, follow-ups, an activity log, agent ownership and the reporting a manager asks for.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Role-based access'],
    preview: CrmPreview,
    accent: 'CRM',
  },
  {
    id: 'hrm',
    name: 'HRM Solutions',
    to: '/demo/hrm',
    description:
      'Employee records, attendance, leave, departments, payroll and performance in one place, so HR stops rebuilding the same spreadsheets every month.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Workflow rules'],
    preview: HrmPreview,
    accent: 'HRM',
  },
]

export default function SoftwareProducts({ className }) {
  const reduceMotion = useReducedMotion()

  return (
    <Section tone="dark" padding="lg" id="software" className={className}>
      <Container>
        <SectionHeading
          eyebrow="Software we build"
          title="Systems that work."
          align="center"
          tone="dark"
          description="Three products we build for real teams. Each one opens as a working application you can try right now, with sample data and nothing that touches a live system."
        />

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {PRODUCTS.map((product, index) => {
            const Preview = product.preview

            return (
              <motion.li
                key={product.id}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-sm transition-colors duration-300 hover:border-brand-400/40 hover:bg-white/[0.07]"
              >
                {/* Preview */}
                <div className="relative border-b border-white/10 p-3 pb-0">
                  <div className="overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-white shadow-device-deep">
                    <div className="flex items-center gap-1.5 border-b border-line bg-[#f2f5f9] px-2.5 py-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#e6a6a0]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#e5c68d]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#a9cba8]" />
                      <span className="ml-1.5 truncate rounded bg-white px-1.5 py-0.5 font-mono text-[0.5rem] text-ink-faint">
                        {product.id === 'api'
                          ? 'explorer.campuscreatives.in'
                          : product.id === 'crm'
                            ? 'crm.campuscreatives.in'
                            : 'hrm.campuscreatives.in'}
                      </span>
                    </div>
                    <div className="aspect-[16/10]">
                      <Preview />
                    </div>
                  </div>
                </div>

                {/* Copy */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-400 font-display text-[0.625rem] font-bold text-brand-950">
                      {product.accent}
                    </span>
                    <h3 className="font-display text-base leading-tight font-bold text-white">
                      {product.name}
                    </h3>
                  </div>

                  <p className="mt-3.5 flex-1 text-sm leading-relaxed text-brand-100/75">
                    {product.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {product.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-white/12 bg-white/[0.06] px-2 py-1 font-mono text-[0.625rem] text-brand-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="rounded-full border border-brand-400/30 bg-brand-400/10 px-2.5 py-1 text-[0.625rem] font-semibold tracking-[0.08em] text-brand-200 uppercase">
                      Sample data
                    </span>

                    <Link
                      to={product.to}
                      className={cn(
                        'font-display inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-[0.8125rem] font-bold text-brand-900',
                        'shadow-[0_12px_26px_-14px_rgb(7_15_28/0.6)] transition-transform duration-200',
                        'hover:-translate-y-0.5 focus-visible:-translate-y-0.5',
                      )}
                    >
                      Explore live demo
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </ul>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-brand-200/70">
          Every demo runs entirely in your browser, against sample data. Nothing you do in a demo
          reaches a live system, and no client record is exposed.
        </p>
      </Container>
    </Section>
  )
}
