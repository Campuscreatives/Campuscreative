import { cn } from '../../lib/cn.js'
import Reveal from './Reveal.jsx'

/**
 * Consistent section header: eyebrow, title, supporting copy and an
 * optional action slot on the right.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action = null,
  tone = 'light',
  className,
  as = 'h2',
}) {
  const isDark = tone === 'dark'
  const Heading = as

  return (
    <Reveal
      className={cn(
        'flex flex-col gap-5',
        action ? 'md:flex-row md:items-end md:justify-between' : '',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow ? (
          <p className={cn('eyebrow mb-4', isDark && 'text-brand-200')}>{eyebrow}</p>
        ) : null}
        <Heading
          className={cn(
            'text-3xl leading-[1.15] font-bold sm:text-4xl lg:text-[2.75rem]',
            isDark && 'text-white',
          )}
        >
          {title}
        </Heading>
        {description ? (
          <p
            className={cn(
              'mt-4 text-base leading-relaxed sm:text-[1.0625rem]',
              isDark ? 'text-brand-100/80' : 'text-ink-soft',
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </Reveal>
  )
}
