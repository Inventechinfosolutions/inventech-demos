import { ENV_DESTINATIONS, ENV_ONSITE } from "@/content/facts"
import { Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { ArrowRight, Drop, ShieldCheck, Warning } from "@/lib/icons"
import { cn } from "@/lib/utils"

const ITEM_TONES = [
  "bg-green-soft border-green/20",
  "bg-teal-soft border-teal/20",
  "bg-sky-soft border-sky/20",
  "bg-amber-soft border-amber/25",
  "bg-violet-soft border-violet/20",
  "bg-coral-soft border-coral/20",
  "bg-green-soft border-green/20",
] as const

const DOT_TONES = ["bg-green", "bg-teal", "bg-sky", "bg-amber", "bg-violet", "bg-coral", "bg-green"] as const

const ROUTE_TONES = [
  "border-coral/25 bg-coral-soft",
  "border-amber/30 bg-amber-soft",
  "border-violet/25 bg-violet-soft",
  "border-sky/25 bg-sky-soft",
  "border-teal/25 bg-teal-soft",
  "border-green/25 bg-green-soft",
] as const

export function EnvironmentScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(11)} title="Environmental Safeguards & Residue Handling" kicker="On-site provisions · authorised destinations" />

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-2">
        <Reveal beat={beat} at={0}>
          <section className="flex h-full flex-col overflow-hidden rounded-3xl border border-green/25 bg-linear-to-br from-green to-[#3bb57d] p-4 text-white shadow-[0_16px_36px_rgba(47,158,107,0.25)]">
            <p className="inline-flex items-center gap-2 text-sm font-bold">
              <ShieldCheck weight="bold" className="size-4" />
              On-site provisions
            </p>
            <ul className="mt-3 space-y-2">
              {ENV_ONSITE.map((item, index) => (
                <li key={item} className={cn("flex gap-2 rounded-xl border px-3 py-2 text-sm leading-5 text-navy", ITEM_TONES[index])}>
                  <span className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", DOT_TONES[index])} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal beat={beat} at={1}>
          <section className="flex h-full flex-col rounded-3xl border border-violet/20 bg-linear-to-br from-violet-soft/50 via-white to-coral-soft/40 p-4 shadow-[0_12px_28px_rgba(107,92,231,0.08)]">
            <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
              <Drop weight="bold" className="size-4 text-violet" />
              Handling / destination
            </p>
            <div className="mt-3 space-y-2">
              {ENV_DESTINATIONS.map((row, index) => (
                <article key={row.item} className={cn("rounded-2xl border px-3 py-2.5", ROUTE_TONES[index])}>
                  <p className="text-sm font-bold text-navy">{row.item}</p>
                  <p className="mt-1 flex items-start gap-1.5 text-[11px] leading-4 text-slate">
                    <ArrowRight weight="bold" className="mt-0.5 size-3 shrink-0 text-violet" />
                    {row.route}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </Reveal>
      </div>

      <Reveal beat={beat} at={2} className="rounded-xl border border-amber/30 bg-amber-soft/70 px-4 py-3 text-sm leading-6 text-[#8a6210]">
        <span className="mr-2 inline-flex size-5 items-center justify-center rounded-full bg-amber text-navy">
          <Warning weight="bold" className="size-3" />
        </span>
        Approvals are required before commercial operation: KSPCB CFE/CFO, hazardous-waste authorisation, CPCB recycler registration, and TSDF membership / agreements before trial run. The slide does not claim these approvals have already been obtained.
      </Reveal>
      <SourceNote>Source: Technology pollution control (p.7) and disposal of hazardous residues (p.9–10).</SourceNote>
    </div>
  )
}
