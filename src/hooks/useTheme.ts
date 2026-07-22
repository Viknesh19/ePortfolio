import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const read = (): Theme =>
  document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'

/** Module-level toggle so any component (navbar, palette) can flip the theme
 *  without owning state — the source of truth is the html attribute. */
export function toggleTheme() {
  const next: Theme = read() === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', next)
  try {
    localStorage.setItem('theme', next)
  } catch {
    /* private mode - ignore */
  }
}

/** Subscribe to the current theme (kept in sync via MutationObserver). */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(read)

  useEffect(() => {
    const obs = new MutationObserver(() => setTheme(read()))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])

  const toggle = useCallback(() => toggleTheme(), [])

  return { theme, toggle }
}
