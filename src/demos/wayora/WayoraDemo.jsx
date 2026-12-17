import { lazy, Suspense, useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, Calendar, Users, MapPin, ArrowUpRight, ChevronRight, Menu, X, Search, Check, Globe, Compass, Loader2 } from 'lucide-react'
import { BRAND, DESTINATIONS, REGIONS, CATEGORIES, HOTELS } from './data.js'
import { bookDemo } from '../shared/bookDemo.js'

gsap.registerPlugin(ScrollTrigger)
const WayoraScene = lazy(() => import('./Scene.jsx'))

function ImgFallback({ src, alt, className, style, fallbackStyle }) {
  const [err, setErr] = useState(false)
  if (err) return <div className={className} style={{ ...fallbackStyle, ...style }} />
  return <img src={src} alt={alt} className={className} style={style} onError={() => setErr(true)} />
}

const C = {
  bg: '#030f1c',
  surface: '#071424',
  surfaceHover: '#0c1e32',
  border: '#0e2540',
  teal: '#0ea5b8',
  tealLight: '#67e8f9',
  sand: '#f5d78a',
  sandDark: '#d4a84b',
  text: '#f0f9ff',
  textMuted: '#93c5d8',
  textFaint: '#3d6a84',
}

const fmt = (n) => `₹${n.toLocaleString('en-IN')}`

