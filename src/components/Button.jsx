import { cx } from '../utils/classNames'

const variants = {
  primary:
    'bg-ink text-paper hover:bg-black',
  outline:
    'border border-ink/20 text-ink hover:border-ink/50 hover:bg-vellum',
  ghost:
    'text-ink underline underline-offset-4 hover:text-black',
}

/**
 * Botón del sistema. Pill completo para acciones primarias (#171717),
 * ghost subrayado para acciones secundarias (DESIGN.md).
 */
export default function Button({
  variant = 'primary',
  href,
  className = '',
  children,
  ...props
}) {
  const classes = cx(
    'inline-flex items-center justify-center gap-2 rounded-full text-center text-body-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2',
    variants[variant],
    variant !== 'ghost' && 'px-7 py-3.5',
    className,
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}