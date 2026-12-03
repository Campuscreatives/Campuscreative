/** Tiny classnames joiner, avoiding a dependency for something this simple. */
export function cn(...parts) {
  const out = []
  for (const part of parts) {
    if (!part) continue
    if (Array.isArray(part)) {
      const nested = cn(...part)
      if (nested) out.push(nested)
    } else {
      out.push(String(part))
    }
  }
  return out.join(' ')
}
