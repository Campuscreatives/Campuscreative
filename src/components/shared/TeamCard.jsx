import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Tilt from '../ui/Tilt.jsx'

/**
 * Team member profile card.
 *
 * Uses an initials monogram instead of a photograph until an authorised
 * profile image is provided via `member.photoSrc`.
 */
export default function TeamCard({ member }) {
  const initials = member.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <Tilt
      max={4}
      className="flex h-full flex-col rounded-card border border-line bg-white p-7 hover:border-brand-200 hover:shadow-lift"
    >
      {/* Avatar */}
      <div className="flex items-center gap-4">
        {member.photoSrc ? (
          <img
            src={member.photoSrc}
            alt={member.name}
            className="h-14 w-14 rounded-full object-cover"
          />
        ) : (
          <span
            className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-900 font-display text-lg font-bold text-white"
            aria-hidden="true"
          >
            {initials}
          </span>
        )}
        <div>
          <p className="font-display text-[1.0625rem] font-bold text-ink">{member.name}</p>
          <p className="mt-0.5 text-[0.8125rem] text-brand-700">{member.role}</p>
        </div>
      </div>

      {/* Intro */}
      <p className="mt-5 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">{member.intro}</p>

      {/* Expertise tags */}
      {member.expertise?.length ? (
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${member.name}'s expertise`}>
          {member.expertise.map((skill) => (
            <li
              key={skill}
              className="rounded-lg bg-canvas px-2.5 py-1 font-display text-[0.75rem] font-medium text-ink-soft"
            >
              {skill}
            </li>
          ))}
        </ul>
      ) : null}

      {/* Portfolio link */}
      {member.portfolioHref ? (
        <div className="mt-6">
          {member.portfolioExternal ? (
            <a
              href={member.portfolioHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-[0.875rem] font-semibold text-brand-700 hover:text-brand-900"
            >
              {member.portfolioLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Link
              to={member.portfolioHref}
              className="inline-flex items-center gap-1.5 font-display text-[0.875rem] font-semibold text-brand-700 hover:text-brand-900"
            >
              {member.portfolioLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      ) : null}
    </Tilt>
  )
}
