import { motion } from "motion/react"
import {
  Bank,
  Bell,
  Browser,
  Buildings,
  ClipboardText,
  ChartLineUp,
  CheckCircle,
  GearSix,
  Globe,
  GraduationCap,
  Handshake,
  Lightbulb,
  Lightning,
  MagnifyingGlass,
  MapPin,
  Megaphone,
  Robot,
  Scales,
} from "@/lib/icons"
import { BENEFIT_VALUES } from "@/content/facts"
import { cn } from "@/lib/utils"
import { ease } from "@/components/ecosystem"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export const BENEFIT_ICONS = {
  schemes: Lightning,
  regulations: Scales,
  support: MapPin,
  finance: Bank,
  opportunities: Handshake,
  service: GearSix,
  training: GraduationCap,
  promote: Megaphone,
  ai: Robot,
} as const

export const JOURNEY_ICONS = {
  visit: Globe,
  explore: MagnifyingGlass,
  search: Browser,
  view: ClipboardText,
  action: CheckCircle,
} as const

export const VALUE_ICONS = {
  support: Buildings,
  growth: ChartLineUp,
  partners: Handshake,
  knowledge: Lightbulb,
} as const

const TONE = {
  amber: { card: "bg-[#fff8ee] ring-[#f0d2a4]", icon: "text-[#e08a12]" },
  blue: { card: "bg-[#f3f8fd] ring-[#c5d8ee]", icon: "text-[#1f5f9a]" },
  green: { card: "bg-[#f3faf3] ring-[#b9d8b6]", icon: "text-[#2f7a3a]" },
  violet: { card: "bg-[#f7f2fc] ring-[#d5c4ea]", icon: "text-[#6a4aa0]" },
  teal: { card: "bg-[#f1faf8] ring-[#b7d9d2]", icon: "text-[#1f7a72]" },
} as const

export type BenefitTone = keyof typeof TONE

export function GrowthChart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 168 96" className={className} aria-hidden>
      <rect x="16" y="62" width="24" height="24" rx="3" fill="#2f78c8" />
      <rect x="48" y="50" width="24" height="36" rx="3" fill="#2a6bb8" />
      <rect x="80" y="36" width="24" height="50" rx="3" fill="#245ea8" />
      <rect x="112" y="22" width="24" height="64" rx="3" fill="#1d5196" />
      <path d="M18 52 C56 50, 96 30, 140 12" fill="none" stroke="#2f9a45" strokeWidth="6" strokeLinecap="round" />
      <path d="M128 8 L148 8 L138 26 Z" fill="#2f9a45" />
    </svg>
  )
}

export function EmpowerPanel({
  text,
  show,
}: {
  text: string
  show: boolean
}) {
  const lines = text.split(" ")
  return (
    <motion.aside
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : -20 }}
      transition={{ duration: capture ? 0 : 0.45, ease }}
      className="relative flex h-full w-[228px] shrink-0 flex-col items-center overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#eaf6fd_0%,#f7fbfe_100%)] px-4 pt-6 pb-8 ring-1 ring-[#cfe3f2]"
    >
      <GrowthChart className="h-[108px] w-[168px]" />
      <p className="mt-5 text-center text-[28px] leading-[1.14] font-extrabold text-[#143a72]">
        {lines.slice(0, 1)}
        <br />
        {lines.slice(1, 3).join(" ")}
        <br />
        {lines.slice(3, 5).join(" ")}
        <br />
        {lines.slice(5).join(" ")}
      </p>
      <span className="pointer-events-none absolute right-[-18px] bottom-[-8px] left-[-10px] h-14 bg-[linear-gradient(105deg,#f0c43a_0%,#2a7ec4_70%,#1f6fbf_100%)] [clip-path:ellipse(92%_100%_at_18%_118%)]" />
    </motion.aside>
  )
}

