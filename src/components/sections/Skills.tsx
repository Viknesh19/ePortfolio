import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { skillGroups, toolbelt } from '../../data/profile'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

// Short orbit labels — the full titles live in the detail panel.
const SHORT: Record<string, string> = {
  Frontend: 'FRONTEND',
  'Backend & APIs': 'BACKEND · API',
  Mobile: 'MOBILE',
  'Data & Visualization': 'DATA · VIZ',
  'Power Platform': 'POWER',
  'AI, OCR & Automation': 'AI · OCR',
}

// two alternating orbit radii for a more spatial cluster (in % of container);
// the cluster is rotated 30° so no node sits exactly at the container edge
const radiusFor = (i: number) => (i % 2 === 0 ? 33 : 40)

function nodePos(i: number, total: number) {
  const a = (i / total) * Math.PI * 2 - Math.PI / 2 + Math.PI / 6
  const r = radiusFor(i)
  return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a), a, r }
}

// deterministic decorative stars
const STARS = Array.from({ length: 16 }, (_, i) => ({
  x: 8 + ((i * 37) % 84),
  y: 6 + ((i * 53) % 88),
  d: (i % 5) * 0.6,
  s: i % 3 === 0 ? 2.5 : 1.5,
}))

export function Skills() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const group = skillGroups[active]

  return (
    <section id="skills" className="section-pad relative z-content scroll-mt-20 overflow-x-clip">
      <div className="container-x">
        <SectionHeading
          module="02"
          code="SKILL MATRIX"
          title={
            <>
              A constellation of <span className="text-brand text-glow">capabilities</span>
            </>
          }
          subtitle="Select a node to inspect the stack — from interfaces and APIs to mobile, data, and automation."
        />

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-10">
          {/* ------------------------------------------------ constellation */}
          <Reveal className="relative mx-auto aspect-square w-full max-w-[23rem] sm:max-w-[27rem]">
            {/* contrast shield so nodes read clearly over the 3D world */}
            <div
              aria-hidden
              className="absolute -inset-8 rounded-full"
              style={{
                background: 'radial-gradient(circle, hsl(var(--bg) / 0.72) 35%, transparent 72%)',
              }}
            />
            {/* twinkling dust */}
            {STARS.map((s, i) => (
              <span
                key={i}
                aria-hidden
                className="animate-pulse-glow absolute rounded-full bg-brand/60"
                style={{
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  width: s.s,
                  height: s.s,
                  animationDelay: `${s.d}s`,
                  boxShadow: '0 0 6px hsl(var(--brand) / 0.8)',
                }}
              />
            ))}

            {/* orbital rings */}
            <div
              aria-hidden
              className="absolute rounded-full border border-line/15"
              style={{ inset: '17%' }}
            />
            <div
              aria-hidden
              className="animate-spin-slow absolute rounded-full border border-dashed border-brand/20"
              style={{ inset: '10%', animationDuration: '52s' }}
            />

            {/* connectors */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
              {skillGroups.map((g, i) => {
                const p = nodePos(i, skillGroups.length)
                const isActive = i === active
                return (
                  <g key={g.title}>
                    <line
                      x1="50"
                      y1="50"
                      x2={p.x}
                      y2={p.y}
                      stroke={isActive ? 'hsl(var(--brand) / 0.85)' : 'hsl(var(--line) / 0.18)'}
                      strokeWidth={isActive ? 0.45 : 0.25}
                      strokeDasharray={isActive ? '2 2.5' : undefined}
                      className={isActive && !reduce ? 'animate-flow' : undefined}
                    />
                    {isActive && !reduce && (
                      <circle r="0.9" fill="hsl(var(--brand))">
                        <animateMotion
                          dur="1.4s"
                          repeatCount="indefinite"
                          path={`M50,50 L${p.x},${p.y}`}
                        />
                      </circle>
                    )}
                  </g>
                )
              })}
            </svg>

            {/* hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span
                aria-hidden
                className="animate-spin-slow absolute -inset-3 rounded-full border border-dashed border-brand/35"
                style={{ animationDuration: '18s' }}
              />
              <span
                aria-hidden
                className="absolute -inset-1 -z-10 animate-ping rounded-full bg-brand/15"
                style={{ animationDuration: '3s' }}
              />
              <div
                className="grid h-16 w-16 place-items-center rounded-full font-display text-sm font-bold text-[hsl(0_0%_3%)] sm:h-[4.5rem] sm:w-[4.5rem]"
                style={{
                  background: 'linear-gradient(135deg, hsl(var(--brand)), hsl(var(--brand-2)))',
                  boxShadow: '0 0 38px hsl(var(--brand) / 0.55), inset 0 2px 6px hsl(0 0% 100% / 0.4)',
                }}
              >
                VK
              </div>
            </div>

            {/* orbit nodes */}
            {skillGroups.map((g, i) => {
              const p = nodePos(i, skillGroups.length)
              const isActive = i === active
              // label sits above (upper half) or below (lower half) the node,
              // clear of the connector line, clamped inside the container
              const lx = Math.min(86, Math.max(14, p.x))
              const ly = p.y + (p.y >= 50 ? 11.5 : -11.5)
              return (
                <div key={g.title}>
                  {/* plain wrapper owns the centering transform — Framer Motion
                      animates the button inside, so the two never conflict */}
                  <div
                    className="absolute z-10"
                    style={{ left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%, -50%)' }}
                  >
                  <motion.button
                    onClick={() => setActive(i)}
                    className="relative block"
                    animate={reduce ? undefined : { y: [0, -5, 0] }}
                    transition={{ duration: 3.6 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.95 }}
                    aria-pressed={isActive}
                    aria-label={`Show ${g.title} skills`}
                  >
                    {isActive && (
                      <span
                        aria-hidden
                        className="absolute -inset-1.5 animate-ping rounded-full bg-brand/25"
                        style={{ animationDuration: '2.2s' }}
                      />
                    )}
                    <span
                      className={`relative grid h-[3.4rem] w-[3.4rem] place-items-center rounded-full border transition-all duration-300 sm:h-16 sm:w-16 ${
                        isActive
                          ? 'border-brand text-brand'
                          : 'border-line/30 text-ink/80 hover:border-brand/60 hover:text-brand'
                      }`}
                      style={{
                        background: isActive
                          ? 'radial-gradient(circle at 32% 28%, hsl(var(--brand) / 0.4), hsl(var(--bg-2) / 0.9) 70%)'
                          : 'radial-gradient(circle at 32% 28%, hsl(var(--surface) / 0.18), hsl(var(--bg-2) / 0.9) 72%)',
                        boxShadow: isActive
                          ? '0 0 30px hsl(var(--brand) / 0.55), inset 0 1px 3px hsl(var(--brand) / 0.4)'
                          : '0 6px 18px hsl(0 0% 0% / 0.4), inset 0 1px 2px hsl(var(--surface) / 0.2), 0 0 14px hsl(var(--brand) / 0.12)',
                        backdropFilter: 'blur(6px)',
                      }}
                    >
                      <g.icon size={21} />
                    </span>
                  </motion.button>
                  </div>

                  <span
                    className={`pointer-events-none absolute z-10 whitespace-nowrap rounded bg-bg/60 px-1.5 py-0.5 font-mono text-[0.6rem] tracking-[0.16em] backdrop-blur-[2px] transition-colors duration-300 ${
                      isActive ? 'text-brand text-glow' : 'text-muted/90'
                    }`}
                    style={{ left: `${lx}%`, top: `${ly}%`, transform: 'translate(-50%, -50%)' }}
                  >
                    {SHORT[g.title] ?? g.title.toUpperCase()}
                  </span>
                </div>
              )
            })}
          </Reveal>

          {/* ------------------------------------------------ detail panel */}
          <Reveal delay={0.08}>
            <AnimatePresence mode="wait">
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="hud-frame holo-panel p-6 sm:p-8"
              >
                <header className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-brand/40 bg-brand/10 text-brand">
                    <group.icon size={19} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{group.title}</h3>
                    <p className="text-[0.8rem] text-muted">{group.blurb}</p>
                  </div>
                </header>

                <ul className="mt-6 space-y-4">
                  {group.skills.map((s, i) => (
                    <li key={s.name}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm text-ink/90">{s.name}</span>
                        <span className="font-mono text-[0.68rem] text-brand">{s.level}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${s.level}%` }}
                          transition={{
                            duration: 0.9,
                            ease: [0.16, 1, 0.3, 1],
                            delay: 0.1 + i * 0.07,
                          }}
                          className="h-full rounded-full"
                          style={{
                            background:
                              'linear-gradient(90deg, hsl(var(--brand)), hsl(var(--accent)))',
                            boxShadow: '0 0 10px hsl(var(--brand) / 0.6)',
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 font-mono text-[0.65rem] text-muted/60">
                  $ vk skills --group {group.title.toLowerCase().replace(/[^a-z]+/g, '-')} --verbose
                </p>
              </motion.article>
            </AnimatePresence>
          </Reveal>
        </div>

        {/* extended toolbelt */}
        <Reveal delay={0.1} className="mt-14">
          <p className="mb-3 text-center font-mono text-[0.65rem] tracking-[0.25em] text-muted/70">
            ALSO IN THE STACK
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {toolbelt.map((t) => (
              <span key={t} className="chip hover:border-brand/50 hover:text-ink">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
