import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { asset } from '../../lib/asset'
import { SectionHeading } from '../ui/SectionHeading'
import { TiltCard } from '../ui/TiltCard'

const FEATURES = [
  { title: '3D customizer', text: 'Preview vehicle mods in an interactive 3D view.' },
  { title: 'Service reminders', text: 'Local notifications for upcoming maintenance.' },
  { title: 'AI chatbot', text: 'LLM-powered assistant for vehicle questions.' },
]

export function Mobile() {
  return (
    <section id="mobile" className="chapter">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionHeading
            title={
              <>
                Native feel, <span className="whitespace-nowrap">cross-platform</span> core
              </>
            }
          />
          <p className="text-halo mt-8 max-w-prose text-ink/80">
            CarTip was my final-year project: a virtual car customizer and maintenance tracker with an AI chatbot. I
            designed the UX, built the Flutter app, used Supabase for data and Firebase for auth and notifications, and
            integrated the LLM API. It won a silver medal at ICE-CInno 2024.
          </p>
          <Link to="/projects/cartip" className="btn mt-8">
            Open CarTip <ArrowUpRight size={20} />
          </Link>
        </div>

        {/* the scanned car drives through the phone */}
        <div className="persp flex justify-center lg:col-span-6 lg:col-start-7">
          <TiltCard max={10} className="w-64">
            <div className="glass overflow-hidden !rounded-[2.5rem] p-2">
              <img
                src={asset('img/projects/cartip-phone.webp')}
                alt="CarTip home screen: the car customizer, maintenance tracker and AI chat assistant"
                width={410}
                height={866}
                loading="lazy"
                className="aspect-[9/19] w-full rounded-[2rem] object-cover object-top"
              />
            </div>
          </TiltCard>
        </div>
      </div>

      <ul className="container-x text-halo mt-16 grid gap-8 md:grid-cols-3">
        {FEATURES.map((f) => (
          <li key={f.title} className="border-t border-line pt-6">
            <h3 className="text-title">{f.title}</h3>
            <p className="mt-2 text-ink/80">{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
