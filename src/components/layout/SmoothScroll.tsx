import { useEffect } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from 'framer-motion'
import { scrollBus } from '../../lib/scrollBus'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

// Buttery smooth scrolling + the bridge that feeds scroll progress/velocity
// into the persistent 3D scene (scrollBus is read inside useFrame).
export function SmoothScroll() {
  const reduce = useReducedMotion()

  useEffect(() => {
    const updateFromNative = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollBus.progress = max > 0 ? window.scrollY / max : 0
    }

    if (reduce) {
      updateFromNative()
      window.addEventListener('scroll', updateFromNative, { passive: true })
      return () => window.removeEventListener('scroll', updateFromNative)
    }

    const lenis = new Lenis({ duration: 1.15, lerp: 0.1, smoothWheel: true })
    window.__lenis = lenis
    lenis.on('scroll', (e: { progress: number; velocity: number }) => {
      scrollBus.progress = e.progress
      scrollBus.velocity = e.velocity
    })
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
