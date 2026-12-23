import type { ReactNode } from "react"
import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import {
  ArrowDown,
  ArrowUp,
  Bank,
  Binoculars,
  Desktop,
  Factory,
  GearSix,
  Handshake,
  Laptop,
  Recycle,
  ShieldCheck,
  Truck,
  UserGear,
  UsersThree,
} from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"
import { ease } from "@/components/ecosystem"
import { KaEmblem, KctuMark } from "@/components/graphics"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export const ROLE_ICONS = {
  site: Desktop,
  viewer: Binoculars,
} as const

export const STAKEHOLDER_ICONS = {
  msme: Factory,
  ia: GearSix,
  bdsp: Handshake,
  bank: Bank,
  anchor: Truck,
  recycler: Recycle,
  association: UsersThree,
} as const

export const HIGHLIGHT_ICONS = {
  nodal: UsersThree,
  platform: Laptop,
  levels: UsersThree,
  security: ShieldCheck,
  partners: Handshake,
  delivery: GearSix,
} as const

const AVATARS = {
  dept: ASSETS.avatarDeptAdmin,
  regional: ASSETS.avatarRegionalAdmin,
  dic: ASSETS.avatarDicAdmin,
} as const

export function GovChainCard({
  title,
  subtitle,
  tone,
  mark,
  show,
  delay = 0,
}: {
  title: string
  subtitle: string
  tone: "blue" | "gold"
  mark: "emblem" | "kctu"
  show: boolean
  delay?: number
}) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.4, delay: show && !capture ? delay : 0, ease }}
      className={cn(
        "flex w-full max-w-[520px] items-center gap-3 rounded-2xl px-4 py-2.5 shadow-[0_8px_18px_rgba(20,58,114,0.08)] ring-[1.5px]",
        tone === "blue" ? "bg-[#eef6fd] ring-[#b7d0ea]" : "bg-[#fff6e8] ring-[#e4c48a]",
      )}
    >
      {mark === "emblem" ? <KaEmblem className="h-12" /> : <KctuMark className="h-12 w-12" />}
      <div className="min-w-0">
        <p className={cn("text-[17px] leading-tight font-extrabold", tone === "blue" ? "text-[#143a72]" : "text-[#8d1d2c]")}>
          {title}
        </p>
        <p className="text-[13px] leading-tight font-medium text-[#3d5674]">{subtitle}</p>
      </div>
    </motion.div>
  )
}

export function DownLink({ show, delay = 0 }: { show: boolean; delay?: number }) {
  return (
    <motion.span
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : -6 }}
      transition={{ duration: capture ? 0 : 0.3, delay: show && !capture ? delay : 0, ease }}
      className="inline-flex text-[#1f5f9a]"
    >
      <ArrowDown weight="bold" className="size-5" />
    </motion.span>
  )
}

export function UpLink({ show, delay = 0 }: { show: boolean; delay?: number }) {
  return (
    <motion.span
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 6 }}
      transition={{ duration: capture ? 0 : 0.3, delay: show && !capture ? delay : 0, ease }}
      className="inline-flex text-[#1f5f9a]"
    >
      <ArrowUp weight="bold" className="size-5" />
    </motion.span>
  )
}

export function SideLink({
  show,
  delay = 0,
}: {
  show: boolean
  delay?: number
}) {
  return (
    <motion.span
      aria-hidden
      initial={false}
      animate={{ opacity: show ? 1 : 0, scaleX: show ? 1 : 0.4 }}
      transition={{ duration: capture ? 0 : 0.4, delay: show && !capture ? delay : 0, ease }}
      className="inline-flex text-[#1f5f9a]"
    >
      <svg viewBox="0 0 64 28" className="h-8 w-12" aria-hidden>
        <path
          d="M10 14h44M10 14l8-7M10 14l8 7M54 14l-8-7M54 14l-8 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.span>
  )
}

export function EcosystemPanel({
  title,
  subtitle,
  tone,
  icon,
  show,
  delay = 0,
  children,
}: {
  title: string
  subtitle?: string
  tone: "purple" | "green"
  icon: ReactNode
  show: boolean
  delay?: number
  children: ReactNode
}) {
  return (
    <motion.section
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : tone === "purple" ? -24 : 24 }}
      transition={{ duration: capture ? 0 : 0.48, delay: show && !capture ? delay : 0, ease }}
      className={cn(
        "flex h-full min-h-0 flex-col overflow-hidden rounded-[24px] shadow-[0_10px_22px_rgba(20,58,114,0.08)] ring-[1.5px]",
        tone === "purple" ? "bg-[#f7f2fc] ring-[#d2c0e6]" : "bg-[#f3faf3] ring-[#b7d7b4]",
      )}
    >
      <div
        className={cn(
          "flex flex-col items-center justify-center px-4 py-2 text-white",
          tone === "purple" ? "bg-[#5b2d8e]" : "bg-[#2f7a3a]",
        )}
      >
        <div className="flex items-center gap-2 text-[15px] font-extrabold">
          {icon}
          {title}
        </div>
        {subtitle ? <p className="text-[12px] font-semibold text-white/90">{subtitle}</p> : null}
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-evenly px-3.5 py-2">{children}</div>
    </motion.section>
  )
}

