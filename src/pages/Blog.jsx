import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import PageHero from '../components/layout/PageHero.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import Reveal, { RevealGroup, RevealItem } from '../components/ui/Reveal.jsx'
import BlogCard from '../components/shared/BlogCard.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import { visiblePosts } from '../data/blog.js'
import { useSeo } from '../hooks/useSeo.js'
import { breadcrumbSchema } from '../config/seo.js'
import { cn } from '../lib/cn.js'

export default function Blog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  useSeo({
    title: 'Blog',
    description:
      'Practical articles from CampusCreatives on website development, page speed, local SEO, choosing a technology and turning traffic into enquiries.',
    canonical: '/blog',
    jsonLd: [
      breadcrumbSchema([
        { label: 'Home', to: '/' },
        { label: 'Blog', to: '/blog' },
      ]),
    ],
  })

  const categories = useMemo(() => {
    const used = new Set(visiblePosts.map((post) => post.category))
    return ['All', ...Array.from(used)]
  }, [])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()

    return visiblePosts
      .filter((post) => (category === 'All' ? true : post.category === category))
      .filter((post) => {
        if (!term) return true
        return (
          post.title.toLowerCase().includes(term) ||
          post.excerpt.toLowerCase().includes(term) ||
          post.tags?.some((tag) => tag.toLowerCase().includes(term))
        )
      })
      .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
  }, [query, category])

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Blog', to: '/blog' },
  ]

  return (
    <PageTransition>
      <PageHero
        eyebrow="Blog"
        title="Notes on building a better online presence."
        description="Written for owners, marketers and anyone responsible for a business website. Practical advice, with no developer jargon unless it earns its place."
        breadcrumbs={breadcrumbs}
      />

      <Section tone="canvas" padding="md">
        <Container>
          {/* ---- Controls ---- */}
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-faint"
                aria-hidden="true"
              />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search articles…"
                className="w-full rounded-xl border border-line bg-white py-3 pr-10 pl-11 text-[0.9375rem] text-ink placeholder:text-ink-faint transition-colors focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-ink-faint transition-colors hover:bg-canvas hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div
              role="group"
              aria-label="Filter articles by category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={cn(
                    'rounded-full border px-4 py-1.5 font-display text-[0.8125rem] font-semibold transition-all duration-200',
                    category === item
                      ? 'border-brand-900 bg-brand-900 text-white'
                      : 'border-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700',
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </Reveal>

          {/* ---- Result count ---- */}
          <p className="mt-6 text-[0.875rem] text-ink-faint" aria-live="polite">
            {filtered.length === 1
              ? '1 article'
              : `${filtered.length} article${filtered.length === 1 ? '' : 's'}`}
            {query ? ` matching “${query}”` : ''}
          </p>

          {/* ---- Grid ---- */}
          {filtered.length ? (
            <RevealGroup className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
              {filtered.map((post) => (
                <RevealItem key={post.slug}>
                  <BlogCard post={post} />
                </RevealItem>
              ))}
            </RevealGroup>
          ) : (
            <Reveal className="mt-6 rounded-card border border-dashed border-line bg-white px-6 py-16 text-center">
              <Search className="mx-auto h-8 w-8 text-ink-faint" aria-hidden="true" />
              <p className="mt-4 font-display text-[0.9375rem] font-semibold text-ink">
                No articles match that search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCategory('All')
                }}
                className="mt-3 font-display text-[0.875rem] font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
              >
                Clear filters
              </button>
            </Reveal>
          )}
        </Container>
      </Section>

      <CTABand
        title="Reading this and thinking about your own website?"
        description="That is usually the right moment to talk. Tell us what you are working on and we will tell you honestly what it would take."
      />
    </PageTransition>
  )
}
