import { useState } from 'react'
import { codeSamples } from '../../data/showcase'
import { SectionHeading } from '../ui/SectionHeading'
import { CodeBlock } from '../ui/CodeBlock'

export function CodeLab() {
  const [tab, setTab] = useState(0)
  const sample = codeSamples[tab]

  return (
    <section id="codelab" className="chapter">
      <div className="container-x lg:grid lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8 lg:col-start-5">
          <SectionHeading title="Live from the editor">
            Patterns from my projects: OCR pipelines, typed API clients, analytics SQL and Flutter.
          </SectionHeading>

          <div className="glass mt-12 overflow-hidden">
            <div
              role="group"
              aria-label="Choose a language"
              className="flex gap-1 overflow-x-auto border-b border-line p-2 [scrollbar-width:none]"
            >
              {codeSamples.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setTab(i)}
                  aria-pressed={i === tab}
                  className={`h-12 shrink-0 rounded-2xl px-4 font-display font-medium transition-colors ${
                    i === tab ? 'bg-ink/10 text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="px-6 pt-6 font-mono text-label">{sample.file}</p>
            {/* retypes on tab switch; the height is held so the page below never jumps */}
            <div className="min-h-[29rem]">
              <CodeBlock key={sample.id} code={sample.code} lang={sample.lang} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
