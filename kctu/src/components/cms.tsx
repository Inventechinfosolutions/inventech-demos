import { motion } from "motion/react"
import {
  ArrowsClockwise,
  CalendarBlank,
  ChartBar,
  Devices,
  Factory,
  FilePdf,
  FileText,
  Gavel,
  Gear,
  Handshake,
  ImageSquare,
  Laptop,
  ListChecks,
  MagnifyingGlass,
  Megaphone,
  NotePencil,
  Plant,
  ShieldCheck,
  Stack,
  Tag,
  Translate,
  Trophy,
  UserGear,
  UsersThree,
  Video,
} from "@/lib/icons"
import { CMS, CMS_ROLES } from "@/content/facts"
import { cn } from "@/lib/utils"
import { ease } from "@/components/ecosystem"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export const CONTENT_TYPE_ICONS = {
  schemes: FileText,
  news: Megaphone,
  orders: Gavel,
  events: CalendarBlank,
  images: ImageSquare,
  videos: Video,
  docs: FilePdf,
} as const

export const MICROSITE_ICONS = {
  workshops: Plant,
  investment: Factory,
  awards: Trophy,
  industry: Handshake,
  campaigns: CalendarBlank,
} as const

export const CAPABILITY_ICONS = {
  language: Translate,
  versioning: Stack,
  scheduling: CalendarBlank,
  media: ImageSquare,
  analytics: ChartBar,
  responsive: Devices,
} as const

export const LIFECYCLE_ICONS = {
  create: NotePencil,
  organize: Tag,
  review: ListChecks,
  publish: CalendarBlank,
  maintain: ArrowsClockwise,
} as const

export const ROLE_ICONS = {
  creator: Gear,
  reviewer: MagnifyingGlass,
  approver: ShieldCheck,
  publisher: Laptop,
  admin: UserGear,
} as const

const TYPE_TONE = {
  green: "text-[#2f7a3a]",
  amber: "text-[#e08a12]",
  blue: "text-[#1f5f9a]",
  violet: "text-[#6a4aa0]",
  red: "text-[#c0392b]",
} as const

export function ContentTypeItem({
  id,
  label,
  tone,
  show,
  delay = 0,
}: {
  id: keyof typeof CONTENT_TYPE_ICONS
  label: string
  tone: keyof typeof TYPE_TONE
  show: boolean
  delay?: number
}) {
  const Icon = CONTENT_TYPE_ICONS[id]
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : -10 }}
      transition={{ duration: capture ? 0 : 0.32, delay: show && !capture ? delay : 0, ease }}
      className="flex items-center gap-2.5 border-b border-[#e4eef6] px-2 py-1.5 last:border-b-0"
    >
      <Icon weight="duotone" className={cn("size-6 shrink-0", TYPE_TONE[tone])} />
      <p className="text-[13px] leading-tight font-semibold text-[#1d3354]">{label}</p>
    </motion.div>
  )
}

export function MicrositeItem({
  id,
  label,
  show,
  delay = 0,
}: {
  id: keyof typeof MICROSITE_ICONS
  label: string
  show: boolean
  delay?: number
}) {
  const Icon = MICROSITE_ICONS[id]
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : 10 }}
      transition={{ duration: capture ? 0 : 0.32, delay: show && !capture ? delay : 0, ease }}
      className="flex items-center gap-2.5 border-b border-[#eadff5] px-2 py-1.5 last:border-b-0"
    >
      <Icon weight="duotone" className="size-6 shrink-0 text-[#6a4aa0]" />
      <p className="text-[13px] leading-tight font-semibold text-[#1d3354]">{label}</p>
    </motion.div>
  )
}

