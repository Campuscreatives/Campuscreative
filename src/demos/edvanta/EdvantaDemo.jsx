import { lazy, Suspense, useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, Users, Clock, Award, ArrowUpRight, ChevronRight, Menu, X, BookOpen, Check, Loader2 } from 'lucide-react'
import { BRAND, COURSES, CATEGORIES, FACULTY } from './data.js'
import { bookDemo } from '../shared/bookDemo.js'

gsap.registerPlugin(ScrollTrigger)
const EdvantaScene = lazy(() => import('./Scene.jsx'))

function ImgFallback({ src, alt, className, style, fallbackStyle }) {
  const [err, setErr] = useState(false)
  if (err) return <div className={className} style={{ ...fallbackStyle, ...style }} />
  return <img src={src} alt={alt} className={className} style={style} onError={() => setErr(true)} />
}

const C = {
  bg: '#09090f',
  surface: '#0f0f1a',
  surfaceHover: '#141424',
  border: '#1e1e30',
  amber: '#f59e0b',
  amberLight: '#fde68a',
  indigo: '#3b4fd8',
  purple: '#8b5cf6',
  text: '#f8fafc',
  textMuted: '#94a3b8',
  textFaint: '#475569',
}

const fmt = (n) => `₹${n.toLocaleString('en-IN')}`

