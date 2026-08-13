import { useEffect } from 'react'

/** Bloquea el scroll del body mientras `locked` sea true (menú mobile, lightbox). */
export function useBodyLock(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [locked])
}