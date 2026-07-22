import { education } from '../../data/profile'
import { asset } from '../../lib/asset'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return (
    <section id="education" className="section-pad relative z-content scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          module="08"
          code="TRAINING RECORDS"
          title={
            <>
              Academic <span className="text-brand text-glow">foundation</span>
            </>
          }
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.06}>
              <article className="holo-panel group flex h-full flex-col overflow-hidden">
                {e.image && (
                  <div className="relative aspect-[16/8] overflow-hidden">
                    <img
                      src={asset(e.image)}
                      alt={e.org}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(180deg, transparent 45%, hsl(var(--bg) / 0.85))',
                      }}
                    />
                    <span className="absolute bottom-3 left-4 font-mono text-[0.62rem] tracking-[0.18em] text-brand">
                      {e.period.toUpperCase()}
                    </span>
                    {e.badge && (
                      <span className="absolute right-3 top-3 rounded-full border border-accent/50 bg-accent/15 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.14em] text-accent">
                        ★ {e.badge.toUpperCase()}
                      </span>
                    )}
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line/20 bg-surface/5 text-brand">
                      <e.icon size={16} />
                    </span>
                    <div>
                      <h3 className="font-display text-[1rem] font-semibold leading-snug text-ink">
                        {e.title}
                      </h3>
                      <p className="mt-0.5 text-[0.8rem] text-brand/90">{e.org}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-[0.84rem] leading-relaxed text-muted">{e.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
