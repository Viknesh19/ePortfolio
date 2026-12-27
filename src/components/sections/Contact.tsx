import { useState } from 'react'
import { CircleCheck, Send } from 'lucide-react'
import { cvVariants, profile } from '../../data/profile'
import { asset } from '../../lib/asset'
import { LocalTime } from '../ui/LocalTime'
import { Reveal } from '../ui/Reveal'

export function Contact() {
  const [sent, setSent] = useState(false)
  const [user, host] = profile.email.split('@')

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const get = (key: string) => String(f.get(key) || '')
    const subject = encodeURIComponent(`Portfolio enquiry from ${get('name') || 'someone'}`)
    const body = encodeURIComponent(`${get('message')}\n\n${get('name')} (${get('email')})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative z-content">
      {/* the address, standing in the gate */}
      <div className="container-x text-halo flex min-h-[100svh] flex-col items-center justify-center text-center tall:min-h-[84svh]">
        <h2 className="text-title">Open a channel</h2>
        <a
          href={`mailto:${profile.email}`}
          className="address mt-6 font-display font-semibold text-ink decoration-brand decoration-2 underline-offset-8 hover:underline tall:mt-4 tall:max-w-[8em]"
        >
          {user}
          <wbr />@{host}
        </a>
        <p className="mt-6 max-w-[24rem] text-ink/80 tall:mt-4 tall:max-w-[12rem]">
          Have a role, a project or an idea? I usually reply within a day.
        </p>
      </div>

      <div className="container-x pb-32">
        <Reveal>
          <div className="glass grid gap-12 p-6 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:p-12">
            {sent ? (
              <div className="flex min-h-[24rem] flex-col items-start justify-center" role="status">
                <CircleCheck size={40} className="text-brand" />
                <h3 className="mt-6 text-title">Your email app should be open</h3>
                <p className="mt-2 max-w-prose">
                  Press send there and the message reaches me directly. Nothing opened? Write to{' '}
                  <a href={`mailto:${profile.email}`} className="font-medium text-ink underline underline-offset-4">
                    {profile.email}
                  </a>
                  .
                </p>
                <button onClick={() => setSent(false)} className="btn mt-8">
                  Write another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="grid gap-2 font-medium text-ink">
                    Name
                    <input name="name" required autoComplete="name" className="input font-normal" />
                  </label>
                  <label className="grid gap-2 font-medium text-ink">
                    Email
                    <input name="email" type="email" required autoComplete="email" className="input font-normal" />
                  </label>
                </div>
                <label className="grid gap-2 font-medium text-ink">
                  Message
                  <textarea
                    name="message"
                    required
                    rows={6}
                    className="input resize-none font-normal"
                    placeholder="What are you building?"
                  />
                </label>
                <button type="submit" className="btn btn-primary justify-self-start">
                  <Send size={20} /> Send message
                </button>
              </form>
            )}

            <div className="space-y-8">
              <div>
                <h3 className="font-semibold">CV by role</h3>
                <ul className="mt-2">
                  {cvVariants.map((v) => (
                    <li key={v.id}>
                      <a
                        href={asset(v.file)}
                        download
                        className="flex h-12 items-center justify-between border-b border-line hover:text-ink"
                      >
                        {v.label} <span className="text-label">PDF</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Where I am</h3>
                <p className="mt-2">
                  {profile.location}. It is <LocalTime /> here.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Elsewhere</h3>
                <div className="-ml-4 mt-1 flex">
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
                      <s.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
