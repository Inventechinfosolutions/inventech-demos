import { PL_HIGHLIGHTS, RATIO_SUMMARY, SENSITIVITIES } from "@/content/facts"
import { QualifierChip, Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { ChartLineUp, Gauge, Warning } from "@/lib/icons"
import { cn } from "@/lib/utils"

const PL_META = [
  { card: "border-teal/25 from-teal-soft to-white", bar: "bg-teal", chip: "bg-teal text-white" },
  { card: "border-green/25 from-green-soft to-white", bar: "bg-green", chip: "bg-green text-white" },
  { card: "border-violet/25 from-violet-soft to-white", bar: "bg-violet", chip: "bg-violet text-white" },
] as const

const maxRevenue = Math.max(...PL_HIGHLIGHTS.map((r) => Number(r.revenue.replace(/,/g, ""))))

export function FinanceScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(15)} title="Financial Projections & Sensitivities" kicker="Report projections only" />

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <Reveal beat={beat} at={0} className="lg:col-span-5">
          <section className="flex h-full flex-col rounded-3xl border border-teal/20 bg-linear-to-br from-teal-soft/50 via-white to-violet-soft/40 p-4 shadow-[0_12px_28px_rgba(8,126,139,0.08)]">
            <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
              <ChartLineUp weight="bold" className="size-4 text-teal" />
              Projected P&L highlights (₹ lakh)
            </p>
            <div className="mt-3 space-y-3">
              {PL_HIGHLIGHTS.map((row, index) => {
                const rev = Number(row.revenue.replace(/,/g, ""))
                const meta = PL_META[index]
                return (
                  <article key={row.year} className={cn("relative overflow-hidden rounded-2xl border bg-linear-to-br p-3.5 shadow-[0_10px_24px_rgba(16,42,67,0.06)]", meta.card)}>
                    <div className={cn("absolute inset-y-0 left-0 w-1.5", meta.bar)} />
                    <div className="flex items-center justify-between gap-2 pl-1">
                      <p className="text-sm font-bold text-navy">
                        {row.year} · {row.fy}
                      </p>
                      <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", meta.chip)}>DSCR {row.dscr}</span>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3 pl-1">
                      <div>
                        <p className="text-[11px] text-slate">Revenue</p>
                        <p className="text-xl font-bold text-navy tabular-nums">{row.revenue}</p>
                      </div>
                      <div>
                        <p className="text-[11px] text-slate">PAT</p>
                        <p className="text-xl font-bold text-teal tabular-nums">{row.pat}</p>
                      </div>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/80 pl-1">
                      <div className={cn("h-full rounded-full", meta.bar)} style={{ width: `${Math.round((rev / maxRevenue) * 100)}%` }} />
                    </div>
                  </article>
                )
              })}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-linear-to-br from-navy-deep to-navy-mid px-3 py-2 text-white">
                <p className="text-[11px] text-teal-bright">Average DSCR (Y2–9)</p>
                <p className="text-xl font-bold">{RATIO_SUMMARY.avgDscr}</p>
              </div>
              <div className="rounded-xl border border-amber/40 bg-amber-soft px-3 py-2">
                <p className="text-[11px] text-[#8a6210]">Minimum DSCR</p>
                <p className="text-xl font-bold text-navy">
                  {RATIO_SUMMARY.minDscr} <span className="text-sm font-medium text-slate">({RATIO_SUMMARY.minDscrYear})</span>
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        <div className="flex min-h-0 flex-col gap-3 lg:col-span-7">
          <Reveal beat={beat} at={1}>
            <section className="rounded-3xl border border-sky/20 bg-white p-4 shadow-[0_12px_28px_rgba(47,125,209,0.07)]">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                  <Gauge weight="bold" className="size-4 text-sky" />
                  Break-even (selected years)
                </p>
                <QualifierChip value="projection" />
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-coral/25 bg-coral-soft px-4 py-3">
                  <p className="text-xs font-bold text-coral uppercase">Year 1</p>
                  <p className="mt-2 font-display text-3xl font-bold text-navy">{RATIO_SUMMARY.breakevenY1Pct}</p>
                  <p className="mt-1 text-sm text-ink">of sales · util {RATIO_SUMMARY.breakevenY1Util}</p>
                </div>
                <div className="rounded-2xl border border-green/25 bg-green-soft px-4 py-3">
                  <p className="text-xs font-bold text-green uppercase">Year 5</p>
                  <p className="mt-2 font-display text-3xl font-bold text-navy">{RATIO_SUMMARY.breakevenY5Pct}</p>
                  <p className="mt-1 text-sm text-ink">of sales · util {RATIO_SUMMARY.breakevenY5Util}</p>
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal beat={beat} at={2} className="min-h-0 flex-1">
            <section className="flex h-full flex-col rounded-3xl border border-amber/30 bg-linear-to-br from-amber-soft/80 to-coral-soft/40 p-4">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                <Warning weight="bold" className="size-4 text-[#9a6a08]" />
                Sensitivity scenarios
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {SENSITIVITIES.map((row, index) => (
                  <article
                    key={row.scenario}
                    className={cn(
                      "rounded-2xl border px-3 py-3",
                      index === 0 ? "border-green/25 bg-white" : "border-coral/25 bg-white/85",
                    )}
                  >
                    <p className="text-sm font-bold text-navy">{row.scenario}</p>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
                      <div>
                        <p className="text-slate">Y1 PBT</p>
                        <p className="font-bold text-navy tabular-nums">₹{row.y1PbtCr} Cr</p>
                      </div>
                      <div>
                        <p className="text-slate">Y2 PBT</p>
                        <p className="font-bold text-navy tabular-nums">₹{row.y2PbtCr} Cr</p>
                      </div>
                      <div>
                        <p className="text-slate">Min DSCR</p>
                        <p className="font-bold text-navy">{row.minDscr}</p>
                      </div>
                      <div>
                        <p className="text-slate">Low cash</p>
                        <p className="font-bold text-navy tabular-nums">₹{row.lowCashCr} Cr</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-5 text-ink">Negative cash indicates a funding need in that scenario. Projections are not guaranteed results.</p>
            </section>
          </Reveal>
        </div>
      </div>

      <SourceNote>
        Source: Projected P&L (p.28), financial ratios & sensitivities (p.30), break-even (p.31). Values copied with report period labels and units.
      </SourceNote>
    </div>
  )
}
