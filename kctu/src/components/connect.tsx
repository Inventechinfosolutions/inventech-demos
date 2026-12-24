import { ASSETS } from "@/content/registry"
import {
  CONNECT,
  CONNECT_CAPABILITIES,
  CONNECT_DEMAND,
  CONNECT_FEATURES,
  CONNECT_OUTCOMES,
  CONNECT_SCENARIOS,
  CONNECT_STEPS,
} from "@/content/facts"
import { CheckCircle, GearSix } from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"
import { SectionPill } from "@/components/assessment"

const DEMAND_ICONS = {
  buyers: ASSETS.connectIconBuyers,
  gov: ASSETS.connectIconGov,
  academic: ASSETS.connectIconAcademic,
  industry: ASSETS.connectIconIndustry,
} as const

const CAPABILITY_ICONS = {
  msme: ASSETS.connectIconMsme,
  supplier: ASSETS.connectIconSupplier,
  tech: ASSETS.connectIconTech,
  rd: ASSETS.connectIconRd,
  other: ASSETS.connectIconOther,
} as const

const STEP_ICONS = {
  verified: ASSETS.connectIconVerified,
  publish: ASSETS.connectIconPublish,
  match: ASSETS.connectIconMatch,
  identify: ASSETS.connectIconIdentify,
  notify: ASSETS.connectIconNotify,
  collab: ASSETS.connectIconCollab,
} as const

const SCENARIO_ICONS = {
  oem: ASSETS.connectIconOem,
  buyer: ASSETS.connectIconBuyer,
  problem: ASSETS.connectIconProblem,
  collab: ASSETS.connectIconCollabRd,
} as const

const OUTCOME_ICONS = {
  link: ASSETS.connectIconLink,
  growth: ASSETS.connectIconGrowth,
  gear: ASSETS.connectIconGear,
  academia: ASSETS.connectIconAcademia,
  handshake: ASSETS.connectIconHandshake,
  release: ASSETS.connectIconRelease,
} as const

const STEP_TONES = {
  navy: "bg-[#1d5fa8]",
  purple: "bg-[#6a3aa3]",
  orange: "bg-[#e07a1f]",
  green: "bg-[#2f8a3c]",
} as const

function Mark({ src, className }: { src: string; className?: string }) {
  return <img src={asset(src, 4)} alt="" className={cn("object-contain", className)} />
}

function Lines({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split("\n").map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </span>
  )
}

export function ConnectSideArrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg aria-hidden viewBox="0 0 28 22" className="h-[22px] w-7">
      {dir === "right" ? (
        <path d="M1 7.2h14.2V2.4L27 11 15.2 19.6V14.8H1Z" fill="#2b86d4" />
      ) : (
        <path d="M27 7.2H12.8V2.4L1 11l11.8 8.6V14.8H27Z" fill="#2b86d4" />
      )}
    </svg>
  )
}

export function ConnectCurveArrow({ side }: { side: "left" | "right" }) {
  return (
    <svg aria-hidden viewBox="0 0 120 46" className="h-[42px] w-[118px]">
      {side === "left" ? (
        <path
          d="M8 4c8 22 28 34 62 34h28"
          fill="none"
          stroke="#8d5cc4"
          strokeWidth="7"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M112 4c-8 22-28 34-62 34H22"
          fill="none"
          stroke="#8d5cc4"
          strokeWidth="7"
          strokeLinecap="round"
        />
      )}
      {side === "left" ? (
        <path d="M92 28.5 112 38 92 47.5Z" fill="#8d5cc4" />
      ) : (
        <path d="M28 28.5 8 38 28 47.5Z" fill="#8d5cc4" />
      )}
    </svg>
  )
}

