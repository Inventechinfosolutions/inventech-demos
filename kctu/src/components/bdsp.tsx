import { ASSETS } from "@/content/registry"
import {
  BDSP,
  BDSP_EMPANEL_STEPS,
  BDSP_MARKET_STEPS,
  BDSP_OUTCOMES,
  BDSP_RANKING,
  BDSP_SERVICES,
} from "@/content/facts"
import {
  Bank,
  CalendarBlank,
  ChartBar,
  ChartLineUp,
  CheckCircle,
  GearSix,
  Handshake,
  Storefront,
  UsersThree,
} from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"
import { SectionPill } from "@/components/assessment"
import { FinanceDownArrow } from "@/components/finance"

const EMPANEL_ICONS = {
  apply: ASSETS.bdspIconApply,
  creds: ASSETS.bdspIconCreds,
  verify: ASSETS.bdspIconVerify,
} as const

const MARKET_ICONS = {
  search: ASSETS.bdspIconSearch,
  compare: ASSETS.bdspIconCompare,
  request: ASSETS.bdspIconRequest,
  feedback: ASSETS.bdspIconFeedback,
} as const

const SERVICE_ICONS = {
  gst: ASSETS.bdspIconGst,
  compliance: ASSETS.bdspIconCompliance,
  planning: ASSETS.bdspIconPlanning,
  market: ASSETS.bdspIconMarket,
  quality: ASSETS.bdspIconQuality,
  other: ASSETS.bdspIconOther,
} as const

const OUTCOME_ICONS = {
  people: UsersThree,
  handshake: Handshake,
  gear: GearSix,
  chart: ChartLineUp,
  release: CalendarBlank,
} as const

function StepBadge({ n, tone }: { n: number; tone: "navy" | "purple" | "orange" | "green" }) {
  const fill = {
    navy: "bg-[#1d5fa8]",
    purple: "bg-[#6a3aa3]",
    orange: "bg-[#e07a1f]",
    green: "bg-[#2f8a3c]",
  }[tone]
  return (
    <span className={cn("flex size-[26px] shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold text-white", fill)}>
      {n}
    </span>
  )
}