function CourseCard({ course, onView }) {
  return (
    <div className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1"
      style={{ background: C.surface, border: `1px solid ${C.border}` }}
      onClick={() => onView(course)}>
      {/* Visual header */}
      <div className="relative h-40 overflow-hidden" style={{ background: `linear-gradient(135deg, #0f0f1a, #1a1a30)` }}>
        {course.image
          ? <img src={course.image} alt={course.title} className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-105" />
          : null}
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${C.indigo}60, ${C.amber}20)` }} />
        {course.badge && (
          <div className="absolute top-3 left-3">
            <span className="rounded-full px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wider"
              style={{ background: course.badge === 'Bestseller' ? `${C.amber}20` : course.badge === 'Hot' ? '#3a1a1a' : course.badge === 'Premium' ? `${C.purple}20` : `${C.indigo}20`,
                color: course.badge === 'Bestseller' ? C.amber : course.badge === 'Hot' ? '#fca5a5' : course.badge === 'Premium' ? '#c4b5fd' : '#93c5fd',
                border: `1px solid ${course.badge === 'Bestseller' ? C.amber + '50' : C.border}` }}>
              {course.badge}
            </span>
          </div>
        )}
        <div className="absolute bottom-3 left-3 text-xs" style={{ color: C.textFaint }}>
          {course.level}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <span className="mb-1 inline-block text-xs font-medium" style={{ color: C.amber }}>{course.category}</span>
          <h3 className="font-bold leading-snug" style={{ color: C.text }}>{course.title}</h3>
          <p className="mt-1 text-xs" style={{ color: C.textFaint }}>by {course.instructor} · {course.instructorRole}</p>
        </div>

        <div className="flex flex-wrap gap-3 text-xs" style={{ color: C.textFaint }}>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{course.duration}</span>
          <span className="flex items-center gap-1"><Users className="h-3 w-3" />{course.students.toLocaleString()} students</span>
          {course.certificate && <span className="flex items-center gap-1"><Award className="h-3 w-3" style={{ color: C.amber }} />Certificate</span>}
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3 w-3" style={{ color: i < Math.floor(course.rating) ? '#f59e0b' : C.border, fill: i < Math.floor(course.rating) ? '#f59e0b' : 'none' }} />
            ))}
          </div>
          <span className="text-xs" style={{ color: C.textFaint }}>{course.rating} ({course.reviews.toLocaleString()})</span>
        </div>

        <div className="flex items-center justify-between pt-2" style={{ borderTop: `1px solid ${C.border}` }}>
          <div>
            <span className="text-lg font-bold" style={{ color: C.amber }}>{fmt(course.price)}</span>
            {course.originalPrice && <span className="ml-1.5 text-xs line-through" style={{ color: C.textFaint }}>{fmt(course.originalPrice)}</span>}
          </div>
          <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all"
            style={{ background: `${C.amber}18`, border: `1px solid ${C.amber}50`, color: C.amberLight }}>
            Enrol Now <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  )
}

function CourseModal({ course, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [enrolled, setEnrolled] = useState(false)
  const [enrollId, setEnrollId] = useState('')
  const [loading, setLoading] = useState(false)
  if (!course) return null

  async function handleEnrol(e) {
    e.preventDefault()
    setLoading(true)
    const result = await bookDemo('enrolment', { name: form.name, email: form.email, phone: form.phone, course: course.title })
    setLoading(false)
    setEnrollId(result.id)
    setEnrolled(true)
  }

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl"
        style={{ background: '#0f0f1a', border: `1px solid ${C.border}`, maxHeight: '90vh' }}>
        <button onClick={onClose} className="absolute top-4 right-4 z-10 rounded-full p-1.5" style={{ background: C.border, color: C.textMuted }}>
          <X className="h-4 w-4" />
        </button>

        <div className="p-7">
          <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest" style={{ color: C.amber }}>{course.category}</span>
          <h2 className="mb-1 text-2xl font-bold" style={{ color: C.text }}>{course.title}</h2>
          <p className="mb-4 text-sm" style={{ color: C.textFaint }}>by {course.instructor} · {course.instructorRole}</p>

          <p className="mb-5 text-sm leading-relaxed" style={{ color: C.textMuted }}>{course.description}</p>

          <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Duration', val: course.duration },
              { label: 'Level', val: course.level.split(' ')[0] },
              { label: 'Students', val: course.students.toLocaleString() },
              { label: 'Rating', val: `${course.rating} ★` },
            ].map(s => (
              <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: '#09090f', border: `1px solid ${C.border}` }}>
                <div className="font-bold" style={{ color: C.amber }}>{s.val}</div>
                <div className="text-xs" style={{ color: C.textFaint }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mb-5">
            <p className="mb-3 font-semibold" style={{ color: C.text }}>What you'll learn</p>
            <div className="grid grid-cols-2 gap-2">
              {course.topics.map(t => (
                <div key={t} className="flex items-center gap-2 text-sm" style={{ color: C.textMuted }}>
                  <Check className="h-3.5 w-3.5 shrink-0" style={{ color: C.amber }} />{t}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-5" style={{ borderTop: `1px solid ${C.border}` }}>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold" style={{ color: C.amber }}>{fmt(course.price)}</div>
                {course.originalPrice && <div className="text-sm line-through" style={{ color: C.textFaint }}>{fmt(course.originalPrice)}</div>}
              </div>
            </div>
            {!enrolled ? (
              <form onSubmit={handleEnrol} className="flex flex-col gap-3">
                <p className="text-sm font-semibold" style={{ color: C.text }}>Enrol in this course</p>
                <div className="grid grid-cols-2 gap-3">
                  <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name"
                    className="rounded-xl px-3 py-2.5 text-sm outline-none col-span-2"
                    style={{ background: '#09090f', border: `1px solid ${C.border}`, color: C.text }} />
                  <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="Email address"
                    className="rounded-xl px-3 py-2.5 text-sm outline-none"
                    style={{ background: '#09090f', border: `1px solid ${C.border}`, color: C.text }} />
                  <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="Phone number"
                    className="rounded-xl px-3 py-2.5 text-sm outline-none"
                    style={{ background: '#09090f', border: `1px solid ${C.border}`, color: C.text }} />
                </div>
                <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold hover:opacity-90 disabled:opacity-60"
                  style={{ background: C.amber, color: '#0a0a0a' }}>
                  {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Processing…</> : 'Enrol Now'}
                </button>
              </form>
            ) : (
              <div className="rounded-2xl p-5 text-center" style={{ background: '#09090f', border: `1px solid #16a34a40` }}>
                <Check className="mx-auto mb-2 h-8 w-8" style={{ color: '#4ade80' }} />
                <p className="font-bold" style={{ color: C.text }}>Enrolled successfully!</p>
                {enrollId && <p className="mt-1 font-mono text-xs tracking-widest" style={{ color: C.amber }}>#{enrollId}</p>}
                <p className="mt-2 text-xs" style={{ color: C.textFaint }}>Demo only — no real payment was processed.</p>
                <button onClick={onClose} className="mt-3 rounded-xl px-5 py-2 text-sm font-semibold"
                  style={{ background: C.amber, color: '#0a0a0a' }}>Close</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default function EdvantaDemo() {
  const [category, setCategory] = useState('All')
  const [viewCourse, setViewCourse] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.edvanta-eyebrow', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' })
      gsap.from('.edvanta-title', { opacity: 0, y: 50, duration: 1.1, delay: 0.15, ease: 'power3.out' })
      gsap.from('.edvanta-sub', { opacity: 0, y: 30, duration: 0.9, delay: 0.3, ease: 'power3.out' })
      gsap.utils.toArray('.edvanta-section').forEach(el => {
        gsap.from(el, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  const filtered = COURSES.filter(c => category === 'All' || c.category === category)

  return (
    <div className="edvanta-root min-h-screen" style={{ background: C.bg, color: C.text, fontFamily: '"Inter", system-ui, sans-serif' }}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4 md:px-10"
           style={{ background: 'rgba(9,9,15,0.9)', backdropFilter: 'blur(20px)', borderBottom: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" style={{ color: C.amber }} />
          <span className="text-lg font-bold tracking-wider" style={{ color: C.text }}>EDVANTA</span>
        </div>
        <div className="hidden items-center gap-8 md:flex">
          {['Courses', 'Faculty', 'Careers', 'About'].map(item => (
            <button key={item} className="text-sm transition-colors hover:opacity-100" style={{ color: C.textMuted }}>{item}</button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="hidden rounded-xl px-5 py-2 text-sm font-semibold hover:opacity-90 md:block"
            style={{ background: C.amber, color: '#0a0a0a' }}>Apply Now</button>
          <button className="md:hidden" style={{ color: C.textMuted }} onClick={() => setMobileMenu(m => !m)}>
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-screen items-center pt-16">
        <div className="absolute inset-0">
          <Suspense fallback={<div style={{ background: C.bg, height: '100%' }} />}>
            <EdvantaScene />
          </Suspense>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(9,9,15,0.95) 45%, rgba(9,9,15,0.4))' }} />
        </div>

        <div className="relative z-10 max-w-2xl px-8 py-24 md:px-16">
          <p className="edvanta-eyebrow mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest"
            style={{ background: `${C.amber}18`, color: C.amber, border: `1px solid ${C.amber}40` }}>
            🎓 India's #1 Ed-Tech Platform
          </p>
          <h1 className="edvanta-title mb-5 text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl" style={{ color: C.text }}>
            Learn Without<br /><span style={{ color: C.amber }}>Limits</span>
          </h1>
          <p className="edvanta-sub mb-8 max-w-md text-lg leading-relaxed" style={{ color: C.textMuted }}>
            Expert-led, career-focused, globally recognised. Join 85,000+ learners building the careers they deserve.
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => document.getElementById('edvanta-courses')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold hover:opacity-90"
              style={{ background: C.amber, color: '#0a0a0a' }}>
              Browse Courses <ChevronRight className="h-4 w-4" />
            </button>
            <button className="flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold"
              style={{ background: 'transparent', border: `1px solid ${C.border}`, color: C.textMuted }}>
              View Scholarships
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-8">
            {[{ val: '85K+', label: 'Active Learners' }, { val: '95%', label: 'Placement Rate' }, { val: '4.9/5', label: 'Avg. Rating' }].map(s => (
              <div key={s.label}>
                <div className="text-2xl font-bold" style={{ color: C.amber }}>{s.val}</div>
                <div className="text-xs" style={{ color: C.textFaint }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="edvanta-courses" className="edvanta-section px-6 py-20 md:px-10 lg:px-16">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold" style={{ color: C.text }}>Featured Courses</h2>
            <p className="mt-1 text-sm" style={{ color: C.textFaint }}>{filtered.length} courses available</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)}
                className="rounded-xl px-3 py-1.5 text-sm transition-all"
                style={{
                  background: category === cat ? `${C.amber}20` : 'transparent',
                  border: `1px solid ${category === cat ? C.amber : C.border}`,
                  color: category === cat ? C.amberLight : C.textMuted,
                }}>{cat}</button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(c => <CourseCard key={c.id} course={c} onView={setViewCourse} />)}
        </div>
      </section>

      {/* FACULTY */}
      <section className="edvanta-section px-6 py-20 md:px-10" style={{ background: C.surface }}>
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: C.amber }}>World-Class Educators</p>
          <h2 className="text-3xl font-bold" style={{ color: C.text }}>Meet Our Faculty</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FACULTY.map(f => (
            <div key={f.name} className="flex flex-col gap-4 rounded-2xl p-6" style={{ background: C.bg, border: `1px solid ${C.border}` }}>
              <div className="flex items-center gap-3">
                <ImgFallback src={f.image} alt={f.name}
                  className="h-14 w-14 rounded-full object-cover"
                  style={{ border: `2px solid ${C.amber}40` }}
                  fallbackStyle={{ background: `${C.amber}18` }} />
                <div>
                  <p className="font-bold leading-tight text-sm" style={{ color: C.text }}>{f.name}</p>
                  <p className="text-xs" style={{ color: C.amber }}>{f.role}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: C.textMuted }}>{f.bio}</p>
              <p className="text-xs" style={{ color: C.textFaint }}>{f.students.toLocaleString()} students taught</p>
            </div>
          ))}
        </div>
      </section>

      {/* CC CTA */}
      <section className="edvanta-section px-6 py-14 text-center" style={{ background: '#09090f', borderTop: `1px solid ${C.border}` }}>
        <h2 className="mb-2 text-xl font-bold" style={{ color: C.text }}>Want a website like this?</h2>
        <p className="mb-5 text-sm" style={{ color: C.textMuted }}>CampusCreatives builds premium education and ed-tech platforms.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold hover:opacity-90"
          style={{ background: C.amber, color: '#0a0a0a' }}>
          Let's build yours with CampusCreatives <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>

      <footer className="px-8 py-10 text-center" style={{ borderTop: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-center gap-2 mb-2">
          <BookOpen className="h-4 w-4" style={{ color: C.amber }} />
          <span className="font-bold tracking-wider" style={{ color: C.text }}>EDVANTA</span>
        </div>
        <p className="text-xs" style={{ color: C.textFaint }}>
          Demo website built by <Link to="/" className="underline underline-offset-2" style={{ color: C.textMuted }}>CampusCreatives</Link>.
          No real enrollments are processed.
        </p>
      </footer>

      {viewCourse && <CourseModal course={viewCourse} onClose={() => setViewCourse(null)} />}
    </div>
  )
}
