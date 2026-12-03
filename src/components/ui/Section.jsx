import { cn } from '../../lib/cn.js'

const TONES = {
  canvas: 'bg-canvas',
  white: 'bg-white',
  brand: 'bg-brand-50',
  dark: 'bg-brand-900 text-white',
  night: 'bg-night text-white',
  none: '',
}

const PADDING = {
  none: '',
  sm: 'py-14 sm:py-16',
  md: 'py-16 sm:py-20 lg:py-24',
  lg: 'py-20 sm:py-24 lg:py-32',
}

/**
 * Page section wrapper, giving a consistent vertical rhythm across the site.
 */
export default function Section({
  tone = 'canvas',
  padding = 'md',
  id,
  className,
  children,
  ...rest
}) {
  return (
    <section
      id={id}
      className={cn(TONES[tone] ?? TONES.canvas, PADDING[padding] ?? PADDING.md, className)}
      {...rest}
    >
      {children}
    </section>
  )
}
