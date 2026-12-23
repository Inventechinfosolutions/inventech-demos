import type { ReactNode } from "react"
import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import {
  PROFILE,
  PROFILE_CAPABILITIES,
  PROFILE_INTEGRATIONS,
  PROFILE_OUTCOMES,
} from "@/content/facts"
import {
  ArrowsClockwise,
  Bell,
  ChartLineUp,
  Check,
  Envelope,
  Handshake,
  IdentificationCard,
  MagnifyingGlass,
  ShareNetwork,
  SlidersHorizontal,
  Star,
  Target,
  ToggleRight,
} from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"
import { ease } from "@/components/ecosystem"
import { SectionPill } from "@/components/assessment"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

const STEP_TONES = {
  blue: {
    card: "bg-[#f4faff] ring-[#c5dcf3]",
    pill: "bg-[#1d5fa8]",
    num: "text-[#1d5fa8] ring-[#1d5fa8]",
  },
  purple: {
    card: "bg-[#f8f4fc] ring-[#ddd0ee]",
    pill: "bg-[#6a3aa3]",
    num: "text-[#6a3aa3] ring-[#6a3aa3]",
  },
  orange: {
    card: "bg-[#fff8f0] ring-[#f0d7b4]",
    pill: "bg-[#e07a1f]",
    num: "text-[#e07a1f] ring-[#e07a1f]",
  },
  green: {
    card: "bg-[#f3faf3] ring-[#c9e4cb]",
    pill: "bg-[#2f8a3c]",
    num: "text-[#2f8a3c] ring-[#2f8a3c]",
  },
} as const

const BADGES = {
  udyam: ASSETS.profileBadgeUdyam,
  gst: ASSETS.profileBadgeGst,
  pan: ASSETS.profileBadgePan,
  cin: ASSETS.profileBadgeCin,
} as const

const EMBLEMS = {
  udyam: ASSETS.profileEmblemUdyam,
  gst: ASSETS.profileEmblemGst,
  pan: ASSETS.profileEmblemPan,
  cin: ASSETS.profileEmblemCin,
} as const

const CAPABILITY_ICONS = {
  bell: Bell,
  sliders: SlidersHorizontal,
  history: ArrowsClockwise,
  search: MagnifyingGlass,
  star: Star,
  toggle: ToggleRight,
} as const

const OUTCOME_ICONS = {
  identity: IdentificationCard,
  visibility: Handshake,
  schemes: ChartLineUp,
  match: ShareNetwork,
  growth: Target,
} as const

export function ProfileChevron({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 26" className={cn("h-8 w-[18px] shrink-0", className)}>
      <path d="M1.5 1.5 14.5 13 1.5 24.5Z" fill="#2b86d4" />
    </svg>
  )
}

export function ProfileCompletenessRing({
  size = 52,
  label = "85%",
}: {
  size?: number
  label?: string
}) {
  const stroke = 6
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <span className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#d7ead8" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#2f9a45"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${c * 0.85} ${c}`}
        />
      </svg>
      <span className="absolute text-[13px] font-extrabold text-[#1d6b32]">{label}</span>
    </span>
  )
}

export function ProfileStepCard({
  n,
  title,
  tone,
  show,
  delay = 0,
  children,
  className,
}: {
  n: number
  title: ReactNode
  tone: keyof typeof STEP_TONES
  show: boolean
  delay?: number
  children: ReactNode
  className?: string
}) {
  const palette = STEP_TONES[tone]
  return (
    <motion.article
      className={cn("relative flex min-h-0 min-w-0 flex-1 flex-col rounded-[18px] px-2.5 pt-3 pb-2.5 ring-[1.5px]", palette.card, className)}
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 14 }}
      transition={{ duration: capture ? 0 : 0.38, delay: show && !capture ? delay : 0, ease }}
    >
      <div className="relative mb-1.5 flex min-h-[40px] items-center">
        <span
          className={cn(
            "absolute top-1/2 left-0 z-10 flex size-7 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[15px] font-extrabold ring-[2.5px]",
            palette.num,
          )}
        >
          {n}
        </span>
        <div className={cn("ml-4 flex min-h-[38px] flex-1 items-center rounded-full py-0.5 pr-2.5 pl-5 text-white", palette.pill)}>
          <p className="text-[14px] leading-[1.12] font-extrabold">{title}</p>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </motion.article>
  )
}

export function ProfileCheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-center gap-1.5 rounded-[8px] bg-white px-1.5 py-[3px] ring-1 ring-[#e4d7f0]">
      <span className="flex size-[16px] shrink-0 items-center justify-center rounded-full bg-[#2f9a45] text-white">
        <Check weight="bold" className="size-2.5" />
      </span>
      <span className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">{children}</span>
    </li>
  )
}

export function ProfileValidationRow({
  mark,
  title,
  note,
}: {
  mark: keyof typeof BADGES | "email"
  title: string
  note: string
}) {
  return (
    <div className="flex items-center gap-1.5 rounded-[10px] bg-white px-1.5 py-0.5 ring-1 ring-[#d5e4f2]">
      {mark === "email" ? (
        <span className="flex h-7 w-[42px] shrink-0 items-center justify-center">
          <Envelope weight="bold" className="size-5 text-[#1f6fbf]" />
        </span>
      ) : (
        <img src={asset(BADGES[mark], 3)} alt="" className="h-7 w-[42px] shrink-0 object-contain" />
      )}
      <p className="min-w-0 flex-1 text-[13px] leading-[1.1] font-extrabold text-[#143a72]">
        {title}
        <span className="block text-[13px] leading-tight font-semibold text-[#3d5674]">{note}</span>
      </p>
      <span className="flex size-[18px] shrink-0 items-center justify-center rounded-[4px] bg-[#2f9a45] text-white">
        <Check weight="bold" className="size-3" />
      </span>
    </div>
  )
}