export function ConnectDemandPanel() {
  return (
    <section className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-[22px] bg-[#eef6ff] px-2.5 pt-7 pb-2 ring-1 ring-[#c9ddf4]">
      <SectionPill tone="navy" className="absolute -top-3 left-1/2 -translate-x-1/2 flex-col gap-0 px-5 py-1 text-center leading-none">
        <span>{CONNECT.demand}</span>
        <span className="text-[13px] font-semibold text-white/90">{CONNECT.demandSub}</span>
      </SectionPill>
      <div className="flex min-h-0 flex-1 items-stretch gap-2">
        <div className="flex w-[156px] shrink-0 items-end justify-center pb-0.5">
          <Mark src={ASSETS.connectFactoryDemand} className="max-h-full max-w-full" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
          {CONNECT_DEMAND.map((item) => (
            <div
              key={item.id}
              className="flex min-h-[42px] items-center gap-2 rounded-[12px] bg-white px-2 py-1 shadow-[0_1px_0_rgba(20,58,114,0.04)] ring-1 ring-[#d5e4f4]"
            >
              <Mark src={DEMAND_ICONS[item.icon]} className="size-8 shrink-0" />
              <Lines text={item.label} className="text-[13px] leading-[1.12] font-bold text-[#143a72]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ConnectCapabilityPanel() {
  return (
    <section className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-[22px] bg-[#f1faf3] px-2.5 pt-7 pb-2 ring-1 ring-[#cfe6d4]">
      <SectionPill tone="green" className="absolute -top-3 left-1/2 -translate-x-1/2 flex-col gap-0 px-5 py-1 text-center leading-none">
        <span>{CONNECT.capabilities}</span>
        <span className="text-[13px] font-semibold text-white/90">{CONNECT.capabilitiesSub}</span>
      </SectionPill>
      <div className="flex min-h-0 flex-1 items-stretch gap-2">
        <div className="flex w-[132px] shrink-0 items-end justify-center pb-0.5">
          <Mark src={ASSETS.connectFactoryCapability} className="max-h-full max-w-full" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
          {CONNECT_CAPABILITIES.map((item) => (
            <div
              key={item.id}
              className="flex min-h-[36px] items-center gap-2 rounded-[12px] bg-white px-2 py-0.5 ring-1 ring-[#d5ead9]"
            >
              <Mark src={CAPABILITY_ICONS[item.icon]} className="size-7 shrink-0" />
              <Lines text={item.label} className="text-[13px] leading-[1.1] font-bold text-[#1d4d32]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ConnectMatchBar() {
  return (
    <div className="relative flex shrink-0 flex-col items-center px-8 pt-1">
      <div className="pointer-events-none absolute top-[-18px] left-[18%] ">
        <ConnectCurveArrow side="left" />
      </div>
      <div className="pointer-events-none absolute top-[-18px] right-[18%]">
        <ConnectCurveArrow side="right" />
      </div>
      <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#6a3aa3] px-4 py-1 text-white">
        <GearSix weight="fill" className="size-4" />
        <span className="text-[14px] font-extrabold">{CONNECT.match}</span>
      </div>
      <p className="relative z-10 mt-0.5 max-w-[980px] text-center text-[13px] leading-tight font-medium text-[#3d5674]">
        {CONNECT.matchBody}
      </p>
    </div>
  )
}

export function ConnectHowRow() {
  return (
    <div className="flex shrink-0 items-stretch gap-1.5 px-1 pt-1">
      <div className="flex w-[112px] shrink-0 items-center justify-center rounded-[14px] bg-[#143a72] px-2 py-2 text-center text-white">
        <div>
          <p className="text-[14px] leading-tight font-extrabold">{CONNECT.how}</p>
          <p className="text-[13px] leading-tight font-semibold text-white/90">{CONNECT.howSub}</p>
        </div>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-6 gap-1">
        {CONNECT_STEPS.map((step, index) => (
          <article
            key={step.id}
            className="relative flex min-h-[128px] flex-col rounded-[12px] bg-white px-1.5 pt-1.5 pb-1 ring-1 ring-[#d7e3f0]"
          >
            <div className="flex items-start gap-1">
              <span
                className={cn(
                  "mt-0.5 flex size-[20px] shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold text-white",
                  STEP_TONES[step.tone],
                )}
              >
                {step.n}
              </span>
              <Mark src={STEP_ICONS[step.icon]} className="size-6 shrink-0" />
              <Lines text={step.title} className="text-[13px] leading-[1.05] font-extrabold text-[#143a72]" />
            </div>
            {"bullets" in step && step.bullets ? (
              <ul className="mt-1 flex flex-col gap-0.5">
                {step.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-1 text-[13px] leading-[1.08] font-medium text-[#2a4464]">
                    <span className="mt-[5px] size-1.5 shrink-0 rounded-[1px] bg-[#6a3aa3]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-[13px] leading-[1.12] font-medium text-[#2a4464]">{step.body}</p>
            )}
            {index < CONNECT_STEPS.length - 1 ? (
              <span className="absolute top-1/2 -right-[7px] z-10 -translate-y-1/2">
                <svg aria-hidden viewBox="0 0 10 12" className="h-3 w-2.5">
                  <path d="M1 1.2 9 6 1 10.8Z" fill="#2b86d4" />
                </svg>
              </span>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  )
}

export function ConnectLowerRow() {
  return (
    <div className="flex shrink-0 items-stretch gap-2 px-1 pt-1.5">
      <section className="flex min-w-0 flex-[1.15] items-center gap-2 rounded-[14px] bg-[#f7fbff] px-2 py-1.5 ring-1 ring-[#d5e3f2]">
        <div className="flex h-full w-[108px] shrink-0 items-center justify-center rounded-[12px] bg-[#143a72] px-2 text-center text-[13px] leading-tight font-extrabold text-white">
          {CONNECT.scenarios}
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-4 gap-1.5">
          {CONNECT_SCENARIOS.map((item) => (
            <div key={item.id} className="flex items-center gap-1 rounded-[10px] bg-white px-1 py-1 ring-1 ring-[#d7e4f2]">
              <Mark src={SCENARIO_ICONS[item.icon]} className="size-7 shrink-0" />
              <Lines text={item.label} className="text-[13px] leading-[1.08] font-bold text-[#1d3354]" />
            </div>
          ))}
        </div>
      </section>
      <section className="flex min-w-0 flex-1 items-stretch gap-2 rounded-[14px] bg-[#f7fbff] px-2 py-1.5 ring-1 ring-[#d5e3f2]">
        <div className="flex w-[118px] shrink-0 items-center justify-center rounded-[12px] bg-[#143a72] px-2 text-center text-[13px] leading-tight font-extrabold text-white">
          {CONNECT.features}
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-2 gap-x-2 gap-y-0.5">
          {CONNECT_FEATURES.map((item) => (
            <div key={item} className="flex items-start gap-1">
              <CheckCircle weight="fill" className="mt-[1px] size-3.5 shrink-0 text-[#2f8a3c]" />
              <p className="text-[13px] leading-[1.12] font-semibold text-[#1d3354]">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export function ConnectOutcomeBar({ show }: { show: boolean }) {
  return (
    <div className={cn("px-1 pt-1.5 pb-2", show ? "opacity-100" : "opacity-0")}>
      <div className="flex h-[58px] items-stretch overflow-hidden rounded-[16px] bg-[#f7fbff] ring-[1.5px] ring-[#d5e3f2]">
        <div className="flex w-[148px] shrink-0 items-center gap-2 bg-[#2f7a3a] px-3 text-white">
          <span className="flex size-7 items-center justify-center rounded-full bg-white/15">
            <CheckCircle weight="fill" className="size-5" />
          </span>
          <p className="text-[14px] leading-tight font-extrabold">{CONNECT.outcome}</p>
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-6 items-center">
          {CONNECT_OUTCOMES.map((item) => (
            <div
              key={item.id}
              className={cn(
                "mx-0.5 flex h-[46px] items-center gap-1 px-1",
                item.id === "release" ? "rounded-[12px] bg-[#f3eefe]" : "border-l border-[#e1ebf4]",
              )}
            >
              <Mark src={OUTCOME_ICONS[item.icon]} className="size-7 shrink-0" />
              <Lines text={item.text} className="text-[13px] leading-[1.08] font-semibold text-[#1d3354]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
