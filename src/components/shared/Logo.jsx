import { cn } from '../../lib/cn.js'
import { LogoHorizontal, LogoMonogram } from '../../brand/LogoLockup.jsx'

/**
 * Thin wrapper over the brand lockups so components can import the logo
 * from a single familiar place. The artwork itself lives in `src/brand/`.
 */
export function LogoMark({ className, ...props }) {
  return <LogoMonogram className={cn('h-11 w-11', className)} {...props} />
}

export default function Logo({ className, tone = 'dark', size = 'md', ...props }) {
  return <LogoHorizontal className={className} tone={tone} size={size} {...props} />
}
