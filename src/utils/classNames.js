/** Une clases condicionalmente, ignorando falsy. */
export function cx(...parts) {
  return parts.filter(Boolean).join(' ')
}
