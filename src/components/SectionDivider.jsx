import { cx } from '../utils/classNames'

/**
 * Divisor de sección con etiqueta centrada (DESIGN.md).
 * Línea de 1px #e5e7eb con un rótulo de 14px que corta el trazo.
 */
export default function SectionDivider({ label, className = '' }) {
  return (
    <div className={cx('flex items-center gap-6', className)}>
      <span className="h-px flex-1 bg-graphite-hairline" aria-hidden="true" />
      {label && (
        <>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
          <span className="text-caption uppercase tracking-[0.2em] text-slate">{label}</span>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
        </>
      )}
      <span className="h-px flex-1 bg-graphite-hairline" aria-hidden="true" />
    </div>
  )
}