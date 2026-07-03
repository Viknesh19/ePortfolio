import { Check } from 'lucide-react'
import { about, profile } from '../../data/profile'
import { asset } from '../../lib/asset'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          kicker="// about"
          title={
            <>
              Turning ideas into <span className="text-gradient">shipped software</span>.
            </>
          }
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="panel overflow-hidden">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={asset('img/profile_pic.png')}
                  alt="Vikneshwaran portrait"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, transparent 55%, hsl(var(--bg) / 0.9))' }}
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-accent">based in</span>
                  <span className="font-display font-semibold text-ink">{profile.location}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-muted sm:text-lg">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {about.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2.5 rounded-xl border border-line/10 bg-surface/[0.03] px-3.5 py-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-brand/15 text-brand">
                    <Check size={14} />
                  </span>
                  <span className="text-sm text-ink">{h}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
