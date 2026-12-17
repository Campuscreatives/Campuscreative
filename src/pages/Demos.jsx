import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Container from '../components/ui/Container.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import { useSeo } from '../hooks/useSeo.js'
import { ExternalLink, ArrowRight, Sparkles } from 'lucide-react'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

/* ---- Brand preview thumbnails ---- */

function PreviewAurelle() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1408 100%)' }}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 60% 40%, #c9a96e 0%, transparent 60%)' }} />
      <div className="relative flex flex-col items-center gap-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#c9a96e]/40" style={{ background: 'radial-gradient(circle, #c9a96e30, #0a0a0f)' }}>
          <span className="text-2xl text-[#c9a96e]/70">◈</span>
        </div>
        <span className="text-sm tracking-[0.3em] text-[#c9a96e]" style={{ fontFamily: 'Georgia, serif' }}>AURELLE</span>
        <div className="flex gap-2">{['#c9a96e','#e8d5b7','#8b6914'].map(c => <div key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}</div>
      </div>
    </div>
  )
}

function PreviewSavora() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a0d08 0%, #2a1510 100%)' }}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 40% 60%, #d4854a 0%, transparent 60%)' }} />
      <div className="relative flex flex-col items-center gap-3">
        <div className="text-3xl">🍽</div>
        <span className="text-sm tracking-[0.3em] text-[#d4854a]" style={{ fontFamily: 'Georgia, serif' }}>SAVORA</span>
        <div className="flex gap-2">{['#d4854a','#f2e4d3','#8b1a1a'].map(c => <div key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}</div>
      </div>
    </div>
  )
}

function PreviewEstora() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f1419 0%, #1a2130 100%)' }}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #c4915a 0%, transparent 60%)' }} />
      <div className="relative flex flex-col items-center gap-3">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <rect x="8" y="20" width="10" height="14" stroke="#c4915a" strokeWidth="1.5"/>
          <rect x="22" y="14" width="12" height="20" stroke="#c4915a" strokeWidth="1.5"/>
          <line x1="4" y1="34" x2="36" y2="34" stroke="#c4915a" strokeWidth="1.5"/>
        </svg>
        <span className="text-sm tracking-[0.3em] text-[#c4915a]">ESTORA</span>
        <div className="flex gap-2">{['#c4915a','#e8e0d8','#2c3e50'].map(c => <div key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}</div>
      </div>
    </div>
  )
}

function PreviewVitalora() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #eaf4fc 0%, #f8fafe 100%)' }}>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 50% 30%, #0ea5e9 0%, transparent 60%)' }} />
      <div className="relative flex flex-col items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-600 text-2xl font-bold">+</div>
        <span className="text-sm font-bold tracking-[0.2em] text-sky-700">VITALORA</span>
        <div className="flex gap-2">{['#0ea5e9','#0369a1','#e0f2fe'].map(c => <div key={c} className="h-3 w-3 rounded-full border border-slate-200" style={{ background: c }} />)}</div>
      </div>
    </div>
  )
}

function PreviewEdvanta() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #09090f 0%, #0d0d1a 100%)' }}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #3b4fd8 0%, transparent 60%)' }} />
      <div className="relative flex flex-col items-center gap-3">
        <div className="text-3xl">🎓</div>
        <span className="text-sm font-bold tracking-[0.2em] text-amber-400">EDVANTA</span>
        <div className="flex gap-2">{['#f59e0b','#3b4fd8','#8b5cf6'].map(c => <div key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}</div>
      </div>
    </div>
  )
}

function PreviewWayora() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #030f1c 0%, #071424 100%)' }}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #0ea5b8 0%, transparent 60%)' }} />
      <div className="relative flex flex-col items-center gap-3">
        <div className="text-3xl">🌍</div>
        <span className="text-sm font-bold tracking-[0.2em] text-cyan-400">WAYORA</span>
        <div className="flex gap-2">{['#0ea5b8','#f5d78a','#0369a1'].map(c => <div key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}</div>
      </div>
    </div>
  )
}

/* ---- Demo catalogue ---- */

