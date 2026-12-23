import type { ReactNode } from "react"
import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import {
  Bank,
  Buildings,
  ChartLineUp,
  Factory,
  Handshake,
  Laptop,
  MapPin,
  Stack,
  Target,
  UsersThree,
} from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

export const ease = [0.22, 1, 0.36, 1] as const
const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

const TONE = {
  gold: {
    pill: "bg-[#fff8ea] ring-[#e0c27a] text-[#1d3d6b]",
    icon: "bg-[#fff3d6] text-[#c98412]",
  },
  blue: {
    pill: "bg-[#eef5fc] ring-[#b7cce4] text-[#1d3d6b]",
    icon: "bg-[#dceaf8] text-[#1f5f9a]",
  },
  green: {
    pill: "bg-[#eef7ee] ring-[#b7d4b4] text-[#1d3d6b]",
    icon: "bg-[#dcefdc] text-[#2f7a3a]",
  },
  violet: {
    pill: "bg-[#f4eefb] ring-[#cfc0e4] text-[#1d3d6b]",
    icon: "bg-[#e7dcf6] text-[#6a4aa0]",
  },
  amber: {
    pill: "bg-[#fff4e8] ring-[#e4c39a] text-[#1d3d6b]",
    icon: "bg-[#f8e4cc] text-[#c46a16]",
  },
  rose: {
    pill: "bg-white ring-[#e4c9c4] text-[#1d3d6b]",
    icon: "bg-[#f8e4e0] text-[#b4232c]",
  },
} as const

export type PillTone = keyof typeof TONE

const STAKEHOLDER_ICONS = {
  kctu: null,
  depts: Buildings,
  dic: MapPin,
  msme: Factory,
  fi: Bank,
  bdsp: UsersThree,
  partners: Handshake,
} as const

const VISION_ICONS = {
  platform: Laptop,
  schemes: Stack,
  markets: ChartLineUp,
  collab: UsersThree,
  ramp: Target,
} as const

export function StakeholderPill({
  id,
  label,
  sub,
  tone,
  side,
  show,
  delay = 0,
}: {
  id: keyof typeof STAKEHOLDER_ICONS
  label: string
  sub?: string
  tone: PillTone
  side: "left" | "right"
  show: boolean
  delay?: number
}) {
  const Icon = STAKEHOLDER_ICONS[id]
  const palette = TONE[tone]

  return (
    <motion.div
      initial={false}
      animate={{
        opacity: show ? 1 : 0,
        x: show ? 0 : side === "left" ? -28 : 28,
      }}
      transition={{ duration: capture ? 0 : 0.45, delay: show && !capture ? delay : 0, ease }}
      className={cn(
        "relative flex min-h-[72px] w-max max-w-full items-center gap-3 rounded-full px-4 py-2 shadow-[0_10px_24px_rgba(80,50,20,0.08)] ring-1",
        palette.pill,
        side === "left" ? "pr-5" : "pl-4",
      )}
    >
      <span className={cn("inline-flex size-[52px] shrink-0 items-center justify-center rounded-full", palette.icon)}>
        {id === "kctu" ? (
          <img src={asset(ASSETS.kctuLogo)} alt="" className="size-11 object-contain" />
        ) : Icon ? (
          <Icon weight="duotone" className="size-8" />
        ) : null}
      </span>
      <span className="min-w-0">
        <span
          className={cn(
            "block text-[17px] leading-tight font-bold",
            id === "kctu" || id === "msme" || id === "fi" || id === "partners" ? "whitespace-nowrap" : "max-w-[176px]",
          )}
        >
          {label}
        </span>
        {sub ? <span className="mt-0.5 block max-w-[190px] text-[13px] leading-tight font-medium text-[#3d5674]">{sub}</span> : null}
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-[#2b4c7e]",
          side === "left" ? "-right-1.5" : "-left-1.5",
        )}
      />
    </motion.div>
  )
}

export function VisionItem({
  id,
  text,
  tone,
  show,
  delay = 0,
}: {
  id: keyof typeof VISION_ICONS
  text: string
  tone: PillTone
  show: boolean
  delay?: number
}) {
  const Icon = VISION_ICONS[id]
  const palette = TONE[tone]

  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.4, delay: show && !capture ? delay : 0, ease }}
      className="flex min-w-0 items-start gap-2.5 px-2"
    >
      <span className={cn("mt-0.5 inline-flex size-14 shrink-0 items-center justify-center rounded-xl", palette.icon)}>
        <Icon weight="duotone" className="size-9" />
      </span>
      <p className="max-w-[150px] text-[15px] leading-[1.28] font-semibold text-[#1d3354]">{text}</p>
    </motion.div>
  )
}

export function VisionBar({
  show,
  children,
}: {
  show: boolean
  children: ReactNode
}) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 28 }}
      transition={{ duration: capture ? 0 : 0.5, ease }}
      className="absolute right-8 bottom-3 left-8"
    >
      <div className="relative rounded-[30px] bg-white/90 px-5 pt-10 pb-4 shadow-[0_12px_30px_rgba(90,60,20,0.08)] ring-[1.5px] ring-[#d7b56a]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#163a6b] px-10 py-2 text-[17px] font-bold tracking-[0.16em] text-white uppercase">
          Our Vision
        </div>
        <div className="grid grid-cols-5 gap-2">{children}</div>
      </div>
    </motion.div>
  )
}

const LINKS = [
  "M 318 40 C 430 40, 560 34, 710 48",
  "M 318 192 C 430 192, 500 192, 548 192",
  "M 318 344 C 430 344, 530 352, 618 344",
  "M 1034 40 C 940 52, 880 48, 792 52",
  "M 1034 132 C 940 132, 860 138, 796 132",
  "M 1034 238 C 940 238, 850 246, 748 240",
  "M 1034 344 C 930 344, 840 340, 742 336",
] as const

const MAP_DOTS = [
  [710, 48],
  [548, 192],
  [618, 344],
  [792, 52],
  [796, 132],
  [748, 240],
  [742, 336],
] as const

export function EcosystemLinks({ show }: { show: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1376 384"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {LINKS.map((d, index) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="#2b4c7e"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: show ? 1 : 0, opacity: show ? 0.9 : 0 }}
          transition={{ duration: capture ? 0 : 0.65, delay: show && !capture ? 0.12 + index * 0.05 : 0, ease }}
        />
      ))}
      {MAP_DOTS.map(([cx, cy], index) => (
        <motion.circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="4.2"
          fill="#2b4c7e"
          initial={false}
          animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.4 }}
          transition={{ duration: capture ? 0 : 0.3, delay: show && !capture ? 0.45 + index * 0.04 : 0, ease }}
        />
      ))}
    </svg>
  )
}
