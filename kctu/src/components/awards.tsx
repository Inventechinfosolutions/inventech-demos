import { ASSETS } from "@/content/registry"
import {
  AWARDS,
  AWARDS_CAPABILITIES,
  AWARDS_DEPT_STEPS,
  AWARDS_MSME_STEPS,
  AWARDS_NOTES,
  AWARDS_OUTCOMES,
} from "@/content/facts"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

const AW_VERSION = 1

const STEP_ICONS = {
  clip: ASSETS.awIconClip,
  mega: ASSETS.awIconMega,
  scrut: ASSETS.awIconScrut,
  upload: ASSETS.awIconUpload,
  score: ASSETS.awIconScore,
  recog: ASSETS.awIconRecog,
} as const

const CAP_ICONS = {
  trophy: ASSETS.awIconTrophy,
  forms: ASSETS.awIconForms,
  reuse: ASSETS.awIconReuse,
  calendar: ASSETS.awIconCalendar,
  chart: ASSETS.awIconChart,
  coins: ASSETS.awIconCoins,
  dash: ASSETS.awIconDash,
  chat: ASSETS.awIconChat,
  report: ASSETS.awIconReport,
  export: ASSETS.awIconExport,
} as const

const OUTCOME_ICONS = {
  medal: ASSETS.awIconMedal,
  ochart: ASSETS.awIconOchart,
  leaf: ASSETS.awIconLeaf,
  people: ASSETS.awIconPeople,
} as const

const STEP_TONE = {
  blue: {
    card: "bg-[#f4f9ff] ring-[#c5dbf4]",
    num: "bg-[#1d6fd4]",
    title: "text-[#1558b0]",
    bullet: "bg-[#1d6fd4]",
  },
  purple: {
    card: "bg-[#f8f4fd] ring-[#ddd0f0]",
    num: "bg-[#6d3aa3]",
    title: "text-[#5b2d8e]",
    bullet: "bg-[#6d3aa3]",
  },
  orange: {
    card: "bg-[#fff8f1] ring-[#f0d2b0]",
    num: "bg-[#e07a1f]",
    title: "text-[#c45f10]",
    bullet: "bg-[#e07a1f]",
  },
  green: {
    card: "bg-[#f3fbf5] ring-[#c5e4cc]",
    num: "bg-[#2f9a45]",
    title: "text-[#1f7a38]",
    bullet: "bg-[#2f9a45]",
  },
} as const

type AwardStep = (typeof AWARDS_DEPT_STEPS)[number] | (typeof AWARDS_MSME_STEPS)[number]

