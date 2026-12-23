import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { HUB, HUB_STEPS } from "@/content/facts"
import {
  Bank,
  BookOpen,
  DownloadSimple,
  Factory,
  Folder,
  Gear,
  GraduationCap,
  Link,
  MagnifyingGlass,
  Medal,
  Monitor,
} from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"
import { FlowArrow } from "@/components/graphics"
import { ease } from "@/components/ecosystem"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

const SERVICE_ICONS = {
  bank: Bank,
  book: BookOpen,
  factory: Factory,
  medal: Medal,
  cap: GraduationCap,
  folder: Folder,
} as const

const SERVICE_IMAGES = {
  gov: ASSETS.hubGovBuilding,
  industry: ASSETS.hubIndustry,
  learning: ASSETS.hubLearning,
  clipboard: ASSETS.hubClipboard,
  certs: ASSETS.hubCertMarks,
  download: ASSETS.hubDownloadDoc,
} as const

const TONES = {
  green: {
    card: "bg-[#f4fbf6] ring-[#b7dfc2]",
    badge: "bg-[#1d8a32]",
    bullet: "bg-[#2f9a3c]",
  },
  purple: {
    card: "bg-[#f4f2fb] ring-[#d5cef0]",
    badge: "bg-[#6b3cb5]",
    bullet: "bg-[#6b3cb5]",
  },
  orange: {
    card: "bg-[#fff7ee] ring-[#f0d3b0]",
    badge: "bg-[#e07a1f]",
    bullet: "bg-[#e07a1f]",
  },
  blue: {
    card: "bg-[#eef7fc] ring-[#c5ddf0]",
    badge: "bg-[#1f6fbf]",
    bullet: "bg-[#1f6fbf]",
  },
  pink: {
    card: "bg-[#fff5f8] ring-[#f0c9d6]",
    badge: "bg-[#c43b78]",
    bullet: "bg-[#c43b78]",
  },
  mint: {
    card: "bg-[#f3fbf4] ring-[#b9e0bc]",
    badge: "bg-[#2f9a3c]",
    bullet: "bg-[#2f9a3c]",
  },
} as const

const STEP_ICONS = {
  search: MagnifyingGlass,
  view: Monitor,
  download: DownloadSimple,
  contact: Link,
} as const

export function HubServiceCard({
  n,
  title,
  tone,
  icon,
  image,
  bullets,
  show,
  delay = 0,
  from = "left",
}: {
  n: number
  title: string
  tone: keyof typeof TONES
  icon: keyof typeof SERVICE_ICONS
  image: keyof typeof SERVICE_IMAGES
  bullets: readonly string[]
  show: boolean
  delay?: number
  from?: "left" | "right"
}) {
  const palette = TONES[tone]
  const Icon = SERVICE_ICONS[icon]
  return (
    <motion.article
      className={cn("relative flex min-h-0 flex-1 flex-col rounded-[22px] px-3 pt-7 pb-2 ring-[1.5px]", palette.card)}
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : from === "left" ? -18 : 18 }}
      transition={{ duration: capture ? 0 : 0.38, delay: show && !capture ? delay : 0, ease }}
    >
      <div
        className={cn(
          "absolute top-0 left-3.5 flex size-[58px] -translate-y-1/2 items-center justify-center rounded-full text-white shadow-[0_6px_14px_rgba(16,40,70,0.16)]",
          palette.badge,
        )}
      >
        <Icon weight="fill" className="size-8" />
      </div>
      <h2 className="pl-[64px] text-[18px] leading-tight font-extrabold text-[#143a72]">
        {n}. {title}
      </h2>
      <div className="mt-1.5 flex min-h-0 flex-1 items-center gap-2">
        <img
          src={asset(SERVICE_IMAGES[image], 2)}
          alt=""
          className={cn(
            "h-[86px] w-auto max-w-[128px] shrink-0 object-contain",
            image === "certs" ? "h-[68px] max-w-[112px]" : "",
            image === "learning" || image === "clipboard" || image === "download" ? "h-[78px]" : "",
          )}
        />
        <ul className="min-w-0 flex-1 space-y-[3px]">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-1.5 text-[13.5px] leading-[1.28] font-semibold text-[#24364c]">
              <span className={cn("mt-[5px] size-[8px] shrink-0 rounded-[1px]", palette.bullet)} />
              <span className="whitespace-pre-line">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}

export function HowItWorksBar({ show }: { show: boolean }) {
  return (
    <motion.div
      className="flex h-[78px] items-stretch overflow-hidden rounded-[20px] bg-[#f7fbff] ring-[1.5px] ring-[#d5e3f2]"
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.36, ease }}
    >
      <div className="flex w-[176px] shrink-0 items-center gap-2 rounded-r-[22px] bg-[#143a72] px-3 text-white">
        <Gear weight="fill" className="size-8 shrink-0 text-white" />
        <p className="text-[15px] leading-tight font-extrabold">
          {HUB.how}
          <span className="block text-[13px] font-semibold text-white/90">{HUB.howSub}</span>
        </p>
      </div>
      <div className="flex min-w-0 flex-1 items-center px-2">
        {HUB_STEPS.map((step, index) => {
          const Icon = STEP_ICONS[step.icon]
          return (
            <div key={step.id} className="contents">
              <div className="flex min-w-0 flex-1 items-center gap-2 px-1.5">
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-full text-white",
                    step.tone === "green" ? "bg-[#1f8a4c]" : "bg-[#1f6fbf]",
                  )}
                >
                  <Icon weight="bold" className="size-5" />
                </span>
                <p className="min-w-0 text-[14px] leading-[1.2] font-extrabold text-[#143a72]">
                  {step.title}
                  <span className="mt-0.5 block text-[13px] leading-tight font-semibold text-[#3d5674]">{step.body}</span>
                </p>
              </div>
              {index < HUB_STEPS.length - 1 ? <FlowArrow className="shrink-0 text-[#1f5f9a]" /> : null}
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
