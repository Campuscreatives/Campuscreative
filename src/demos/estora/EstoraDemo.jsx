import React, { lazy, Suspense, useState, useEffect, useRef } from 'react'

function ImgFallback({ src, alt, className }) {
  const [err, setErr] = React.useState(false)
  if (err) return <div className={className} style={{ background: 'linear-gradient(135deg, #1a2638, #0f1824)' }} />
  return <img src={src} alt={alt} className={className} onError={() => setErr(true)} />
}
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Search, BedDouble, Bath, Car, MapPin, Maximize2, Menu, X, ArrowUpRight, ChevronRight, Check, Building2, Home, Loader2 } from 'lucide-react'
import { PROPERTIES, PROPERTY_TYPES, STATUS_TYPES, CITIES, BRAND } from './data.js'
import { bookDemo } from '../shared/bookDemo.js'

gsap.registerPlugin(ScrollTrigger)
const EstoraScene = lazy(() => import('./Scene.jsx'))

const C = {
  bg: '#0b1018',
  surface: '#111820',
  surfaceHover: '#16202e',
  border: '#1e2d3d',
  copper: '#c4915a',
  copperLight: '#e8c89a',
  copperDark: '#8b6030',
  cream: '#f0ebe3',
  text: '#f0ebe3',
  textMuted: '#8a9fb5',
  textFaint: '#4d6075',
}

const fmt = (n, status) =>
  status === 'For Rent'
    ? `₹${n.toLocaleString('en-IN')}/mo`
    : `₹${(n / 100000).toFixed(1)}L`

