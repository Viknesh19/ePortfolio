import { useState } from 'react'
import { MapPin, Send } from 'lucide-react'
import { profile } from '../../data/profile'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') || '')
    const email = String(f.get('email') || '')
    const message = String(f.get('message') || '')
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || 'someone'}`)
    const body = encodeURIComponent(`${message}\n\n- ${name} (${email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          kicker="// contact"
          center
          title={
            <>
              Let&apos;s <span className="text-gradient">build</span> something
            </>
          }
          subtitle="Open to developer roles, freelance projects, and collaborations. The fastest way to reach me is email."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="grid gap-3">
              <a href={`mailto:${profile.email}`} className="panel flex items-center gap-4 p-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/12 text-brand ring-1 ring-brand/20">
                  <Send size={20} />
                </span>
                <span>
                  <span className="block font-mono text-xs text-accent">Email</span>
                  <span className="font-medium text-ink">{profile.email}</span>
                </span>
              </a>
              <div className="panel flex items-center gap-4 p-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/12 text-brand ring-1 ring-brand/20">
                  <MapPin size={20} />
                </span>
                <span>
                  <span className="block font-mono text-xs text-accent">Location</span>
                  <span className="font-medium text-ink">{profile.location}</span>
                </span>
              </div>
              <div className="flex gap-2">
                {profile.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label={s.label}
                  >
                    <s.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="panel grid gap-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <input name="name" required placeholder="Your name" className="input" aria-label="Your name" />
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Your email"
                  className="input"
                  aria-label="Your email"
                />
              </div>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project or role..."
                className="input resize-none"
                aria-label="Your message"
              />
              <button type="submit" className="btn justify-self-start">
                Send message <Send size={16} />
              </button>
              {sent && (
                <p className="text-sm text-accent">
                  Opening your email app... if nothing happens, email me directly at {profile.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
