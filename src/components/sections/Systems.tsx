import { MonitorSmartphone, ServerCog, Database, Lock, type LucideIcon } from 'lucide-react'
import { endpoints, sqlResultRows, dbNodes } from '../../data/showcase'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const money = (n: number, digits = 2) =>
  n.toLocaleString('en-MY', { minimumFractionDigits: digits, maximumFractionDigits: digits })

const total = sqlResultRows.reduce((sum, r) => sum + r.revenue, 0)

function Hop({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div className="flex items-center gap-2 font-display font-medium text-ink">
      <Icon size={20} /> {label}
    </div>
  )
}

export function Systems() {
  return (
    <section id="systems" className="chapter">
      <div className="container-x">
        <SectionHeading title="Requests in, insight out">
          How my backends move data: authenticated REST on one side, tuned SQL on the other.
        </SectionHeading>

        {/* two windows, the second overlapping the first */}
        <div className="mt-12 grid lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-8">
            <article className="glass p-6 pb-32 lg:p-8 lg:pb-32">
              <div className="flex items-center gap-4">
                <Hop icon={MonitorSmartphone} label="Client" />
                <div className="packet-track">
                  <span className="packet" />
                </div>
                <Hop icon={ServerCog} label="API" />
                <div className="packet-track">
                  <span className="packet" style={{ animationDelay: '0.85s' }} />
                </div>
                <Hop icon={Database} label="DB" />
              </div>

              <table className="mt-8 w-full text-left">
                <caption className="sr-only">Sample endpoints with their status and response time</caption>
                <thead className="text-label">
                  <tr>
                    <th className="pb-2 font-normal">Endpoint</th>
                    <th className="pb-2 text-right font-normal">Status</th>
                    <th className="hidden pb-2 text-right font-normal sm:table-cell">Time</th>
                  </tr>
                </thead>
                <tbody className="font-mono text-ink">
                  {endpoints.map((e) => (
                    <tr key={e.method + e.path} className="border-t border-line">
                      <td className="py-4 pr-4 [overflow-wrap:anywhere]">
                        <span className="mr-4 inline-block w-10 text-muted">{e.method}</span>
                        {e.path}
                        {e.auth && (
                          <Lock size={16} className="ml-2 inline align-[-2px] text-muted" aria-label="needs a JWT" />
                        )}
                      </td>
                      <td className="py-4 text-right tabular-nums">{e.status}</td>
                      <td className="hidden py-4 text-right tabular-nums sm:table-cell">{e.ms} ms</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>
          </Reveal>

          <Reveal className="relative z-content -mt-24 ml-4 min-w-0 lg:col-span-8 lg:col-start-5 lg:ml-0">
            <article className="glass-raised p-6 lg:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <p>
                  <span className="block font-display text-display font-bold tabular-nums text-ink">
                    RM {money(total, 0)}
                  </span>
                  <span className="mt-2 block text-ink/80">Revenue from the top five customers in the last 90 days</span>
                </p>
                <p className="text-label">Sample data</p>
              </div>
              <div className="mt-8 overflow-x-auto">
                <table className="w-full min-w-[20rem] text-left">
                  <caption className="sr-only">Top customers by invoice total, sample data</caption>
                  <thead className="text-label">
                    <tr>
                      <th className="pb-2 font-normal">Customer</th>
                      <th className="pb-2 text-right font-normal">Invoices</th>
                      <th className="pb-2 text-right font-normal">Revenue, RM</th>
                    </tr>
                  </thead>
                  <tbody className="text-ink">
                    {sqlResultRows.map((r) => (
                      <tr key={r.name} className="border-t border-line">
                        <td className="py-2">{r.name}</td>
                        <td className="py-2 text-right tabular-nums">{r.invoices}</td>
                        <td className="py-2 text-right tabular-nums">{money(r.revenue)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </Reveal>
        </div>

        <dl className="text-halo mt-16 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {dbNodes.map((d) => (
            <div key={d.name} className="border-t border-line pt-4">
              <dt className="font-display text-title font-semibold text-ink">{d.name}</dt>
              <dd className="mt-1">{d.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
