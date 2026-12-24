import { ASSETS } from "@/content/registry"
import { BRAND, BRAND_CAPABILITIES, BRAND_OUTCOMES, BRAND_PILLARS, BRAND_STEPS } from "@/content/facts"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

const BK_VERSION = 2

const PILLAR_BADGES = {
  vis: ASSETS.bkBadgeVis,
  opp: ASSETS.bkBadgeOpp,
  exc: ASSETS.bkBadgeExc,
  global: ASSETS.bkBadgeGlobal,
} as const

const STEP_ICONS = {
  target: ASSETS.bkIconTarget,
  layers: ASSETS.bkIconLayers,
  review: ASSETS.bkIconReview,
  publish: ASSETS.bkIconPublish,
  engage: ASSETS.bkIconEngage,
  measure: ASSETS.bkIconMeasure,
} as const

const CAP_ICONS = {
  campaign: ASSETS.bkIconCampaign,
  browser: ASSETS.bkIconBrowser,
  social: ASSETS.bkIconSocial,
  repo: ASSETS.bkIconRepo,
  contest: ASSETS.bkIconContest,
  ugc: ASSETS.bkIconUgc,
  plan: ASSETS.bkIconPlan,
  seo: ASSETS.bkIconSeo,
} as const

const OUTCOME_ICONS = {
  ochart: ASSETS.bkIconOchart,
  world: ASSETS.bkIconWorld,
  rocket: ASSETS.bkIconRocket,
  hands: ASSETS.bkIconHands,
} as const

const PILLAR_TONE = {
    purple: {
    card: "bg-[linear-gradient(90deg,#f3e7fc_0%,#fbf7fe_48%,#ffffff_100%)] ring-[#e4d0f2]",
    title: "text-[#5b217c]",
    chevron: "bg-[#c4a3e4]",
  },
  green: {
    card: "bg-[linear-gradient(90deg,#e5f6e2_0%,#f6fcf4_48%,#ffffff_100%)] ring-[#cfe8cb]",
    title: "text-[#1b7a22]",
    chevron: "bg-[#8fd089]",
  },
  orange: {
    card: "bg-[linear-gradient(90deg,#ffefdf_0%,#fffaf5_48%,#ffffff_100%)] ring-[#f3d7bc]",
    title: "text-[#c2410c]",
    chevron: "bg-[#f0b57a]",
  },
  blue: {
    card: "bg-[linear-gradient(90deg,#e3f0fb_0%,#f6fbfe_48%,#ffffff_100%)] ring-[#c9def2]",
    title: "text-[#1458a0]",
    chevron: "bg-[#8fbee8]",
  },
} as const

const STEP_TONE = {
  blue: { card: "bg-[#f4f9ff] ring-[#c5dbf4]", num: "bg-[#1d6fd4]", title: "text-[#1558b0]" },
  purple: { card: "bg-[#f8f4fd] ring-[#ddd0f0]", num: "bg-[#6d3aa3]", title: "text-[#5b2d8e]" },
  orange: { card: "bg-[#fff8f1] ring-[#f0d2b0]", num: "bg-[#e07a1f]", title: "text-[#c45f10]" },
  green: { card: "bg-[#f3fbf5] ring-[#c5e4cc]", num: "bg-[#2f9a45]", title: "text-[#1f7a38]" },
} as const

function Mark({ src, className }: { src: string; className?: string }) {
  return <img src={asset(src, BK_VERSION)} alt="" className={cn("object-contain", className)} />
}

