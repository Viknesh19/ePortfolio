import { useState } from 'react'
import { codeSamples } from '../../data/showcase'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { CodeBlock } from '../ui/CodeBlock'

export function CodeLab() {
  const [tab, setTab] = useState(0)
  const sample = codeSamples[tab]

  return (
    <section id="codelab" className="section-pad relative z-content scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          module="06"
          code="CODE LAB"
          center
          title={
            <>
              Live from the <span className="text-brand text-glow">editor</span>
            </>
          }
          subtitle="Real patterns from real projects — OCR pipelines, typed API clients, analytics SQL, and Flutter."
        />

        <Reveal className="mx-auto mt-12 max-w-3xl">
          <div className="hud-frame holo-panel overflow-hidden">
            {/* window chrome + tabs */}
            <header className="flex items-center gap-2 border-b border-line/10 px-4 pt-3">
              <div className="mr-2 hidden items-center gap-1.5 sm:flex">
                <span className="h-2.5 w-2.5 rounded-full bg-hot/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-brand/70" />
              </div>
              <div className="flex flex-1 gap-1 overflow-x-auto">
                {codeSamples.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => setTab(i)}
                    className={`whitespace-nowrap rounded-t-lg border-x border-t px-3.5 py-3 font-mono text-[0.68rem] tracking-[0.08em] transition-colors sm:py-2 ${
                      i === tab
                        ? 'border-line/20 bg-surface/10 text-brand'
                        : 'border-transparent text-muted hover:text-ink'
                    }`}
                    aria-pressed={i === tab}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </header>

            <div className="flex items-center justify-between border-b border-line/10 bg-surface/5 px-4 py-1.5 font-mono text-[0.62rem] text-muted/70">
              <span>~/projects/{sample.file}</span>
              <span className="text-brand/80">● live</span>
            </div>

            {/* retype on tab switch */}
            <CodeBlock key={sample.id} code={sample.code} lang={sample.lang} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
