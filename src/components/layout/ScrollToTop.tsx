import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { measureSections } from './SmoothScroll'

// Start a new page at the top, and come back from a project to the card it was opened from.
// (In-page section scrolling does not change the path.) Before paint, so the picture's transition
// between card and page lands in the right place.
export function ScrollToTop() {
  const { pathname } = useLocation()
  const last = useRef(pathname)

  // Left alone, the browser puts Back at the old pixel, which is another card once a filter has changed
  // the list.
  useEffect(() => {
    history.scrollRestoration = 'manual'
  }, [])

  useLayoutEffect(() => {
    const card = pathname === '/' && document.querySelector(`[data-page="${CSS.escape(last.current)}"]`)
    last.current = pathname
    let top = 0
    if (card) {
      const box = card.getBoundingClientRect()
      top = box.top + window.scrollY - Math.max(96, (window.innerHeight - box.height) / 2)
    }
    const lenis = window.__lenis
    if (lenis) {
      lenis.resize() // it still has the height of the previous page
      lenis.scrollTo(top, { immediate: true, force: true })
    } else window.scrollTo({ top, behavior: 'instant' })
    measureSections()
  }, [pathname])
  return null
}
