import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section from '../ui/Section.jsx'
import Container from '../ui/Container.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal.jsx'
import BlogCard from '../shared/BlogCard.jsx'
import { visiblePosts } from '../../data/blog.js'

/** The three most recent published articles. */
function latestPosts(limit = 3) {
  return [...visiblePosts]
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, limit)
}

export default function BlogPreview() {
  const posts = latestPosts(3)

  return (
    <Section tone="canvas" padding="md" id="blog-preview">
      <Container>
        <SectionHeading
          eyebrow="From the blog"
          title="Practical notes on building a better online presence."
          description="Written for owners and marketers rather than developers. No jargon unless it earns its place."
          action={
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-display text-[0.9375rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
            >
              All articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        {posts.length ? (
          <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {posts.map((post) => (
              <RevealItem key={post.slug}>
                <BlogCard post={post} />
              </RevealItem>
            ))}
          </RevealGroup>
        ) : (
          <Reveal className="mt-12 rounded-card border border-dashed border-line bg-white px-6 py-14 text-center">
            <p className="font-display text-[0.9375rem] font-semibold text-ink">
              Articles are on the way.
            </p>
          </Reveal>
        )}
      </Container>
    </Section>
  )
}
