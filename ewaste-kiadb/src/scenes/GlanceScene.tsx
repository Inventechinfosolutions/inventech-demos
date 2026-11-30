import { APPLICANT, GLANCE_KPIS, PROJECT } from "@/content/facts"
import { QualifierChip, Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { Bank, Buildings, CurrencyInr, Factory, MapPin, TrendUp } from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

const KPI_META: { Icon: CessIcon; soft: string; border: string; bar: string; ink: string }[] = [
  { Icon: Factory, soft: "from-teal-soft to-white", border: "border-teal/30", bar: "bg-teal", ink: "text-teal" },
  { Icon: MapPin, soft: "from-green-soft to-white", border: "border-green/30", bar: "bg-green", ink: "text-green" },
  { Icon: TrendUp, soft: "from-amber-soft to-white", border: "border-amber/35", bar: "bg-amber", ink: "text-[#9a6a08]" },
  { Icon: CurrencyInr, soft: "from-coral-soft to-white", border: "border-coral/30", bar: "bg-coral", ink: "text-coral" },
  { Icon: Buildings, soft: "from-sky-soft to-white", border: "border-sky/30", bar: "bg-sky", ink: "text-sky" },
  { Icon: Bank, soft: "from-violet-soft to-white", border: "border-violet/30", bar: "bg-violet", ink: "text-violet" },
]

export function GlanceScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(2)} title="Project at a Glance" kicker="Principal parameters" />

      <Reveal beat={beat} at={0} className="grid gap-3 lg:grid-cols-12">
        <article className="relative overflow-hidden rounded-3xl border border-navy/20 bg-linear-to-br from-navy-deep via-navy to-navy-mid p-4 text-white shadow-[0_18px_40px_rgba(7,24,38,0.28)] lg:col-span-5">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(420px_220px_at_90%_0%,rgba(18,181,196,0.35),transparent_55%)]" />
          <div className="relative">
            <p className="text-[11px] font-bold tracking-[0.16em] text-teal-bright uppercase">Installed capacity</p>
            <p className="mt-1.5 font-display text-4xl font-bold tracking-tight tabular-nums">
              {PROJECT.capacityMtPa}
              <span className="ml-2 text-base font-medium text-white/70">MT / year</span>
            </p>
            <p className="mt-1 text-sm text-white/75">{PROJECT.capacityNote}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[40%] rounded-full bg-linear-to-r from-teal-bright to-gold" title="Year-1 utilisation 40%" />
            </div>
            <p className="mt-1.5 text-xs text-white/65">
              Utilisation {PROJECT.utilisationY1} → {PROJECT.utilisationY5} by Year 5+ · projection
            </p>
            <dl className="mt-3 grid gap-2 border-t border-white/10 pt-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[10px] font-bold tracking-wide text-teal-bright uppercase">Applicant</dt>
                <dd className="mt-0.5 font-semibold leading-5">{APPLICANT.short}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold tracking-wide text-teal-bright uppercase">Scope</dt>
                <dd className="mt-0.5 leading-5 text-white/85">{PROJECT.scope}</dd>
              </div>
            </dl>
          </div>
        </article>

        <article className="rounded-3xl border border-teal/20 bg-linear-to-br from-white via-teal-soft/40 to-amber-soft/50 p-4 shadow-[0_12px_28px_rgba(8,126,139,0.08)] lg:col-span-7">
          <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">Means of finance · ₹{PROJECT.projectCostCr} Cr</p>
          <div className="mt-3 flex h-11 overflow-hidden rounded-2xl shadow-inner ring-1 ring-teal/15">
            <div className="flex w-[31%] items-center justify-center bg-linear-to-r from-teal to-teal-bright text-sm font-bold text-white">31%</div>
            <div className="flex w-[69%] items-center justify-center bg-linear-to-r from-amber to-coral text-sm font-bold text-navy">69%</div>
          </div>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-2xl border border-teal/25 bg-teal-soft/80 px-3.5 py-2.5">
              <p className="text-[11px] font-bold tracking-wide text-teal uppercase">Promoter equity</p>
              <p className="mt-0.5 font-display text-2xl font-bold text-navy tabular-nums">₹{PROJECT.promoterEquityCr} Cr</p>
              <p className="text-xs text-slate">Land in kind · as stated</p>
            </div>
            <div className="rounded-2xl border border-amber/35 bg-amber-soft px-3.5 py-2.5">
              <p className="text-[11px] font-bold tracking-wide text-[#9a6a08] uppercase">Term loan</p>
              <p className="mt-0.5 font-display text-2xl font-bold text-navy tabular-nums">₹{PROJECT.termLoanCr} Cr</p>
              <p className="text-xs text-slate">
                {PROJECT.loanRate}; {PROJECT.loanMoratorium}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate">
            Land {PROJECT.landAcres} acres (~{PROJECT.landSqm} sq.m) · total project cost ₹{PROJECT.projectCostCr} crore
          </p>
        </article>
      </Reveal>

      <Reveal beat={beat} at={1} className="grid grid-cols-3 gap-2.5 xl:grid-cols-6">
        {GLANCE_KPIS.map((fact, index) => {
          const meta = KPI_META[index]
          const Icon = meta.Icon
          return (
            <article
              key={fact.label}
              className={cn(
                "relative flex min-h-[7.5rem] flex-col overflow-hidden rounded-2xl border bg-linear-to-b p-3 shadow-[0_10px_24px_rgba(16,42,67,0.06)]",
                meta.border,
                `bg-linear-to-b ${meta.soft}`,
              )}
            >
              <div className={cn("absolute inset-x-0 top-0 h-1", meta.bar)} />
              <div className="flex items-center justify-between gap-2">
                <p className={cn("text-[10px] font-bold tracking-[0.08em] uppercase", meta.ink)}>{fact.label}</p>
                <Icon weight="bold" className={cn("size-4 shrink-0", meta.ink)} />
              </div>
              <p className="mt-2 font-display text-lg leading-tight font-bold text-navy tabular-nums">
                {fact.value}
                {fact.unit ? <span className="mt-0.5 block text-[10px] font-medium text-slate">{fact.unit}</span> : null}
              </p>
              {fact.qualifier ? (
                <div className="mt-auto pt-2">
                  <QualifierChip value={fact.qualifier} />
                </div>
              ) : null}
            </article>
          )
        })}
      </Reveal>

      <Reveal beat={beat} at={2}>
        <SourceNote>
          Source: Project summary (p.3). Land-in-kind equity is shown as stated — not recast as cash equity. Equity 31% / loan 69% are report figures.
        </SourceNote>
      </Reveal>
    </div>
  )
}
