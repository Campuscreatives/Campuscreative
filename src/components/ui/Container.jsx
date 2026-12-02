import { cn } from '../../lib/cn.js'

/**
 * Page-width container. `size` accepts `page` (default, 1200px) or
 * `prose` (720px) for long-form reading.
 */
export default function Container({ size = 'page', className, as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={cn(
        'mx-auto w-full',
        size === 'prose' ? 'max-w-prose' : 'max-w-page',
        'px-5 sm:px-6 lg:px-8',
        className,
      )}
      {...rest}
    />
  )
}
