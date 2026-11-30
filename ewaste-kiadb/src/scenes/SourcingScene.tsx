import { INCOMING_GROUPS, SOURCING_CHANNELS } from "@/content/facts"
import { QualifierChip, Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { ArrowRight, Buildings, Handshake, Storefront, Warning } from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

const GROUP_META = [
  { tone: "border-teal/25 bg-linear-to-br from-teal to-teal-bright text-white", Icon: Handshake },
  { tone: "border-green/25 bg-linear-to-br from-green to-[#3bb57d] text-white", Icon: Buildings },
  { tone: "border-amber/30 bg-linear-to-br from-amber-soft to-[#ffe7a8] text-ink", Icon: Warning, dark: true },
] as const

const CHANNEL_META: { Icon: CessIcon; soft: string; border: string; share: string; bar: string; width: string }[] = [
  { Icon: Handshake, soft: "from-teal-soft to-white", border: "border-teal/30", share: "text-teal", bar: "bg-teal", width: "w-1/2" },
  { Icon: Buildings, soft: "from-green-soft to-white", border: "border-green/30", share: "text-green", bar: "bg-green", width: "w-1/4" },
  { Icon: Storefront, soft: "from-sky-soft to-white", border: "border-sky/30", share: "text-sky", bar: "bg-sky", width: "w-1/5" },
  { Icon: Buildings, soft: "from-coral-soft to-white", border: "border-coral/30", share: "text-coral", bar: "bg-coral", width: "w-[5%]" },
]

export function SourcingScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(5)} title="E-Waste Categories & Proposed Sourcing" kicker="Incoming material plan" />

      <Reveal beat={beat} at={0} className="grid gap-3 md:grid-cols-3">
        {INCOMING_GROUPS.map((group, index) => {
          const meta = GROUP_META[index]
          const Icon = meta.Icon
          return (
            <article key={group.title} className={cn("relative overflow-hidden rounded-3xl border p-4 shadow-[0_12px_28px_rgba(16,42,67,0.08)]", meta.tone)}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-bold">{group.title}</h3>
                <span className={cn("inline-flex size-9 items-center justify-center rounded-xl", "dark" in meta && meta.dark ? "bg-navy/10 text-navy" : "bg-white/15 text-white")}>
                  <Icon weight="bold" className="size-4" />
                </span>
              </div>
              <p className={cn("mt-3 text-sm leading-6", "dark" in meta && meta.dark ? "text-ink" : "text-white/90")}>{group.body}</p>
            </article>
          )
        })}
      </Reveal>

      <Reveal beat={beat} at={1}>
        <section className="rounded-3xl border border-teal/20 bg-linear-to-br from-white via-mist to-teal-soft/40 p-4 shadow-[0_12px_28px_rgba(8,126,139,0.08)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-navy">Indicative sourcing mix</p>
            <p className="text-[11px] font-semibold tracking-wide text-slate uppercase">Share of feed · assumption</p>
          </div>

          <div className="mt-3 flex h-5 overflow-hidden rounded-full shadow-inner ring-1 ring-teal/15">
            <div className="flex w-1/2 items-center justify-center bg-teal text-[10px] font-bold text-white">50%</div>
            <div className="flex w-1/4 items-center justify-center bg-green text-[10px] font-bold text-white">25%</div>
            <div className="flex w-1/5 items-center justify-center bg-sky text-[10px] font-bold text-white">20%</div>
            <div className="flex w-[5%] items-center justify-center bg-coral text-[9px] font-bold text-white">5%</div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {SOURCING_CHANNELS.map((channel, index) => {
              const meta = CHANNEL_META[index]
              const Icon = meta.Icon
              return (
                <article key={channel.id} className={cn("rounded-2xl border bg-linear-to-b p-3.5 shadow-[0_10px_24px_rgba(16,42,67,0.06)]", meta.border, `bg-linear-to-b ${meta.soft}`)}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={cn("inline-flex size-8 items-center justify-center rounded-xl bg-white", meta.share)}>
                        <Icon weight="bold" className="size-4" />
                      </span>
                      <h3 className="text-sm font-bold text-navy">{channel.title}</h3>
                    </div>
                    <span className={cn("font-display text-2xl font-bold tabular-nums", meta.share)}>{channel.share}</span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/80">
                    <div className={cn("h-full rounded-full", meta.bar, meta.width)} />
                  </div>
                  <p className="mt-2 text-xs leading-5 text-slate">{channel.how}</p>
                  <p className="mt-2 flex items-start gap-1 text-[10px] leading-4 text-slate">
                    <ArrowRight weight="bold" className="mt-0.5 size-3 shrink-0 text-teal" />
                    {channel.docs}
                  </p>
                </article>
              )
            })}
          </div>
        </section>
      </Reveal>

      <Reveal beat={beat} at={2} className="flex flex-wrap items-center gap-2">
        <QualifierChip value="assumption" />
        <p className="text-sm text-ink">Share of feed is an indicative sourcing-mix assumption in the report. Purchase only from registered / authorised sources.</p>
      </Reveal>

      <SourceNote>Source: Categories (p.4–5) and sourcing channels (p.7–8). Do not read the mix as signed supply agreements.</SourceNote>
    </div>
  )
}