function Lines({ text, className }: { text: string; className?: string }) {
  return (
    <p className={className}>
      {text.split("\n").map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </p>
  )
}

export function BrandPillarStack() {
  return (
    <div className="flex h-full w-[348px] shrink-0 flex-col justify-between gap-1.5">
      {BRAND_PILLARS.map((pillar) => {
        const tone = PILLAR_TONE[pillar.tone]
        return (
          <article
            key={pillar.id}
            className={cn("relative flex min-h-0 flex-1 items-center overflow-hidden rounded-full pr-3 pl-[88px] ring-[1.5px]", tone.card)}
          >
            <span
              className={cn(
                "absolute top-1/2 left-[40px] h-full w-[58px] -translate-y-1/2 [clip-path:polygon(0_0,52%_0,100%_50%,52%_100%,0_100%)]",
                tone.chevron,
              )}
            />
            <Mark src={PILLAR_BADGES[pillar.icon]} className="absolute top-1/2 left-0.5 z-10 h-[70px] w-auto -translate-y-1/2" />
            <div className="relative z-10 min-w-0">
              <p className={cn("text-[16px] leading-none font-extrabold", tone.title)}>{pillar.title}</p>
              <Lines text={pillar.text} className="mt-0.5 text-[13px] leading-[1.15] font-semibold text-[#2a4060]" />
            </div>
          </article>
        )
      })}
    </div>
  )
}

export function BrandProcessRow() {
  return (
    <div className="flex shrink-0 items-stretch gap-1.5 px-1">
      <div className="flex w-[148px] shrink-0 items-center gap-1.5 bg-[#024b9a] py-2 pr-7 pl-2.5 text-white [clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)]">
        <Mark src={ASSETS.bkIconGear} className="size-9 shrink-0" />
        <Lines text={BRAND.process} className="text-[13px] leading-[1.08] font-extrabold" />
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-6 gap-1.5">
        {BRAND_STEPS.map((step) => {
          const tone = STEP_TONE[step.tone]
          return (
            <article key={step.id} className={cn("relative flex min-h-[124px] flex-col rounded-[12px] px-2 pt-3.5 pb-1.5 ring-[1.5px]", tone.card)}>
              <span className={cn("absolute -top-2 left-2 flex size-[22px] items-center justify-center rounded-full text-[13px] font-extrabold text-white", tone.num)}>
                {step.n}
              </span>
              <div className="flex items-start gap-1.5">
                <Mark src={STEP_ICONS[step.icon]} className="mt-0.5 h-7 w-8 shrink-0" />
                <Lines text={step.title} className={cn("text-[13px] leading-[1.08] font-extrabold", tone.title)} />
              </div>
              <p className="mt-1 text-[13px] leading-[1.12] font-semibold text-[#243b5c]">{step.text}</p>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export function BrandCapabilityBar() {
  return (
    <div className="flex h-[96px] items-stretch overflow-hidden rounded-[16px] bg-[#f7fbff] ring-[1.5px] ring-[#d5e3f2]">
      <div className="flex w-[168px] shrink-0 items-center justify-center bg-[#024b9a] py-2 pr-7 pl-3 text-white [clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)]">
        <p className="text-[15px] leading-tight font-extrabold whitespace-nowrap">{BRAND.capabilities}</p>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-8 items-center px-1">
        {BRAND_CAPABILITIES.map((item, index) => (
          <div
            key={item.id}
            className={cn("flex h-[78px] flex-col items-center justify-center gap-0.5 px-1 text-center", index > 0 ? "border-l border-[#d7e4f2]" : "")}
          >
            <Mark src={CAP_ICONS[item.icon]} className={item.icon === "social" ? "h-6 w-[92px]" : "h-7 w-8"} />
            <Lines text={item.text} className="text-[13px] leading-[1.05] font-semibold text-[#1d3354]" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function BrandOutcomeBar() {
  return (
    <div className="flex h-[68px] items-stretch overflow-hidden rounded-[16px] bg-[#f6fbf6] ring-[1.5px] ring-[#d3e6d4]">
      <div className="flex w-[168px] shrink-0 items-center gap-2 bg-[#166419] py-2 pr-7 pl-3 text-white [clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)]">
        <Mark src={ASSETS.bkIconOtarget} className="size-8 shrink-0" />
        <p className="text-[15px] leading-tight font-extrabold whitespace-nowrap">{BRAND.outcome}</p>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-4 items-center">
        {BRAND_OUTCOMES.map((item, index) => (
          <div key={item.id} className={cn("flex h-[52px] items-center gap-2 px-2.5", index > 0 ? "border-l border-[#d7e6d8]" : "")}>
            <Mark src={OUTCOME_ICONS[item.icon]} className="size-8 shrink-0" />
            <Lines text={item.text} className="text-[13px] leading-[1.08] font-semibold text-[#1d3354]" />
          </div>
        ))}
      </div>
      <div className="mr-1.5 flex w-[168px] shrink-0 items-center gap-1.5 rounded-[12px] bg-[#f4eefc] px-2">
        <Mark src={ASSETS.bkIconRelease} className="size-8 shrink-0" />
        <Lines text={BRAND.release} className="text-[13px] leading-[1.08] font-extrabold text-[#5b2d8e]" />
      </div>
    </div>
  )
}
