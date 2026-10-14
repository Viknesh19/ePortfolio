import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MapPin, Send, CheckCircle2, Clock } from 'lucide-react'
import { cvVariants, profile } from '../../data/profile'
import { asset } from '../../lib/asset'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Magnetic } from '../ui/Magnetic'

function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const time = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Asia/Kuala_Lumpur',
  })
  return <span className="tabular-nums">{time} MYT</span>
}

export function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') || '')
    const email = String(f.get('email') || '')
    const message = String(f.get('message') || '')
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || 'someone'}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section-pad relative z-content scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          module="09"
          code="COMM PORTAL"
          center
          title={
            <>
              Open a <span className="text-brand text-glow">channel</span>
            </>
          }
          subtitle="Have a role, a project, or an idea? Transmit a message — I usually reply within a day."
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* transmission form */}
          <Reveal>
            <div className="hud-frame holo-panel relative overflow-hidden p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="grid min-h-[20rem] place-items-center text-center"
                  >
                    <div>
                      <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-brand/50 bg-brand/10 text-brand">
                        <CheckCircle2 size={28} />
                        <span className="absolute inset-0 animate-ping rounded-full bg-brand/20" />
                      </span>
                      <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                        Transmission staged
                      </h3>
                      <p className="mx-auto mt-2 max-w-xs text-sm text-muted">
                        Your email client should be open — hit send there and the message reaches
                        me directly.
                      </p>
                      <button
                        onClick={() => setSent(false)}
                        className="mt-6 font-mono text-[0.72rem] tracking-[0.12em] text-brand hover:text-glow"
                      >
                        ← COMPOSE ANOTHER
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={false}
                    exit={{ opacity: 0 }}
                    onSubmit={onSubmit}
                    className="grid gap-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="grid gap-1.5">
                        <span className="font-mono text-[0.62rem] tracking-[0.2em] text-muted">
                          NAME
                        </span>
                        <input name="name" required className="input" placeholder="Ada Lovelace" />
                      </label>
                      <label className="grid gap-1.5">
                        <span className="font-mono text-[0.62rem] tracking-[0.2em] text-muted">
                          EMAIL
                        </span>
                        <input
                          name="email"
                          type="email"
                          required
                          className="input"
                          placeholder="you@company.com"
                        />
                      </label>
                    </div>
                    <label className="grid gap-1.5">
                      <span className="font-mono text-[0.62rem] tracking-[0.2em] text-muted">
                        MESSAGE
                      </span>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        className="input resize-none"
                        placeholder="Tell me about the mission…"
                      />
                    </label>
                    <Magnetic className="mt-2 justify-self-start">
                      <button type="submit" className="btn-neon">
                        <Send size={15} /> Transmit
                      </button>
                    </Magnetic>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* channel info */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col gap-4">
              <div className="holo-panel p-5">
                <p className="font-mono text-[0.62rem] tracking-[0.2em] text-muted">DIRECT LINE</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1.5 block break-all font-display text-[0.95rem] font-semibold text-brand transition-all hover:text-glow"
                >
                  {profile.email}
                </a>
                <p className="mt-4 font-mono text-[0.62rem] tracking-[0.2em] text-muted">CV BY ROLE</p>
                <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                  {cvVariants.map((v) => (
                    <li key={v.id}>
                      <a
                        href={asset(v.file)}
                        download
                        className="inline-flex min-h-11 items-center text-[0.85rem] font-medium text-ink/90 transition-colors hover:text-brand sm:min-h-0"
                      >
                        {v.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="holo-panel p-5">
                <p className="font-mono text-[0.62rem] tracking-[0.2em] text-muted">BASE STATION</p>
                <p className="mt-1.5 flex items-center gap-2 text-sm text-ink/90">
                  <MapPin size={14} className="text-brand" /> {profile.location}
                </p>
                <p className="mt-1.5 flex items-center gap-2 font-mono text-[0.72rem] text-muted">
                  <Clock size={13} className="text-brand" /> <LocalTime />
                </p>
              </div>

              <div className="holo-panel flex-1 p-5">
                <p className="font-mono text-[0.62rem] tracking-[0.2em] text-muted">
                  OTHER FREQUENCIES
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {profile.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-btn"
                      aria-label={s.label}
                      title={s.label}
                    >
                      <s.icon size={17} />
                    </a>
                  ))}
                </div>
                {profile.available && (
                  <p className="mt-4 flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.1em] text-brand">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                      <span className="relative h-2 w-2 rounded-full bg-brand" />
                    </span>
                    STATUS: OPEN TO OPPORTUNITIES
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
