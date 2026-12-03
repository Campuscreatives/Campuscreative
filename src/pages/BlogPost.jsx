import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Clock, Copy, Quote as QuoteIcon } from 'lucide-react'
import PageHero from '../components/layout/PageHero.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import Section from '../components/ui/Section.jsx'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal, { RevealGroup, RevealItem } from '../components/ui/Reveal.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import BlogCard from '../components/shared/BlogCard.jsx'
import { InstagramIcon, WhatsAppIcon } from '../components/shared/BrandIcons.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import NotFound from './NotFound.jsx'
import { getPostBySlug, getRelatedPosts, getReadingTime } from '../data/blog.js'
import { useSeo } from '../hooks/useSeo.js'
import { articleSchema, breadcrumbSchema } from '../config/seo.js'
import { SITE } from '../config/site.js'
import { formatDate } from '../components/shared/BlogCard.jsx'

/** Renders one typed content block. */
function ContentBlock({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>
    case 'h3':
      return <h3>{block.text}</h3>
    case 'ul':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      )
    case 'quote':
      return (
        <blockquote>
          <QuoteIcon className="mb-2 h-4 w-4 text-brand-500" aria-hidden="true" />
          {block.text}
          {block.cite ? (
            <cite className="mt-2 block text-[0.875rem] font-normal text-brand-700">
              {block.cite ? ` ${block.cite}` : null}
            </cite>
          ) : null}
        </blockquote>
      )
    case 'callout':
      return (
        <div className="rounded-card border border-brand-100 bg-brand-50 p-5">
          <p className="font-display text-[0.9375rem] font-bold text-brand-900">
            {block.title}
          </p>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-brand-900/80">
            {block.text}
          </p>
        </div>
      )
    case 'links':
      return (
        <div className="my-9 rounded-card border border-line bg-canvas p-6">
          <p className="font-display text-[0.9375rem] font-bold text-ink">Read next</p>
          <ul className="mt-3 space-y-2.5">
            {block.items.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="group inline-flex items-center gap-1.5 font-display text-[0.9375rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
                >
                  {item.label}
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )
    case 'p':
    default:
      return <p>{block.text}</p>
  }
}

/** Social sharing buttons. */
function ShareBar({ title }) {
  const [copied, setCopied] = useState(false)
  const url = typeof window !== 'undefined' ? window.location.href : SITE.url

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const targets = [
    {
      label: 'Share on WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
      icon: WhatsAppIcon,
    },
    {
      label: 'Share on LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      icon: null,
      text: 'in',
    },
    {
      label: 'Share on X',
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
      icon: null,
      text: '𝕏',
    },
  ]

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="font-display text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
        Share
      </span>

      {targets.map((target) => (
        <a
          key={target.label}
          href={target.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={target.label}
          className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white text-ink-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
        >
          {target.icon ? (
            <target.icon className="h-4 w-4" />
          ) : (
            <span className="font-display text-[0.8125rem] font-bold leading-none">
              {target.text}
            </span>
          )}
        </a>
      ))}

      <button
        type="button"
        onClick={copyLink}
        aria-label={copied ? 'Link copied' : 'Copy link to this article'}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 font-display text-[0.8125rem] font-semibold text-ink-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy link
          </>
        )}
      </button>
    </div>
  )
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  useSeo({
    title: post ? post.title : 'Article not found',
    description: post
      ? post.metaDescription
      : 'The article you were looking for could not be found on campuscreatives.in.',
    canonical: post ? `/blog/${post.slug}` : '/blog',
    type: 'article',
    noindex: !post,
    jsonLd: post
      ? [
          articleSchema(post),
          breadcrumbSchema([
            { label: 'Home', to: '/' },
            { label: 'Blog', to: '/blog' },
            { label: post.title, to: `/blog/${post.slug}` },
          ]),
        ]
      : [],
  })

  if (!post) return <NotFound />

  const related = getRelatedPosts(post, 3)
  const readingTime = getReadingTime(post)

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Blog', to: '/blog' },
    { label: post.title, to: `/blog/${post.slug}` },
  ]

  return (
    <PageTransition>
      <PageHero eyebrow={post.category} title={post.title} breadcrumbs={breadcrumbs}>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.875rem] text-brand-100/70">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {readingTime} min read
          </span>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span>By {post.author}</span>
        </div>
      </PageHero>

      <Section tone="white" padding="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* ---- Article ---- */}
            <article className="lg:col-span-8">
              <Reveal>
                <p className="border-l-2 border-brand-500 pl-5 text-[1.125rem] leading-relaxed font-medium text-ink">
                  {post.excerpt}
                </p>
              </Reveal>

              {post.tags?.length ? (
                <Reveal delay={0.04}>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge key={tag} tone="neutral">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Reveal>
              ) : null}

              <Reveal delay={0.06}>
                <div className="article-body mt-10">
                  {post.content.map((block, index) => (
                    <ContentBlock key={`${block.type}-${index}`} block={block} />
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-12 border-t border-line pt-8">
                  <ShareBar title={post.title} />
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 rounded-card border border-line bg-canvas p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-900 font-display text-[0.9375rem] font-bold text-white">
                      CC
                    </span>
                    <div>
                      <p className="font-display text-[1.0625rem] font-bold text-ink">
                        {post.author}
                      </p>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                        We build modern, responsive websites for individuals and businesses.
                        If this article raised a question about your own site, tell us and we will
                        give you an honest answer, including when the answer is that you do not
                        need a new website yet.
                      </p>
                      <Link
                        to="/contact"
                        className="mt-4 inline-flex items-center gap-1.5 font-display text-[0.875rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
                      >
                        Get in touch
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </article>

            {/* ---- Sidebar ---- */}
            <aside className="lg:col-span-4">
              <Reveal delay={0.06}>
                <div className="lg:sticky lg:top-28">
                  <div className="surface-card p-6">
                    <h2 className="font-display text-[1.0625rem] font-bold text-ink">
                      Want this for your business?
                    </h2>
                    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                      We build modern, responsive and SEO-friendly websites. Tell us what you
                      need and we will quote it properly.
                    </p>
                    <Button to="/contact" className="mt-5 w-full">
                      Request a quote
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <a
                      href={SITE.instagram}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line px-4 py-2.5 font-display text-[0.8125rem] font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      Follow on Instagram
                    </a>
                  </div>

                  <Link
                    to="/blog"
                    className="mt-5 inline-flex items-center gap-1.5 font-display text-[0.875rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    All articles
                  </Link>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </Section>

      {related.length ? (
        <Section tone="canvas" padding="md">
          <Container>
            <SectionHeading eyebrow="Keep reading" title="Related articles." />
            <RevealGroup className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
              {related.map((item) => (
                <RevealItem key={item.slug}>
                  <BlogCard post={item} />
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </Section>
      ) : null}

      <CTABand />
    </PageTransition>
  )
}
