import { COST_HEADS, FINANCE_MEANS, POLICY_NOTE, PROJECT } from "@/content/facts"
import { Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { CurrencyInr, Warning } from "@/lib/icons"
import { cn } from "@/lib/utils"

const HEAD_TONES = [
  "bg-teal",
  "bg-sky",
  "bg-green",
  "bg-amber",
  "bg-coral",
  "bg-violet",
  "bg-teal-bright",
  "bg-sky",
  "bg-green",
  "bg-amber",
  "bg-coral",
] as const

export function CostScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(14)} title="Project Cost & Means of Finance" kicker="Section 13" />

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <Reveal beat={beat} at={0} className="lg:col-span-4">
          <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy/20 bg-linear-to-br from-navy-deep via-navy to-navy-mid p-5 text-white shadow-[0_18px_40px_rgba(7,24,38,0.28)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(380px_220px_at_100%_0%,rgba(18,181,196,0.35),transparent_55%)]" />
            <div className="relative flex h-full flex-col">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-teal-bright uppercase">
                <CurrencyInr weight="bold" className="size-3.5" />
                Total project cost
              </p>
              <p className="mt-4 font-display text-5xl font-bold tabular-nums">₹{PROJECT.projectCostCr}</p>
              <p className="mt-1 text-lg text-white/70">crore · ₹2,581.25 lakh</p>

              <div className="mt-6 flex h-12 overflow-hidden rounded-2xl ring-1 ring-white/15">
                <div className="flex w-[31%] items-center justify-center bg-linear-to-r from-teal to-teal-bright text-xs font-bold">31%</div>
                <div className="flex w-[69%] items-center justify-center bg-linear-to-r from-amber to-coral text-xs font-bold text-navy">69%</div>
              </div>

              <div className="mt-4 grid gap-3">
                {FINANCE_MEANS.map((row, index) => (
                  <div
                    key={row.head}
                    className={cn(
                      "rounded-xl px-3 py-3 ring-1 ring-inset",
                      index === 0 ? "bg-teal/25 ring-teal-bright/40" : "bg-amber/20 ring-amber/35",
                    )}
                  >
                    <p className={cn("text-xs", index === 0 ? "text-teal-bright" : "text-gold")}>{row.head}</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums">
                      ₹{row.crore} Cr <span className="text-sm font-medium text-white/65">· {row.pct}</span>
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-auto pt-4 text-xs leading-5 text-white/65">
                Term loan {PROJECT.loanRate}; {PROJECT.loanMoratorium}; {PROJECT.loanRepayment}. IDC ₹0.81 crore capitalised and funded by the term loan.
              </p>
            </div>
          </article>
        </Reveal>

        <div className="flex min-h-0 flex-col gap-3 lg:col-span-8">
          <Reveal beat={beat} at={1} className="min-h-0 flex-1">
            <section className="flex h-full flex-col rounded-3xl border border-teal/20 bg-linear-to-br from-white via-mist to-teal-soft/40 p-4 shadow-[0_12px_28px_rgba(8,126,139,0.08)]">
              <p className="text-sm font-bold text-navy">Project cost heads</p>
              <div className="mt-3 space-y-2 overflow-auto">
                {COST_HEADS.map((row, index) => {
                  const pct = Number(row.pct.replace("%", ""))
                  return (
                    <div key={row.head} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl bg-white/90 px-3 py-2 ring-1 ring-line/60">
                      <div className="min-w-0">
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <p className="truncate text-[12px] font-bold text-navy">{row.head}</p>
                          <p className="shrink-0 text-[11px] font-bold text-slate tabular-nums">{row.pct}</p>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-mist">
                          <div className={cn("h-full rounded-full", HEAD_TONES[index])} style={{ width: `${Math.max(pct * 2.8, 4)}%` }} />
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-navy tabular-nums">₹{row.crore} Cr</p>
                        <p className="text-[10px] text-slate tabular-nums">₹{row.lakh} lakh</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          </Reveal>

          <Reveal beat={beat} at={2} className="rounded-xl border border-amber/30 bg-linear-to-r from-amber-soft to-coral-soft px-4 py-3 text-sm leading-6 text-ink">
            <span className="mr-2 inline-flex size-5 items-center justify-center rounded-full bg-amber text-navy">
              <Warning weight="bold" className="size-3" />
            </span>
            {POLICY_NOTE}
          </Reveal>
        </div>
      </div>

      <SourceNote>
        Source: Cost of the Project and Means of Finance (p.23). Equity percentages are report figures. No additional funding sources introduced.
      </SourceNote>
    </div>
  )
}
