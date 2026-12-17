import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/cn.js'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { CrmPreview, HrmPreview } from './ProductPreviews.jsx'

const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

const PROJECTS = [
  {
    id: 'crm',
    name: 'CRM Solutions',
    category: 'Software',
    description: 'Leads, pipeline, follow-ups, activity log and performance reporting — built the way a real sales team works.',
    stack: ['React', 'Node.js', 'MongoDB', 'Role-based access'],
    to: '/demo/crm',
    PreviewComponent: CrmPreview,
    label: 'CRM',
    badge: 'Live Demo',
  },
  {
    id: 'hrm',
    name: 'HRM Solutions',
    category: 'Software',
    description: 'Employee records, attendance, leave, departments, payroll and performance in one place.',
    stack: ['React', 'Node.js', 'MongoDB', 'Workflow rules'],
    to: '/demo/hrm',
    PreviewComponent: HrmPreview,
    label: 'HRM',
    badge: 'Live Demo',
  },
  {
    id: 'aurelle',
    name: 'AURELLE',
    category: 'E-commerce',
    description: 'Luxury e-commerce with cart, wishlist, search, filters, localStorage persistence and checkout flow.',
    stack: ['React', 'Three.js', 'GSAP', 'Cart + Wishlist'],
    to: '/demos/aurelle',
    image: U('1515562141207-7a88fb7ce338'),
    label: 'E-COM',
    badge: 'Website Demo',
  },
  {
    id: 'savora',
    name: 'SAVORA',
    category: 'Business',
    description: 'Premium restaurant with cinematic menu, table reservation system, chef profiles and 3D food scene.',
    stack: ['React', 'Three.js', 'GSAP', 'Reservations'],
    to: '/demos/savora',
    image: U('1546069901-ba9599a7e63c'),
    label: 'RESTO',
    badge: 'Website Demo',
  },
  {
    id: 'estora',
    name: 'ESTORA',
    category: 'Business',
    description: 'Real estate platform with property listings, filters, gallery, enquiry forms and 3D architectural scene.',
    stack: ['React', 'Three.js', 'GSAP', 'Property Search'],
    to: '/demos/estora',
    image: U('1512917774080-9991f1c4c750'),
    label: 'REALTY',
    badge: 'Website Demo',
  },
  {
    id: 'vitalora',
    name: 'VITALORA',
    category: 'Healthcare',
    description: 'Healthcare platform with doctor listings, appointment booking, service details and clean medical UI.',
    stack: ['React', 'Three.js', 'GSAP', 'Appointment Booking'],
    to: '/demos/vitalora',
    image: U('1612349317150-e413f6a5b16d'),
    label: 'HEALTH',
    badge: 'Website Demo',
  },
  {
    id: 'edvanta',
    name: 'EDVANTA',
    category: 'Education',
    description: 'Education platform with course listings, enrolment flow, faculty profiles and an immersive particle globe.',
    stack: ['React', 'Three.js', 'GSAP', 'Course Enrolment'],
    to: '/demos/edvanta',
    image: U('1587620962725-abab7fe55159'),
    label: 'EDU',
    badge: 'Website Demo',
  },
  {
    id: 'wayora',
    name: 'WAYORA',
    category: 'Travel',
    description: 'Travel platform with destinations, hotels, booking enquiry, rotating Earth globe and cinematic visuals.',
    stack: ['React', 'Three.js', 'GSAP', 'Booking Flow'],
    to: '/demos/wayora',
    image: U('1570077188670-e3a8d69ac5ff'),
    label: 'TRAVEL',
    badge: 'Website Demo',
  },
]

const FILTERS = ['All', 'Software', 'E-commerce', 'Business', 'Healthcare', 'Education', 'Travel']

export default function SeeOurWork({ className }) {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState('All')

  const visible = active === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === active)

  return (
    <Section tone="dark" padding="lg" id="our-work" className={className}>
      <Container>
        <SectionHeading
          eyebrow="Our portfolio"
          title="See our work."
          align="center"
          tone="dark"
          description="Eight live demos — two software products and six branded websites — each one fully interactive. Open any of them and use it right now."
        />

        {/* Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                'rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200',
                active === f
                  ? 'bg-brand-400 text-brand-950'
                  : 'border border-white/15 bg-white/[0.04] text-brand-200 hover:bg-white/10',
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((project, index) => (
            <motion.li
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: 'easeOut' }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-sm transition-colors duration-300 hover:border-brand-400/40 hover:bg-white/[0.07]"
            >
              {/* Preview */}
              <div className="relative border-b border-white/10">
                {project.PreviewComponent ? (
                  /* Software: browser chrome wrapper */
                  <div className="p-3 pb-0">
                    <div className="overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-white shadow-device-deep">
                      <div className="flex items-center gap-1.5 border-b border-line bg-[#f2f5f9] px-2.5 py-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#e6a6a0]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#e5c68d]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#a9cba8]" />
                        <span className="ml-1.5 truncate rounded bg-white px-1.5 py-0.5 font-mono text-[0.5rem] text-ink-faint">
                          {project.id}.campuscreatives.in
                        </span>
                      </div>
                      <div className="aspect-[16/10]">
                        <project.PreviewComponent />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Website demo: real photo */
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute top-3 right-3 rounded-full border border-brand-400/30 bg-brand-400/10 px-2.5 py-1 text-[0.6rem] font-semibold tracking-widest text-brand-300 uppercase">
                      {project.badge}
                    </span>
                  </div>
                )}
              </div>

              {/* Copy */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 items-center justify-center rounded-lg bg-brand-400 px-2 font-display text-[0.6rem] font-bold text-brand-950">
                    {project.label}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold leading-tight text-white">{project.name}</h3>
                    <span className="text-[0.625rem] text-brand-200/60">{project.category}</span>
                  </div>
                </div>

                <p className="mt-3 flex-1 text-xs leading-relaxed text-brand-100/70">
                  {project.description}
                </p>

                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map(item => (
                    <li key={item} className="rounded-md border border-white/12 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.5625rem] text-brand-200">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4">
                  <Link
                    to={project.to}
                    target={project.PreviewComponent ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className={cn(
                      'font-display inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[0.75rem] font-bold text-brand-900',
                      'shadow-[0_8px_20px_-10px_rgb(7_15_28/0.5)] transition-transform duration-200',
                      'hover:-translate-y-0.5',
                    )}
                  >
                    Live Demo
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-[0.75rem] font-semibold text-brand-200 transition-colors hover:bg-white/10"
                  >
                    Build this
                  </Link>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-brand-200/70">
          Every demo is fully interactive and runs in your browser. No data leaves your machine.
          <Link to="/contact" className="ml-1.5 font-semibold text-brand-400 underline-offset-2 hover:underline">
            Want one built for your business? Let's talk.
          </Link>
        </p>
      </Container>
    </Section>
  )
}
