import { education } from '../../data/profile'
import { asset } from '../../lib/asset'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          kicker="// education"
          title={
            <>
              Academic <span className="text-gradient">foundation</span>
            </>
          }
        />

        <div className="relative mt-12">
          <span className="absolute bottom-2 left-3 top-2 w-px bg-gradient-to-b from-brand via-brand/40 to-transparent" />
          <div className="space-y-6">
            {education.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.05} className="relative pl-10">
                <span className="absolute left-3 top-4 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full bg-[hsl(var(--bg-2))] text-brand ring-1 ring-brand/40">
                  <e.icon size={15} />
                </span>
                <article className="panel grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tag font-mono">{e.period}</span>
                      {e.badge && <span className="chip">{e.badge}</span>}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-ink">{e.title}</h3>
                    <p className="text-brand">{e.org}</p>
                    <p className="mt-2 text-sm text-muted">{e.description}</p>
                  </div>
                  {e.image && (
                    <div className="hidden overflow-hidden rounded-xl border border-line/10 sm:block">
                      <img
                        src={asset(e.image)}
                        alt={e.title}
                        loading="lazy"
                        className="h-24 w-40 object-cover"
                      />
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