export function ProfileDecisionCard({
  ok,
  title,
  body,
}: {
  ok: boolean
  title: string
  body: string
}) {
  return (
    <div
      className={cn(
        "relative flex flex-1 flex-col items-center justify-center rounded-[16px] px-2.5 pt-5 pb-2.5 text-center ring-1",
        ok ? "bg-[#e7f6e6] ring-[#b7ddb8]" : "bg-[#fdeeee] ring-[#f0c4c4]",
      )}
    >
      <span
        className={cn(
          "absolute -top-3 flex size-8 items-center justify-center rounded-full text-white shadow-sm",
          ok ? "bg-[#2f9a45]" : "bg-[#d3262e]",
        )}
      >
        {ok ? <Check weight="bold" className="size-4" /> : <span className="text-[18px] leading-none font-extrabold">!</span>}
      </span>
      <p className="text-[16px] leading-tight font-extrabold text-[#143a72]">{title}</p>
      <p className="mt-1 text-[14px] leading-[1.25] font-semibold text-[#2c4460]">{body}</p>
    </div>
  )
}

export function ProfileIntegrationBar({ show }: { show: boolean }) {
  return (
    <motion.section
      className="relative flex min-w-0 flex-[0.86] flex-col rounded-[16px] bg-white px-3 pt-5 pb-2 ring-[1.5px] ring-[#d5e3f2]"
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.36, ease }}
    >
      <SectionPill className="absolute -top-3 left-3 px-3.5 py-1 text-[13px]">{PROFILE.integrations}</SectionPill>
      <div className="flex min-h-0 flex-1 items-center gap-2">
        <img src={asset(ASSETS.profileApiLink, 2)} alt="API integration" className="h-[58px] w-auto shrink-0 object-contain" />
        {PROFILE_INTEGRATIONS.map((item) => (
          <div key={item.id} className="flex min-w-0 flex-1 flex-col items-center border-l border-[#e1ebf4] px-1">
            <img src={asset(EMBLEMS[item.emblem], 2)} alt="" className="h-8 w-auto object-contain" />
            <p className={cn("mt-0.5 text-[13px] leading-none font-extrabold", item.accent ? "text-[#c81d2c]" : "text-[#143a72]")}>
              {item.name}
            </p>
            <p className="text-[13px] leading-tight font-semibold text-[#3d5674]">{item.note}</p>
          </div>
        ))}
      </div>
    </motion.section>
  )
}

export function ProfileCapabilityBar({ show }: { show: boolean }) {
  return (
    <motion.section
      className="relative flex min-w-0 flex-[1.28] flex-col rounded-[16px] bg-white px-1.5 pt-5 pb-1.5 ring-[1.5px] ring-[#d5e3f2]"
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.36, delay: show && !capture ? 0.06 : 0, ease }}
    >
      <SectionPill className="absolute -top-3 left-3 px-3.5 py-1 text-[13px]">{PROFILE.capabilities}</SectionPill>
      <div className="grid min-h-0 flex-1 grid-cols-7 items-center">
        {PROFILE_CAPABILITIES.map((item) => {
          const Icon = item.icon === "ring" ? null : CAPABILITY_ICONS[item.icon]
          const color =
            item.icon === "bell" || item.icon === "star"
              ? "text-[#e0a012]"
              : item.icon === "history" || item.icon === "toggle"
                ? "text-[#2f9a45]"
                : "text-[#1f6fbf]"
          return (
            <div key={item.id} className="flex min-w-0 flex-col items-center px-0.5 text-center">
              {item.icon === "ring" ? (
                <ProfileCompletenessRing size={36} />
              ) : Icon ? (
                <Icon weight="fill" className={cn("size-7", color)} />
              ) : null}
              <p className="mt-0.5 w-full text-[13px] leading-[1.12] font-extrabold whitespace-pre-line text-[#143a72]">
                {item.title}
                {item.note ? <span className="block font-semibold text-[#3d5674]">{item.note}</span> : null}
              </p>
            </div>
          )
        })}
      </div>
    </motion.section>
  )
}

export function ProfileOutcomeBar({ show }: { show: boolean }) {
  return (
    <motion.div
      className="flex h-[62px] items-center overflow-hidden rounded-full bg-[#f7fbff] ring-[1.5px] ring-[#d5e3f2]"
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }}
      transition={{ duration: capture ? 0 : 0.36, ease }}
    >
      <div className="flex h-full w-[228px] shrink-0 items-center gap-2 rounded-r-full bg-[#143a72] px-4 text-white">
        <Target weight="bold" className="size-7 shrink-0" />
        <p className="text-[15px] leading-tight font-extrabold whitespace-nowrap">{PROFILE.outcomes}</p>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-5 items-center px-1">
        {PROFILE_OUTCOMES.map((item) => {
          const Icon = OUTCOME_ICONS[item.icon]
          const color =
            item.icon === "visibility"
              ? "text-[#e0a012]"
              : item.icon === "match" || item.icon === "growth"
                ? "text-[#e07a1f]"
                : "text-[#2f8a3c]"
          return (
            <div key={item.id} className="flex items-center gap-1.5 border-l border-[#e1ebf4] px-2">
              <Icon weight="duotone" className={cn("size-7 shrink-0", color)} />
              <p className="text-[13px] leading-[1.15] font-extrabold text-[#1d3354]">{item.label}</p>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
