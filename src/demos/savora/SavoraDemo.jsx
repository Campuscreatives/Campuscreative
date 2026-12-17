import React, { lazy, Suspense, useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Clock, MapPin, Phone, Menu as MenuIcon, X, ChevronRight, Star, ArrowUpRight, Check, Loader2 } from 'lucide-react'
import { BRAND, MENU, CHEFS, TIMESLOTS } from './data.js'
import { bookDemo } from '../shared/bookDemo.js'

gsap.registerPlugin(ScrollTrigger)
const SavoraScene = lazy(() => import('./Scene.jsx'))

const C = {
  bg: '#100b08',
  surface: '#1a1208',
  border: '#2e1e12',
  amber: '#d4854a',
  amberLight: '#f2d4b8',
  burgundy: '#8b1a1a',
  cream: '#f5ede3',
  text: '#f5ede3',
  textMuted: '#a08870',
  textFaint: '#6b5540',
}

const fmt = (n) => `₹${n.toLocaleString('en-IN')}`

function ImgFallback({ src, alt, className, fallback }) {
  const [err, setErr] = React.useState(false)
  if (err) return <div className={className} style={{ background: fallback || `${C.amber}12` }} />
  return <img src={src} alt={alt} className={className} onError={() => setErr(true)} />
}

function MenuCard({ item }) {
  return (
    <div className="group flex gap-5 rounded-xl p-4 transition-all" style={{ background: C.surface, border: `1px solid ${C.border}` }}>
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl">
        <ImgFallback src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-semibold" style={{ color: C.text }}>{item.name}</span>
            {item.chef && <span className="ml-2 rounded-full px-2 py-0.5 text-[0.5625rem] font-bold uppercase tracking-wider" style={{ background: `${C.burgundy}30`, color: '#fca5a5', border: `1px solid ${C.burgundy}` }}>Chef's Special</span>}
          </div>
          <span className="shrink-0 font-semibold" style={{ color: C.amber }}>{fmt(item.price)}</span>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: C.textMuted }}>{item.desc}</p>
      </div>
    </div>
  )
}