export function BenefitCard({
  id,
  title,
  body,
  tone,
  show,
  delay = 0,
}: {
  id: keyof typeof BENEFIT_ICONS
  title: string
  body: string
  tone: BenefitTone
  show: boolean
  delay?: number
}) {
  const Icon = BENEFIT_ICONS[id]
  const palette = TONE[tone]
  return (
    <motion.article
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.36, delay: show && !capture ? delay : 0, ease }}
      className={cn("flex h-full min-h-0 flex-col items-center justify-center rounded-2xl px-2 py-2 text-center ring-1", palette.card)}
    >
      <Icon weight="duotone" className={cn("size-8", palette.icon)} />
      <h3 className="mt-1 text-[13.5px] leading-tight font-extrabold text-[#143a72]">{title}</h3>
      <p className="mt-1 text-[13px] leading-tight font-medium text-[#4a6078]">{body}</p>
    </motion.article>
  )
}

export function StayInformedBar({
  label,
  body,
  show,
}: {
  label: string
  body: string
  show: boolean
}) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 8 }}
      transition={{ duration: capture ? 0 : 0.35, ease }}
      className="flex items-center justify-center gap-2 rounded-full bg-[#f4faf4] px-4 py-1.5 ring-1 ring-[#c5dfc2]"
    >
      <Bell weight="fill" className="size-4 text-[#e0b03a]" />
      <p className="text-[13px] font-semibold text-[#1d3354]">
        <span className="font-extrabold">{label}</span>
        <span className="mx-1.5 text-[#8aa0b5]">|</span>
        {body}
      </p>
    </motion.div>
  )
}

export function JourneyStep({
  id,
  n,
  title,
  body,
  tone,
  show,
  delay = 0,
}: {
  id: keyof typeof JOURNEY_ICONS
  n: number
  title: string
  body: string
  tone: BenefitTone
  show: boolean
  delay?: number
}) {
  const Icon = JOURNEY_ICONS[id]
  const palette = TONE[tone]
  const badge = {
    blue: "bg-[#1f5f9a]",
    green: "bg-[#2f7a3a]",
    violet: "bg-[#5b2d8e]",
    teal: "bg-[#1f7a72]",
    amber: "bg-[#e08a12]",
  }[tone]

  return (
    <motion.article
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 14 }}
      transition={{ duration: capture ? 0 : 0.38, delay: show && !capture ? delay : 0, ease }}
      className={cn("relative flex h-full min-w-0 flex-1 flex-col items-center rounded-2xl px-2 pt-5 pb-2 text-center ring-[1.5px]", palette.card)}
    >
      <span className={cn("absolute top-0 left-1/2 inline-flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[13px] font-extrabold text-white", badge)}>
        {n}
      </span>
      <Icon weight="duotone" className={cn("size-8", palette.icon)} />
      <h3 className="mt-1.5 text-[14px] leading-tight font-extrabold text-[#143a72]">{title}</h3>
      <p className="mt-1 text-[13px] leading-tight font-medium text-[#4a6078]">{body}</p>
    </motion.article>
  )
}

export function ValuePanel({
  title,
  footer,
  show,
}: {
  title: string
  footer: string
  show: boolean
}) {
  return (
    <motion.section
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 16 }}
      transition={{ duration: capture ? 0 : 0.42, ease }}
      className="relative flex h-full w-[348px] shrink-0 flex-col rounded-[22px] bg-[#f4faf4] px-3 pt-7 pb-3 ring-[1.5px] ring-[#b7d7b4]"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#2f7a3a] px-5 py-1.5 text-[15px] font-bold text-white">
        {title}
      </div>
      <div className="grid flex-1 grid-cols-4 items-center gap-1">
        {BENEFIT_VALUES.map((item) => {
          const Icon = VALUE_ICONS[item.id]
          return (
            <div key={item.id} className="flex flex-col items-center gap-1 text-center">
              <Icon weight="duotone" className="size-8 text-[#1f5f9a]" />
              <p className="text-[13px] leading-tight font-bold text-[#1d3354]">{item.label}</p>
            </div>
          )
        })}
      </div>
      <div className="mt-1 rounded-full bg-[#2f7a3a] px-3 py-1.5 text-center text-[13px] font-bold text-white">{footer}</div>
    </motion.section>
  )
}
