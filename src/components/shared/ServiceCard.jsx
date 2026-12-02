import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Card from '../ui/Card.jsx'
import ServiceIcon from './ServiceIcon.jsx'

/**
 * Service card used on the homepage grid, the services page and the
 * services dropdown preview.
 */
export default function ServiceCard({ service }) {
  return (
    <Card hover className="group relative flex flex-col p-6 sm:p-7">
      {/* Accent line that animates in on hover */}
      <span
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 rounded-t-card bg-linear-to-r from-brand-900 to-brand-500 transition-transform duration-400 ease-out group-hover:scale-x-100"
        aria-hidden="true"
      />

      <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-900 group-hover:text-white">
        <ServiceIcon name={service.icon} className="h-[1.35rem] w-[1.35rem]" />
      </span>

      <h3 className="mt-5 font-display text-[1.0625rem] leading-snug font-bold text-ink">
        {service.title}
      </h3>

      <p className="mt-2.5 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
        {service.tagline}
      </p>

      <Link
        to={`/services/${service.slug}`}
        className="mt-6 inline-flex items-center gap-1.5 font-display text-[0.8125rem] font-semibold text-brand-700 transition-colors hover:text-brand-900"
        aria-label={`Learn more about ${service.title}`}
      >
        Learn More
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </Card>
  )
}
