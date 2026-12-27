import { useCallback, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Lenis from 'lenis'
import { useReducedMotion } from 'framer-motion'
import { allSections } from '../../data/profile'
import { measure, track } from '../../lib/scrollBus'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

const IDS = allSections.map((s) => s.id)
export const measureSections = () => measure(IDS)

// Smooth scrolling, plus the feed that tells the persistent 3D scene where in the page we are.
export function SmoothScroll() {
  const reduce = useReducedMotion()

  // sections move when the layout does: load, resize, route change, a filter that adds a row
  useEffect(() => {
    const ro = new ResizeObserver(measureSections)
    ro.observe(document.body)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => track(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ duration: 1.15, lerp: 0.1, smoothWheel: true })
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

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el)
  else el.scrollIntoView()
}

/** Go to a section of the home page from anywhere in the app. */
export function useGoTo() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return useCallback(
    (id: string) => {
      if (pathname === '/') return scrollToSection(id)
      navigate('/')
      window.setTimeout(() => scrollToSection(id), 180)
    },
    [navigate, pathname],
  )
}
