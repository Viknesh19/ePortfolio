import { motion } from 'framer-motion'
import { ArrowRight, FileDown, MessageSquare, ChevronDown } from 'lucide-react'
import { profile } from '../../data/profile'
import { asset } from '../../lib/asset'
import { boot, BOOT_MS } from '../../lib/boot'
import { easeOutExpo } from '../../lib/motion'
import { TypeCycle } from '../ui/TypeCycle'
import { Magnetic } from '../ui/Magnetic'

const go = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = window.__lenis
  if (lenis) lenis.scrollTo(el, { offset: -72 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function Hero() {
  // wait for the boot sequence only on first load
  const base = boot.done ? 0.1 : BOOT_MS / 1000 - 0.25

  const enter = (d: number) => ({
    initial: { opacity: 0, y: 18, filter: 'blur(10px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, ease: easeOutExpo, delay: base + d },
  })

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center justify-center">
      <div className="container-x relative z-content pb-24 pt-28 text-center">
        <motion.div {...enter(0)} className="flex justify-center">
          <span className="chip">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            SYSTEM ONLINE — OPEN TO WORK
          </span>
        </motion.div>

        <motion.p
          {...enter(0.12)}
          className="mt-8 font-mono text-[0.8rem] tracking-[0.3em] text-brand"
        >
          &#47;&#47; HI, I&apos;M
        </motion.p>

        {/* copy-scrim fades the reactor behind the name block — the wireframe was
            cutting straight through the outlined type and the tagline */}
        <div className="copy-scrim text-halo [--scrim-y:3rem]">
          <motion.h1
            {...enter(0.22)}
            className="mx-auto mt-3 max-w-5xl text-[clamp(2.4rem,8vw,5.5rem)] font-bold uppercase leading-[1.02] tracking-[-0.01em]"
          >
            Vikneshwaran
            <br />
            <span className="text-outline">Murugaian</span>
          </motion.h1>

          <motion.p
            {...enter(0.36)}
            className="mx-auto mt-6 max-w-xl text-base text-ink/85 sm:text-lg"
          >
            IT graduate &amp; full-stack software developer — {profile.location}.
          </motion.p>

          <motion.div {...enter(0.46)} className="mt-4 min-h-[1.8rem] text-sm sm:text-base">
            <span className="font-mono text-muted/70">&gt; </span>
            <TypeCycle words={profile.roles} />
          </motion.div>
        </div>

        <motion.div
          {...enter(0.6)}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <Magnetic>
            <button onClick={() => go('projects')} className="btn-neon">
              Explore Portfolio <ArrowRight size={16} />
            </button>
          </Magnetic>
          <Magnetic>
            <a href={asset('Vikneshwaran-CV.pdf')} download className="btn-ghost">
              <FileDown size={16} /> Download CV
            </a>
          </Magnetic>
          <Magnetic>
            <button onClick={() => go('contact')} className="btn-ghost">
              <MessageSquare size={16} /> Contact Me
            </button>
          </Magnetic>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: base + 1.2, duration: 0.8 }}
        onClick={() => go('about')}
        className="absolute bottom-7 left-1/2 z-content -translate-x-1/2 text-muted/70 transition-colors hover:text-brand"
        aria-label="Scroll to enter"
      >
        <span className="block font-mono text-[0.6rem] tracking-[0.35em]">SCROLL TO ENTER</span>
        <motion.span
          className="mt-1.5 flex justify-center"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </motion.button>

      {/* HUD corner decorations */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-5 bottom-5 top-20 z-content hidden xl:block"
      >
        <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-brand/40" />
        <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-brand/40" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-brand/40" />
        <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-brand/40" />
        <span className="absolute left-1 top-8 font-mono text-[0.6rem] tracking-[0.3em] text-muted/40 [writing-mode:vertical-rl]">
          VK//OS · PORTFOLIO v2.5
        </span>
        <span className="absolute right-1 top-8 font-mono text-[0.6rem] tracking-[0.3em] text-muted/40 [writing-mode:vertical-rl]">
          JOHOR BAHRU · MY
        </span>
      </div>
    </section>
  )
}
