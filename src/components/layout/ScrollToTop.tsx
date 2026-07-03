import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Jump to top on route change (not on in-page section scrolling).
export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}
