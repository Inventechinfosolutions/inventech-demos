import { EQUIPMENT_GROUPS, EQUIPMENT_NOTE, UTILITIES } from "@/content/facts"
import { Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { Cpu, Drop, Factory, Lightning, Stack, Wrench } from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

// Fire may not exist - check. Use Warning or Flame. Let me use Gear, ShieldCheck instead if Fire fails.
const CARD_META: { Icon: CessIcon; soft: string; border: string; bar: string; badge: string; ink: string; width: string }[] = [
  { Icon: Factory, soft: "from-teal-soft to-white", border: "border-teal/30", bar: "bg-teal", badge: "bg-teal text-white", ink: "text-teal", width: "w-[70%]" },
  { Icon: Drop, soft: "from-green-soft to-white", border: "border-green/30", bar: "bg-green", badge: "bg-green text-white", ink: "text-green", width: "w-[15%]" },
  { Icon: Lightning, soft: "from-amber-soft to-white", border: "border-amber/35", bar: "bg-amber", badge: "bg-amber text-navy", ink: "text-[#9a6a08]", width: "w-[8%]" },
  { Icon: Stack, soft: "from-sky-soft to-white", border: "border-sky/30", bar: "bg-sky", badge: "bg-sky text-white", ink: "text-sky", width: "w-[6%]" },
  { Icon: Cpu, soft: "from-coral-soft to-white", border: "border-coral/30", bar: "bg-coral", badge: "bg-coral text-white", ink: "text-coral", width: "w-[2%]" },
]

export function MachineryScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(8)} title="Plant & Machinery" kicker="Equipment groups and budgets" />

      <Reveal beat={beat} at={0}>
        <section className="rounded-3xl border border-teal/20 bg-linear-to-br from-white via-mist to-teal-soft/40 p-4 shadow-[0_12px_28px_rgba(8,126,139,0.08)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-navy">Equipment budget mix · ₹10.10 Cr plant package</p>
            <p className="text-[11px] font-semibold tracking-wide text-slate uppercase">Relative to plant & machinery ₹7.00 Cr</p>
          </div>
          <div className="mt-3 flex h-4 overflow-hidden rounded-full ring-1 ring-teal/15">
            <div className="w-[69%] bg-teal" title="Plant & machinery" />
            <div className="w-[15%] bg-green" title="Pollution control" />
            <div className="w-[8%] bg-amber" title="Electricals" />
            <div className="w-[6%] bg-sky" title="Vehicles" />
            <div className="w-[2%] bg-coral" title="IT" />
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {EQUIPMENT_GROUPS.map((group, index) => {
              const meta = CARD_META[index]
              const Icon = meta.Icon
              return (
                <article key={group.title} className={cn("relative overflow-hidden rounded-2xl border bg-linear-to-b p-4 shadow-[0_10px_24px_rgba(16,42,67,0.06)]", meta.border, `bg-linear-to-b ${meta.soft}`)}>
                  <div className={cn("absolute inset-x-0 top-0 h-1.5", meta.bar)} />
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className={cn("inline-flex size-9 items-center justify-center rounded-xl bg-white", meta.ink)}>
                        <Icon weight="bold" className="size-4" />
                      </span>
                      <h3 className="text-sm font-bold text-navy">{group.title}</h3>
                    </div>
                    <span className={cn("rounded-full px-2.5 py-0.5 text-[12px] font-bold tabular-nums", meta.badge)}>₹{group.amountCr} Cr</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-ink">{group.body}</p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/80">
                    <div className={cn("h-full rounded-full", meta.bar, meta.width)} />
                  </div>
                  <p className="mt-2 text-[11px] font-semibold text-slate">₹{group.amountLakh} lakh</p>
                </article>
              )
            })}

            <Reveal beat={beat} at={1}>
              <article className="relative overflow-hidden rounded-2xl border border-teal/20 bg-linear-to-br from-teal to-teal-bright p-4 text-white shadow-[0_16px_36px_rgba(8,126,139,0.28)]">
                <p className="inline-flex items-center gap-2 text-sm font-bold">
                  <Wrench weight="bold" className="size-4" />
                  Utilities sizing
                </p>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded-xl bg-white/15 px-3 py-2">
                    <dt className="text-[10px] text-white/70">Connected load</dt>
                    <dd className="font-bold tabular-nums">{UTILITIES.connectedKw} kW</dd>
                  </div>
                  <div className="rounded-xl bg-white/15 px-3 py-2">
                    <dt className="text-[10px] text-white/70">Contract demand</dt>
                    <dd className="font-bold tabular-nums">{UTILITIES.contractDemandKva} kVA</dd>
                  </div>
                  <div className="rounded-xl bg-white/15 px-3 py-2">
                    <dt className="text-[10px] text-white/70">Transformer</dt>
                    <dd className="font-bold tabular-nums">{UTILITIES.transformerKva} kVA</dd>
                  </div>
                  <div className="rounded-xl bg-white/15 px-3 py-2">
                    <dt className="text-[10px] text-white/70">Standby DG</dt>
                    <dd className="font-bold tabular-nums">{UTILITIES.dgKva} kVA</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          </div>
        </section>
      </Reveal>

      <Reveal beat={beat} at={2} className="rounded-xl border border-amber/30 bg-amber-soft/70 px-4 py-3 text-sm leading-6 text-[#8a6210]">
        {EQUIPMENT_NOTE}
      </Reveal>
      <SourceNote>
        Source: Technology / plant and machinery (p.6–7). Budgets are report estimates; ratings in the indicative equipment list are sizing outputs pending supplier quotations.
      </SourceNote>
    </div>
  )
}
