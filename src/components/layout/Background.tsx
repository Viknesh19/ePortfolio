import { motion, useReducedMotion } from 'framer-motion'

export function Background() {
  const reduce = useReducedMotion()
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--grid) / var(--grid-a)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--grid) / var(--grid-a)) 1px, transparent 1px)',
          backgroundSize: '54px 54px',
          maskImage: 'linear-gradient(to bottom, black, transparent 82%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 82%)',
        }}
      />
      {/* beams */}
      <motion.div
        className="absolute -right-40 -top-48 h-[40rem] w-[40rem] rounded-full blur-3xl"
        style={{
          background:
            'conic-gradient(from 120deg, hsl(var(--brand) / 0.28), transparent, hsl(var(--accent) / 0.22))',
          opacity: 0.5,
        }}
        animate={reduce ? undefined : { x: [0, 34, 0], y: [0, 22, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -left-48 bottom-0 h-[34rem] w-[34rem] rounded-full blur-3xl"
        style={{
          background:
            'conic-gradient(from 240deg, hsl(var(--accent) / 0.22), transparent, hsl(var(--brand) / 0.24))',
          opacity: 0.4,
        }}
        animate={reduce ? undefined : { x: [0, -26, 0], y: [0, -18, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
