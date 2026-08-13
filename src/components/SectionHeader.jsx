import { cx } from '../utils/classNames'

/**
 * Encabezado de sección: eyebrow (caption), título y descripción opcional.
 */
export default function SectionHeader({ eyebrow, title, description, align = 'center', className = '' }) {
  return (
    <header className={cx('max-w-2xl', align === 'center' ? 'mx-auto text-center' : '', className)}>
      {eyebrow && (
        <p
          className={cx(
            'flex items-center gap-2.5 text-caption uppercase tracking-[0.22em] text-slate',
            align === 'center' ? 'justify-center' : 'justify-start',
          )}
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-5 font-serif text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.15] text-ink md:text-heading-sm">
        {title}
      </h2>
      {description && <p className="mt-6 text-body text-slate">{description}</p>}
    </header>
  )
}