import { cx } from '../utils/classNames'

/** Contenedor centrado con ancho máximo de página (1200px según DESIGN.md). */
export default function Container({ className = '', children }) {
  return <div className={cx('mx-auto w-full max-w-[1200px] px-6 md:px-8', className)}>{children}</div>
}