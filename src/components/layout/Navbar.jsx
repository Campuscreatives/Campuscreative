import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../../config/site.js'
import { services } from '../../data/services.js'
import { cn } from '../../lib/cn.js'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import Logo from '../shared/Logo.jsx'
import ServiceIcon from '../shared/ServiceIcon.jsx'

/** Routes whose hero is dark, so the bar sits transparently over it. */
function hasDarkHero(pathname) {
  return pathname === '/' || pathname.startsWith('/services/')
}

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const closeButtonRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const overlay = hasDarkHero(pathname) && !scrolled
  const solid = !overlay

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close every menu whenever the route changes.
  useEffect(() => {
    setDropdownOpen(false)
    setMobileOpen(false)
    setMobileServicesOpen(false)
  }, [pathname])

  // Lock background scroll while the mobile drawer is open.
  useEffect(() => {
    if (!mobileOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [mobileOpen])

  // Escape closes the open panel.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setDropdownOpen(false)
      setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const linkClasses = ({ isActive }) =>
    cn(
      'relative py-2 font-display text-[0.9375rem] font-semibold transition-colors duration-200',
      overlay ? 'text-white/85 hover:text-white' : 'text-ink-soft hover:text-brand-700',
      isActive && (overlay ? 'text-white' : 'text-brand-700'),
    )

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300',
        solid
          ? 'border-b border-line bg-white/95 shadow-soft backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-4">
          <Logo tone={overlay ? 'light' : 'dark'} />

          {/* ---------------- Desktop navigation ---------------- */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              if (!link.hasDropdown) {
                return (
                  <NavLink key={link.to} to={link.to} className={linkClasses} end={link.to === '/'}>
                    {({ isActive }) => (
                      <>
                        {link.label}
                        <span
                          className={cn(
                            'absolute inset-x-1 -bottom-0.5 h-0.5 rounded-full bg-brand-600 transition-transform duration-300',
                            isActive ? 'scale-x-100' : 'scale-x-0',
                          )}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </NavLink>
                )
              }

              return (
                <div
                  key={link.to}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <NavLink
                    to={link.to}
                    className={linkClasses}
                    aria-haspopup="true"
                    aria-expanded={dropdownOpen}
                    onFocus={() => setDropdownOpen(true)}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowDown') {
                        event.preventDefault()
                        setDropdownOpen(true)
                      }
                    }}
                  >
                    {({ isActive }) => (
                      <>
                        <span className="inline-flex items-center gap-1">
                          {link.label}
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 transition-transform duration-300',
                              dropdownOpen && 'rotate-180',
                            )}
                            aria-hidden="true"
                          />
                        </span>
                        <span
                          className={cn(
                            'absolute inset-x-1 -bottom-0.5 h-0.5 rounded-full bg-brand-600 transition-transform duration-300',
                            isActive ? 'scale-x-100' : 'scale-x-0',
                          )}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </NavLink>

                  <AnimatePresence>
                    {dropdownOpen ? (
                      <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.99 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full z-50 w-[620px] -translate-x-1/2 pt-4"
                      >
                        <div className="surface-card overflow-hidden p-2 shadow-lift">
                          <div className="grid grid-cols-2 gap-1">
                            {services.map((service) => (
                              <Link
                                key={service.slug}
                                to={`/services/${service.slug}`}
                                className="group flex items-start gap-3 rounded-xl p-3 transition-colors duration-200 hover:bg-brand-50"
                              >
                                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700 transition-colors duration-200 group-hover:bg-brand-600 group-hover:text-white">
                                  <ServiceIcon name={service.icon} className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block font-display text-[0.8125rem] leading-snug font-semibold text-ink">
                                    {service.shortTitle}
                                  </span>
                                  <span className="mt-0.5 block truncate text-xs text-ink-faint">
                                    {service.tagline}
                                  </span>
                                </span>
                              </Link>
                            ))}
                          </div>
                          <Link
                            to="/services"
                            className="mt-1 flex items-center justify-between rounded-xl bg-brand-900 px-4 py-3 text-white transition-colors hover:bg-brand-800"
                          >
                            <span className="font-display text-sm font-semibold">
                              View all services
                            </span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              )
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button to="/contact" size="sm" className="px-4">
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          {/* ---------------- Mobile toggle ---------------- */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className={cn(
              'grid h-11 w-11 place-items-center rounded-xl border transition-colors duration-200 lg:hidden',
              overlay
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-line bg-white text-ink hover:border-brand-300 hover:text-brand-700',
            )}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* ---------------- Mobile drawer ---------------- */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
          >
            <Container className="max-h-[calc(100vh-72px)] overflow-y-auto py-5">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_LINKS.map((link) => {
                  if (!link.hasDropdown) {
                    return (
                      <NavLink
                        key={link.to}
                        to={link.to}
                        end={link.to === '/'}
                        className={({ isActive }) =>
                          cn(
                            'border-b border-line-soft py-3.5 font-display text-base font-semibold transition-colors',
                            isActive ? 'text-brand-700' : 'text-ink hover:text-brand-700',
                          )
                        }
                      >
                        {link.label}
                      </NavLink>
                    )
                  }

                  return (
                    <div key={link.to} className="border-b border-line-soft">
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((open) => !open)}
                        aria-expanded={mobileServicesOpen}
                        aria-controls="mobile-services"
                        className="flex w-full items-center justify-between py-3.5 font-display text-base font-semibold text-ink"
                      >
                        {link.label}
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-ink-soft transition-transform duration-300',
                            mobileServicesOpen && 'rotate-180',
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {mobileServicesOpen ? (
                          <motion.ul
                            id="mobile-services"
                            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            {services.map((service) => (
                              <li key={service.slug}>
                                <Link
                                  to={`/services/${service.slug}`}
                                  className="flex items-center gap-3 py-2.5 pl-3 text-sm text-ink-soft transition-colors hover:text-brand-700"
                                >
                                  <ServiceIcon
                                    name={service.icon}
                                    className="h-4 w-4 shrink-0 text-brand-600"
                                  />
                                  {service.shortTitle}
                                </Link>
                              </li>
                            ))}
                            <li>
                              <Link
                                to="/services"
                                className="block py-2.5 pl-3 text-sm font-semibold text-brand-700"
                              >
                                View all services →
                              </Link>
                            </li>
                          </motion.ul>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </nav>

              <div className="mt-6 flex flex-col gap-3">
                <Button to="/contact" size="lg">
                  Let&apos;s Talk
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/pricing" variant="outline" size="lg">
                  Request a Quote
                </Button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
