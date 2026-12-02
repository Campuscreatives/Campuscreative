import { cn } from '../../lib/cn.js'

const TONES = {
  brand: 'bg-brand-50 text-brand-700 border-brand-100',
  blue: 'bg-brand-100 text-brand-900 border-brand-200',
  neutral: 'bg-canvas text-ink-soft border-line',
  outline: 'bg-white text-ink-soft border-line',
  demo: 'bg-brand-50 text-brand-700 border-brand-200 border-dashed',
  success: 'bg-success/10 text-success border-success/20',
}

export default function Badge({ tone = 'brand', className, children, icon: Icon, ...rest }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1',
        'font-display text-[0.6875rem] font-semibold tracking-[0.08em] uppercase',
        TONES[tone] ?? TONES.brand,
        className,
      )}
      {...rest}
    >
      {Icon ? <Icon className="h-3.5 w-3.5" aria-hidden="true" /> : null}
      {children}
    </span>
  )
}
