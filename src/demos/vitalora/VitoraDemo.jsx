import { lazy, Suspense, useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Phone, MapPin, Clock, Menu, X, Star, ChevronRight, ArrowUpRight, Check, Calendar, Loader2 } from 'lucide-react'
import { BRAND, SERVICES, DOCTORS, TIMESLOTS_AM, TIMESLOTS_PM } from './data.js'
import { bookDemo } from '../shared/bookDemo.js'

gsap.registerPlugin(ScrollTrigger)
const VitoraScene = lazy(() => import('./Scene.jsx'))

function ImgFallback({ src, alt, className, style, fallbackStyle }) {
  const [err, setErr] = useState(false)
  if (err) return <div className={className} style={{ ...fallbackStyle, ...style }} />
  return <img src={src} alt={alt} className={className} style={style} onError={() => setErr(true)} />
}

const C = {
  bg: '#f0f7ff',
  surface: '#ffffff',
  surfaceHover: '#f5f9ff',
  border: '#d1e3f8',
  teal: '#0ea5e9',
  tealDark: '#0369a1',
  tealLight: '#bae6fd',
  navy: '#0f172a',
  text: '#0f172a',
  textMuted: '#475569',
  textFaint: '#94a3b8',
}

function AppointmentModal({ doctor, onClose }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', reason: '' })
  const [confirmed, setConfirmed] = useState(false)
  const [confirmId, setConfirmId] = useState('')
  const [loading, setLoading] = useState(false)

  if (!doctor) return null

  async function handleSubmit(e) {
    e.preventDefault()
    if (step === 1) { setStep(2); return }
    if (!form.time) return
    setLoading(true)
    const result = await bookDemo('appointment', { name: form.name, email: form.email, phone: form.phone, date: form.date, time: form.time, doctor: doctor.name })
    setLoading(false)
    setConfirmId(result.id)
    setConfirmed(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(8px)' }}>
      <div className="w-full max-w-md rounded-2xl shadow-2xl" style={{ background: C.surface, border: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-between border-b p-5" style={{ borderColor: C.border }}>
          <div>
            <h2 className="font-bold" style={{ color: C.text }}>Book Appointment</h2>
            <p className="text-sm" style={{ color: C.textFaint }}>{doctor.name} · {doctor.speciality}</p>
          </div>
          <button onClick={onClose} style={{ color: C.textFaint }}><X className="h-5 w-5" /></button>
        </div>

        {!confirmed ? (
          <form onSubmit={handleSubmit} className="p-5">
            {step === 1 && (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium" style={{ color: C.textFaint }}>Patient Name</label>
                    <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your full name"
                      className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-200"
                      style={{ borderColor: C.border, color: C.text }} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium" style={{ color: C.textFaint }}>Phone</label>
                    <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 ..."
                      className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-200"
                      style={{ borderColor: C.border, color: C.text }} />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium" style={{ color: C.textFaint }}>Email Address</label>
                  <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="you@example.com"
                    className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-200"
                    style={{ borderColor: C.border, color: C.text }} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium" style={{ color: C.textFaint }}>Preferred Date</label>
                  <input required type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                    className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-200"
                    style={{ borderColor: C.border, color: C.text }} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium" style={{ color: C.textFaint }}>Reason for Visit</label>
                  <textarea rows={2} value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} placeholder="Briefly describe your concern..."
                    className="w-full rounded-xl border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-200 resize-none"
                    style={{ borderColor: C.border, color: C.text }} />
                </div>
                <button type="submit" className="w-full rounded-xl py-3 text-sm font-bold text-white hover:opacity-90"
                  style={{ background: C.teal }}>Choose Time Slot →</button>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2 text-sm font-medium" style={{ color: C.textMuted }}>Morning</p>
                  <div className="grid grid-cols-3 gap-2">
                    {TIMESLOTS_AM.map(t => (
                      <button key={t} type="button" onClick={() => setForm(f => ({ ...f, time: t }))}
                        className="rounded-xl py-2 text-sm font-medium transition-all border"
                        style={{
                          borderColor: form.time === t ? C.teal : C.border,
                          background: form.time === t ? `${C.teal}15` : 'white',
                          color: form.time === t ? C.tealDark : C.textMuted,
                        }}>{t}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-sm font-medium" style={{ color: C.textMuted }}>Afternoon</p>
                  <div className="grid grid-cols-3 gap-2">
                    {TIMESLOTS_PM.map(t => (
                      <button key={t} type="button" onClick={() => setForm(f => ({ ...f, time: t }))}
                        className="rounded-xl py-2 text-sm font-medium transition-all border"
                        style={{
                          borderColor: form.time === t ? C.teal : C.border,
                          background: form.time === t ? `${C.teal}15` : 'white',
                          color: form.time === t ? C.tealDark : C.textMuted,
                        }}>{t}</button>
                    ))}
                  </div>
                </div>
                <button type="submit" disabled={!form.time || loading} className="w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white hover:opacity-90 disabled:opacity-40"
                  style={{ background: C.teal }}>
                  {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Processing…</> : 'Confirm Appointment'}
                </button>
              </div>
            )}
          </form>
        ) : (
          <div className="p-8 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full" style={{ background: `${C.teal}15` }}>
              <Check className="h-8 w-8" style={{ color: C.teal }} />
            </div>
            <h3 className="mb-2 text-lg font-bold" style={{ color: C.text }}>Appointment Booked!</h3>
            <p className="mb-1 text-sm" style={{ color: C.textMuted }}>{doctor.name} · {form.date} at {form.time}</p>
            {confirmId && <p className="mb-1 font-mono text-xs font-bold tracking-widest" style={{ color: C.teal }}>#{confirmId}</p>}
            <p className="text-xs" style={{ color: C.textFaint }}>Demo only — no real appointment or payment was processed.</p>
            <button onClick={onClose} className="mt-5 rounded-xl px-6 py-2 text-sm font-semibold text-white hover:opacity-90" style={{ background: C.teal }}>Close</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function VitoraDemo() {
  const [bookingDoctor, setBookingDoctor] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.vitalora-eyebrow', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' })
      gsap.from('.vitalora-title', { opacity: 0, y: 40, duration: 1, delay: 0.15, ease: 'power3.out' })
      gsap.from('.vitalora-sub', { opacity: 0, y: 25, duration: 0.8, delay: 0.3, ease: 'power3.out' })
      gsap.from('.vitalora-cta', { opacity: 0, y: 15, duration: 0.7, delay: 0.45, ease: 'power3.out' })
      gsap.utils.toArray('.vitalora-section').forEach(el => {
        gsap.from(el, { opacity: 0, y: 35, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%', once: true } })
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <div className="vitalora-root min-h-screen" style={{ background: C.bg, color: C.text, fontFamily: '"Inter", system-ui, sans-serif' }}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4 md:px-10"
           style={{ background: 'rgba(240,247,255,0.92)', backdropFilter: 'blur(20px)', borderBottom: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg text-white text-sm font-bold" style={{ background: C.teal }}>V</div>
          <span className="text-lg font-bold tracking-wide" style={{ color: C.text }}>VITALORA</span>
        </div>
        <div className="hidden items-center gap-8 md:flex">
          {['Services', 'Doctors', 'Patient Portal', 'About', 'Contact'].map(item => (
            <button key={item} className="text-sm transition-colors hover:opacity-100" style={{ color: C.textMuted }}>{item}</button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a href={`tel:${BRAND.phone}`} className="hidden items-center gap-2 text-sm md:flex" style={{ color: C.tealDark }}>
            <Phone className="h-4 w-4" />{BRAND.phone}
          </a>
          <button onClick={() => setBookingDoctor(DOCTORS[0])}
            className="hidden rounded-xl px-5 py-2 text-sm font-semibold text-white hover:opacity-90 md:block"
            style={{ background: C.teal }}>Book Appointment</button>
          <button className="md:hidden" style={{ color: C.textMuted }} onClick={() => setMobileMenu(m => !m)}>
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-screen items-center pt-16">
        <div className="absolute inset-0">
          <Suspense fallback={<div style={{ background: C.bg, height: '100%' }} />}>
            <VitoraScene />
          </Suspense>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(240,247,255,0.95) 45%, rgba(240,247,255,0.5))' }} />
        </div>

        <div className="relative z-10 max-w-2xl px-8 py-24 md:px-16">
          <p className="vitalora-eyebrow mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
            style={{ background: `${C.teal}15`, color: C.tealDark, border: `1px solid ${C.tealLight}` }}>
            <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: C.teal }} />
            Now Accepting New Patients
          </p>
          <h1 className="vitalora-title mb-5 text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl" style={{ color: C.text }}>
            Your Health,<br /><span style={{ color: C.teal }}>Expertly Guided</span>
          </h1>
          <p className="vitalora-sub mb-8 max-w-md text-lg leading-relaxed" style={{ color: C.textMuted }}>
            India's most trusted multi-specialty hospital. 50+ specialities, 200+ experienced doctors, and world-class care — all under one roof.
          </p>
          <div className="vitalora-cta flex flex-wrap gap-4">
            <button onClick={() => setBookingDoctor(DOCTORS[0])}
              className="flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white hover:opacity-90"
              style={{ background: C.teal }}>
              <Calendar className="h-4 w-4" /> Book Appointment
            </button>
            <button onClick={() => document.getElementById('vitalora-doctors')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 rounded-xl border px-7 py-3.5 text-sm font-semibold hover:opacity-80"
              style={{ borderColor: C.border, color: C.textMuted }}>
              View Doctors <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Quick stats */}
          <div className="mt-10 flex flex-wrap gap-6">
            {[{ val: '200+', label: 'Expert Doctors' }, { val: '50+', label: 'Specialities' }, { val: '1L+', label: 'Happy Patients' }].map(s => (
              <div key={s.label}>
                <div className="text-2xl font-bold" style={{ color: C.teal }}>{s.val}</div>
                <div className="text-xs" style={{ color: C.textFaint }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="vitalora-section px-6 py-20 md:px-10 lg:px-16" style={{ background: C.surface }}>
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: C.teal }}>What We Treat</p>
          <h2 className="text-3xl font-bold" style={{ color: C.text }}>Speciality Services</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(svc => (
            <div key={svc.id} className="group flex flex-col gap-4 rounded-2xl border p-6 transition-all hover:border-sky-200 hover:shadow-md"
              style={{ borderColor: C.border }}>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
                  style={{ background: `${C.teal}10` }}>{svc.icon}</div>
                <h3 className="font-bold" style={{ color: C.text }}>{svc.name}</h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: C.textMuted }}>{svc.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span style={{ color: C.textFaint }}>{svc.slots} slots available today</span>
                <button className="font-medium" style={{ color: C.teal }}>Book →</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DOCTORS */}
      <section id="vitalora-doctors" className="vitalora-section px-6 py-20 md:px-10 lg:px-16" style={{ background: C.bg }}>
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: C.teal }}>Meet the Team</p>
          <h2 className="text-3xl font-bold" style={{ color: C.text }}>Our Specialist Doctors</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map(doc => (
            <div key={doc.id} className="flex flex-col gap-4 rounded-2xl border p-5 transition-all hover:shadow-md"
              style={{ background: C.surface, borderColor: C.border }}>
              <div className="flex items-center gap-3">
                <ImgFallback src={doc.image} alt={doc.name}
                  className="h-14 w-14 rounded-full object-cover"
                  style={{ border: `2px solid ${C.tealLight}` }}
                  fallbackStyle={{ background: `${C.teal}20` }} />
                <div>
                  <p className="text-sm font-bold leading-tight" style={{ color: C.text }}>{doc.name}</p>
                  <p className="text-xs" style={{ color: C.teal }}>{doc.speciality}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3" style={{ color: i < Math.floor(doc.rating) ? '#f59e0b' : C.border, fill: i < Math.floor(doc.rating) ? '#f59e0b' : 'none' }} />
                  ))}
                </div>
                <span className="text-xs" style={{ color: C.textFaint }}>{doc.rating} ({doc.reviews})</span>
              </div>
              <p className="text-xs leading-relaxed line-clamp-2" style={{ color: C.textMuted }}>{doc.bio}</p>
              <div className="text-xs" style={{ color: C.textFaint }}>
                <span style={{ color: C.tealDark }}>Next: </span>{doc.nextSlot}
              </div>
              <div className="flex flex-wrap gap-1">
                {doc.languages.map(l => (
                  <span key={l} className="rounded-full px-2 py-0.5 text-[0.625rem]"
                    style={{ background: `${C.teal}10`, color: C.tealDark, border: `1px solid ${C.tealLight}` }}>{l}</span>
                ))}
              </div>
              <button onClick={() => setBookingDoctor(doc)}
                className="mt-auto w-full rounded-xl py-2.5 text-sm font-semibold text-white hover:opacity-90"
                style={{ background: C.teal }}>
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CC CTA */}
      <section className="vitalora-section px-6 py-14 text-center" style={{ background: C.surface, borderTop: `1px solid ${C.border}` }}>
        <h2 className="mb-2 text-xl font-bold" style={{ color: C.text }}>Want a website like this?</h2>
        <p className="mb-5 text-sm" style={{ color: C.textMuted }}>CampusCreatives builds premium healthcare and medical websites.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold text-white hover:opacity-90"
          style={{ background: C.teal }}>
          Let's build yours with CampusCreatives <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>

      <footer className="px-8 py-10 text-center" style={{ borderTop: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="flex h-6 w-6 items-center justify-center rounded text-white text-xs font-bold" style={{ background: C.teal }}>V</div>
          <span className="font-bold tracking-wide" style={{ color: C.text }}>VITALORA</span>
        </div>
        <p className="text-xs" style={{ color: C.textFaint }}>
          Demo website built by <Link to="/" className="underline underline-offset-2" style={{ color: C.textMuted }}>CampusCreatives</Link>.
          No real medical appointments are processed.
        </p>
      </footer>

      {bookingDoctor && <AppointmentModal doctor={bookingDoctor} onClose={() => setBookingDoctor(null)} />}
    </div>
  )
}
