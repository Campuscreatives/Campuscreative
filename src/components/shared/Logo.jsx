import { cn } from '../../lib/cn.js'
import { LOGO_ASSETS, LOGO_SOURCE } from '../../config/site.js'
import { LogoHorizontal, LogoMonogram } from '../../brand/LogoLockup.jsx'
import Wordmark from '../../brand/Wordmark.jsx'

/**
 * Thin wrapper over the brand lockups so components can import the logo
 * from a single familiar place. The artwork itself lives in `src/brand/`.
 *
 * `LOGO_SOURCE` in `src/config/site.js` decides whether the site shows the
 * vector CC identity or the original badge artwork — flip that one value to
 * move the whole site between the two.
 *
 * The badge is cream artwork, which all but disappears on a white navbar.
 * It is therefore always presented on a navy tile, which gives it strong
 * contrast on a light background and still reads cleanly on the dark footer.
 */
export function LogoMark({ className, ...props }) {
  if (LOGO_SOURCE === 'badge') {
    return (
      <span
        className={cn(
          'grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-[26%] bg-brand-900 p-1.5',
          className,
        )}
        {...props}
      >
        <img
          src={LOGO_ASSETS.badge.monogram}
          alt="CampusCreatives"
          width="32"
          height="32"
          loading="eager"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </span>
    )
  }

  return <LogoMonogram className={cn('h-11 w-11', className)} {...props} />
}

export default function Logo({ className, tone = 'dark', size = 'md', ...props }) {
  if (LOGO_SOURCE === 'badge') {
    return (
      <span className={cn('inline-flex items-center gap-2.5', className)} {...props}>
        <LogoMark className="h-9 w-9" />
        <Wordmark tone={tone} size={size} />
      </span>
    )
  }

  return <LogoHorizontal className={className} tone={tone} size={size} {...props} />
}
