import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useBodyLock } from '../hooks/useBodyLock'

/**
 * Lightbox minimalista para la galería. Teclado: Esc cierra, ←/→ navegan.
 */
export default function Lightbox({ items, index, onClose, onIndexChange }) {
  const item = items[index]
  const hasPrev = index > 0
  const hasNext = index < items.length - 1

  useBodyLock(true)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft' && hasPrev) onIndexChange(index - 1)
      if (event.key === 'ArrowRight' && hasNext) onIndexChange(index + 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, onIndexChange, index, hasPrev, hasNext])

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/85 p-4 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={item?.alt}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-paper text-ink transition-colors hover:bg-vellum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper/60"
        aria-label="Cerrar imagen"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {hasPrev && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onIndexChange(index - 1)
          }}
          className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-ink transition-colors hover:bg-vellum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper/60 md:left-6"
          aria-label="Imagen anterior"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img
          src={item.src}
          alt={item.alt}
          className="max-h-[78vh] w-auto rounded-cards object-contain"
        />
        <figcaption className="mt-4 text-center text-body-sm text-paper">
          {item.caption} · {index + 1} / {items.length}
        </figcaption>
      </figure>

      {hasNext && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onIndexChange(index + 1)
          }}
          className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-ink transition-colors hover:bg-vellum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper/60 md:right-6"
          aria-label="Imagen siguiente"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}