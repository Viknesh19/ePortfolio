import { motion } from 'framer-motion'
import { ArrowRight, FileDown } from 'lucide-react'
import { asset } from '../../lib/asset'
import { boot, BOOT_MS } from '../../lib/boot'
import { easeOutExpo } from '../../lib/motion'
import { LocalTime } from '../ui/LocalTime'
import { Magnetic } from '../ui/Magnetic'
import { useGoTo } from '../layout/SmoothScroll'

const DOCK = [
  { label: 'Status', value: 'Open to work', live: true },
  { label: 'ICE-CInno 2024', value: 'Silver medal' },
  { label: 'Johor Bahru', value: <LocalTime /> },
]

export function Hero() {
  const goTo = useGoTo()
  // on the first visit, start as the boot screen clears
  const base = boot.done ? 0.1 : BOOT_MS / 1000 + 0.1

  const enter = (order: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: easeOutExpo, delay: base + order * 0.08 },
  })

  return (
    <section id="home" className="relative z-content flex min-h-[100svh] flex-col justify-end">
      <div className="container-x pb-8 pt-32 lg:pb-12">
        <h1 className="wordmark text-halo">
          {['Vikneshwaran', 'Murugaian'].map((word, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: easeOutExpo, delay: base + i * 0.1 }}
              >
                {word}{' '}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-4 grid gap-6 md:mt-6 md:gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <motion.p {...enter(3)} className="text-halo max-w-[36rem] text-ink md:text-title">
              Full-stack and mobile developer. I build products end to end, from interface to API.
            </motion.p>
            <motion.div {...enter(4)} className="mt-6 flex flex-wrap gap-4 md:mt-8">
              <Magnetic>
                <button onClick={() => goTo('projects')} className="btn btn-primary max-sm:px-4">
                  View projects <ArrowRight size={20} />
                </button>
              </Magnetic>
              <Magnetic>
                <a href={asset('Vikneshwaran-CV.pdf')} download className="btn glass !rounded-xl max-sm:px-4">
                  <FileDown size={20} /> Download CV
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <motion.dl {...enter(5)} className="glass grid grid-cols-[1.2fr_1.1fr_0.95fr] divide-x divide-line !rounded-2xl sm:grid-cols-3">
            {DOCK.map((d) => (
              <div key={d.label} className="flex flex-col-reverse justify-end p-4 max-sm:px-2 max-sm:text-center lg:px-6">
                <dt className="mt-1 text-label">{d.label}</dt>
                <dd className="font-display font-semibold text-ink">
                  {d.live && <span className="mr-2 hidden h-2 w-2 rounded-full bg-brand align-middle sm:inline-block" />}
                  {d.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}