export function CapabilityItem({
  id,
  title,
  body,
  show,
  delay = 0,
}: {
  id: keyof typeof CAPABILITY_ICONS
  title: string
  body: string
  show: boolean
  delay?: number
}) {
  const Icon = CAPABILITY_ICONS[id]
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 8 }}
      transition={{ duration: capture ? 0 : 0.32, delay: show && !capture ? delay : 0, ease }}
      className="flex items-start gap-2.5 px-1 py-1.5"
    >
      <Icon weight="duotone" className="mt-0.5 size-7 shrink-0 text-[#1f5f9a]" />
      <div>
        <p className="text-[14px] leading-tight font-extrabold text-[#143a72]">{title}</p>
        <p className="mt-0.5 text-[13px] leading-tight font-medium text-[#4a6078]">{body}</p>
      </div>
    </motion.div>
  )
}

export function LifecycleStep({
  id,
  n,
  title,
  body,
  tone,
  show,
  delay = 0,
}: {
  id: keyof typeof LIFECYCLE_ICONS
  n: number
  title: string
  body: string
  tone: "blue" | "violet" | "amber" | "green"
  show: boolean
  delay?: number
}) {
  const Icon = LIFECYCLE_ICONS[id]
  const palette = {
    blue: { card: "bg-[#f3f8fd] ring-[#c5d8ee]", icon: "text-[#1f5f9a]", badge: "bg-[#1f5f9a]" },
    violet: { card: "bg-[#f7f2fc] ring-[#d5c4ea]", icon: "text-[#6a4aa0]", badge: "bg-[#5b2d8e]" },
    amber: { card: "bg-[#fff8ee] ring-[#f0d2a4]", icon: "text-[#e08a12]", badge: "bg-[#e08a12]" },
    green: { card: "bg-[#f3faf3] ring-[#b9d8b6]", icon: "text-[#2f7a3a]", badge: "bg-[#2f7a3a]" },
  }[tone]

  return (
    <motion.article
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.36, delay: show && !capture ? delay : 0, ease }}
      className={cn("relative flex h-full min-w-0 flex-1 flex-col items-center rounded-2xl px-2 pt-5 pb-2 text-center ring-[1.5px]", palette.card)}
    >
      <span className={cn("absolute top-0 left-1/2 inline-flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[13px] font-extrabold text-white", palette.badge)}>
        {n}
      </span>
      <Icon weight="duotone" className={cn("size-7", palette.icon)} />
      <h3 className="mt-1 text-[14px] leading-tight font-extrabold text-[#143a72]">{title}</h3>
      <p className="mt-1 text-[13px] leading-tight font-medium text-[#4a6078]">{body}</p>
    </motion.article>
  )
}

export function RoleAccessBar({ show }: { show: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.4, ease }}
      className="flex h-[74px] items-center overflow-hidden rounded-full bg-white ring-1 ring-[#d5e3f0]"
    >
      <div className="flex h-full w-[176px] shrink-0 items-center gap-2 bg-[#143a72] px-4 text-white">
        <UsersThree weight="fill" className="size-7" />
        <p className="text-[15px] leading-tight font-extrabold">{CMS.roles}</p>
      </div>
      <div className="grid flex-1 grid-cols-5 items-center px-2">
        {CMS_ROLES.map((role) => {
          const Icon = ROLE_ICONS[role.id]
          const color =
            role.id === "creator"
              ? "text-[#e08a12]"
              : role.id === "reviewer"
                ? "text-[#6a4aa0]"
                : role.id === "approver"
                  ? "text-[#2f7a3a]"
                  : role.id === "publisher"
                    ? "text-[#1f5f9a]"
                    : "text-[#c0392b]"
          return (
            <div key={role.id} className="flex items-center gap-1.5 border-l border-[#e4eef6] px-1.5 first:border-l-0">
              <Icon weight="duotone" className={cn("size-7 shrink-0", color)} />
              <div>
                <p className="text-[13px] leading-tight font-extrabold text-[#143a72]">{role.title}</p>
                <p className="text-[13px] leading-tight font-medium text-[#4a6078]">{role.body}</p>
              </div>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
