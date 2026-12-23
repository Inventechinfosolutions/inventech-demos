import type { ReactNode } from "react"
import { motion } from "motion/react"
import {
  ChartBar,
  ChartLineUp,
  ClipboardText,
  Desktop,
  FileMagnifyingGlass,
  Gear,
  Laptop,
  Lightbulb,
  Link,
  MagnifyingGlass,
  ShareNetwork,
  ShieldCheck,
  Stack,
  Target,
  Translate,
  UsersThree,
} from "@/lib/icons"
import { cn } from "@/lib/utils"
import { ease } from "@/components/ecosystem"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export const STEP_ICONS = {
  study: Desktop,
  consult: UsersThree,
  benchmark: ChartBar,
  gap: ClipboardText,
  recommend: Lightbulb,
} as const

export const FOCUS_ICONS = {
  delivery: Laptop,
  schemes: Stack,
  connectivity: ShareNetwork,
  experience: Translate,
  integrations: Link,
  security: ShieldCheck,
} as const

export const OUTCOME_ICONS = {
  capabilities: Target,
  gaps: FileMagnifyingGlass,
  practices: ChartLineUp,
  recommendations: Gear,
} as const

export function SectionPill({
  children,
  tone = "navy",
  className,
}: {
  children: ReactNode
  tone?: "navy" | "maroon" | "purple" | "green" | "orange"
  className?: string
}) {
  const palette = {
    navy: "bg-[#143a72] text-white",
    maroon: "bg-[#8d1d2c] text-white",
    purple: "bg-[#5b2d8e] text-white",
    green: "bg-[#2f7a3a] text-white",
    orange: "bg-[#d56a12] text-white",
  } as const

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-1.5 text-[15px] font-bold tracking-wide",
        palette[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

export function ProcessStepCard({
  n,
  title,
  body,
  icon,
  tone = "blue",
  show,
  delay = 0,
}: {
  n: number
  title: string
  body: string
  icon: keyof typeof STEP_ICONS
  tone?: "blue" | "green"
  show: boolean
  delay?: number
}) {
  const Icon = STEP_ICONS[icon]
  const green = tone === "green"

  return (
    <motion.article
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 16, scale: show ? 1 : 0.96 }}
      transition={{ duration: capture ? 0 : 0.42, delay: show && !capture ? delay : 0, ease }}
      className={cn(
        "relative flex h-[268px] w-full min-w-0 flex-col items-center justify-center rounded-[22px] px-2.5 pt-8 pb-3 text-center shadow-[0_10px_22px_rgba(20,58,114,0.08)] ring-[1.5px]",
        green
          ? "bg-[linear-gradient(180deg,#f4fbf4_0%,#eef8ee_100%)] ring-[#8fbf8a]"
          : "bg-white ring-[#c5d7ea]",
      )}
    >
      <span
        className={cn(
          "absolute top-0 left-1/2 inline-flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[14px] font-extrabold text-white shadow-[0_6px_12px_rgba(20,58,114,0.18)]",
          green ? "bg-[#2f7a3a]" : "bg-[#1f5f9a]",
        )}
      >
        {n}
      </span>
      <span
        className={cn(
          "relative inline-flex size-[70px] items-center justify-center",
          green ? "text-[#2f7a3a]" : "text-[#1f5f9a]",
        )}
      >
        <Icon weight="duotone" className="size-12" />
        {icon === "study" ? (
          <Gear weight="fill" className="absolute -right-0.5 -bottom-0.5 size-5 text-[#1f5f9a]" />
        ) : null}
        {icon === "benchmark" ? (
          <MagnifyingGlass weight="bold" className="absolute right-0 bottom-0 size-5 text-[#1f5f9a]" />
        ) : null}
      </span>
      <h3 className={cn("mt-2 text-[16px] leading-tight font-extrabold", green ? "text-[#1f5a2a]" : "text-[#143a72]")}>
        {title}
      </h3>
      <p className="mt-2 text-[13px] leading-[1.35] font-medium text-[#3d5674]">{body}</p>
    </motion.article>
  )
}

export function FocusTile({
  id,
  label,
  show,
  delay = 0,
}: {
  id: keyof typeof FOCUS_ICONS
  label: string
  show: boolean
  delay?: number
}) {
  const Icon = FOCUS_ICONS[id]
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }}
      transition={{ duration: capture ? 0 : 0.36, delay: show && !capture ? delay : 0, ease }}
      className="flex h-full min-h-[92px] items-center gap-3.5 px-5"
    >
      <span className="inline-flex size-14 shrink-0 items-center justify-center text-[#1f5f9a]">
        <Icon weight="duotone" className="size-11" />
      </span>
      <p className="text-[15px] leading-tight font-bold text-[#1d3354]">{label}</p>
    </motion.div>
  )
}

export function OutcomeTile({
  id,
  label,
  show,
  delay = 0,
}: {
  id: keyof typeof OUTCOME_ICONS
  label: string
  show: boolean
  delay?: number
}) {
  const Icon = OUTCOME_ICONS[id]
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }}
      transition={{ duration: capture ? 0 : 0.36, delay: show && !capture ? delay : 0, ease }}
      className="flex h-full flex-col items-center justify-center gap-2.5 px-2 text-center"
    >
      <span className="inline-flex size-16 items-center justify-center text-[#5b2d8e]">
        <Icon weight="duotone" className="size-12" />
      </span>
      <p className="text-[14px] leading-[1.3] font-bold text-[#2a2450]">{label}</p>
    </motion.div>
  )
}