function DestinationCard({ dest, onView }) {
  return (
    <div className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1"
      style={{ background: C.surface, border: `1px solid ${C.border}` }}
      onClick={() => onView(dest)}>
      {/* Visual */}
      <div className="relative h-52 overflow-hidden" style={{ background: `linear-gradient(135deg, #071424, #0e1e30)` }}>
        {dest.image
          ? <img src={dest.image} alt={dest.name} className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-110" />
          : null}
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${C.bg}cc, transparent 60%)` }} />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="rounded-full px-2.5 py-1 text-xs font-semibold"
            style={{ background: `${C.teal}20`, color: C.tealLight, border: `1px solid ${C.teal}40` }}>{dest.region}</span>
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="rounded-full px-2 py-1 text-xs"
            style={{ background: 'rgba(0,0,0,0.6)', color: C.textMuted }}>{dest.duration}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <div className="mb-1 flex items-center gap-1 text-xs" style={{ color: C.textFaint }}>
            <MapPin className="h-3 w-3" />{dest.country}
          </div>
          <h3 className="text-lg font-bold" style={{ color: C.text }}>{dest.name}</h3>
          <p className="text-xs italic" style={{ color: C.teal }}>{dest.highlight}</p>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3 w-3" style={{ color: i < Math.floor(dest.rating) ? C.sand : C.border, fill: i < Math.floor(dest.rating) ? C.sand : 'none' }} />
            ))}
          </div>
          <span className="text-xs" style={{ color: C.textFaint }}>{dest.rating} ({dest.reviews.toLocaleString()})</span>
        </div>

        <div className="flex flex-wrap gap-1">
          {dest.tags.slice(0, 2).map(t => (
            <span key={t} className="rounded-full px-2 py-0.5 text-[0.625rem]"
              style={{ background: `${C.teal}10`, color: C.textMuted, border: `1px solid ${C.border}` }}>{t}</span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2" style={{ borderTop: `1px solid ${C.border}` }}>
          <div>
            <div className="text-xs" style={{ color: C.textFaint }}>Starting from</div>
            <div className="text-lg font-bold" style={{ color: C.sand }}>{fmt(dest.price)}</div>
          </div>
          <button className="flex items-center gap-1 text-sm font-medium transition-all" style={{ color: C.tealLight }}>
            Explore <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

function DestinationModal({ dest, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', date: '', guests: '2 Guests', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [bookingId, setBookingId] = useState('')
  const [loading, setLoading] = useState(false)

  if (!dest) return null

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    const result = await bookDemo('booking', { name: form.name, email: form.email, date: form.date, guests: form.guests, destination: dest.name })
    setLoading(false)
    setBookingId(result.id)
    setSubmitted(true)
  }

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl"
        style={{ background: '#071424', border: `1px solid ${C.border}`, maxHeight: '90vh' }}>
        <button onClick={onClose} className="absolute top-4 right-4 z-10 rounded-full p-1.5" style={{ background: C.border, color: C.textMuted }}>
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-0 md:grid-cols-5">
          {/* Visual */}
          <div className="relative col-span-2 h-56 md:h-auto overflow-hidden" style={{ background: `linear-gradient(135deg, #0a1e30, #061018)` }}>
            {dest.image && <img src={dest.image} alt={dest.name} className="absolute inset-0 h-full w-full object-cover opacity-70" />}
            <div className="absolute bottom-4 left-4">
              <div className="text-xl font-bold" style={{ color: C.text }}>{dest.name}</div>
              <div className="text-sm" style={{ color: C.teal }}>{dest.country}</div>
            </div>
          </div>

          {/* Details */}
          <div className="col-span-3 flex flex-col gap-5 p-6">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="rounded-full px-2.5 py-1 text-xs font-semibold"
                  style={{ background: `${C.teal}20`, color: C.tealLight, border: `1px solid ${C.teal}40` }}>{dest.category}</span>
                <span className="text-xs" style={{ color: C.textFaint }}>{dest.duration}</span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: C.textMuted }}>{dest.description}</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {dest.tags.map(t => (
                <span key={t} className="rounded-full px-2.5 py-1 text-xs"
                  style={{ background: `${C.teal}10`, color: C.textMuted, border: `1px solid ${C.border}` }}>✦ {t}</span>
              ))}
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <p className="font-semibold text-sm" style={{ color: C.text }}>Enquire about this trip</p>
                <div className="grid grid-cols-2 gap-3">
                  <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name"
                    className="rounded-xl px-3 py-2.5 text-sm outline-none"
                    style={{ background: '#030f1c', border: `1px solid ${C.border}`, color: C.text }} />
                  <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="Email"
                    className="rounded-xl px-3 py-2.5 text-sm outline-none"
                    style={{ background: '#030f1c', border: `1px solid ${C.border}`, color: C.text }} />
                  <input required type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                    className="rounded-xl px-3 py-2.5 text-sm outline-none"
                    style={{ background: '#030f1c', border: `1px solid ${C.border}`, color: C.text }} />
                  <select value={form.guests} onChange={e => setForm(f => ({ ...f, guests: e.target.value }))}
                    className="rounded-xl px-3 py-2.5 text-sm outline-none"
                    style={{ background: '#030f1c', border: `1px solid ${C.border}`, color: C.text }}>
                    {['1 Guest', '2 Guests', '3 Guests', '4+ Guests'].map(g => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div className="flex items-center justify-between pt-2" style={{ borderTop: `1px solid ${C.border}` }}>
                  <div>
                    <div className="text-xs" style={{ color: C.textFaint }}>Starting from</div>
                    <div className="text-xl font-bold" style={{ color: C.sand }}>{fmt(dest.price)}</div>
                  </div>
                  <button type="submit" disabled={loading} className="flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold hover:opacity-90 disabled:opacity-60"
                    style={{ background: C.teal, color: '#030f1c' }}>
                    {loading ? <><Loader2 className="h-3.5 w-3.5 animate-spin" />Processing…</> : 'Send Enquiry'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col items-center gap-3 py-4 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: `${C.teal}20` }}>
                  <Check className="h-6 w-6" style={{ color: C.teal }} />
                </div>
                <p className="font-semibold" style={{ color: C.text }}>Enquiry sent!</p>
                {bookingId && <p className="font-mono text-xs font-bold tracking-widest" style={{ color: C.sand }}>#{bookingId}</p>}
                <p className="text-xs" style={{ color: C.textFaint }}>Demo only — no real booking or payment was processed.</p>
                <button onClick={onClose} className="rounded-xl px-5 py-2 text-sm font-semibold"
                  style={{ background: C.teal, color: '#030f1c' }}>Close</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default function WayoraDemo() {
  const [region, setRegion] = useState('All')
  const [category, setCategory] = useState('All')
  const [viewDest, setViewDest] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.wayora-eyebrow', { opacity: 0, y: 20, duration: 0.9, ease: 'power3.out' })
      gsap.from('.wayora-title', { opacity: 0, y: 50, duration: 1.1, delay: 0.15, ease: 'power3.out' })
      gsap.from('.wayora-sub', { opacity: 0, y: 30, duration: 0.9, delay: 0.3, ease: 'power3.out' })
      gsap.utils.toArray('.wayora-section').forEach(el => {
        gsap.from(el, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  const filtered = DESTINATIONS.filter(d =>
    (region === 'All' || d.region === region) &&
    (category === 'All' || d.category === category)
  )

  return (
    <div className="wayora-root min-h-screen" style={{ background: C.bg, color: C.text, fontFamily: '"Inter", system-ui, sans-serif' }}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4 md:px-10"
           style={{ background: 'rgba(3,15,28,0.9)', backdropFilter: 'blur(20px)', borderBottom: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5" style={{ color: C.teal }} />
          <span className="text-lg font-bold tracking-wider" style={{ color: C.text }}>WAYORA</span>
        </div>
        <div className="hidden items-center gap-8 md:flex">
          {['Destinations', 'Hotels', 'Experiences', 'About'].map(item => (
            <button key={item} className="text-sm transition-colors hover:opacity-100" style={{ color: C.textMuted }}>{item}</button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="hidden rounded-xl px-5 py-2 text-sm font-semibold hover:opacity-90 md:block"
            style={{ background: C.teal, color: '#030f1c' }}>Plan My Trip</button>
          <button className="md:hidden" style={{ color: C.textMuted }} onClick={() => setMobileMenu(m => !m)}>
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-screen items-center pt-16">
        <div className="absolute inset-0">
          <Suspense fallback={<div style={{ background: C.bg, height: '100%' }} />}>
            <WayoraScene />
          </Suspense>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(3,15,28,0.95) 45%, rgba(3,15,28,0.4))' }} />
        </div>

        <div className="relative z-10 max-w-2xl px-8 py-24 md:px-16">
          <p className="wayora-eyebrow mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest"
            style={{ background: `${C.teal}18`, color: C.tealLight, border: `1px solid ${C.teal}40` }}>
            <Globe className="h-3.5 w-3.5" />
            Handcrafted Journeys
          </p>
          <h1 className="wayora-title mb-5 text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl" style={{ color: C.text }}>
            The World<br />Is <span style={{ color: C.sand }}>Waiting</span>
          </h1>
          <p className="wayora-sub mb-8 max-w-md text-lg leading-relaxed" style={{ color: C.textMuted }}>
            Carefully curated journeys to the world's most extraordinary places. Every detail planned, every moment unforgettable.
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => document.getElementById('wayora-destinations')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold hover:opacity-90"
              style={{ background: C.teal, color: '#030f1c' }}>
              Explore Destinations <ChevronRight className="h-4 w-4" />
            </button>
            <button className="flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold"
              style={{ background: 'transparent', border: `1px solid ${C.border}`, color: C.textMuted }}>
              View Hotels
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-8">
            {[{ val: '120+', label: 'Destinations' }, { val: '50K+', label: 'Happy Travellers' }, { val: '15 Yrs', label: 'Expertise' }].map(s => (
              <div key={s.label}>
                <div className="text-2xl font-bold" style={{ color: C.sand }}>{s.val}</div>
                <div className="text-xs" style={{ color: C.textFaint }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="wayora-destinations" className="wayora-section px-6 py-20 md:px-10 lg:px-16">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold" style={{ color: C.text }}>Dream Destinations</h2>
            <p className="mt-1 text-sm" style={{ color: C.textFaint }}>{filtered.length} journeys available</p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              {REGIONS.map(r => (
                <button key={r} onClick={() => setRegion(r)}
                  className="rounded-xl px-3 py-1.5 text-sm transition-all"
                  style={{ background: region === r ? `${C.teal}20` : 'transparent', border: `1px solid ${region === r ? C.teal : C.border}`, color: region === r ? C.tealLight : C.textMuted }}>
                  {r}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setCategory(cat)}
                  className="rounded-xl px-3 py-1.5 text-xs transition-all"
                  style={{ background: category === cat ? `${C.sand}15` : 'transparent', border: `1px solid ${category === cat ? C.sandDark : C.border}`, color: category === cat ? C.sand : C.textFaint }}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(d => <DestinationCard key={d.id} dest={d} onView={setViewDest} />)}
        </div>
      </section>

      {/* HOTELS */}
      <section className="wayora-section px-6 py-20 md:px-10" style={{ background: C.surface }}>
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: C.teal }}>Handpicked Properties</p>
          <h2 className="text-3xl font-bold" style={{ color: C.text }}>Exclusive Hotels</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOTELS.map(hotel => (
            <div key={hotel.id} className="flex flex-col gap-4 rounded-2xl p-5" style={{ background: C.bg, border: `1px solid ${C.border}` }}>
              <div className="flex items-center gap-3">
                <ImgFallback src={hotel.image} alt={hotel.name}
                  className="h-12 w-12 rounded-xl object-cover"
                  fallbackStyle={{ background: `${C.teal}10` }} />
                <div>
                  <p className="font-bold text-sm leading-tight" style={{ color: C.text }}>{hotel.name}</p>
                  <p className="text-xs flex items-center gap-0.5">
                    <MapPin className="h-3 w-3" style={{ color: C.teal }} />
                    <span style={{ color: C.textFaint }}>{hotel.location}</span>
                  </p>
                </div>
              </div>
              <div className="flex">
                {Array.from({ length: hotel.stars }).map((_, i) => (
                  <Star key={i} className="h-3 w-3" style={{ color: C.sand, fill: C.sand }} />
                ))}
              </div>
              <div className="flex flex-wrap gap-1">
                {hotel.amenities.slice(0, 3).map(a => (
                  <span key={a} className="rounded-full px-2 py-0.5 text-[0.625rem]"
                    style={{ background: `${C.teal}10`, color: C.textMuted, border: `1px solid ${C.border}` }}>{a}</span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-2" style={{ borderTop: `1px solid ${C.border}` }}>
                <div>
                  <div className="text-sm font-bold" style={{ color: C.sand }}>{fmt(hotel.price)}</div>
                  <div className="text-xs" style={{ color: C.textFaint }}>per night</div>
                </div>
                <button className="text-xs font-medium" style={{ color: C.tealLight }}>Book →</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CC CTA */}
      <section className="wayora-section px-6 py-14 text-center" style={{ background: '#030f1c', borderTop: `1px solid ${C.border}` }}>
        <h2 className="mb-2 text-xl font-bold" style={{ color: C.text }}>Want a website like this?</h2>
        <p className="mb-5 text-sm" style={{ color: C.textMuted }}>CampusCreatives builds stunning travel and hospitality websites.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold hover:opacity-90"
          style={{ background: C.teal, color: '#030f1c' }}>
          Let's build yours with CampusCreatives <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>

      <footer className="px-8 py-10 text-center" style={{ borderTop: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-center gap-2 mb-2">
          <Compass className="h-4 w-4" style={{ color: C.teal }} />
          <span className="font-bold tracking-wider" style={{ color: C.text }}>WAYORA</span>
        </div>
        <p className="text-xs" style={{ color: C.textFaint }}>
          Demo website built by <Link to="/" className="underline underline-offset-2" style={{ color: C.textMuted }}>CampusCreatives</Link>.
          No real bookings are processed.
        </p>
      </footer>

      {viewDest && <DestinationModal dest={viewDest} onClose={() => setViewDest(null)} />}
    </div>
  )
}
