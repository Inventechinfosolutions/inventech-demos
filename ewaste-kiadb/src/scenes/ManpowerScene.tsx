import { MANPOWER_TOTALS, UTILITIES } from "@/content/facts"
import { Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { Drop, Lightning, UsersThree } from "@/lib/icons"
import { cn } from "@/lib/utils"

const YEAR_TONES = [
  { card: "border-coral/25 bg-coral-soft", num: "text-coral", bar: "bg-coral" },
  { card: "border-amber/30 bg-amber-soft", num: "text-[#9a6a08]", bar: "bg-amber" },
  { card: "border-green/25 bg-green-soft", num: "text-green", bar: "bg-green" },
  { card: "border-teal/25 bg-teal-soft", num: "text-teal", bar: "bg-teal" },
  { card: "border-sky/25 bg-sky-soft", num: "text-sky", bar: "bg-sky" },
] as const

const maxHeadcount = 70

export function ManpowerScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(12)} title="Manpower & Utilities" kicker="Section 10" />

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <Reveal beat={beat} at={0} className="lg:col-span-5">
          <section className="flex h-full flex-col rounded-3xl border border-teal/20 bg-linear-to-br from-teal-soft/60 via-white to-sky-soft/50 p-4 shadow-[0_12px_28px_rgba(8,126,139,0.08)]">
            <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
              <UsersThree weight="bold" className="size-4 text-teal" />
              Employee totals by year
            </p>
            <div className="mt-4 flex min-h-0 flex-1 items-end gap-2">
              {MANPOWER_TOTALS.map((row, index) => {
                const height = `${Math.round((Number(row.total) / maxHeadcount) * 100)}%`
                return (
                  <div key={row.year} className="flex flex-1 flex-col items-center gap-2">
                    <p className={cn("font-display text-xl font-bold tabular-nums", YEAR_TONES[index].num)}>{row.total}</p>
                    <div className="flex h-36 w-full items-end rounded-2xl bg-white/80 p-1.5 ring-1 ring-teal/10">
                      <div className={cn("w-full rounded-xl", YEAR_TONES[index].bar)} style={{ height }} />
                    </div>
                    <p className="text-[10px] font-bold tracking-wide text-slate uppercase">{row.year}</p>
                  </div>
                )
              })}
            </div>
            <div className="mt-4 grid grid-cols-5 gap-1.5">
              {MANPOWER_TOTALS.map((row, index) => (
                <div key={`mix-${row.year}`} className={cn("rounded-xl border px-1.5 py-2 text-center", YEAR_TONES[index].card)}>
                  <p className="text-[9px] font-bold text-slate">Mgr {row.managerial}</p>
                  <p className="text-[9px] font-bold text-navy">Sk {row.skilled}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-5 text-slate">
              Dismantling on a single shift; mechanical line on two shifts. Industrial Policy 2025-30: at least 70% Kannadigas overall and 100% in Group D for incentives under that Policy.
            </p>
          </section>
        </Reveal>

        <div className="flex min-h-0 flex-col gap-3 lg:col-span-7">
          <Reveal beat={beat} at={1}>
            <section className="rounded-3xl border border-amber/25 bg-white p-4 shadow-[0_12px_28px_rgba(227,162,26,0.08)]">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                <Lightning weight="bold" className="size-4 text-amber" />
                Electricity
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-linear-to-br from-navy-deep to-navy-mid px-3 py-3 text-white shadow-[0_12px_28px_rgba(7,24,38,0.22)]">
                  <p className="text-[11px] text-teal-bright">Connected load</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">{UTILITIES.connectedKw} kW</p>
                </div>
                <div className="rounded-2xl border border-sky/25 bg-sky-soft px-3 py-3">
                  <p className="text-[11px] text-sky">Max demand</p>
                  <p className="mt-1 text-2xl font-bold text-navy tabular-nums">{UTILITIES.maxDemandKva} kVA</p>
                </div>
                <div className="rounded-2xl border border-teal/25 bg-teal-soft px-3 py-3">
                  <p className="text-[11px] text-teal">Contract demand</p>
                  <p className="mt-1 text-2xl font-bold text-navy tabular-nums">{UTILITIES.contractDemandKva} kVA</p>
                </div>
              </div>
              <p className="mt-3 text-[11px] leading-5 text-slate">
                Running load {UTILITIES.runningKw} kW · Transformer {UTILITIES.transformerKva} kVA · DG {UTILITIES.dgKva} kVA. Consumption {UTILITIES.powerY1LakhKwh} → {UTILITIES.powerY5LakhKwh} lakh kWh (Y1 to Y5).
              </p>
            </section>
          </Reveal>

          <Reveal beat={beat} at={2} className="min-h-0 flex-1">
            <section className="flex h-full flex-col rounded-3xl border border-green/20 bg-linear-to-br from-green to-[#3bb57d] p-4 text-white shadow-[0_16px_36px_rgba(47,158,107,0.25)]">
              <p className="inline-flex items-center gap-2 text-sm font-bold">
                <Drop weight="bold" className="size-4" />
                Water
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/15 px-4 py-3">
                  <p className="text-[11px] text-white/70">Fresh water · Year 1</p>
                  <p className="mt-1 text-2xl font-bold">{UTILITIES.freshWaterY1}</p>
                  <p className="mt-1 text-xs text-white/70">Total demand {UTILITIES.totalDemandY1}</p>
                </div>
                <div className="rounded-2xl bg-white/15 px-4 py-3">
                  <p className="text-[11px] text-white/70">Fresh water · Year 5+</p>
                  <p className="mt-1 text-2xl font-bold">{UTILITIES.freshWaterY5}</p>
                  <p className="mt-1 text-xs text-white/70">Total demand {UTILITIES.totalDemandY5}</p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-5 text-white/85">
                About 60% of process demand met from treated effluent; treated sewage used in the green belt. Quantities are sizing assumptions to be refined on supplier data and ETP design.
              </p>
            </section>
          </Reveal>
        </div>
      </div>

      <SourceNote>
        Source: Manpower, electricity and water (p.16–17). Connected load, running load, maximum demand and contract demand kept distinct as in the report.
      </SourceNote>
    </div>
  )
}
