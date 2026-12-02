import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import Card from '../ui/Card.jsx'
import Badge from '../ui/Badge.jsx'
import { getReadingTime } from '../../data/blog.js'

/** Formats an ISO date as e.g. "18 November 2026". */
export function formatDate(iso) {
  if (!iso) return ''
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function BlogCard({ post, className }) {
  const readingTime = getReadingTime(post)

  return (
    <Card hover as="article" className={`group flex flex-col ${className ?? ''}`}>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="brand">{post.category}</Badge>
          <span className="inline-flex items-center gap-1.5 text-[0.75rem] text-ink-faint">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {readingTime} min read
          </span>
        </div>

        <h3 className="mt-4 font-display text-lg leading-snug font-bold text-ink sm:text-xl">
          <Link to={`/blog/${post.slug}`} className="transition-colors hover:text-brand-700">
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
          {post.excerpt}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-line-soft pt-4">
          <time dateTime={post.publishedAt} className="text-[0.8125rem] text-ink-faint">
            {formatDate(post.publishedAt)}
          </time>
          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 font-display text-[0.8125rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
            aria-label={`Read ${post.title}`}
          >
            Read article
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </Card>
  )
}
