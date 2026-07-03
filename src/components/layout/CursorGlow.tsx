import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// Soft glow that trails the cursor (desktop + fine pointer + motion allowed).
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)

  // 1) decide whether to render at all
  useEffect(() => {
    if (reduce) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setEnabled(true)
  }, [reduce])

  // 2) attach the animation AFTER the element is in the DOM
  useEffect(() => {
    if (!enabled) return
    const el = ref.current
    if (!el) return
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x
    let ty = y
    let raf = 0
    let big = false

    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
      const target = e.target as HTMLElement | null
      const hot = !!target?.closest?.('a, button, [data-cursor]')
      if (hot !== big) {
        big = hot
        el.style.setProperty('--cg-size', big ? '3.4rem' : '1.5rem')
        el.style.setProperty('--cg-op', big ? '0.95' : '0.7')
      }
    }
    const loop = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[55] rounded-full"
      style={{
        width: 'var(--cg-size, 1.5rem)',
        height: 'var(--cg-size, 1.5rem)',
        opacity: 'var(--cg-op, 0.7)',
        background: 'radial-gradient(circle, hsl(var(--brand) / 0.9), transparent 70%)',
        mixBlendMode: 'screen',
        transition: 'width 0.25s ease, height 0.25s ease, opacity 0.25s ease',
        willChange: 'transform',
      }}
    />
  )
}
