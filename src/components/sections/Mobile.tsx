import { motion, useReducedMotion } from 'framer-motion'
import { Smartphone, Award, Bell, Bot, Wrench } from 'lucide-react'
import { asset } from '../../lib/asset'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { TiltCard } from '../ui/TiltCard'

const FEATURES = [
  { icon: Wrench, title: '3D customizer', text: 'Preview vehicle mods in an interactive 3D view.' },
  { icon: Bell, title: 'Service reminders', text: 'Local notifications for upcoming maintenance.' },
  { icon: Bot, title: 'AI chatbot', text: 'LLM-powered assistant for vehicle questions.' },
]

export function Mobile() {
  const reduce = useReducedMotion()

  return (
    <section id="mobile" className="section-pad relative z-content scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          module="07"
          code="MOBILE DECK"
          title={
            <>
              Native feel, <span className="text-brand text-glow">cross-platform core</span>
            </>
          }
          subtitle="Flutter apps on Supabase and Firebase — built end to end, from UI kit to push notifications."
        />

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          {/* 3D phone */}
          <Reveal className="persp mx-auto">
            <motion.div
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <TiltCard max={12} className="preserve-3d">
                <div
                  className="relative w-[15rem] overflow-hidden rounded-[2.2rem] border border-line/30 bg-bg-2 p-2 sm:w-[17rem]"
                  style={{ boxShadow: 'var(--shadow), 0 0 60px hsl(var(--brand) / 0.18)' }}
                >
                  {/* notch */}
                  <div className="absolute left-1/2 top-3.5 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-bg" />
                  <div className="relative aspect-[9/19] overflow-hidden rounded-[1.7rem]">
                    <img
                      src={asset('img/projects/cartip-phone.webp')}
                      alt="CarTip Flutter app — virtual car customizer and maintenance tracker"
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                    <div className="scanlines pointer-events-none absolute inset-0 opacity-30" />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(200deg, hsl(var(--brand) / 0.12), transparent 40%)',
                      }}
                    />
                  </div>
                </div>
              </TiltCard>
            </motion.div>
            <p className="mt-5 text-center font-mono text-[0.68rem] tracking-[0.2em] text-muted/80">
              CARTIP — FLUTTER · SUPABASE · FIREBASE · AI
            </p>
          </Reveal>

          {/* copy + features */}
          <div>
            {/* the feature panels below carry their own surface; only this intro block
                sits bare on the 3D world, so it gets the scrim + halo */}
            <div className="copy-scrim text-halo">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-brand/40 bg-brand/10 text-brand">
                    <Smartphone size={18} />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    CarTip — capstone flagship
                  </h3>
                </div>
                <p className="mt-4 max-w-[46ch] text-[0.95rem] leading-relaxed text-ink/80">
                  My final-year project: a virtual car customizer and maintenance tracker with an
                  integrated AI chatbot. Designed the UX, built the Flutter frontend, wired Supabase
                  for data and Firebase for auth and notifications, and integrated the LLM API.
                </p>
              </Reveal>
            </div>

            <div className="mt-7 space-y-4">
              {FEATURES.map((f, i) => (
                <Reveal key={f.title} delay={0.06 * (i + 1)}>
                  <div className="holo-panel flex items-start gap-4 p-4">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line/20 bg-surface/5 text-brand">
                      <f.icon size={16} />
                    </span>
                    <div>
                      <h4 className="font-display text-[0.92rem] font-semibold text-ink">
                        {f.title}
                      </h4>
                      <p className="mt-0.5 text-[0.82rem] text-muted">{f.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.28}>
              <p className="mt-6 flex items-center gap-2.5 text-[0.85rem] text-ink/85">
                <Award size={16} className="shrink-0 text-accent" />
                Silver Medal — ICE-CInno 2024 International Computing Innovation Competition
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
