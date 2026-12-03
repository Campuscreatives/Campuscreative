import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/cn.js'

/**
 * The application shell every product demo sits inside.
 *
 * A full-screen layout with a fixed sidebar, a top bar and a scrolling
 * content region. It replaces the marketing site chrome entirely, so the demo
 * reads as a separate application rather than as a page of the website.
 *
 * The sidebar is navy, matching the brand, and collapses into a drawer on
 * small screens.
 */

function Sidebar({ nav = [], active, onSelect, product, footer }) {
  return (
    <div className="flex h-full w-full flex-col bg-brand-900 text-brand-100">
      {/* Product identity */}
      <div className="flex items-center gap-3 px-5 py-5">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-400 font-display text-sm font-bold text-brand-950">
          {product.initials}
        </span>
        <div className="min-w-0">
          <p className="font-display truncate text-sm leading-tight font-bold text-white">
            {product.name}
          </p>
          <p className="truncate text-[0.6875rem] leading-tight text-brand-300">{product.subtitle}</p>
        </div>
      </div>

      <div className="mx-5 mb-4 h-px bg-white/10" aria-hidden="true" />

      {/* Navigation */}
      <nav className="min-h-0 flex-1 overflow-y-auto px-3 pb-4" aria-label="Demo sections">
        <p className="px-3 pb-2 text-[0.625rem] font-semibold tracking-[0.14em] text-brand-400 uppercase">
          Workspace
        </p>
        <ul className="flex flex-col gap-0.5">
          {nav.map((item) => {
            const isActive = item.id === active
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[0.8125rem] font-medium transition-colors duration-200',
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'text-brand-200/80 hover:bg-white/[0.07] hover:text-white',
                  )}
                >
                  {isActive ? (
                    <span
                      className="absolute top-1/2 left-0 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-brand-400"
                      aria-hidden="true"
                    />
                  ) : null}
                  {item.icon ? (
                    <span
                      className={cn(
                        'shrink-0 transition-colors',
                        isActive ? 'text-brand-300' : 'text-brand-300/70 group-hover:text-brand-300',
                      )}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  ) : null}
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.badge ? (
                    <span
                      className={cn(
                        'shrink-0 rounded-full px-1.5 py-0.5 text-[0.625rem] font-semibold',
                        isActive ? 'bg-brand-400 text-brand-950' : 'bg-white/10 text-brand-200',
                      )}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {footer ? <div className="border-t border-white/10 p-3">{footer}</div> : null}
    </div>
  )
}

export default function DemoShell({
  product,
  nav = [],
  active,
  onSelect,
  title,
  subtitle,
  actions,
  children,
  className,
  embedded = false,
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    setMobileNavOpen(false)
  }, [active])

  useEffect(() => {
    if (!mobileNavOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [mobileNavOpen])

  return (
    <div
      className={cn(
        'flex bg-canvas text-ink',
        embedded ? 'min-h-full' : 'min-h-screen',
        className,
      )}
    >
        {/* Desktop sidebar. The panel itself is fixed, so the wrapper takes
            no space in the flow and the content column carries the offset. */}
        {!embedded ? (
          <aside className="hidden lg:block">
            <div className="fixed inset-y-0 left-0 w-64">
              <Sidebar
                nav={nav}
                active={active}
                onSelect={onSelect}
                product={product}
                footer={
                  <div className="rounded-xl bg-white/[0.06] px-3 py-3">
                    <p className="text-[0.6875rem] leading-relaxed text-brand-200/80">
                      Sample environment. Nothing here is connected to a live CampusCreatives
                      client system.
                    </p>
                  </div>
                }
              />
            </div>
          </aside>
        ) : null}

        {/* Mobile drawer */}
        {!embedded ? (
          <AnimatePresence>
            {mobileNavOpen ? (
              <div className="fixed inset-0 z-[150] lg:hidden">
                <motion.button
                  type="button"
                  aria-label="Close navigation"
                  onClick={() => setMobileNavOpen(false)}
                  className="absolute inset-0 h-full w-full cursor-default bg-brand-950/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
                <motion.div
                  className="absolute inset-y-0 left-0 w-[17rem] max-w-[85vw]"
                  initial={reduceMotion ? false : { x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { x: '-100%' }}
                  transition={{ type: 'spring', stiffness: 340, damping: 34 }}
                >
                  <Sidebar
                    nav={nav}
                    active={active}
                    onSelect={onSelect}
                    product={product}
                  />
                </motion.div>
              </div>
            ) : null}
          </AnimatePresence>
        ) : null}

        {/* Main column */}
        <div
          className={cn(
            'flex min-w-0 flex-1 flex-col',
            !embedded && 'lg:ml-64',
          )}
        >
          {/* Top bar */}
          <header className="sticky top-0 z-[100] flex h-16 shrink-0 items-center gap-3 border-b border-line bg-white/90 px-4 backdrop-blur-md sm:px-6">
            {!embedded ? (
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-soft transition-colors hover:bg-brand-50 hover:text-brand-700 lg:hidden"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              </button>
            ) : null}

            <div className="min-w-0 flex-1">
              <h1 className="font-display truncate text-[0.9375rem] leading-tight font-bold text-ink">
                {title}
              </h1>
              {subtitle ? (
                <p className="truncate text-xs leading-tight text-ink-faint">{subtitle}</p>
              ) : null}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {actions}
              <span className="hidden rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-[0.625rem] font-semibold tracking-[0.1em] text-brand-700 uppercase sm:inline-flex">
                Demo data
              </span>
              {!embedded ? (
                <Link
                  to="/"
                  className="font-display inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-xs font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                  <span className="hidden sm:inline">Exit demo</span>
                </Link>
              ) : null}
            </div>
          </header>

          {/* Content */}
          <main
            className={cn(
              'min-w-0 flex-1',
              embedded ? 'px-3 py-3' : 'px-4 py-5 sm:px-6 sm:py-6',
            )}
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>
  )
}
