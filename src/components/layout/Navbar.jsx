import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ChevronDown } from 'lucide-react'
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

const EASE = [0.22, 1, 0.36, 1]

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

  // The drawer belongs to small screens only. If the window grows past the
  // tablet breakpoint while it is open, close it and release the scroll lock.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)')
    const onChange = (event) => {
      if (event.matches) setMobileOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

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

  /** Shared link treatment: quiet colour change plus a hairline indicator. */
  const linkClasses = ({ isActive }) =>
    cn(
      'group relative inline-flex items-center px-2.5 py-2 font-display text-[0.875rem] font-semibold tracking-[-0.01em] transition-colors duration-200 lg:text-[0.9375rem]',
      isActive
        ? overlay
          ? 'text-white'
          : 'text-brand-700'
        : overlay
          ? 'text-white/85 hover:text-white'
          : 'text-ink-soft hover:text-brand-700',
    )

  /**
   * The indicator under a link. The active one is always visible; the
   * inactive one draws in from the centre on hover.
   */
  const indicatorClasses = (isActive) =>
    cn(
      'pointer-events-none absolute inset-x-0 -bottom-1 h-[2px] origin-center rounded-full transition-[transform,opacity] duration-300 ease-out',
      isActive
        ? cn('scale-x-100 opacity-100', overlay ? 'bg-white' : 'bg-brand-600')
        : cn(
            'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100',
            overlay ? 'bg-white/60' : 'bg-brand-300',
          ),
    )

  /** Staggered reveal for the mobile drawer items. */
  const drawerItem = (index) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.34,
      delay: reduceMotion ? 0 : 0.035 * index,
      ease: EASE,
    },
  })

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300',
        solid
          ? 'border-b border-line bg-white/90 shadow-soft backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <Container>
        {/*
          Flex on small screens (logo left, links right), a three column
          grid from large screens up so the links sit truly centred between
          the logo and the call to action.
        */}
        <div className="flex h-[72px] items-center justify-between gap-4 md:gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-0">
          <Logo tone={overlay ? 'light' : 'dark'} className="lg:justify-self-start" />

          {/* ---------------- Desktop / tablet navigation ---------------- */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 md:flex lg:gap-2"
          >
            {NAV_LINKS.map((link) => {
              if (!link.hasDropdown) {
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={linkClasses}
                    end={link.to === '/'}
                  >
                    {({ isActive }) => (
                      <span className="relative inline-flex items-center">
                        {link.label}
                        <span
                          className={indicatorClasses(isActive)}
                          aria-hidden="true"
                        />
                      </span>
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
                      <span className="inline-flex items-center gap-1">
                        <span className="relative inline-flex items-center">
                          {link.label}
                          <span
                            className={indicatorClasses(isActive)}
                            aria-hidden="true"
                          />
                        </span>
                        <ChevronDown
                          className={cn(
                            'h-3.5 w-3.5 transition-transform duration-300',
                            dropdownOpen && 'rotate-180',
                          )}
                          aria-hidden="true"
                        />
                      </span>
                    )}
                  </NavLink>

                  <AnimatePresence>
                    {dropdownOpen ? (
                      <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.99 }}
                        transition={{ duration: 0.22, ease: EASE }}
                        className="absolute left-1/2 top-full z-50 w-[min(620px,calc(100vw-3rem))] -translate-x-1/2 pt-4"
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

          {/* ---------------- Call to action ---------------- */}
          <div className="hidden items-center lg:flex lg:justify-self-end">
            <Button to="/contact" size="md">
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          {/* ---------------- Mobile toggle ---------------- */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className={cn(
              'grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-colors duration-200 md:hidden',
              overlay
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-line bg-white text-ink hover:border-brand-300 hover:text-brand-700',
            )}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {/* Three bars that fold into a cross. */}
            <span className="relative block h-4 w-5" aria-hidden="true">
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.32, ease: EASE }}
                className="absolute top-0 left-0 h-[2px] w-5 rounded-full bg-current"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.18, ease: EASE }}
                className="absolute top-[7px] left-0 h-[2px] w-5 rounded-full bg-current"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.32, ease: EASE }}
                className="absolute top-[14px] left-0 h-[2px] w-5 rounded-full bg-current"
              />
            </span>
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
            transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE }}
            className="overflow-hidden border-t border-line bg-white md:hidden"
          >
            <Container className="max-h-[calc(100vh-72px)] overflow-y-auto py-5">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_LINKS.map((link, index) => {
                  if (!link.hasDropdown) {
                    return (
                      <motion.div key={link.to} {...drawerItem(index)}>
                        <NavLink
                          to={link.to}
                          end={link.to === '/'}
                          className={({ isActive }) =>
                            cn(
                              'block border-b border-line-soft py-3.5 font-display text-base font-semibold transition-colors',
                              isActive ? 'text-brand-700' : 'text-ink hover:text-brand-700',
                            )
                          }
                        >
                          {link.label}
                        </NavLink>
                      </motion.div>
                    )
                  }

                  return (
                    <motion.div key={link.to} {...drawerItem(index)} className="border-b border-line-soft">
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
                            transition={{ duration: 0.26, ease: EASE }}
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
                    </motion.div>
                  )
                })}
              </nav>

              <motion.div {...drawerItem(NAV_LINKS.length)} className="mt-6 flex flex-col gap-3">
                <Button to="/contact" size="lg">
                  Let&apos;s Talk
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/pricing" variant="outline" size="lg">
                  Request a Quote
                </Button>
              </motion.div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