function Mark({ src, className }: { src: string; className?: string }) {
  return <img src={asset(src, AW_VERSION)} alt="" className={cn("object-contain", className)} />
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

function ChevronArrow() {
  return (
    <span className="flex w-4 shrink-0 items-center justify-center">
      <svg aria-hidden viewBox="0 0 14 18" className="h-[18px] w-3.5">
        <path d="M1.2 1.4 12.6 9 1.2 16.6Z" fill="#2b86d4" />
      </svg>
    </span>
  )
}

function AwardStepCard({ step }: { step: AwardStep }) {
  const tone = STEP_TONE[step.tone]
  return (
    <article className={cn("relative flex min-h-[108px] min-w-0 flex-1 items-center gap-2 rounded-[14px] px-2.5 pt-3 pb-2 ring-[1.5px]", tone.card)}>
      <span
        className={cn(
          "absolute -top-2.5 left-2.5 flex size-[24px] items-center justify-center rounded-full text-[13px] font-extrabold text-white",
          tone.num,
        )}
      >
        {step.n}
      </span>
      <Mark src={STEP_ICONS[step.icon]} className="mt-1 h-[52px] w-[52px] shrink-0" />
      <div className="min-w-0 flex-1">
        <p className={cn("text-[14px] leading-tight font-extrabold", tone.title)}>{step.title}</p>
        <ul className="mt-1 space-y-[2px]">
          {step.items.map((item) => (
            <li key={item} className="flex items-start gap-1.5">
              <span className={cn("mt-[5px] size-[6px] shrink-0 rounded-[1px]", tone.bullet)} />
              <span className="text-[13px] leading-[1.15] font-semibold text-[#243b5c]">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function AwardsFlowRow({ lane }: { lane: "dept" | "msme" }) {
  const steps = lane === "dept" ? AWARDS_DEPT_STEPS : AWARDS_MSME_STEPS
  const actor =
    lane === "dept"
      ? { icon: ASSETS.awIconDept, label: AWARDS.dept, sub: AWARDS.deptSub, tone: "bg-[#0d3d78]" }
      : { icon: ASSETS.awIconMsme, label: AWARDS.msme, sub: AWARDS.msmeSub, tone: "bg-[#146b28]" }

  return (
    <div className="flex shrink-0 items-stretch gap-1.5 px-1 pt-2">
      <div
        className={cn(
          "flex w-[198px] shrink-0 items-center gap-1.5 py-2 pr-7 pl-2.5 text-white [clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%)]",
          actor.tone,
        )}
      >
        <Mark src={actor.icon} className="h-9 w-10 shrink-0" />
        <p className="text-[13px] leading-[1.12] font-extrabold">
          <span className="block whitespace-nowrap">{actor.label}</span>
          <span className="block font-bold whitespace-nowrap">{actor.sub}</span>
        </p>
      </div>
      <div className="flex min-w-0 flex-1 items-stretch gap-1">
        {steps.map((step, index) => (
          <div key={step.id} className="flex min-w-0 flex-1 items-center gap-1">
            <AwardStepCard step={step} />
            {index < steps.length - 1 ? <ChevronArrow /> : null}
          </div>
        ))}
      </div>
    </div>
  )
}

export function AwardsCapabilityBar() {
  return (
    <div className="flex h-[86px] items-stretch overflow-hidden rounded-[16px] bg-[#f7fbf6] ring-[1.5px] ring-[#d5e6d4]">
      <div className="flex w-[196px] shrink-0 items-center gap-2 bg-[#0d3f86] py-2 pr-7 pl-3 text-white [clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%)]">
        <Mark src={ASSETS.awIconGear} className="size-8 shrink-0" />
        <p className="text-[15px] leading-tight font-extrabold whitespace-nowrap">{AWARDS.capabilities}</p>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-10 items-center px-1">
        {AWARDS_CAPABILITIES.map((item) => (
          <div key={item.id} className="flex flex-col items-center justify-center gap-0.5 px-0.5 text-center">
            <Mark src={CAP_ICONS[item.icon]} className="h-7 w-8" />
            <Lines text={item.text} className="text-[13px] leading-[1.05] font-semibold text-[#1d3354]" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function AwardsNoteBar() {
  return (
    <div className="flex h-[54px] items-stretch overflow-hidden rounded-[14px] bg-white ring-[1.5px] ring-[#e4d7f2]">
      <div className="flex w-[214px] shrink-0 items-center gap-2 bg-[#6a1aa0] py-1.5 pr-7 pl-3 text-white [clip-path:polygon(0_0,90%_0,100%_50%,90%_100%,0_100%)]">
        <Mark src={ASSETS.awIconInfo} className="size-7 shrink-0" />
        <p className="text-[14px] leading-tight font-extrabold whitespace-nowrap">{AWARDS.note}</p>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-2 items-center">
        {AWARDS_NOTES.map((note) => (
          <div key={note} className="flex items-center gap-2 px-2">
            <Mark src={ASSETS.awIconCheck} className="size-6 shrink-0" />
            <p className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">{note}</p>
          </div>
        ))}
      </div>
      <div className="mr-1.5 flex w-[148px] shrink-0 items-center gap-1.5 rounded-[12px] bg-[#f4eefc] px-2">
        <Mark src={ASSETS.awIconRelease} className="size-8 shrink-0" />
        <Lines text={AWARDS.release} className="text-[13px] leading-[1.08] font-extrabold text-[#5b2d8e]" />
      </div>
    </div>
  )
}

export function AwardsOutcomeBar() {
  return (
    <div className="flex h-[62px] items-stretch overflow-hidden rounded-[16px] bg-[#f6fbf6] ring-[1.5px] ring-[#d3e6d4]">
      <div className="flex w-[168px] shrink-0 items-center gap-2 bg-[#1a6b28] py-2 pr-7 pl-3 text-white [clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%)]">
        <Mark src={ASSETS.awIconTarget} className="size-8 shrink-0" />
        <p className="text-[15px] leading-tight font-extrabold whitespace-nowrap">{AWARDS.outcome}</p>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-4 items-center">
        {AWARDS_OUTCOMES.map((item, index) => (
          <div
            key={item.id}
            className={cn("flex h-[48px] items-center gap-2 px-2.5", index > 0 ? "border-l border-[#d7e6d8]" : "")}
          >
            <Mark src={OUTCOME_ICONS[item.icon]} className="size-8 shrink-0" />
            <Lines text={item.text} className="text-[13px] leading-[1.08] font-semibold text-[#1d3354]" />
          </div>
        ))}
      </div>
    </div>
  )
}
