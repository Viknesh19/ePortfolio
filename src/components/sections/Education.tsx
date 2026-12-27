import { education } from '../../data/profile'
import { asset } from '../../lib/asset'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  const [degree, award, ...schools] = education
  return (
    <section id="education" className="chapter">
      <div className="container-x">
        <SectionHeading title="Academic foundation" />

        <div className="mt-12 grid lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <img
              src={asset(degree.image!)}
              alt={`${degree.org} campus`}
              width={800}
              height={600}
              loading="lazy"
              className="aspect-[16/10] w-full rounded-3xl object-cover contrast-125 grayscale"
            />
          </figure>
          <Reveal className="z-content -mt-24 ml-4 lg:col-span-6 lg:col-start-6 lg:ml-0">
            <article className="glass p-6 lg:p-8">
              <h3 className="text-title">{degree.title}</h3>
              <p className="mt-2 font-medium text-ink">
                {degree.org}, {degree.period}
              </p>
              <p className="mt-4">{degree.description}</p>
              <div className="mt-6 border-t border-line pt-6">
                <h3 className="text-title">{award.title}</h3>
                <p className="mt-2 font-medium text-ink">{award.org}</p>
                <p className="mt-4">{award.description}</p>
              </div>
            </article>
          </Reveal>
        </div>

        <ul className="text-halo mt-16 grid gap-8 md:grid-cols-2">
          {schools.map((s) => (
            <li key={s.title} className="flex gap-6 border-t border-line pt-6">
              <img
                src={asset(s.image!)}
                alt=""
                width={800}
                height={600}
                loading="lazy"
                className="h-24 w-32 shrink-0 rounded-2xl object-cover contrast-125 grayscale"
              />
              <div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-ink/80">{s.org}</p>
                <p className="mt-1 text-label">{s.period}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