export function RoleItem({
  id,
  title,
  body,
  show,
  delay = 0,
}: {
  id: "dept" | "regional" | "dic" | "site" | "viewer"
  title: string
  body: string
  show: boolean
  delay?: number
}) {
  const Icon = id === "site" || id === "viewer" ? ROLE_ICONS[id] : null
  const avatar = id === "dept" || id === "regional" || id === "dic" ? AVATARS[id] : null

  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : -12 }}
      transition={{ duration: capture ? 0 : 0.34, delay: show && !capture ? delay : 0, ease }}
      className="flex items-center gap-2.5"
    >
      <span className="inline-flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-[#e0d4ee]">
        {avatar ? (
          <img src={asset(avatar)} alt="" className="h-full w-full object-cover object-top" />
        ) : Icon ? (
          <Icon weight="duotone" className="size-7 text-[#1f5f9a]" />
        ) : null}
      </span>
      <div className="min-w-0">
        <p className="text-[15px] leading-tight font-extrabold text-[#143a72]">{title}</p>
        <p className="text-[13px] leading-tight font-medium text-[#4a6078]">{body}</p>
      </div>
    </motion.div>
  )
}

export function StakeholderItem({
  id,
  title,
  body,
  show,
  delay = 0,
}: {
  id: keyof typeof STAKEHOLDER_ICONS
  title: string
  body: string
  show: boolean
  delay?: number
}) {
  const Icon = STAKEHOLDER_ICONS[id]
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.34, delay: show && !capture ? delay : 0, ease }}
      className="flex items-start gap-2.5"
    >
      <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center text-[#1f5f9a]">
        <Icon weight="duotone" className="size-7" />
      </span>
      <div className="min-w-0">
        <p className="text-[14px] leading-tight font-extrabold text-[#143a72]">{title}</p>
        <p className="text-[13px] leading-tight font-medium text-[#4a6078]">{body}</p>
      </div>
    </motion.div>
  )
}

export function OmAgencyCard({
  title,
  body,
  show,
  delay = 0,
}: {
  title: string
  body: string
  show: boolean
  delay?: number
}) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }}
      transition={{ duration: capture ? 0 : 0.4, delay: show && !capture ? delay : 0, ease }}
      className="flex w-full max-w-[520px] items-center gap-3 rounded-2xl bg-[#f6f0fb] px-4 py-2.5 ring-[1.5px] ring-[#d2c0e6]"
    >
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#5b2d8e] ring-1 ring-[#d2c0e6]">
        <UserGear weight="duotone" className="size-6" />
      </span>
      <div className="min-w-0">
        <p className="text-[15px] leading-tight font-extrabold text-[#143a72]">{title}</p>
        <p className="text-[13px] leading-tight font-medium text-[#4a6078]">{body}</p>
      </div>
    </motion.div>
  )
}

const HIGHLIGHT_TONE = {
  nodal: "text-[#c46a16]",
  platform: "text-[#c46a16]",
  levels: "text-[#c46a16]",
  security: "text-[#2f7a3a]",
  partners: "text-[#c46a16]",
  delivery: "text-[#5b2d8e]",
} as const

export function HighlightItem({
  id,
  text,
  show,
  delay = 0,
}: {
  id: keyof typeof HIGHLIGHT_ICONS
  text: string
  show: boolean
  delay?: number
}) {
  const Icon = HIGHLIGHT_ICONS[id]
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 8 }}
      transition={{ duration: capture ? 0 : 0.32, delay: show && !capture ? delay : 0, ease }}
      className="flex min-w-0 items-center gap-2 px-1.5"
    >
      <Icon weight="duotone" className={cn("size-8 shrink-0", HIGHLIGHT_TONE[id])} />
      <p className="text-[13px] leading-[1.25] font-semibold text-[#1d3354]">{text}</p>
    </motion.div>
  )
}

export function HighlightsBar({
  show,
  children,
}: {
  show: boolean
  children: ReactNode
}) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 16 }}
      transition={{ duration: capture ? 0 : 0.42, ease }}
      className="flex items-stretch overflow-hidden rounded-2xl bg-white shadow-[0_8px_18px_rgba(20,58,114,0.08)] ring-1 ring-[#d5dee8]"
    >
      <div className="flex w-[168px] shrink-0 items-center whitespace-nowrap bg-[#143a72] px-4 text-[15px] font-extrabold text-white [clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%)]">
        Key Highlights
      </div>
      <div className="grid flex-1 grid-cols-6 items-center divide-x divide-[#d5dee8] py-2 pr-2">{children}</div>
    </motion.div>
  )
}
