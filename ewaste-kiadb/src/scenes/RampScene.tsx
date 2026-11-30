import { RAMP } from "@/content/facts"
import { QualifierChip, Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { ChartBar, TrendUp } from "@/lib/icons"
import { cn } from "@/lib/utils"

const YEAR_TONES = [
  { fill: "from-coral to-amber", chip: "bg-coral text-white" },
  { fill: "from-amber to-green", chip: "bg-amber text-navy" },
  { fill: "from-green to-teal", chip: "bg-green text-white" },
  { fill: "from-teal to-sky", chip: "bg-teal text-white" },
  { fill: "from-sky to-violet", chip: "bg-violet text-white" },
] as const

const SOURCE_ROWS = [
  { key: "pro" as const, label: "Producers / PROs", tone: "bg-teal" },
  { key: "bulk" as const, label: "Bulk consumers", tone: "bg-green" },
  { key: "centres" as const, label: "Collection centres / dealers", tone: "bg-sky" },
  { key: "gov" as const, label: "Govt / PSU auctions", tone: "bg-coral" },
]

export function RampScene({ beat }: { beat: number }) {
  const maxMt = 6000
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(6)} title="Feedstock Ramp-Up" kicker="Annual plan against 6,000 MT capacity" />

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <Reveal beat={beat} at={0} className="lg:col-span-5">
          <section className="flex h-full flex-col rounded-3xl border border-teal/20 bg-linear-to-br from-teal-soft/60 via-white to-violet-soft/40 p-4 shadow-[0_12px_28px_rgba(8,126,139,0.08)]">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                <ChartBar weight="bold" className="size-4 text-teal" />
                Processed vs 6,000 MT capacity
              </p>
              <QualifierChip value="projection" />
            </div>

            <div className="mt-4 flex min-h-0 flex-1 items-end gap-2">
              {RAMP.map((row, index) => {
                const mt = Number(row.mt.replace(/,/g, ""))
                const height = `${Math.round((mt / maxMt) * 100)}%`
                return (
                  <div key={row.year} className="flex flex-1 flex-col items-center gap-2">
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold", YEAR_TONES[index].chip)}>{row.util}</span>
                    <div className="relative flex h-48 w-full items-end rounded-2xl bg-white/80 p-1.5 ring-1 ring-teal/10">
                      <div className="absolute inset-x-1.5 top-1.5 border-t border-dashed border-navy/25" title="Installed capacity" />
                      <div className={cn("w-full rounded-xl bg-linear-to-t", YEAR_TONES[index].fill)} style={{ height }} />
                    </div>
                    <div className="text-center">
                      <p className="text-[11px] font-bold text-navy">{row.year}</p>
                      <p className="text-[10px] tabular-nums text-slate">{row.mt} MT</p>
                    </div>
                  </div>
                )
              })}
            </div>
            <p className="mt-3 text-[11px] leading-5 text-slate">Dashed line marks installed capacity. Years 6–9 held at the Year-5 level.</p>
          </section>
        </Reveal>

        <Reveal beat={beat} at={1} className="lg:col-span-7">
          <section className="flex h-full flex-col rounded-3xl border border-sky/20 bg-white p-4 shadow-[0_12px_28px_rgba(47,125,209,0.07)]">
            <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
              <TrendUp weight="bold" className="size-4 text-sky" />
              Indicative quantities by source (MT)
            </p>
            <div className="mt-4 space-y-4">
              {SOURCE_ROWS.map((source) => (
                <div key={source.key}>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-navy">{source.label}</p>
                    <p className="text-[10px] font-semibold tracking-wide text-slate uppercase">Y1 → Y5+</p>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {RAMP.map((row) => (
                      <div key={`${source.key}-${row.year}`} className="rounded-xl bg-mist px-2 py-2 text-center ring-1 ring-line/70">
                        <p className="text-[10px] font-bold text-slate">{row.year}</p>
                        <p className="mt-0.5 text-sm font-bold text-navy tabular-nums">{row[source.key]}</p>
                        <div className="mx-auto mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white">
                          <div className={cn("h-full rounded-full", source.tone)} style={{ width: `${Math.min(100, (Number(String(row[source.key]).replace(/,/g, "")) / 2700) * 100)}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      </div>

      <Reveal beat={beat} at={2}>
        <SourceNote>
          Source: Economic size (p.5) and indicative quantities (p.8). Projected quantities are not contracted supply. Procurement provided at ₹32,000 per MT in Year-1 prices, escalated at 7% a year.
        </SourceNote>
      </Reveal>
    </div>
  )
}
