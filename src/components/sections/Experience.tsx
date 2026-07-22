import { experience } from '../../data/profile'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section id="timeline" className="section-pad relative z-content scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          module="04"
          code="RUNTIME LOG"
          center
          title={
            <>
              Execution <span className="text-brand text-glow">history</span>
            </>
          }
        />

        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* spine */}
          <span
            aria-hidden
            className="absolute bottom-4 top-0 left-4 w-px lg:left-1/2 lg:-translate-x-1/2"
            style={{
              background:
                'linear-gradient(180deg, hsl(var(--brand) / 0.7), hsl(var(--accent) / 0.4), transparent)',
              boxShadow: '0 0 12px hsl(var(--brand) / 0.35)',
            }}
          />

          <ol className="space-y-10">
            {experience.map((x, i) => {
              const right = i % 2 === 1
              return (
                <li key={x.role} className="relative">
                  {/* node */}
                  <span
                    aria-hidden
                    className="absolute left-4 top-6 z-10 -translate-x-1/2 lg:left-1/2"
                  >
                    <span className="block h-3 w-3 rotate-45 border border-brand bg-bg shadow-glow" />
                  </span>

                  <Reveal
                    delay={i * 0.05}
                    className={`pl-12 lg:w-[calc(50%-2.25rem)] lg:pl-0 ${
                      right ? 'lg:ml-auto' : ''
                    }`}
                  >
                    <article className="holo-panel p-6">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-[1.05rem] font-semibold text-ink">
                            {x.role}
                          </h3>
                          <p className="mt-0.5 text-sm text-brand">{x.org}</p>
                        </div>
                        <span className="chip !text-[0.62rem]">{x.period}</span>
                      </div>

                      <p className="mt-3 text-[0.85rem] leading-relaxed text-muted">{x.summary}</p>

                      <ul className="mt-3 space-y-1.5">
                        {x.points.map((pt) => (
                          <li key={pt} className="flex gap-2 text-[0.82rem] leading-relaxed text-ink/80">
                            <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-brand" />
                            {pt}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {x.tags.map((t) => (
                          <span key={t} className="chip !px-2.5 !py-1 !text-[0.62rem]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
