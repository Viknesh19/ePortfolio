import { useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { companyWork } from '../../data/profile'
import { scrollBus } from '../../lib/scrollBus'
import { SectionHeading } from '../ui/SectionHeading'

const setLights = (on: boolean) => {
  scrollBus.lights = on ? 1 : 0
  scrollBus.wake()
}

/** Work done for an employer. The list stays closed until someone asks for it, and opening it switches on
 *  the lights in the 3D office. */
export function Company() {
  useEffect(() => () => setLights(false), [])

  return (
    <section id="company" className="chapter min-h-[100svh]">
      <div className="container-x">
        <SectionHeading title="Missions at work" className="lg:max-w-[36rem]">
          Business software I build at my day job with a small team: accounting, logistics and property. Company and
          client names, screens and code stay private.
        </SectionHeading>

        <details className="group mt-8" onToggle={(e) => setLights(e.currentTarget.open)}>
          <summary className="btn btn-primary cursor-pointer select-none [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show {companyWork.length} company projects</span>
            <span className="hidden group-open:inline">Hide company projects</span>
            <ChevronDown size={20} className="transition-transform duration-200 group-open:rotate-180" />
          </summary>

          <ul className="glass mt-12 divide-y divide-line px-6 group-open:animate-rise lg:px-8">
            {companyWork.map((w) => (
              <li key={w.title} className="grid gap-x-12 gap-y-4 py-8 lg:grid-cols-[5fr_7fr]">
                <div>
                  <h3 className="text-title">{w.title}</h3>
                  <p className="mt-2 font-medium text-ink">{w.role}</p>
                  <p className="mt-2 text-label">{w.stack.join(', ')}</p>
                </div>
                <div>
                  <p>{w.about}</p>
                  <p className="mt-4 text-ink/80">
                    <span className="font-medium text-ink">My part:</span> {w.part}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  )
}
