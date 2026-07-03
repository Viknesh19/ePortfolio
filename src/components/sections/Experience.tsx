import { experience } from '../../data/profile'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          kicker="// experience"
          title={
            <>
              Where I&apos;ve <span className="text-gradient">made an impact</span>
            </>
          }
        />

        <div className="relative mt-12">
          <span className="absolute bottom-2 left-3 top-2 w-px bg-gradient-to-b from-brand via-brand/40 to-transparent" />
          <div className="space-y-6">
            {experience.map((x, i) => (
              <Reveal key={x.role} delay={i * 0.05} className="relative pl-10">
                <span className="absolute left-3 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-brand ring-4 ring-[hsl(var(--bg))]" />
                <article className="panel p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">{x.role}</h3>
                      <p className="text-brand">{x.org}</p>
                    </div>
                    <span className="tag font-mono">{x.period}</span>
                  </div>
                  <p className="mt-3 text-muted">{x.summary}</p>
                  <ul className="mt-3 space-y-1.5">
                    {x.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {x.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
