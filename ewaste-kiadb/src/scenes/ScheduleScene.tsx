import { APPROVALS, IMPLEMENTATION, PROJECT } from "@/content/facts"
import { Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { CalendarBlank, SealCheck, Warning } from "@/lib/icons"
import { cn } from "@/lib/utils"

const STEP_META = [
  { card: "border-teal/25 bg-teal-soft", label: "text-teal" },
  { card: "border-sky/25 bg-sky-soft", label: "text-sky" },
  { card: "border-green/25 bg-green-soft", label: "text-green" },
  { card: "border-amber/30 bg-amber-soft", label: "text-[#9a6a08]" },
  { card: "border-coral/25 bg-coral-soft", label: "text-coral" },
  { card: "border-violet/25 bg-violet-soft", label: "text-violet" },
  { card: "border-teal/25 bg-teal-soft", label: "text-teal" },
  { card: "border-sky/25 bg-sky-soft", label: "text-sky" },
  { card: "border-green/25 bg-green-soft", label: "text-green" },
  { card: "border-amber/30 bg-amber-soft", label: "text-[#9a6a08]" },
] as const

const STAGE_SHORT: Record<string, string> = {
  "Before construction": "Pre-build",
  "Before construction / operation": "Pre-ops",
  "After commissioning": "Post-commission",
  "With CFO": "With CFO",
  "After CFO & authorisation": "Post-CFO",
  "After registration": "Post-reg",
}

const STAGE_COLOR: Record<string, string> = {
  "Before construction": "bg-teal text-white",
  "Before construction / operation": "bg-sky text-white",
  "After commissioning": "bg-green text-white",
  "With CFO": "bg-amber text-navy",
  "After CFO & authorisation": "bg-coral text-white",
  "After registration": "bg-violet text-white",
}

export function ScheduleScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full min-h-0 flex-col gap-2">
      <SlideHeader number={slideLabel(13)} title="Regulatory Approvals & Implementation Schedule" kicker="Required sequence · proposed ~16 months" />

      <div className="grid min-h-0 flex-1 grid-cols-2 items-stretch gap-2.5 overflow-hidden">
        <Reveal beat={beat} at={0} className="min-h-0">
          <section className="flex h-full flex-col rounded-2xl border border-teal/20 bg-linear-to-br from-teal-soft/50 via-white to-sky-soft/40 p-3 shadow-[0_10px_24px_rgba(8,126,139,0.08)]">
            <p className="mb-2.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-navy">
              <SealCheck weight="bold" className="size-3.5 text-teal" />
              Approvals required
            </p>
            <ol className="flex flex-1 flex-col justify-between gap-1.5">
              {APPROVALS.map((row, index) => (
                <li key={`${row.stage}-${row.item}`} className="flex items-start gap-2">
                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-navy text-[9px] font-bold text-gold">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1 rounded-lg border border-teal/10 bg-white px-2 py-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={cn(
                          "rounded-full px-1.5 py-px text-[8px] font-bold tracking-wide uppercase",
                          STAGE_COLOR[row.stage] ?? "bg-navy text-white",
                        )}
                      >
                        {STAGE_SHORT[row.stage] ?? row.stage}
                      </span>
                      <p className="text-[12px] leading-4 font-bold text-navy">{row.item}</p>
                    </div>
                    <p className="mt-0.5 text-[10px] leading-4 text-slate">{row.authority}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        <Reveal beat={beat} at={1} className="min-h-0">
          <section className="flex h-full flex-col rounded-2xl border border-violet/20 bg-white p-3 shadow-[0_10px_24px_rgba(107,92,231,0.08)]">
            <p className="mb-2.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-navy">
              <CalendarBlank weight="bold" className="size-3.5 text-violet" />
              Implementation · ~16 months
            </p>
            <div className="flex flex-1 flex-col justify-between gap-1.5">
              {IMPLEMENTATION.map((row, index) => {
                const meta = STEP_META[index]
                return (
                  <div
                    key={row.months}
                    className={cn("flex items-center gap-2 rounded-lg border px-2.5 py-1.5", meta.card)}
                  >
                    <span className={cn("w-11 shrink-0 text-[11px] font-bold tabular-nums", meta.label)}>{row.months}</span>
                    <span className="min-w-0 flex-1 text-[11px] leading-4 text-ink">{row.activity}</span>
                  </div>
                )
              })}
            </div>
          </section>
        </Reveal>
      </div>

      <Reveal beat={beat} at={2} className="shrink-0 rounded-xl border border-amber/30 bg-amber-soft/80 px-3 py-1.5 text-[11px] leading-4 text-[#8a6210]">
        <span className="mr-1.5 inline-flex size-4 items-center justify-center rounded-full bg-amber align-middle text-navy">
          <Warning weight="bold" className="size-2.5" />
        </span>
        Approvals are to be obtained. Month 16 is commencement ({PROJECT.year1}). CPCB registration may shift start by 1–2 months. Schedule is indicative.
      </Reveal>
      <div className="shrink-0">
        <SourceNote>
          Source: Regulatory approvals (p.18–19) and implementation schedule (p.33). Law position stated as on {PROJECT.lawAsOn}.
        </SourceNote>
      </div>
    </div>
  )
}
