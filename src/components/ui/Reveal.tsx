import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { easeOutExpo } from '../../lib/motion'

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function Reveal({ children, className, delay = 0, y = 24 }: Props) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -8% 0px' }}
      transition={{ duration: 0.6, ease: easeOutExpo, delay }}
    >
      {children}
    </motion.div>
  )
}
