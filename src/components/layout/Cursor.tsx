import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const INTERACTIVE = 'a, button, input, textarea, select, [role="button"], [data-cursor-hover]'

// Custom OS pointer: crosshair dot + lagging ring that flares on interactive
// elements. Disabled on touch devices and under reduced motion.
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || reduce) return

    document.documentElement.setAttribute('data-cursor', 'on')

    const dot = dotRef.current!
    const ring = ringRef.current!
    let x = -100
    let y = -100
    let rx = -100
    let ry = -100
    let hovering = false
    let raf = 0

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      hovering = !!(e.target as Element | null)?.closest?.(INTERACTIVE)
    }
    const onDown = () => ring.style.setProperty('--press', '0.8')
    const onUp = () => ring.style.setProperty('--press', '1')

    const loop = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      dot.style.transform = `translate(${x - 3}px, ${y - 3}px)`
      const scale = hovering ? 1.8 : 1
      ring.style.transform = `translate(${rx - 16}px, ${ry - 16}px) scale(calc(${scale} * var(--press, 1)))`
      ring.style.borderColor = hovering ? 'hsl(var(--brand) / 0.9)' : 'hsl(var(--brand) / 0.45)'
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeAttribute('data-cursor')
    }
  }, [reduce])

  if (reduce) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-cursor hidden [@media(pointer:fine)]:block" aria-hidden>
      <div
        ref={dotRef}
        className="absolute h-1.5 w-1.5 rounded-full bg-brand"
        style={{ boxShadow: '0 0 10px hsl(var(--brand) / 0.9)' }}
      />
      <div
        ref={ringRef}
        className="absolute h-8 w-8 rounded-full border transition-[border-color] duration-200"
        style={{ borderColor: 'hsl(var(--brand) / 0.45)' }}
      />
    </div>
  )
}
