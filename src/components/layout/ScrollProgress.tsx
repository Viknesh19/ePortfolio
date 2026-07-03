import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, hsl(var(--brand)), hsl(var(--accent)))',
        boxShadow: '0 0 12px hsl(var(--brand) / 0.6)',
      }}
    />
  )
}
