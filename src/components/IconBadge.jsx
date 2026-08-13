import { cx } from '../utils/classNames'

function Icon({ icon: Glyph, size = 22, className, ...props }) {
  const IconComponent = Glyph
  return <IconComponent width={size} height={size} strokeWidth={1.5} className={className} {...props} />
}

/**
 * Contenedor circular de icono (9999px de radio, fondo vellum — DESIGN.md).
 * `gold` tiñe el trazo del icono con el color de marca (uso acento, escaso).
 */
export default function IconBadge({ icon: Glyph, size = 56, gold = false, className = '', ...props }) {
  return (
    <span
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-vellum text-ink',
        className,
      )}
      style={{ width: size, height: size }}
      {...props}
    >
      <Icon icon={Glyph} className={gold ? 'text-brand-gold' : undefined} />
    </span>
  )
}