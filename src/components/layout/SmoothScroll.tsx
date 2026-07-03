import { useEffect } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from 'framer-motion'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

// Buttery smooth scrolling (the signature "feel" of creative sites).
// Exposed on window.__lenis so Navbar/ScrollToTop can drive it.
export function SmoothScroll() {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ duration: 1.1, lerp: 0.1, smoothWheel: true })
    window.__lenis = lenis
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      window.__lenis = undefined
    }
  }, [reduce])

  return null
}
