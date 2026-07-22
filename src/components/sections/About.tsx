import { MapPin, CircleCheck } from 'lucide-react'
import { about, profile, stats } from '../../data/profile'
import { asset } from '../../lib/asset'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Counter } from '../ui/Counter'

export function About() {
  return (
    <section id="about" className="section-pad relative z-content scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          module="01"
          code="IDENTITY"
          title={
            <>
              Turning ideas into <span className="text-brand text-glow">shipped software</span>
            </>
          }
        />

        <div className="mt-12 grid items-start gap-8 md:gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Holographic ID panel */}
          <Reveal>
            <figure className="hud-frame holo-panel relative overflow-hidden">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={asset('img/profile_pic.png')}
                  alt="Portrait of Vikneshwaran Murugaian"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
                {/* hologram treatments */}
                <div className="scanlines pointer-events-none absolute inset-0 opacity-60" />
                <div
                  className="pointer-events-none absolute inset-x-0 h-24 animate-scan opacity-60"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent, hsl(var(--brand) / 0.16), transparent)',
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 60%, hsl(var(--bg) / 0.75))',
                  }}
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                  <div>
                    <div className="font-display text-sm font-semibold text-ink">
                      {profile.name}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[0.65rem] text-muted">
                      <MapPin size={11} className="text-brand" /> {profile.location}
                    </div>
                  </div>
                  <span className="font-mono text-[0.6rem] tracking-[0.2em] text-brand/80">
                    ID: VKM-2025
                  </span>
                </figcaption>
              </div>
            </figure>
          </Reveal>

          <div>
            <Reveal delay={0.05}>
              <div className="space-y-4 text-[0.95rem] leading-relaxed sm:text-base">
                {about.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {about.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-sm text-ink/85">
                    <CircleCheck size={15} className="shrink-0 text-brand" />
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="holo-panel px-3 py-4 text-center">
                    <div className="font-display text-2xl font-bold text-brand text-glow sm:text-3xl">
                      <Counter value={s.value} suffix={s.suffix} />
                    </div>
                    <div className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
