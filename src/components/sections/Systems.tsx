import { motion } from 'framer-motion'
import { MonitorSmartphone, ServerCog, Database, Lock } from 'lucide-react'
import { endpoints, sqlResultRows, dbNodes } from '../../data/showcase'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { staggerContainer, fadeUp, viewportOnce } from '../../lib/motion'

const METHOD_COLOR: Record<string, string> = {
  GET: 'text-brand border-brand/40 bg-brand/10',
  POST: 'text-accent border-accent/40 bg-accent/10',
  PUT: 'text-brand2 border-brand2/40 bg-brand2/10',
  DELETE: 'text-hot border-hot/40 bg-hot/10',
}

function FlowNode({ icon: Icon, label }: { icon: typeof Database; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="grid h-12 w-12 place-items-center rounded-xl border border-brand/40 bg-brand/10 text-brand shadow-glow sm:h-14 sm:w-14">
        <Icon size={21} />
      </span>
      <span className="font-mono text-[0.6rem] tracking-[0.18em] text-muted">{label}</span>
    </div>
  )
}

export function Systems() {
  return (
    <section id="systems" className="section-pad relative z-content scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          module="05"
          code="DATA & API OPS"
          title={
            <>
              Requests in, <span className="text-brand text-glow">insight out</span>
            </>
          }
          subtitle="How my backends move data — authenticated REST pipelines on one side, tuned SQL on the other."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* API network */}
          <Reveal className="min-w-0">
            <article className="hud-frame holo-panel flex h-full flex-col p-6 sm:p-7">
              <h3 className="font-display text-base font-semibold text-ink">REST pipeline</h3>
              <p className="mt-1 text-[0.82rem] text-muted">
                JWT-secured request flow — client → API → database and back.
              </p>

              {/* animated flow diagram */}
              <div className="mt-7 flex items-center gap-3 px-1 sm:gap-4">
                <FlowNode icon={MonitorSmartphone} label="CLIENT" />
                <div className="packet-track">
                  <span className="packet" />
                </div>
                <div className="relative flex flex-col items-center gap-2">
                  <span className="absolute -top-5 flex items-center gap-1 font-mono text-[0.55rem] tracking-[0.14em] text-accent">
                    <Lock size={9} /> JWT
                  </span>
                  <FlowNode icon={ServerCog} label="API" />
                </div>
                <div className="packet-track">
                  <span className="packet" style={{ animationDelay: '0.85s' }} />
                </div>
                <FlowNode icon={Database} label="DB" />
              </div>

              {/* endpoints */}
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="mt-8 space-y-2 font-mono text-[0.78rem]"
              >
                {endpoints.map((e) => (
                  <motion.li
                    key={e.method + e.path}
                    variants={fadeUp}
                    className="flex items-center gap-3 rounded-lg border border-line/10 bg-surface/5 px-3 py-2.5 transition-colors hover:border-brand/30"
                  >
                    <span
                      className={`w-12 shrink-0 rounded border px-1 py-0.5 text-center text-[0.6rem] font-semibold sm:w-14 ${METHOD_COLOR[e.method]}`}
                    >
                      {e.method}
                    </span>
                    <span className="min-w-0 text-ink/85 [overflow-wrap:anywhere]">{e.path}</span>
                    {e.auth && <Lock size={11} className="hidden shrink-0 text-muted/60 sm:block" />}
                    <span className="ml-auto shrink-0 text-brand">{e.status}</span>
                    <span className="hidden w-14 shrink-0 text-right text-muted/70 sm:block">{e.ms}ms</span>
                  </motion.li>
                ))}
              </motion.ul>

              <p className="mt-auto pt-5 font-mono text-[0.62rem] text-muted/50">
                designed · documented · integrated — REST, webhooks, LLM APIs
              </p>
            </article>
          </Reveal>

          {/* SQL terminal */}
          <Reveal className="min-w-0" delay={0.08}>
            <article className="hud-frame holo-panel flex h-full flex-col overflow-hidden">
              <header className="flex items-center gap-2 border-b border-line/10 px-5 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-hot/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-brand/70" />
                <span className="ml-3 font-mono text-[0.65rem] tracking-[0.16em] text-muted">
                  mysql — analytics.db
                </span>
              </header>

              <div className="flex-1 p-5 font-mono text-[0.78rem] leading-relaxed">
                <p className="text-muted/70">
                  <span className="text-brand">mysql&gt;</span>{' '}
                  <span className="text-ink/90">
                    SELECT name, COUNT(i.id) invoices, SUM(total) revenue …
                  </span>
                </p>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="mt-4 overflow-x-auto"
                >
                  <table className="w-full min-w-[22rem] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-line/20 text-brand">
                        <th className="py-1.5 pr-4 font-medium">name</th>
                        <th className="py-1.5 pr-4 text-right font-medium">invoices</th>
                        <th className="py-1.5 text-right font-medium">revenue (RM)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sqlResultRows.map((r) => (
                        <motion.tr
                          key={r.name}
                          variants={fadeUp}
                          className="border-b border-line/10 text-ink/85"
                        >
                          <td className="py-1.5 pr-4">{r.name}</td>
                          <td className="py-1.5 pr-4 text-right">{r.invoices}</td>
                          <td className="py-1.5 text-right text-brand/90">{r.revenue}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>

                <p className="mt-3 text-muted/60">5 rows in set (0.04 sec)</p>
              </div>

              {/* database stack */}
              <div className="grid grid-cols-2 gap-2 border-t border-line/10 p-4 sm:grid-cols-4">
                {dbNodes.map((d) => (
                  <div
                    key={d.name}
                    className="rounded-lg border border-line/10 bg-surface/5 px-3 py-2.5 transition-colors hover:border-brand/40"
                    title={d.detail}
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[0.68rem] font-semibold text-ink">
                      <Database size={11} className="text-brand" /> {d.name}
                    </div>
                    <div className="mt-0.5 text-[0.62rem] text-muted">{d.role}</div>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
