import { about, profile, stats } from '../../data/profile'
import { asset } from '../../lib/asset'
import { Counter } from '../ui/Counter'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  const [lead, ...rest] = stats
  return (
    <section id="about" className="chapter">
      <div className="container-x grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <SectionHeading title="Turning ideas into shipped software" />
          <div className="text-halo mt-8 max-w-prose space-y-6 text-ink/80">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <ul className="text-halo mt-10 grid gap-x-8 sm:grid-cols-2">
            {about.highlights.map((h) => (
              <li key={h} className="border-t border-line py-4 font-medium text-ink">
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* the portrait stands in front of the fingerprint */}
        <figure className="relative mx-auto w-full max-w-[24rem] tall:order-first tall:-mt-[34svh] tall:max-w-[20rem] lg:col-span-5 lg:col-start-8">
          <img
            src={asset('img/profile_pic.webp')}
            alt={`Portrait of ${profile.name}`}
            width={920}
            height={690}
            className="aspect-[3/4] w-full object-cover object-[52%_100%]"
            style={{
              WebkitMaskImage: 'linear-gradient(#000 80%, transparent)',
              maskImage: 'linear-gradient(#000 80%, transparent)',
            }}
          />
          <Reveal className="absolute inset-x-0 bottom-0">
            <figcaption className="glass flex items-center gap-6 p-6">
              <p className="font-display text-display font-bold text-ink">
                <Counter value={lead.value} suffix={lead.suffix} />
              </p>
              <div>
                <p className="font-medium text-ink">{lead.label}</p>
                <p className="mt-1 text-label">
                  {rest.map((s) => `${s.value} ${s.label.toLowerCase().replace('ice-cinno', 'ICE-CInno')}`).join(', ')}
                </p>
              </div>
            </figcaption>
          </Reveal>
        </figure>
      </div>
    </section>
  )
}
