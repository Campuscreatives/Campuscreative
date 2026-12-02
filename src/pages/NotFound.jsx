import { Link } from 'react-router-dom'
import { ArrowLeft, House, Search } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition.jsx'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import { useSeo } from '../hooks/useSeo.js'

const SUGGESTIONS = [
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export default function NotFound() {
  useSeo({
    title: 'Page not found',
    description: 'The page you were looking for could not be found on campuscreatives.in.',
    noindex: true,
  })

  return (
    <PageTransition>
      <section className="relative overflow-hidden bg-brand-900">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-700/40 blur-3xl"
          aria-hidden="true"
        />

        <Container className="relative">
          <div className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center sm:py-32">
            <p className="font-display text-[5rem] leading-none font-extrabold tracking-tight text-white/10 sm:text-[8rem]">
              404
            </p>

            <h1 className="mt-2 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
              This page has wandered off.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-brand-100/75">
              The link may be out of date, or the page may have moved. Here is the way back to
              everything that does exist.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to="/" size="lg" variant="onDark">
                <House className="h-4 w-4" aria-hidden="true" />
                Back to home
              </Button>
              <Button to="/contact" size="lg" variant="onDarkOutline">
                Contact us
              </Button>
            </div>

            <div className="mt-12 w-full max-w-2xl border-t border-white/10 pt-8">
              <p className="flex items-center justify-center gap-2 font-display text-[0.6875rem] font-semibold tracking-[0.14em] text-brand-300 uppercase">
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                Popular pages
              </p>
              <nav aria-label="Suggested pages" className="mt-5 flex flex-wrap justify-center gap-2.5">
                {SUGGESTIONS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="rounded-full border border-white/20 px-4 py-2 font-display text-[0.8125rem] font-semibold text-brand-100 transition-colors hover:border-brand-400 hover:bg-white/10 hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <p className="mt-10 flex items-center gap-1.5 text-[0.8125rem] text-brand-100/50">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Or press the browser back button to return to the previous page.
            </p>
          </div>
        </Container>
      </section>
    </PageTransition>
  )
}
