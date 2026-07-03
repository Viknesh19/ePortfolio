import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'framer-motion'
import { Bot, BarChart3, Globe, Plug, type LucideIcon } from 'lucide-react'

type Step = { icon: LucideIcon; title: string; text: string }

const STEPS: Step[] = [
  { icon: Globe, title: 'Web & Mobile', text: 'Responsive React front-ends and cross-platform Flutter apps with clean, considered UX.' },
  { icon: Plug, title: 'APIs & Integration', text: 'Designing REST APIs and wiring third-party and AI/LLM services together reliably.' },
  { icon: BarChart3, title: 'Data & Visualization', text: 'Cleaning data and building dashboards that turn raw numbers into decisions.' },
  { icon: Bot, title: 'Automation & AI', text: 'OCR pipelines, Power Platform flows, and AI chatbots that remove the busywork.' },
]

function useIsDesktop() {
  const [d, setD] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const on = () => setD(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return d
}

function Panel({ step, index, total, progress }: { step: Step; index: number; total: number; progress: MotionValue<number> }) {
  const seg = 1 / total
  const start = index * seg
  const end = start + seg
  const opacity = useTransform(progress, [start - 0.02, start + 0.06, end - 0.06, end + 0.02], [0, 1, 1, 0])
  const y = useTransform(progress, [start, end], [40, -40])
  const Icon = step.icon
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 grid content-center">
      <div className="panel p-8">
        <span
          className="grid h-14 w-14 place-items-center rounded-2xl text-brand"
          style={{ background: 'hsl(var(--brand) / 0.12)', border: '1px solid hsl(var(--brand) / 0.22)' }}
        >
          <Icon size={28} />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold text-ink">{step.title}</h3>
        <p className="mt-3 text-muted">{step.text}</p>
      </div>
    </motion.div>
  )
}

function Rail({ index, total, progress }: { index: number; total: number; progress: MotionValue<number> }) {
  const seg = 1 / total
  const start = index * seg
  const end = start + seg
  const scaleX = useTransform(progress, [start, end], [0, 1])
  const opacity = useTransform(progress, [start - 0.05, start, end, end + 0.05], [0.4, 1, 1, 0.4])
  return (
    <motion.div style={{ opacity }} className="flex items-center gap-3">
      <span className="font-mono text-xs text-accent">0{index + 1}</span>
      <span className="text-ink">{STEPS[index].title}</span>
      <div className="ml-auto h-px w-24 overflow-hidden rounded bg-[hsl(var(--line)/0.2)]">
        <motion.div style={{ scaleX }} className="h-full w-full origin-left bg-brand" />
      </div>
    </motion.div>
  )
}

function Pinned() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section ref={ref} className="relative" style={{ height: `${STEPS.length * 100}vh` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="container-x grid w-full items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="chip">// what I build</span>
            <h2 className="mt-4 font-display text-4xl font-semibold text-ink">
              Four things I do <span className="text-gradient">really well.</span>
            </h2>
            <div className="mt-10 space-y-4">
              {STEPS.map((_, i) => (
                <Rail key={i} index={i} total={STEPS.length} progress={scrollYProgress} />
              ))}
            </div>
          </div>
          <div className="relative h-[24rem]">
            {STEPS.map((s, i) => (
              <Panel key={s.title} step={s} index={i} total={STEPS.length} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Focus() {
  const reduce = useReducedMotion()
  const isDesktop = useIsDesktop()

  if (reduce || !isDesktop) {
    return (
      <section className="py-20">
        <div className="container-x">
          <span className="chip">// what I build</span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
            Four things I do <span className="text-gradient">really well.</span>
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {STEPS.map((s) => (
              <div key={s.title} className="panel p-6">
                <span
                  className="grid h-12 w-12 place-items-center rounded-xl text-brand"
                  style={{ background: 'hsl(var(--brand) / 0.12)', border: '1px solid hsl(var(--brand) / 0.22)' }}
                >
                  <s.icon size={24} />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
  return <Pinned />
}