function ReservationForm({ onClose, onSuccess }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2', occasion: '' })
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (step < 2) { setStep(2); return }
    if (!form.time) return
    setLoading(true)
    const result = await bookDemo('reservation', { name: form.name, email: form.email, phone: form.phone, date: form.date, time: form.time, guests: form.guests })
    setLoading(false)
    onSuccess({ ...form, id: result.id })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}>
      <div className="w-full max-w-lg rounded-2xl" style={{ background: '#1a1208', border: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-between border-b p-5" style={{ borderColor: C.border }}>
          <div>
            <h2 className="text-lg font-bold" style={{ color: C.text }}>Reserve a Table</h2>
            <p className="text-sm" style={{ color: C.textFaint }}>Step {step} of 2</p>
          </div>
          <button onClick={onClose} style={{ color: C.textMuted }}><X className="h-5 w-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs" style={{ color: C.textFaint }}>Full Name</label>
                  <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                    style={{ background: '#0f0a07', border: `1px solid ${C.border}`, color: C.text }} />
                </div>
                <div>
                  <label className="mb-1 block text-xs" style={{ color: C.textFaint }}>Phone</label>
                  <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                    style={{ background: '#0f0a07', border: `1px solid ${C.border}`, color: C.text }} />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs" style={{ color: C.textFaint }}>Email Address</label>
                <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                  style={{ background: '#0f0a07', border: `1px solid ${C.border}`, color: C.text }} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs" style={{ color: C.textFaint }}>Date</label>
                  <input required type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                    className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                    style={{ background: '#0f0a07', border: `1px solid ${C.border}`, color: C.text }} />
                </div>
                <div>
                  <label className="mb-1 block text-xs" style={{ color: C.textFaint }}>Guests</label>
                  <select value={form.guests} onChange={e => setForm(f => ({ ...f, guests: e.target.value }))}
                    className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                    style={{ background: '#0f0a07', border: `1px solid ${C.border}`, color: C.text }}>
                    {['1','2','3','4','5','6','7','8+'].map(n => <option key={n}>{n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs" style={{ color: C.textFaint }}>Occasion</label>
                  <select value={form.occasion} onChange={e => setForm(f => ({ ...f, occasion: e.target.value }))}
                    className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                    style={{ background: '#0f0a07', border: `1px solid ${C.border}`, color: C.text }}>
                    <option value="">None</option>
                    {['Birthday','Anniversary','Business','Proposal','Other'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full rounded-xl py-3 text-sm font-bold transition-all hover:opacity-90"
                style={{ background: C.amber, color: '#0a0a0a' }}>
                Choose Time Slot →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-5">
              <p className="text-sm" style={{ color: C.textMuted }}>Available slots for {form.date || 'your selected date'}:</p>
              <div className="grid grid-cols-3 gap-3">
                {TIMESLOTS.map(t => (
                  <button key={t} type="button" onClick={() => setForm(f => ({ ...f, time: t }))}
                    className="rounded-xl py-2.5 text-sm font-medium transition-all"
                    style={{
                      background: form.time === t ? `${C.amber}25` : 'transparent',
                      border: `1px solid ${form.time === t ? C.amber : C.border}`,
                      color: form.time === t ? C.amberLight : C.textMuted,
                    }}>{t}</button>
                ))}
              </div>
              <div className="rounded-xl p-4 text-sm" style={{ background: '#0f0a07', border: `1px solid ${C.border}` }}>
                <p style={{ color: C.textMuted }}>Confirming for: <span style={{ color: C.text }}>{form.name}</span> · {form.guests} guests · {form.time || 'No time selected'}</p>
              </div>
              <button type="submit" disabled={!form.time || loading} className="w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all hover:opacity-90 disabled:opacity-40"
                style={{ background: C.amber, color: '#0a0a0a' }}>
                {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Processing…</> : 'Confirm Reservation'}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

function ConfirmationScreen({ data, onDone }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}>
      <div className="w-full max-w-sm rounded-2xl p-8 text-center" style={{ background: '#1a1208', border: `1px solid ${C.amber}` }}>
        <div className="mb-5 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full" style={{ background: `${C.amber}20`, border: `2px solid ${C.amber}` }}>
            <Check className="h-8 w-8" style={{ color: C.amber }} />
          </div>
        </div>
        <h2 className="mb-2 text-xl font-bold" style={{ color: C.text }}>Reservation Confirmed</h2>
        <p className="mb-1 text-sm" style={{ color: C.textMuted }}>We look forward to welcoming you, {data.name}.</p>
        <p className="mb-5 font-mono text-xs font-bold tracking-widest" style={{ color: C.amber }}>#{data.id}</p>
        <div className="mb-6 rounded-xl p-4 text-left text-sm" style={{ background: '#0f0a07', border: `1px solid ${C.border}` }}>
          <div className="flex justify-between py-1"><span style={{ color: C.textFaint }}>Date</span><span style={{ color: C.text }}>{data.date}</span></div>
          <div className="flex justify-between py-1"><span style={{ color: C.textFaint }}>Time</span><span style={{ color: C.text }}>{data.time}</span></div>
          <div className="flex justify-between py-1"><span style={{ color: C.textFaint }}>Guests</span><span style={{ color: C.text }}>{data.guests}</span></div>
          {data.occasion && <div className="flex justify-between py-1"><span style={{ color: C.textFaint }}>Occasion</span><span style={{ color: C.text }}>{data.occasion}</span></div>}
        </div>
        <p className="mb-4 text-xs" style={{ color: C.textFaint }}>Demo only — no real reservation or payment was processed.</p>
        <button onClick={onDone} className="w-full rounded-xl py-2.5 text-sm font-semibold"
          style={{ background: C.amber, color: '#0a0a0a' }}>Close</button>
      </div>
    </div>
  )
}

export default function SavoraDemo() {
  const [activeCategory, setActiveCategory] = useState('Starters')
  const [reservationOpen, setReservationOpen] = useState(false)
  const [confirmation, setConfirmation] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.savora-eyebrow', { opacity: 0, y: 25, duration: 0.9, ease: 'power3.out' })
      gsap.from('.savora-title', { opacity: 0, y: 50, duration: 1.1, delay: 0.15, ease: 'power3.out' })
      gsap.from('.savora-sub', { opacity: 0, y: 30, duration: 0.9, delay: 0.3, ease: 'power3.out' })
      gsap.from('.savora-cta', { opacity: 0, y: 20, duration: 0.8, delay: 0.5, ease: 'power3.out' })
      gsap.utils.toArray('.savora-section').forEach(el => {
        gsap.from(el, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  const activeMenu = MENU.find(m => m.category === activeCategory)

  return (
    <div className="savora-root min-h-screen" style={{ background: C.bg, color: C.text, fontFamily: 'Georgia, "Times New Roman", serif' }}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4 md:px-10"
           style={{ background: 'rgba(16,11,8,0.88)', backdropFilter: 'blur(20px)', borderBottom: `1px solid ${C.border}` }}>
        <div>
          <span className="text-xl font-bold tracking-[0.2em]" style={{ color: C.amber }}>SAVORA</span>
        </div>
        <div className="hidden items-center gap-8 md:flex">
          {['Menu', 'Chefs', 'Events', 'About'].map(item => (
            <button key={item} className="text-sm tracking-wider transition-colors hover:opacity-100" style={{ color: C.textMuted }}>{item}</button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setReservationOpen(true)}
            className="hidden rounded-xl px-5 py-2 text-sm font-semibold transition-all hover:opacity-90 md:block"
            style={{ background: C.amber, color: '#0a0a0a' }}>
            Reserve a Table
          </button>
          <button className="md:hidden" style={{ color: C.textMuted }} onClick={() => setMobileMenu(m => !m)}>
            {mobileMenu ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileMenu && (
        <div className="fixed inset-x-0 top-[65px] z-20 p-4 md:hidden" style={{ background: '#1a1208', borderBottom: `1px solid ${C.border}` }}>
          {['Menu', 'Chefs', 'Events', 'About'].map(item => (
            <button key={item} className="block w-full py-3 text-left text-sm" style={{ color: C.textMuted, borderBottom: `1px solid ${C.border}` }}>{item}</button>
          ))}
          <button onClick={() => { setReservationOpen(true); setMobileMenu(false) }}
            className="mt-3 w-full rounded-xl py-3 text-sm font-semibold"
            style={{ background: C.amber, color: '#0a0a0a' }}>Reserve a Table</button>
        </div>
      )}

      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-screen items-center pt-16">
        <div className="absolute inset-0">
          <Suspense fallback={<div style={{ background: C.bg, height: '100%' }} />}>
            <SavoraScene />
          </Suspense>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(16,11,8,0.92) 45%, rgba(16,11,8,0.4))' }} />
        </div>
        <div className="relative z-10 max-w-2xl px-8 py-24 md:px-16">
          <p className="savora-eyebrow mb-4 text-[0.6875rem] uppercase tracking-[0.25em]" style={{ color: C.amber }}>
            Fine Dining · Mumbai
          </p>
          <h1 className="savora-title mb-5 text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl" style={{ color: C.text }}>
            A Dining<br />
            Experience<br />
            <span style={{ color: C.amber }}>Reimagined</span>
          </h1>
          <p className="savora-sub mb-8 max-w-md text-lg leading-relaxed" style={{ color: C.textMuted }}>
            Where classical French mastery meets the soul of South Asian cuisine. Every plate, a conversation. Every evening, unforgettable.
          </p>
          <div className="savora-cta flex flex-wrap gap-4">
            <button onClick={() => setReservationOpen(true)}
              className="flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold hover:opacity-90"
              style={{ background: C.amber, color: '#0a0a0a' }}>
              Reserve Your Table
            </button>
            <button onClick={() => document.getElementById('savora-menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold"
              style={{ background: 'transparent', border: `1px solid ${C.border}`, color: C.textMuted }}>
              View Menu <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[0.625rem] uppercase tracking-[0.2em]" style={{ color: C.textMuted }}>Scroll</span>
          <div className="h-8 w-px" style={{ background: C.border }} />
        </div>
      </section>

      {/* INFO STRIP */}
      <section className="savora-section py-6" style={{ background: C.surface, borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}` }}>
        <div className="flex flex-wrap items-center justify-center gap-8 px-6 text-sm">
          <span className="flex items-center gap-2" style={{ color: C.textMuted }}><MapPin className="h-4 w-4" style={{ color: C.amber }} />{BRAND.address}</span>
          <span className="flex items-center gap-2" style={{ color: C.textMuted }}><Clock className="h-4 w-4" style={{ color: C.amber }} />{BRAND.hours}</span>
          <span className="flex items-center gap-2" style={{ color: C.textMuted }}><Phone className="h-4 w-4" style={{ color: C.amber }} />{BRAND.phone}</span>
        </div>
      </section>

      {/* MENU */}
      <section id="savora-menu" className="savora-section px-6 py-20 md:px-10 lg:px-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-[0.6875rem] uppercase tracking-[0.2em]" style={{ color: C.amber }}>Curated Seasonal Menu</p>
          <h2 className="mb-6 text-4xl font-bold tracking-tight" style={{ color: C.text }}>The Menu</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {MENU.map(cat => (
              <button key={cat.category} onClick={() => setActiveCategory(cat.category)}
                className="rounded-xl px-5 py-2 text-sm font-medium transition-all"
                style={{
                  background: activeCategory === cat.category ? `${C.amber}20` : 'transparent',
                  border: `1px solid ${activeCategory === cat.category ? C.amber : C.border}`,
                  color: activeCategory === cat.category ? C.amberLight : C.textMuted,
                }}>{cat.category}</button>
            ))}
          </div>
        </div>
        {activeMenu && (
          <div className="mx-auto max-w-3xl grid gap-4">
            {activeMenu.items.map(item => <MenuCard key={item.id} item={item} />)}
          </div>
        )}
        <div className="mt-8 text-center">
          <p className="text-sm italic" style={{ color: C.textFaint }}>
            Prices are exclusive of taxes. Menu subject to seasonal availability. ✦ All dishes are prepared with locally sourced ingredients.
          </p>
        </div>
      </section>

      {/* CHEFS */}
      <section className="savora-section px-6 py-20 md:px-10" style={{ background: C.surface }}>
        <div className="mb-12 text-center">
          <p className="mb-3 text-[0.6875rem] uppercase tracking-[0.2em]" style={{ color: C.amber }}>The Creative Force</p>
          <h2 className="text-4xl font-bold" style={{ color: C.text }}>Meet the Chefs</h2>
        </div>
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {CHEFS.map(chef => (
            <div key={chef.name} className="rounded-2xl p-7" style={{ background: C.bg, border: `1px solid ${C.border}` }}>
              <div className="mb-4 flex items-center gap-4">
                <div className="h-16 w-16 overflow-hidden rounded-full" style={{ border: `2px solid ${C.amber}40` }}>
                  <ImgFallback src={chef.image} alt={chef.name} className="h-full w-full object-cover" fallback={`${C.amber}18`} />
                </div>
                <div>
                  <p className="font-bold" style={{ color: C.text }}>{chef.name}</p>
                  <p className="text-sm" style={{ color: C.amber }}>{chef.title}</p>
                </div>
              </div>
              <p className="mb-4 text-sm leading-relaxed" style={{ color: C.textMuted }}>{chef.bio}</p>
              <div className="flex flex-wrap gap-2">
                {chef.accolades.map(a => (
                  <span key={a} className="rounded-full px-2.5 py-1 text-xs"
                    style={{ background: `${C.burgundy}20`, color: '#fca5a5', border: `1px solid ${C.burgundy}40` }}>{a}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESERVATION CTA */}
      <section className="savora-section px-6 py-20 text-center md:px-10"
        style={{ background: `linear-gradient(135deg, #1a0d08, #0a0a0f)`, borderTop: `1px solid ${C.border}` }}>
        <p className="mb-3 text-[0.6875rem] uppercase tracking-[0.2em]" style={{ color: C.amber }}>Reserve Your Evening</p>
        <h2 className="mb-4 text-3xl font-bold" style={{ color: C.text }}>An Evening to Remember</h2>
        <p className="mb-8 text-sm" style={{ color: C.textMuted }}>Tables are limited. Reserve yours for an extraordinary dining experience.</p>
        <button onClick={() => setReservationOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-bold hover:opacity-90"
          style={{ background: C.amber, color: '#0a0a0a' }}>
          Reserve a Table
        </button>
      </section>

      {/* CC CTA */}
      <section className="savora-section px-6 py-14 text-center" style={{ background: '#0f0a07', borderTop: `1px solid ${C.border}` }}>
        <h2 className="mb-2 text-xl font-bold" style={{ color: C.text }}>Want a website like this?</h2>
        <p className="mb-5 text-sm" style={{ color: C.textMuted }}>CampusCreatives builds premium restaurant and hospitality websites.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold hover:opacity-90"
          style={{ background: C.amber, color: '#0a0a0a' }}>
          Let's build yours with CampusCreatives <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>

      <footer className="px-8 py-10 text-center" style={{ borderTop: `1px solid ${C.border}` }}>
        <span className="text-lg font-bold tracking-[0.2em]" style={{ color: C.amber }}>SAVORA</span>
        <p className="mt-2 text-xs" style={{ color: C.textFaint }}>
          Demo website built by <Link to="/" className="underline underline-offset-2" style={{ color: C.textMuted }}>CampusCreatives</Link>.
          No real reservations are accepted.
        </p>
      </footer>

      {reservationOpen && !confirmation && <ReservationForm onClose={() => setReservationOpen(false)} onSuccess={(data) => { setReservationOpen(false); setConfirmation(data) }} />}
      {confirmation && <ConfirmationScreen data={confirmation} onDone={() => setConfirmation(null)} />}
    </div>
  )
}
