const ITEMS = [
  'FULL-STACK',
  'MOBILE',
  'REST APIS',
  'DATA VIZ',
  'OCR',
  'POWER PLATFORM',
  'AI & LLM',
  'AUTOMATION',
]

export function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <section aria-hidden className="relative z-content overflow-hidden border-y border-line/10 py-5">
      <div className="mask-fade-x flex w-max animate-marquee gap-10">
        {row.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap font-display text-xl font-semibold uppercase tracking-[0.06em] text-ink/60 sm:text-3xl"
          >
            {t} <span className="text-brand/80 text-glow">◆</span>
          </span>
        ))}
      </div>
    </section>
  )
}