export function BdspEmpanelPanel() {
  return (
    <section className="relative flex h-full min-h-0 flex-col rounded-[18px] bg-[#f4f9ff] px-2.5 pt-6 pb-2 ring-1 ring-[#cfe0f2]">
      <SectionPill tone="navy" className="absolute -top-3 left-3 gap-1.5 px-3 py-1 text-[13px]">
        <span className="inline-flex size-5 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-[#143a72]">
          A
        </span>
        <Bank weight="fill" className="size-4" />
        <span className="flex flex-col leading-none">
          <span>{BDSP.process}</span>
          <span className="text-[13px] font-semibold text-white/90">{BDSP.processSub}</span>
        </span>
      </SectionPill>

      <div className="flex min-h-0 flex-1 flex-col">
        {BDSP_EMPANEL_STEPS.map((step, index) => (
          <div key={step.id} className="flex min-h-0 flex-1 flex-col">
            <article className="flex min-h-0 flex-1 items-center gap-2 rounded-[12px] bg-white px-2 py-1.5 ring-1 ring-[#d5e4f4]">
              <StepBadge n={index + 1} tone="navy" />
              <img src={asset(EMPANEL_ICONS[step.icon], 3)} alt="" className="h-11 w-12 shrink-0 object-contain" />
              <div className="min-w-0 flex-1">
                <h3 className="text-[14px] leading-[1.1] font-extrabold text-[#143a72]">{step.title}</h3>
                <p className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">{step.body}</p>
              </div>
            </article>
            <FinanceDownArrow />
          </div>
        ))}

        <div className="flex min-h-0 flex-[1.35] flex-col">
          <article className="flex min-h-0 flex-1 flex-col justify-center rounded-[12px] bg-[#fff6ee] px-2 py-1.5 ring-1 ring-[#f0d2b0]">
            <div className="flex items-center gap-2">
              <StepBadge n={4} tone="orange" />
              <h3 className="text-[14px] leading-none font-extrabold text-[#c45d10]">Approval Decision</h3>
            </div>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5">
              <div className="rounded-[10px] bg-[#eef8ef] px-2 py-1.5 ring-1 ring-[#c5e4c8]">
                <div className="flex items-center gap-1.5">
                  <img src={asset(ASSETS.bdspIconApproved, 3)} alt="" className="size-5 object-contain" />
                  <p className="text-[13px] font-extrabold text-[#2f7a3a]">Approved</p>
                </div>
                <p className="mt-0.5 text-[13px] leading-[1.15] font-semibold text-[#1d3354]">Empanelment certificate generated.</p>
              </div>
              <div className="rounded-[10px] bg-[#fff1f1] px-2 py-1.5 ring-1 ring-[#f0c8c8]">
                <div className="flex items-center gap-1.5">
                  <img src={asset(ASSETS.bdspIconRejected, 3)} alt="" className="size-5 object-contain" />
                  <p className="text-[13px] font-extrabold text-[#c43333]">Rejected</p>
                </div>
                <p className="mt-0.5 text-[13px] leading-[1.15] font-semibold text-[#1d3354]">Application status updated with remarks.</p>
              </div>
            </div>
          </article>
          <FinanceDownArrow />
        </div>

        <article className="flex min-h-0 flex-1 items-center gap-2 rounded-[12px] bg-white px-2 py-1.5 ring-1 ring-[#d5e4f4]">
          <StepBadge n={5} tone="green" />
          <img src={asset(ASSETS.bdspIconProfile, 3)} alt="" className="h-11 w-12 shrink-0 object-contain" />
          <div className="min-w-0 flex-1">
            <h3 className="text-[14px] leading-[1.1] font-extrabold text-[#2f7a3a]">Active BDSP Profile</h3>
            <p className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">
              Upload service details, pricing and rate cards. Department can activate or deactivate profiles based on performance or compliance.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}

export function BdspServicesPanel() {
  return (
    <section className="relative mt-2 shrink-0 rounded-[14px] bg-[#f7fbff] px-1.5 pt-4 pb-1.5 ring-1 ring-[#d5e4f4]">
      <SectionPill tone="navy" className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-[13px]">
        {BDSP.services}
      </SectionPill>
      <div className="grid grid-cols-6 divide-x divide-[#d7e4f2]">
        {BDSP_SERVICES.map((item) => (
          <div key={item.id} className="flex flex-col items-center px-1 pt-1 text-center">
            <img src={asset(SERVICE_ICONS[item.icon], 3)} alt="" className="h-9 w-auto object-contain" />
            <p className="mt-0.5 whitespace-pre-line text-[13px] leading-[1.08] font-extrabold text-[#143a72]">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function BdspMarketPanel() {
  return (
    <section className="relative flex h-full min-h-0 flex-col rounded-[18px] bg-[#f8f4fc] px-2.5 pt-6 pb-2 ring-1 ring-[#e0d4f0]">
      <SectionPill tone="purple" className="absolute -top-3 left-3 gap-1.5 px-3 py-1 text-[13px]">
        <span className="inline-flex size-5 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-[#5b2d8e]">
          B
        </span>
        <Storefront weight="fill" className="size-4" />
        <span className="flex flex-col leading-none">
          <span>{BDSP.marketplace}</span>
          <span className="text-[13px] font-semibold text-white/90">{BDSP.marketplaceSub}</span>
        </span>
      </SectionPill>

      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex min-h-0 flex-1 flex-col">
          {BDSP_MARKET_STEPS.map((step, index) => (
            <div key={step.id} className="flex min-h-0 flex-1 flex-col">
              <article
                className={cn(
                  "flex min-h-0 flex-1 items-center gap-2 rounded-[12px] px-2 py-1.5 ring-1",
                  step.id === "feedback" ? "bg-[#f3fbf4] ring-[#c9e4cb]" : "bg-white ring-[#e4d8f2]",
                )}
              >
                <StepBadge n={index + 1} tone={step.id === "feedback" ? "green" : "purple"} />
                <img src={asset(MARKET_ICONS[step.icon], 3)} alt="" className="h-10 w-12 shrink-0 object-contain" />
                <div className="min-w-0 flex-1">
                  <h3
                    className={cn(
                      "text-[14px] leading-[1.1] font-extrabold",
                      step.id === "feedback" ? "text-[#2f7a3a]" : "text-[#5b2d8e]",
                    )}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">{step.body}</p>
                </div>
              </article>
              {index < BDSP_MARKET_STEPS.length - 1 ? <FinanceDownArrow /> : null}
            </div>
          ))}
        </div>

        <div className="relative mt-4 shrink-0 rounded-[12px] bg-white px-2.5 pt-4 pb-2 ring-1 ring-[#e0d4f0]">
          <SectionPill tone="purple" className="absolute -top-3 left-2 gap-1.5 px-2.5 py-0.5 text-[13px]">
            <ChartBar weight="fill" className="size-3.5" />
            {BDSP.ranking}
          </SectionPill>
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-extrabold text-[#5b2d8e]">{BDSP.rankingLead}</p>
              <ul className="mt-0.5 flex flex-col gap-0.5">
                {BDSP_RANKING.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <CheckCircle weight="fill" className="mt-[1px] size-4 shrink-0 text-[#2f8a3c]" />
                    <span className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <img src={asset(ASSETS.bdspRank, 3)} alt="" className="h-[84px] w-auto shrink-0 object-contain" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function BdspOutcomeBar({ show }: { show: boolean }) {
  return (
    <div className={cn("px-3 pb-2.5", show ? "opacity-100" : "opacity-0")}>
      <div className="flex h-[64px] items-stretch overflow-hidden rounded-[18px] bg-[#f7fbff] ring-[1.5px] ring-[#d5e3f2]">
        <div className="flex w-[168px] shrink-0 items-center gap-2 bg-[#2f7a3a] px-3 text-white">
          <CheckCircle weight="fill" className="size-6 shrink-0" />
          <p className="text-[15px] leading-tight font-extrabold whitespace-nowrap">{BDSP.outcome}</p>
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-5 items-center">
          {BDSP_OUTCOMES.map((item) => {
            const Icon = OUTCOME_ICONS[item.icon]
            const color = item.icon === "release" ? "text-[#6a3aa3]" : "text-[#e07a1f]"
            return (
              <div
                key={item.id}
                className={cn(
                  "mx-1 flex h-[50px] items-center gap-1.5 px-1.5",
                  item.id === "release" ? "rounded-[12px] bg-[#f3eefe]" : "border-l border-[#e1ebf4]",
                )}
              >
                <Icon weight="duotone" className={cn("size-6 shrink-0", color)} />
                <p className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">{item.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
