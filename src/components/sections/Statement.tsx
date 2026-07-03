import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'framer-motion'

const TEXT =
  'I turn ideas into fast, reliable software - across web, mobile, data, and automation.'

function Word({
  children,
  range,
  progress,
}: {
  children: string
  range: [number, number]
  progress: MotionValue<number>
}) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  )
}

export function Statement() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = TEXT.split(' ')

  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <p
          ref={ref}
          className="mx-auto max-w-4xl text-center font-display text-2xl font-medium leading-snug text-ink sm:text-4xl md:text-[2.9rem] md:leading-[1.2]"
        >
          {reduce
            ? TEXT
            : words.map((w, i) => {
                const start = i / words.length
                const end = start + 1 / words.length
                return (
                  <Word key={i} range={[start, end]} progress={scrollYProgress}>
                    {w}
                  </Word>
                )
              })}
        </p>
      </div>
    </section>
  )
}
