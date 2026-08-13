import { cx } from '../utils/classNames'

/**
 * Sección semántica con encabezado de sección.
 */
export default function Section({ id, className = '', children }) {
  return (
    <section id={id} className={cx(className)}>
      {children}
    </section>
  )
}