import { APPLICANT, PROJECT } from "@/content/facts"
import { Reveal } from "@/components/SlideKit"
import { Bank, Buildings, Factory, MapPin, SealCheck, TrendUp } from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"

const POINTS: { label: string; value: string; tone: string; Icon: CessIcon }[] = [
  { label: "Applicant", value: APPLICANT.name, tone: "border-teal-bright/35 bg-teal/20", Icon: Buildings },
  { label: "Project", value: PROJECT.title, tone: "border-green/35 bg-green/20", Icon: Factory },
  { label: "Installed capacity", value: `${PROJECT.capacityMtPa} MT per annum (${PROJECT.capacityNote})`, tone: "border-sky/35 bg-sky/20", Icon: TrendUp },
  { label: "Land requirement", value: `${PROJECT.landAcres} acres (~${PROJECT.landSqm} sq.m) · land in kind ₹${PROJECT.landCostCr} Cr`, tone: "border-amber/40 bg-amber/15", Icon: MapPin },
  { label: "Total project cost", value: `₹${PROJECT.projectCostCr} crore`, tone: "border-coral/35 bg-coral/20", Icon: Bank },
  {
    label: "Means of finance",
    value: `Equity ₹${PROJECT.promoterEquityCr} Cr (${PROJECT.equityShare}) · Term loan ₹${PROJECT.termLoanCr} Cr (${PROJECT.loanShare})`,
    tone: "border-violet/35 bg-violet/20",
    Icon: SealCheck,
  },
  { label: "Facility scope", value: PROJECT.scope, tone: "border-teal-bright/35 bg-teal/20", Icon: Factory },
  { label: "Projection Year 1", value: PROJECT.year1, tone: "border-green/35 bg-green/20", Icon: TrendUp },
]

export function SummaryScene({ beat }: { beat: number }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy-deep text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_480px_at_85%_-10%,rgba(18,181,196,0.45),transparent_55%),radial-gradient(700px_420px_at_10%_100%,rgba(224,107,77,0.25),transparent_50%),radial-gradient(600px_360px_at_50%_80%,rgba(47,158,107,0.2),transparent_45%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-coral via-gold to-teal-bright" />
      <div className="relative flex flex-1 flex-col justify-between p-8 sm:p-10">
        <Reveal beat={beat} at={0}>
          <p className="inline-flex rounded-full bg-gold/15 px-3 py-1 text-[12px] font-bold tracking-[0.2em] text-gold uppercase ring-1 ring-gold/30">
            {PROJECT.proposal}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(1.8rem,3.4vw,2.8rem)] leading-tight font-bold">Proposal Summary</h1>
          <p className="mt-3 max-w-2xl text-base text-white/80">Project particulars as submitted in the project report.</p>
        </Reveal>
        <Reveal beat={beat} at={1} className="mt-6 grid gap-3 sm:grid-cols-2">
          {POINTS.map((point) => {
            const Icon = point.Icon
            return (
              <div key={point.label} className={`rounded-2xl border px-4 py-3 ${point.tone}`}>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold tracking-[0.1em] text-white/60 uppercase">{point.label}</p>
                  <Icon weight="bold" className="size-4 text-gold" />
                </div>
                <p className="mt-1 text-sm leading-6 text-white/95">{point.value}</p>
              </div>
            )
          })}
        </Reveal>
      </div>
    </div>
  )
}
