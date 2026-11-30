import { MATERIAL_BALANCE, RECOVERED_FRACTIONS, RESIDUE_ROWS } from "@/content/facts"
import { QualifierChip, Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { ArrowRight, Recycle, Warning } from "@/lib/icons"
import { cn } from "@/lib/utils"

const FRACTION_TONES = [
  "border-teal/25 bg-teal-soft",
  "border-sky/25 bg-sky-soft",
  "border-coral/25 bg-coral-soft",
  "border-green/25 bg-green-soft",
  "border-violet/25 bg-violet-soft",
  "border-amber/30 bg-amber-soft",
] as const

export function BalanceScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(9)} title="Material Balance & Recovered Fractions" kicker="Assumption-led flow" />

      <Reveal beat={beat} at={0}>
        <section className="rounded-3xl border border-navy/15 bg-linear-to-br from-navy-deep via-navy to-navy-mid p-4 text-white shadow-[0_18px_40px_rgba(7,24,38,0.25)]">
          <p className="text-[11px] font-bold tracking-[0.14em] text-teal-bright uppercase">Input → outputs · visual balance</p>
          <div className="mt-4 grid gap-3 lg:grid-cols-[1.1fr_auto_1.4fr_auto_1.1fr] lg:items-center">
            <div className="rounded-2xl bg-white/10 px-4 py-4 ring-1 ring-white/10">
              <p className="text-[11px] text-white/60">E-waste processed</p>
              <p className="mt-1 font-display text-3xl font-bold">100%</p>
              <p className="mt-1 text-xs text-white/65">of throughput</p>
            </div>
            <ArrowRight weight="bold" className="mx-auto hidden size-6 text-teal-bright lg:block" />
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-2xl bg-teal/30 px-4 py-4 ring-1 ring-teal-bright/30">
                <p className="inline-flex items-center gap-1.5 text-[11px] text-teal-bright">
                  <Recycle weight="bold" className="size-3.5" />
                  Recovered
                </p>
                <p className="mt-1 font-display text-3xl font-bold">{MATERIAL_BALANCE.recoveredShare}</p>
                <p className="mt-1 text-[11px] text-white/65">{MATERIAL_BALANCE.recoveredNote}</p>
              </div>
              <div className="rounded-2xl bg-amber/20 px-4 py-4 ring-1 ring-amber/30">
                <p className="inline-flex items-center gap-1.5 text-[11px] text-gold">
                  <Warning weight="bold" className="size-3.5" />
                  Residue
                </p>
                <p className="mt-1 font-display text-3xl font-bold">{MATERIAL_BALANCE.residueShare}</p>
                <div className="mt-2">
                  <QualifierChip value="assumption" />
                </div>
              </div>
            </div>
            <ArrowRight weight="bold" className="mx-auto hidden size-6 text-gold lg:block" />
            <div className="overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10">
              <div className="flex h-16">
                <div className="flex w-[85%] items-center justify-center bg-linear-to-r from-teal to-teal-bright text-sm font-bold">85%</div>
                <div className="flex w-[15%] items-center justify-center bg-linear-to-r from-amber to-coral text-xs font-bold text-navy">15%</div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <Reveal beat={beat} at={1} className="lg:col-span-7">
          <section className="h-full rounded-3xl border border-teal/20 bg-white p-4 shadow-[0_12px_28px_rgba(8,126,139,0.07)]">
            <p className="text-sm font-bold text-navy">Recovered fractions → typical buyers</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {RECOVERED_FRACTIONS.map((row, index) => (
                <article key={row.fraction} className={cn("rounded-2xl border px-3 py-2.5", FRACTION_TONES[index])}>
                  <p className="text-sm font-bold text-navy">{row.fraction}</p>
                  <p className="mt-1 flex items-start gap-1 text-[11px] leading-4 text-slate">
                    <ArrowRight weight="bold" className="mt-0.5 size-3 shrink-0 text-teal" />
                    {row.buyers}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal beat={beat} at={2} className="lg:col-span-5">
          <section className="flex h-full flex-col rounded-3xl border border-amber/30 bg-linear-to-br from-amber-soft/70 to-white p-4">
            <p className="text-sm font-bold text-navy">Residue at 15% · disposal budget</p>
            <div className="mt-3 space-y-2">
              {RESIDUE_ROWS.map((row) => (
                <div key={row.year} className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-2 rounded-xl bg-white/80 px-2.5 py-2 ring-1 ring-amber/20">
                  <span className="text-xs font-bold text-[#9a6a08]">{row.year}</span>
                  <div>
                    <div className="mb-1 flex justify-between text-[10px] text-slate">
                      <span>{row.processed} MT in</span>
                      <span>{row.residue} MT residue</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-mist">
                      <div className="h-full rounded-full bg-linear-to-r from-amber to-coral" style={{ width: `${(Number(row.residue) / 810) * 100}%` }} />
                    </div>
                  </div>
                  <span className="text-sm font-bold text-navy tabular-nums">₹{row.budgetLakh}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-5 text-slate">
              Realisation: materials {MATERIAL_BALANCE.realisationMaterials}; EPR {MATERIAL_BALANCE.realisationEpr}. Procurement {MATERIAL_BALANCE.procurement}.
            </p>
          </section>
        </Reveal>
      </div>

      <SourceNote>
        Source: Buyers and residue handling (p.8–10). Residue share is an assumption; EPR income is an estimate and flagged as volatile in the report.
      </SourceNote>
    </div>
  )
}
