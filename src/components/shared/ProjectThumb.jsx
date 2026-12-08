import { cn } from '../../lib/cn.js'

/**
 * Project thumbnail.
 *
 * If a screenshot has been supplied in the data file it is rendered as a
 * lazy-loaded image. If not, a branded placeholder tile is drawn instead,
 * so a missing screenshot never results in a broken image on the page.
 */
export default function ProjectThumb({ project, className, aspect = 'aspect-[16/10]' }) {
  const initials = (project.title ?? '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  if (project.image) {
    return (
      <div className={cn('relative overflow-hidden bg-canvas', aspect, className)}>
        <img
          src={project.image}
          alt={`${project.title} website screenshot`}
          loading="lazy"
          decoding="async"
          width="1200"
          height="750"
          className="h-full w-full object-cover object-top transition-[object-position] duration-[3500ms] ease-in-out group-hover:object-bottom motion-reduce:transition-none"
        />
      </div>
    )
  }

  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-linear-to-br from-brand-900 via-brand-800 to-brand-600',
        aspect,
        className,
      )}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

      <span className="relative font-display text-4xl font-extrabold tracking-tight text-white/25 sm:text-5xl">
        {initials || 'CC'}
      </span>

      <span className="absolute bottom-3 left-4 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-display text-[0.625rem] font-semibold tracking-[0.1em] text-white/70 uppercase backdrop-blur-sm">
        {project.category}
      </span>
    </div>
  )
}
