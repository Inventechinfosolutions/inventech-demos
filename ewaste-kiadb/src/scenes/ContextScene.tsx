import { EPR_TARGETS, INDIA_EWASTE, KARNATAKA_CONTEXT, NATIONAL_RECYCLING, PROJECT } from "@/content/facts"
import { QualifierChip, Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { Flag, SealCheck, TrendUp } from "@/lib/icons"
import { cn } from "@/lib/utils"

const BAR_GRADIENTS = [
  "bg-linear-to-r from-teal to-teal-bright",
  "bg-linear-to-r from-sky to-teal",
  "bg-linear-to-r from-green to-teal-bright",
] as const

const EPR_TONES = [
  { card: "border-teal/25 bg-linear-to-br from-teal-soft to-white", value: "text-teal", ring: "ring-teal/20" },
  { card: "border-green/25 bg-linear-to-br from-green-soft to-white", value: "text-green", ring: "ring-green/20" },
  { card: "border-amber/30 bg-linear-to-br from-amber-soft to-white", value: "text-[#9a6a08]", ring: "ring-amber/25" },
] as const

export function ContextScene({ beat }: { beat: number }) {
  const max = Math.max(...INDIA_EWASTE.map((row) => Number(row.tonnes.replace(/,/g, ""))))
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(4)} title="Project Context & Regulatory Framework" kicker="Introduction · Karnataka requirement" />

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <Reveal beat={beat} at={0} className="lg:col-span-5">
          <section className="flex h-full flex-col rounded-3xl border border-teal/20 bg-linear-to-br from-teal-soft/70 via-white to-sky-soft/50 p-4 shadow-[0_12px_28px_rgba(8,126,139,0.08)]">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                <TrendUp weight="bold" className="size-4 text-teal" />
                India e-waste generation
              </p>
              <QualifierChip value="to-verify" />
            </div>
            <div className="mt-4 flex min-h-0 flex-1 items-end gap-3">
              {INDIA_EWASTE.map((row, index) => {
                const value = Number(row.tonnes.replace(/,/g, ""))
                const height = `${Math.round((value / max) * 100)}%`
                return (
                  <div key={row.fy} className="flex flex-1 flex-col items-center gap-2">
                    <p className="text-[11px] font-bold text-navy tabular-nums">{row.tonnes}</p>
                    <div className="flex h-40 w-full items-end rounded-2xl bg-white/70 p-2 ring-1 ring-teal/10">
                      <div className={cn("w-full rounded-xl", BAR_GRADIENTS[index])} style={{ height }} />
                    </div>
                    <p className="text-[11px] font-bold tracking-wide text-slate uppercase">{row.fy}</p>
                  </div>
                )
              })}
            </div>
            <p className="mt-3 text-[11px] leading-5 text-slate">
              Source stated in the report: Lok Sabha reply as compiled by Toxics Link. Figures to be verified against CPCB / MoEFCC publications.
            </p>
          </section>
        </Reveal>

        <div className="flex min-h-0 flex-col gap-3 lg:col-span-7">
          <Reveal beat={beat} at={1}>
            <section className="rounded-3xl border border-green/20 bg-white p-4 shadow-[0_12px_28px_rgba(47,158,107,0.07)]">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                <SealCheck weight="bold" className="size-4 text-green" />
                EPR recycling targets (Rules, 2022)
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {EPR_TARGETS.map((item, index) => (
                  <div key={item.period} className={cn("relative overflow-hidden rounded-2xl border p-4 text-center ring-1", EPR_TONES[index].card, EPR_TONES[index].ring)}>
                    <p className={cn("font-display text-4xl font-bold", EPR_TONES[index].value)}>{item.target}</p>
                    <p className="mt-2 text-[11px] leading-4 text-slate">{item.period}</p>
                    {index === 2 ? (
                      <p className="mt-2 rounded-full bg-amber/20 px-2 py-0.5 text-[10px] font-bold text-[#8a6210]">Year 1 · {PROJECT.year1}</p>
                    ) : null}
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-5 text-slate">
                Rules in force since 1 April 2023; position of the law stated as on {PROJECT.lawAsOn}.
              </p>
            </section>
          </Reveal>

          <Reveal beat={beat} at={2} className="min-h-0 flex-1">
            <section className="flex h-full flex-col rounded-3xl border border-amber/30 bg-linear-to-br from-amber-soft/80 to-coral-soft/40 p-4">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                <Flag weight="bold" className="size-4 text-[#9a6a08]" />
                Karnataka context
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-ink">
                <li className="rounded-xl bg-white/70 px-3 py-2">{KARNATAKA_CONTEXT.generation}</li>
                <li className="rounded-xl bg-white/70 px-3 py-2">
                  {KARNATAKA_CONTEXT.recyclers}. {KARNATAKA_CONTEXT.capacity}. <QualifierChip value="indicative" />
                </li>
                <li className="rounded-xl bg-white/70 px-3 py-2 font-semibold text-navy">{KARNATAKA_CONTEXT.projectShare}.</li>
              </ul>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {NATIONAL_RECYCLING.slice(0, 2).map((row) => (
                  <div key={row.label} className="rounded-xl border border-white/60 bg-white/80 px-3 py-2">
                    <p className="text-[10px] font-bold tracking-wide text-slate uppercase">{row.label}</p>
                    <p className="mt-1 text-sm font-bold text-navy">
                      {row.y1} <span className="font-medium text-slate">→</span> {row.y2}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </div>

      <SourceNote>
        Source: Introduction and Karnataka requirement (p.3–4). National recycling figures as stated in the CPCB report before NGT; to be updated from the CPCB portal at submission.
      </SourceNote>
    </div>
  )
}
