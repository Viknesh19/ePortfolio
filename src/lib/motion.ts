import type { Variants, Transition } from 'framer-motion'

export const easeOutExpo = [0.16, 1, 0.3, 1] as const
export const EASE = easeOutExpo

export const spring: Transition = { type: 'spring', stiffness: 260, damping: 28 }

export const viewportOnce = { once: true, margin: '-10% 0px -8% 0px' } as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOutExpo, delay: i * 0.08 },
  }),
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, ease: 'easeOut' } },
}

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(10px)', y: 16 },
  visible: (i: number = 0) => ({
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 0.9, ease: easeOutExpo, delay: i * 0.09 },
  }),
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: easeOutExpo, delay: i * 0.07 },
  }),
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}