const DEMOS = [
  {
    slug: 'aurelle', name: 'AURELLE', category: 'Luxury E-commerce',
    tagline: 'Where elegance meets desire.',
    description: 'A high-end fashion and jewellery store with 3D product showcases, immersive lookbooks, wishlist, cart and a cinematic checkout experience.',
    accent: '#c9a96e', palette: ['#0a0a0f', '#c9a96e', '#e8d5b7'],
    features: ['Product catalogue', 'Cart & wishlist', 'Size guide', 'Demo checkout'],
    Preview: PreviewAurelle, dark: true,
  },
  {
    slug: 'savora', name: 'SAVORA', category: 'Premium Restaurant',
    tagline: 'A dining experience reimagined.',
    description: 'A cinematic restaurant website with seasonal menus, chef profiles, an interactive table reservation system and immersive food photography.',
    accent: '#d4854a', palette: ['#1a0d08', '#d4854a', '#f2e4d3'],
    features: ['Menu by category', 'Table reservation', 'Chef profiles', 'Events calendar'],
    Preview: PreviewSavora, dark: true,
  },
  {
    slug: 'estora', name: 'ESTORA', category: 'Real Estate',
    tagline: 'Find your perfect space.',
    description: 'A premium property platform with filterable listings, 3D architectural walkthroughs, virtual tour integration and enquiry workflows.',
    accent: '#c4915a', palette: ['#0f1419', '#c4915a', '#e8e0d8'],
    features: ['Property search', 'Filter & sort', 'Property details', 'Enquiry form'],
    Preview: PreviewEstora, dark: true,
  },
  {
    slug: 'vitalora', name: 'VITALORA', category: 'Healthcare',
    tagline: 'Your health, expertly guided.',
    description: 'A modern healthcare platform with specialist doctor listings, service overviews, an online appointment booking system and patient portal preview.',
    accent: '#0ea5e9', palette: ['#f8fafe', '#0ea5e9', '#e0f2fe'],
    features: ['Doctor directory', 'Appointment booking', 'Service catalogue', 'Patient portal'],
    Preview: PreviewVitalora, dark: false,
  },
  {
    slug: 'edvanta', name: 'EDVANTA', category: 'Education',
    tagline: 'Learn without limits.',
    description: 'An immersive ed-tech platform with course catalogues, faculty profiles, interactive 3D campus, live cohort scheduling and admission enquiry.',
    accent: '#f59e0b', palette: ['#09090f', '#f59e0b', '#3b4fd8'],
    features: ['Course catalogue', 'Faculty profiles', 'Live schedule', 'Admissions'],
    Preview: PreviewEdvanta, dark: true,
  },
  {
    slug: 'wayora', name: 'WAYORA', category: 'Travel & Hospitality',
    tagline: 'The world is waiting.',
    description: 'A cinematic travel brand with destination showcases, curated itineraries, hotel search, booking enquiry and an immersive 3D globe experience.',
    accent: '#0ea5b8', palette: ['#030f1c', '#0ea5b8', '#f5d78a'],
    features: ['Destination explorer', 'Hotel search', 'Itinerary builder', 'Booking enquiry'],
    Preview: PreviewWayora, dark: true,
  },
]

/* ---- Demo card ---- */

function DemoCard({ demo, index }) {
  const reduceMotion = useReducedMotion()
  const { Preview } = demo

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl"
      style={{ background: 'linear-gradient(145deg, #111827, #0d1117)', border: '1px solid rgba(255,255,255,0.08)' }}
    >
      {/* Thumbnail */}
      <div className="relative h-52 overflow-hidden">
        <Preview />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-widest"
            style={{ background: `${demo.accent}22`, color: demo.accent, border: `1px solid ${demo.accent}44` }}>
            {demo.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="mb-1 font-display text-xl font-bold tracking-[0.08em] text-white">{demo.name}</h3>
          <p className="mb-2 text-sm italic" style={{ color: demo.accent }}>{demo.tagline}</p>
          <p className="text-sm leading-relaxed text-white/55">{demo.description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {demo.features.map(f => (
            <span key={f} className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[0.6875rem] text-white/50">{f}</span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[0.625rem] uppercase tracking-widest text-white/30">Palette</span>
          {demo.palette.map(c => <div key={c} className="h-3.5 w-3.5 rounded-full ring-1 ring-white/10" style={{ background: c }} />)}
        </div>

        <div className="mt-auto flex gap-3 pt-2">
          <Link
            to={`/demos/${demo.slug}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all"
            style={{ background: demo.accent, color: '#0a0a0a' }}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Explore Live Demo
          </Link>
          <Link
            to="/contact"
            className="flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white/70 transition-all hover:border-white/30 hover:text-white"
          >
            Build this <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

/* ---- Page ---- */

export default function Demos() {
  useSeo({
    title: 'Demo Websites | CampusCreatives',
    description: 'Explore six original premium demo websites — luxury e-commerce, restaurant, real estate, healthcare, education and travel — all built by CampusCreatives.',
    canonical: '/demos',
  })

  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.demos-eyebrow', { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out' })
      gsap.from('.demos-heading', { opacity: 0, y: 30, duration: 0.8, delay: 0.1, ease: 'power3.out' })
      gsap.from('.demos-sub', { opacity: 0, y: 20, duration: 0.7, delay: 0.25, ease: 'power3.out' })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <PageTransition>
      {/* Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-brand-900 py-24 pt-[112px]">
        <div className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgb(36 91 145 / 0.3), transparent)' }}
          aria-hidden="true" />
        <Container className="relative text-center">
          <p className="demos-eyebrow eyebrow mb-5 justify-center text-brand-300">
            <Sparkles className="h-3 w-3" />
            Live Demo Websites
          </p>
          <h1 className="demos-heading mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Websites we can build{' '}
            <span style={{ background: 'linear-gradient(to right, #93c4e8, #bbd8f0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              for your business
            </span>
          </h1>
          <p className="demos-sub mx-auto mt-6 max-w-2xl text-base leading-relaxed text-brand-100/65 sm:text-lg">
            Six original, fully interactive demo websites — each with its own brand identity, 3D experience and real
            functionality. Click any demo to explore it live.
          </p>
        </Container>
      </section>

      {/* Demo grid */}
      <section className="bg-[#07101e] py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {DEMOS.map((demo, i) => <DemoCard key={demo.slug} demo={demo} index={i} />)}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-[#07101e] pb-20">
        <Container>
          <div className="relative overflow-hidden rounded-2xl bg-brand-900 p-10 text-center md:p-16">
            <div className="pointer-events-none absolute inset-0 rounded-2xl"
              style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgb(36 91 145 / 0.25), transparent)' }}
              aria-hidden="true" />
            <h2 className="relative mb-4 text-2xl font-bold text-white sm:text-3xl">Ready to build your own?</h2>
            <p className="relative mx-auto mb-8 max-w-xl text-brand-100/60">
              Every demo here represents something we can build, customised to your brand, your products and your customers.
            </p>
            <Link to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-400 px-8 py-3.5 text-sm font-bold text-brand-950 transition-all hover:bg-brand-300">
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </PageTransition>
  )
}
