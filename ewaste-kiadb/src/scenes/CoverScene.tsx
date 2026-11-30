import { COVER_KPIS, PROJECT, APPLICANT } from "@/content/facts"
import { Reveal } from "@/components/SlideKit"
import { Bank, CurrencyInr, Factory } from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"

const KPI_META: { Icon: CessIcon; look: string }[] = [
  { Icon: Factory, look: "border-teal-bright/40 bg-teal/25" },
  { Icon: CurrencyInr, look: "border-green/40 bg-green/20" },
  { Icon: Bank, look: "border-amber/50 bg-amber/20" },
]

export function CoverScene({ beat }: { beat: number }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy-deep text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1000px_540px_at_8%_-10%,rgba(18,181,196,0.55),transparent_55%),radial-gradient(820px_460px_at_95%_10%,rgba(47,158,107,0.35),transparent_50%),radial-gradient(700px_420px_at_80%_100%,rgba(224,107,77,0.28),transparent_50%),radial-gradient(600px_360px_at_20%_100%,rgba(240,193,74,0.18),transparent_45%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-teal-bright via-gold to-coral" />
      <div className="pointer-events-none absolute -right-16 -bottom-20 size-72 rounded-full border border-white/5" />
      <div className="pointer-events-none absolute -right-4 bottom-10 size-48 rounded-full border border-teal-bright/20" />

      <div className="relative flex flex-1 flex-col justify-between p-8 sm:p-10">
        <div>
          <Reveal beat={beat} at={0}>
            <p className="inline-flex rounded-full bg-teal-bright/15 px-3 py-1 text-[12px] font-bold tracking-[0.2em] text-teal-bright uppercase ring-1 ring-teal-bright/30">
              {PROJECT.proposal}
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.05] font-bold tracking-[-0.03em]">
              {PROJECT.title}
            </h1>
            <p className="mt-4 text-lg text-white/85">{APPLICANT.name}</p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">
              {PROJECT.scope} · {PROJECT.capacityMtPa} MT per annum · {PROJECT.landAcres} acres
            </p>
          </Reveal>
        </div>

        <Reveal beat={beat} at={1} className="grid gap-3 sm:grid-cols-3">
          {COVER_KPIS.map((fact, index) => {
            const meta = KPI_META[index]
            const Icon = meta.Icon
            return (
              <div key={fact.label} className={`rounded-2xl border p-4 backdrop-blur-sm ${meta.look}`}>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold tracking-[0.1em] text-white/70 uppercase">{fact.label}</p>
                  <Icon weight="bold" className="size-4 text-gold" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold tabular-nums text-gold">
                  {fact.value}
                  {fact.unit ? <span className="ml-1 text-sm font-medium text-white/75">{fact.unit}</span> : null}
                </p>
              </div>
            )
          })}
        </Reveal>

        <Reveal beat={beat} at={0} className="flex items-end justify-between gap-4 pt-6">
          <p className="text-sm text-white/70">Source document: {PROJECT.reportLabel}</p>
          <p className="rounded-full bg-white/10 px-3 py-1 text-xs tracking-[0.14em] text-white/70 uppercase">Confidential · Proposal use</p>
        </Reveal>
      </div>
    </div>
  )
}
