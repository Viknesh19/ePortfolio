const ITEMS = ['FULL-STACK', 'MOBILE', 'DATA VIZ', 'OCR', 'POWER PLATFORM', 'AI & APIs', 'AUTOMATION']

export function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <section aria-hidden className="overflow-hidden border-y border-line/10 py-6">
      <div className="flex w-max animate-marquee gap-8">
        {row.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-8 whitespace-nowrap font-display text-2xl font-semibold uppercase tracking-tight text-ink/70 sm:text-4xl"
          >
            {t} <span className="text-brand">✦</span>
          </span>
        ))}
      </div>
    </section>
  )
}
