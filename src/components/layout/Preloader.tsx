import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { bootLines } from '../../data/showcase'
import { BOOT_MS } from '../../lib/boot'

// VK//OS boot sequence: a terminal window. Its log fills in line by line under the progress bar.
export function Preloader() {
  const reduce = useReducedMotion()
  const [pct, setPct] = useState(reduce ? 100 : 0)

  useEffect(() => {
    if (reduce) return
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / (BOOT_MS - 200), 1)
      setPct(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce])

  // the last line lands just before the bar is full
  const log = bootLines.slice(0, Math.floor((pct / 95) * bootLines.length))

  return (
    <motion.div
      className="fixed inset-0 z-preloader grid place-items-center bg-bg"
      exit={{ opacity: 0, filter: 'blur(6px)' }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      role="status"
      aria-label="Loading"
    >
      <div className="hud-frame w-[min(30rem,88vw)] p-4 sm:p-8" aria-hidden="true">
        <div className="flex items-center justify-between">
          <span className="font-display font-semibold tracking-[0.2em] text-ink">
            VK<span className="text-brand">//</span>OS
          </span>
          <span className="font-mono text-label tabular-nums text-brand">{pct}%</span>
        </div>

        <div className="mt-4 h-1 overflow-hidden rounded-full bg-ink/10">
          <div className="h-full origin-left bg-brand" style={{ transform: `scaleX(${pct / 100})` }} />
        </div>

        {/* tall enough for the whole log, so the window never grows */}
        <div className="mt-6 min-h-[11rem] overflow-hidden whitespace-nowrap font-mono text-label leading-relaxed">
          {log.map((line, i) => (
            <div key={line} className={i >= bootLines.length - 2 ? 'text-brand' : undefined}>
              <span className="mr-2 text-ink/40">&gt;</span>
              {line}
            </div>
          ))}
          <span className="ml-4 inline-block animate-blink text-brand">_</span>
        </div>
      </div>
    </motion.div>
  )
}
