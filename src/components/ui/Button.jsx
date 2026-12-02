import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { cn } from '../../lib/cn.js'

const MotionLink = motion.create(Link)

const VARIANTS = {
  primary:
    'bg-brand-900 text-white shadow-[0_14px_30px_-16px_rgb(22_54_92/0.65)] hover:bg-brand-800 hover:shadow-[0_18px_38px_-16px_rgb(22_54_92/0.7)]',
  secondary:
    'bg-brand-50 text-brand-900 border border-brand-100 hover:bg-brand-100 hover:border-brand-200',
  outline:
    'bg-white text-ink border border-line hover:border-brand-400 hover:text-brand-700 hover:shadow-soft',
  ghost: 'text-ink-soft hover:text-brand-700 hover:bg-brand-50',
  onDark: 'bg-white text-brand-900 hover:bg-brand-50 hover:shadow-lift',
  onDarkOutline:
    'bg-white/5 text-white border border-white/25 backdrop-blur-sm hover:bg-white/12 hover:border-white/45',
}

const SIZES = {
  sm: 'h-9 px-4 text-[0.8125rem] gap-1.5 rounded-lg',
  md: 'h-11 px-5 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-[0.9375rem] gap-2.5 rounded-xl',
}

const BASE =
  'inline-flex items-center justify-center font-display font-semibold tracking-tight ' +
  'transition-[background-color,border-color,color,box-shadow] duration-200 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ' +
  'disabled:pointer-events-none disabled:opacity-55'

/**
 * The single button used across the site.
 *
 * Renders as a React Router `<Link>` when `to` is given, an `<a>` when `href`
 * is given, and a `<button>` otherwise.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}) {
  const classes = cn(BASE, VARIANTS[variant] ?? VARIANTS.primary, SIZES[size] ?? SIZES.md, className)

  const motionProps = {
    whileHover: disabled ? undefined : { y: -2 },
    whileTap: disabled ? undefined : { scale: 0.975 },
    transition: { type: 'spring', stiffness: 420, damping: 28 },
  }

  if (to) {
    return (
      <MotionLink to={to} className={classes} {...motionProps} {...rest}>
        {children}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        target="_blank"
        rel="noreferrer noopener"
        {...motionProps}
        {...rest}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      className={classes}
      disabled={disabled}
      {...motionProps}
      {...rest}
    >
      {children}
    </motion.button>
  )
}