function PropertyCard({ property, onView }) {
  return (
    <div
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1"
      style={{ background: C.surface, border: `1px solid ${C.border}` }}
      onClick={() => onView(property)}
    >
      <div className="relative h-52 overflow-hidden">
        <ImgFallback src={property.image} alt={property.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(11,16,24,0.6), transparent)' }} />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="rounded-full px-2.5 py-1 text-xs font-semibold"
            style={{ background: property.status === 'For Sale' ? `${C.copper}22` : '#1a3a2e', color: property.status === 'For Sale' ? C.copperLight : '#6ee7b7', border: `1px solid ${property.status === 'For Sale' ? C.copperDark : '#065f46'}` }}>
            {property.status}
          </span>
          <span className="rounded-full px-2.5 py-1 text-xs font-semibold"
            style={{ background: 'rgba(0,0,0,0.5)', color: C.textMuted, border: '1px solid rgba(255,255,255,0.1)' }}>
            {property.type}
          </span>
        </div>
        {property.tags[0] && (
          <div className="absolute bottom-3 left-3">
            <span className="rounded-full px-2.5 py-1 text-xs" style={{ background: 'rgba(0,0,0,0.6)', color: C.textMuted }}>✦ {property.tags[0]}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <div className="mb-1 flex items-center gap-1 text-xs" style={{ color: C.textFaint }}>
            <MapPin className="h-3 w-3" />{property.location}
          </div>
          <h3 className="font-semibold leading-snug" style={{ color: C.text }}>{property.name}</h3>
        </div>

        <div className="flex flex-wrap gap-4 text-sm" style={{ color: C.textMuted }}>
          <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" />{property.beds} Beds</span>
          <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" />{property.baths} Baths</span>
          <span className="flex items-center gap-1"><Maximize2 className="h-3.5 w-3.5" />{property.area.toLocaleString()} sq.ft</span>
        </div>

        <div className="flex items-center justify-between pt-2" style={{ borderTop: `1px solid ${C.border}` }}>
          <span className="text-lg font-bold" style={{ color: C.copper }}>{fmt(property.price, property.status)}</span>
          <button className="flex items-center gap-1 text-sm font-medium transition-all hover:opacity-80" style={{ color: C.copperLight }}>
            View Details <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

function PropertyModal({ property, onClose }) {
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [enquiryId, setEnquiryId] = useState('')
  const [loading, setLoading] = useState(false)

  if (!property) return null

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    const result = await bookDemo('enquiry', { name: formData.name, email: formData.email, phone: formData.phone, property: property.name })
    setLoading(false)
    setEnquiryId(result.id)
    setSubmitted(true)
  }

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl"
        style={{ background: '#0f1824', border: `1px solid ${C.border}`, maxHeight: '90vh' }}>
        <button onClick={onClose} className="absolute top-4 right-4 z-10 rounded-full p-1.5" style={{ background: C.border, color: C.textMuted }}>
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-0 md:grid-cols-5">
          {/* Visual */}
          <div className="relative col-span-2 h-56 overflow-hidden md:h-auto">
            <ImgFallback src={property.image} alt={property.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(11,16,24,0.5), transparent)' }} />
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5">
              {property.tags.map(t => (
                <span key={t} className="rounded-full px-2 py-0.5 text-xs" style={{ background: 'rgba(0,0,0,0.6)', color: C.textMuted }}>✦ {t}</span>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="col-span-3 flex flex-col gap-5 p-6">
            <div>
              <div className="mb-1 flex items-center gap-1 text-xs" style={{ color: C.textFaint }}><MapPin className="h-3 w-3" />{property.location}</div>
              <h2 className="text-xl font-bold leading-snug" style={{ color: C.text }}>{property.name}</h2>
              <div className="mt-1 flex gap-2">
                <span className="rounded-full px-2.5 py-1 text-xs font-semibold"
                  style={{ background: `${C.copper}22`, color: C.copperLight, border: `1px solid ${C.copperDark}` }}>{property.status}</span>
                <span className="rounded-full px-2.5 py-1 text-xs"
                  style={{ background: 'rgba(255,255,255,0.05)', color: C.textMuted, border: `1px solid ${C.border}` }}>{property.furnished}</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 text-center text-sm">
              {[
                { icon: BedDouble, label: 'Beds', val: property.beds },
                { icon: Bath, label: 'Baths', val: property.baths },
                { icon: Car, label: 'Parking', val: property.parking },
                { icon: Maximize2, label: 'Area', val: `${property.area.toLocaleString()}` },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="rounded-xl p-3" style={{ background: C.surface, border: `1px solid ${C.border}` }}>
                  <Icon className="mx-auto mb-1 h-4 w-4" style={{ color: C.copper }} />
                  <div className="font-semibold" style={{ color: C.text }}>{val}</div>
                  <div className="text-xs" style={{ color: C.textFaint }}>{label}</div>
                </div>
              ))}
            </div>

            <p className="text-sm leading-relaxed" style={{ color: C.textMuted }}>{property.description}</p>

            <ul className="flex flex-col gap-1.5">
              {property.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm" style={{ color: C.textMuted }}>
                  <span style={{ color: C.copper }}>✦</span> {f}
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
              <div>
                <div className="text-xs" style={{ color: C.textFaint }}>Asking Price</div>
                <div className="text-2xl font-bold" style={{ color: C.copper }}>{fmt(property.price, property.status)}</div>
              </div>
              <button onClick={() => setEnquiryOpen(true)}
                className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold hover:opacity-90"
                style={{ background: C.copper, color: '#0a0a0a' }}>
                Send Enquiry
              </button>
            </div>
          </div>
        </div>

        {enquiryOpen && !submitted && (
          <div className="border-t p-6" style={{ borderColor: C.border }}>
            <h3 className="mb-4 font-semibold" style={{ color: C.text }}>Enquire about this property</h3>
            <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
              <input required value={formData.name} onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} placeholder="Your name"
                className="rounded-xl px-4 py-2.5 text-sm outline-none" style={{ background: '#0b1018', border: `1px solid ${C.border}`, color: C.text }} />
              <input required type="email" value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} placeholder="Email address"
                className="rounded-xl px-4 py-2.5 text-sm outline-none" style={{ background: '#0b1018', border: `1px solid ${C.border}`, color: C.text }} />
              <input value={formData.phone} onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))} placeholder="Phone (optional)"
                className="rounded-xl px-4 py-2.5 text-sm outline-none" style={{ background: '#0b1018', border: `1px solid ${C.border}`, color: C.text }} />
              <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold hover:opacity-90 disabled:opacity-60" style={{ background: C.copper, color: '#0a0a0a' }}>
                {loading ? <><Loader2 className="h-3.5 w-3.5 animate-spin" />Sending…</> : 'Submit Enquiry'}
              </button>
            </form>
          </div>
        )}

        {submitted && (
          <div className="border-t p-6 text-center" style={{ borderColor: C.border }}>
            <Check className="mx-auto mb-2 h-8 w-8" style={{ color: '#6ee7b7' }} />
            <p className="font-semibold" style={{ color: C.text }}>Enquiry submitted!</p>
            {enquiryId && <p className="mt-1 font-mono text-xs font-bold tracking-widest" style={{ color: C.copper }}>#{enquiryId}</p>}
            <p className="text-xs mt-1" style={{ color: C.textFaint }}>Demo only — no real contact was made.</p>
          </div>
        )}
      </div>
    </>
  )
}

export default function EstoraDemo() {
  const [propertyType, setPropertyType] = useState('All')
  const [status, setStatus] = useState('All')
  const [city, setCity] = useState('All Cities')
  const [search, setSearch] = useState('')
  const [viewProperty, setViewProperty] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.estora-eyebrow', { opacity: 0, y: 25, duration: 0.9, ease: 'power3.out' })
      gsap.from('.estora-title', { opacity: 0, y: 50, duration: 1.1, delay: 0.15, ease: 'power3.out' })
      gsap.from('.estora-search', { opacity: 0, y: 30, duration: 0.8, delay: 0.35, ease: 'power3.out' })
      gsap.utils.toArray('.estora-section').forEach(el => {
        gsap.from(el, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  const filtered = PROPERTIES.filter(p =>
    (propertyType === 'All' || p.type === propertyType) &&
    (status === 'All' || p.status === status) &&
    (city === 'All Cities' || p.city === city) &&
    (!search || p.name.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="estora-root min-h-screen" style={{ background: C.bg, color: C.text, fontFamily: '"Inter", system-ui, sans-serif' }}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4 md:px-10"
           style={{ background: 'rgba(11,16,24,0.9)', backdropFilter: 'blur(20px)', borderBottom: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-2">
          <Building2 className="h-5 w-5" style={{ color: C.copper }} />
          <span className="text-lg font-bold tracking-wider" style={{ color: C.text }}>ESTORA</span>
        </div>
        <div className="hidden items-center gap-8 md:flex">
          {['Buy', 'Rent', 'Commercial', 'About'].map(item => (
            <button key={item} className="text-sm transition-colors hover:opacity-100" style={{ color: C.textMuted }}>{item}</button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="hidden rounded-xl px-5 py-2 text-sm font-semibold hover:opacity-90 md:block"
            style={{ background: C.copper, color: '#0a0a0a' }}>List Property</button>
          <button className="md:hidden" style={{ color: C.textMuted }} onClick={() => setMobileMenu(m => !m)}>
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-screen items-center pt-16">
        <div className="absolute inset-0">
          <Suspense fallback={<div style={{ background: C.bg, height: '100%' }} />}>
            <EstoraScene />
          </Suspense>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(11,16,24,0.95) 50%, rgba(11,16,24,0.5))' }} />
        </div>

        <div className="relative z-10 w-full px-8 py-20 md:px-16">
          <p className="estora-eyebrow mb-4 text-[0.6875rem] uppercase tracking-[0.25em]" style={{ color: C.copper }}>
            Premium Real Estate
          </p>
          <h1 className="estora-title mb-6 text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl" style={{ color: C.text }}>
            Find Your<br /><span style={{ color: C.copper }}>Perfect Space</span>
          </h1>
          <p className="mb-10 max-w-lg text-lg leading-relaxed" style={{ color: C.textMuted }}>
            Handpicked luxury residences, villas and commercial spaces across India's most prestigious locations.
          </p>

          {/* Search bar */}
          <div className="estora-search flex max-w-2xl flex-wrap gap-3 rounded-2xl p-3"
            style={{ background: 'rgba(17,24,32,0.95)', border: `1px solid ${C.border}` }}>
            <div className="flex flex-1 items-center gap-2 rounded-xl px-3" style={{ background: '#0b1018', border: `1px solid ${C.border}`, minWidth: '200px' }}>
              <Search className="h-4 w-4 shrink-0" style={{ color: C.textFaint }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or location..."
                className="w-full bg-transparent py-2.5 text-sm outline-none" style={{ color: C.text }} />
            </div>
            <select value={status} onChange={e => setStatus(e.target.value)}
              className="rounded-xl px-3 py-2.5 text-sm outline-none"
              style={{ background: '#0b1018', border: `1px solid ${C.border}`, color: C.textMuted }}>
              {STATUS_TYPES.map(s => <option key={s}>{s}</option>)}
            </select>
            <select value={city} onChange={e => setCity(e.target.value)}
              className="rounded-xl px-3 py-2.5 text-sm outline-none"
              style={{ background: '#0b1018', border: `1px solid ${C.border}`, color: C.textMuted }}>
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <button onClick={() => document.getElementById('estora-listings')?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-xl px-5 py-2.5 text-sm font-semibold hover:opacity-90"
              style={{ background: C.copper, color: '#0a0a0a' }}>
              Search
            </button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="estora-section" style={{ background: C.surface, borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}` }}>
        <div className="flex flex-wrap">
          {[{ val: '1,200+', label: 'Properties Listed' }, { val: '850+', label: 'Deals Closed' }, { val: '12', label: 'Cities Covered' }, { val: '₹2,400 Cr+', label: 'Transactions' }].map((s, i) => (
            <div key={s.label} className="flex flex-1 flex-col items-center py-8 text-center min-w-[140px]"
              style={{ borderRight: i < 3 ? `1px solid ${C.border}` : 'none' }}>
              <div className="text-2xl font-bold" style={{ color: C.copper }}>{s.val}</div>
              <div className="text-xs" style={{ color: C.textFaint }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* LISTINGS */}
      <section id="estora-listings" className="estora-section px-6 py-20 md:px-10 lg:px-16">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold" style={{ color: C.text }}>Featured Listings</h2>
            <p className="mt-1 text-sm" style={{ color: C.textFaint }}>{filtered.length} properties found</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROPERTY_TYPES.map(t => (
              <button key={t} onClick={() => setPropertyType(t)}
                className="rounded-xl px-3 py-1.5 text-sm transition-all"
                style={{
                  background: propertyType === t ? `${C.copper}20` : 'transparent',
                  border: `1px solid ${propertyType === t ? C.copper : C.border}`,
                  color: propertyType === t ? C.copperLight : C.textMuted,
                }}>{t}</button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(p => <PropertyCard key={p.id} property={p} onView={setViewProperty} />)}
        </div>
      </section>

      {/* CC CTA */}
      <section className="estora-section px-6 py-14 text-center" style={{ background: '#0b1018', borderTop: `1px solid ${C.border}` }}>
        <h2 className="mb-2 text-xl font-bold" style={{ color: C.text }}>Want a website like this?</h2>
        <p className="mb-5 text-sm" style={{ color: C.textMuted }}>CampusCreatives builds premium real estate platforms for developers and brokers.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold hover:opacity-90"
          style={{ background: C.copper, color: '#0a0a0a' }}>
          Let's build yours with CampusCreatives <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>

      <footer className="px-8 py-10 text-center" style={{ borderTop: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-center gap-2 mb-2">
          <Building2 className="h-4 w-4" style={{ color: C.copper }} />
          <span className="font-bold tracking-wider" style={{ color: C.text }}>ESTORA</span>
        </div>
        <p className="text-xs" style={{ color: C.textFaint }}>
          Demo website built by <Link to="/" className="underline underline-offset-2" style={{ color: C.textMuted }}>CampusCreatives</Link>.
          No real properties are listed.
        </p>
      </footer>

      {viewProperty && <PropertyModal property={viewProperty} onClose={() => setViewProperty(null)} />}
    </div>
  )
}
