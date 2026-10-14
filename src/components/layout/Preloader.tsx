import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { bootLines } from '../../data/showcase'
import { BOOT_MS } from '../../lib/boot'

// VK//OS boot sequence — terminal log + progress core.
export function Preloader() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(reduce ? bootLines.length : 0)
  const [pct, setPct] = useState(reduce ? 100 : 0)

  useEffect(() => {
    if (reduce) return
    const lineTimer = setInterval(() => {
      setVisible((v) => (v >= bootLines.length ? v : v + 1))
    }, Math.floor((BOOT_MS - 250) / bootLines.length))
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / (BOOT_MS - 200), 1)
      setPct(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      clearInterval(lineTimer)
      cancelAnimationFrame(raf)
    }
  }, [reduce])

  return (
    <motion.div
      className="fixed inset-0 z-preloader grid place-items-center bg-bg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(6px)' }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      aria-label="Loading"
    >
      <div className="w-[min(30rem,88vw)]">
        <div className="hud-frame holo-panel p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-semibold tracking-[0.2em] text-ink">
              VK<span className="text-brand">//</span>OS
            </span>
            <span className="font-mono text-[0.7rem] text-brand text-glow">{pct}%</span>
          </div>

          <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-surface/10">
            <div
              className="h-full rounded-full transition-[width] duration-150 ease-linear"
              style={{
                width: `${pct}%`,
                background: 'linear-gradient(90deg, hsl(var(--brand)), hsl(var(--accent)))',
                boxShadow: '0 0 12px hsl(var(--brand) / 0.7)',
              }}
            />
          </div>

          <div className="mt-5 min-h-[10.5rem] font-mono text-[0.72rem] leading-relaxed text-muted sm:text-[0.78rem]">
            {bootLines.slice(0, visible).map((line, i) => (
              <div key={i} className={i >= bootLines.length - 2 ? 'text-brand' : undefined}>
                <span className="mr-2 text-line/60">&gt;</span>
                {line}
              </div>
            ))}
            <span className="ml-4 inline-block animate-blink text-brand">_</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
