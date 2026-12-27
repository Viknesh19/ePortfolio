import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const root = document.documentElement

const read = (): Theme => (root.getAttribute('data-theme') === 'light' ? 'light' : 'dark')

function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* private mode - ignore */
  }
}

/** Module-level toggles so any component (navbar, palette) can flip the look
 *  without owning state — the source of truth is the html attributes. */
export function toggleTheme() {
  const next: Theme = read() === 'dark' ? 'light' : 'dark'
  root.setAttribute('data-theme', next)
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', next === 'dark' ? '#050505' : '#f8f7f4')
  remember('theme', next)
}

/** Dark theme only: lime (default) or ion cyan. */
export function toggleAccent() {
  const next = root.getAttribute('data-accent') === 'ion' ? 'lime' : 'ion'
  root.setAttribute('data-accent', next)
  remember('accent', next)
}

/** Subscribe to the current theme (kept in sync via MutationObserver). */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(read)

  useEffect(() => {
    const obs = new MutationObserver(() => setTheme(read()))
    obs.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])

  return { theme, toggle: toggleTheme }
}
