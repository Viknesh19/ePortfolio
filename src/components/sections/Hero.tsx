import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, MapPin, Sparkles } from 'lucide-react'
import { profile, stats } from '../../data/profile'
import { asset } from '../../lib/asset'
import { fadeUp, staggerContainer } from '../../lib/motion'
import { TypeCycle } from '../ui/TypeCycle'
import { Counter } from '../ui/Counter'
import { Magnetic } from '../ui/Magnetic'
import { Hero3DLazy } from '../three/Hero3DLazy'

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

function FloatChip({
  children,
  className,
  delay = 0,
  reduce,
}: {
  children: React.ReactNode
  className: string
  delay?: number
  reduce: boolean
}) {
  return (
    <motion.div
      className={`panel absolute z-10 hidden items-center gap-2 px-3 py-2 text-sm text-ink sm:flex ${className}`}
      animate={reduce ? undefined : { y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {children}
    </motion.div>
  )
}

function HeroVisual({ reduce }: { reduce: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative mx-auto w-full max-w-md"
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="panel overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-line/10 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-brand" />
          <span className="h-3 w-3 rounded-full bg-accent" />
          <span className="h-3 w-3 rounded-full" style={{ background: 'hsl(42 96% 58%)' }} />
          <span className="ml-2 font-mono text-xs text-muted">viknesh.dev</span>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={asset('img/propic.png')}
            alt="Vikneshwaran Murugaian"
            className="h-full w-full object-cover object-top"
            loading="eager"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, transparent 38%, hsl(var(--bg) / 0.9))' }}
          />
        </div>

        <div className="space-y-2 p-4 font-mono text-xs">
          <p className="text-muted">
            <span className="text-accent">$</span> stack --ready
          </p>
          <div className="flex flex-wrap gap-1.5">
            {['Python', 'Flutter', 'C#', 'REST API', 'OCR'].map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      <FloatChip className="-left-3 top-16" delay={0} reduce={reduce}>
        <span className="text-brand">{'</>'}</span> Clean code
      </FloatChip>
      <FloatChip className="-right-3 bottom-24" delay={1.2} reduce={reduce}>
        <Sparkles size={15} className="text-accent" /> AI &amp; APIs
      </FloatChip>
    </motion.div>
  )
}

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-14 pt-28">
      <Hero3DLazy />
      <div className="container-x w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.span variants={fadeUp} className="chip">
              <Sparkles size={14} className="text-accent" /> Available for developer roles
            </motion.span>

            <motion.p variants={fadeUp} className="mt-6 font-mono text-sm text-muted">
              Hi, I&apos;m
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mt-1 text-4xl font-bold leading-[1.04] sm:text-5xl md:text-6xl"
            >
              <span className="text-ink-gradient">Vikneshwaran</span>
              <br />
              <span className="text-gradient">Murugaian</span>
            </motion.h1>

            <motion.div variants={fadeUp} className="mt-4 text-lg sm:text-xl">
              <TypeCycle words={profile.roles} />
            </motion.div>

            <motion.p variants={fadeUp} className="mt-5 max-w-xl leading-relaxed text-muted">
              {profile.tagline}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <button onClick={() => go('projects')} className="btn" data-cursor>
                  View my work <ArrowRight size={18} />
                </button>
              </Magnetic>
              <Magnetic>
                <a href={asset('Vikneshwaran-CV.pdf')} download className="btn-ghost" data-cursor>
                  <Download size={17} /> Download CV
                </a>
              </Magnetic>
              <button
                onClick={() => go('contact')}
                className="px-2 text-sm font-medium text-muted underline-offset-4 transition-colors hover:text-brand hover:underline"
                data-cursor
              >
                or get in touch
              </button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-2">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label={s.label}
                >
                  <s.icon size={18} />
                </a>
              ))}
              <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-muted">
                <MapPin size={15} className="text-brand" /> {profile.location}
              </span>
            </motion.div>
          </motion.div>

          <HeroVisual reduce={!!reduce} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="panel px-4 py-5 text-center">
              <div className="text-3xl font-semibold text-gradient sm:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs text-muted sm:text-sm">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
