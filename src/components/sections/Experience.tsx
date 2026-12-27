import { experience } from '../../data/profile'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section id="timeline" className="chapter">
      <div className="container-x">
        <SectionHeading title="Execution history" />

        <Reveal className="mt-12 lg:w-8/12">
          <ol className="glass divide-y divide-line px-6 lg:px-8">
            {experience.map((x) => (
              <li key={x.role} className="grid gap-x-8 gap-y-2 py-8 md:grid-cols-[8rem_1fr]">
                <p className="font-display font-medium text-ink">{x.period}</p>
                <div>
                  <h3 className="text-title">{x.role}</h3>
                  <p className="mt-1 font-medium text-ink">{x.org}</p>
                  <p className="mt-4 text-ink/80">{x.summary}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-4 marker:text-ink/40">
                    {x.points.map((point) => (
                      <li key={point} className="pl-1">
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-label">{x.tags.join(', ')}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
