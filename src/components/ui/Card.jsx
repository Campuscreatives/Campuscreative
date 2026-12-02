import { cn } from '../../lib/cn.js'

/**
 * Surface card with an optional lift-on-hover treatment.
 */
export default function Card({
  as: Tag = 'div',
  hover = false,
  className,
  children,
  ...rest
}) {
  return (
    <Tag
      className={cn(
        'surface-card',
        hover &&
          'transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
