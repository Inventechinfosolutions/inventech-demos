import type { ReactNode } from "react"
import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { SCHEMES, SCHEME_EXAMPLES, SCHEME_HIGHLIGHTS, SCHEME_NOTES } from "@/content/facts"
import {
  Bell,
  Check,
  CheckCircle,
  ClipboardText,
  GearSix,
  Info,
  Link,
  MagnifyingGlass,
  Megaphone,
  Monitor,
  NotePencil,
  Funnel,
} from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"
import { ease } from "@/components/ecosystem"
import { SectionPill } from "@/components/assessment"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export const LOGOS = {
  pmegp: ASSETS.schemesLogoPmegp,
  cgtmse: ASSETS.schemesLogoCgtmse,
  vishwakarma: ASSETS.schemesLogoVishwakarma,
  odop: ASSETS.schemesLogoOdop,
  sfurti: ASSETS.schemesLogoSfurti,
  msecdp: ASSETS.schemesLogoMsecdp,
} as const

const GOV_ICONS = {
  create: NotePencil,
  configure: GearSix,
  publish: Megaphone,
} as const

const MSME_ICONS = {
  search: MagnifyingGlass,
  filters: Funnel,
  view: ClipboardText,
  notify: Bell,
  apply: ClipboardText,
} as const

const NOTE_ICONS = {
  monitor: Monitor,
  check: CheckCircle,
  gear: GearSix,
  link: Link,
} as const

export function SchemeChevron({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 26" className={cn("h-7 w-4 shrink-0", className)}>
      <path d="M1.5 1.5 14.5 13 1.5 24.5Z" fill="#2b86d4" />
    </svg>
  )
}

export function SchemeDownArrow({ show }: { show: boolean }) {
  return (
    <motion.div
      className="flex h-4 items-center justify-center"
      initial={false}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: capture ? 0 : 0.28, ease }}
    >
      <svg aria-hidden viewBox="0 0 24 16" className="h-4 w-6">
        <path d="M2 2h20L12 15Z" fill="#2b86d4" />
      </svg>
    </motion.div>
  )
}

export function SchemeReveal({
  show,
  delay = 0,
  className,
  children,
}: {
  show: boolean
  delay?: number
  className?: string
  children: ReactNode
}) {
  return (
    <motion.div
      className={className}
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.36, delay: show && !capture ? delay : 0, ease }}
    >
      {children}
    </motion.div>
  )
}

export function SchemeBullet({
  children,
  tone = "blue",
  mark = "dot",
}: {
  children: ReactNode
  tone?: "blue" | "green" | "purple" | "orange"
  mark?: "dot" | "square" | "check"
}) {
  const color = tone === "green" ? "bg-[#2f9a45]" : tone === "purple" ? "bg-[#6a3aa3]" : tone === "orange" ? "bg-[#e07a1f]" : "bg-[#1d5fa8]"
  return (
    <li className="flex items-start gap-1.5">
      {mark === "check" ? (
        <span className="mt-[1px] flex size-[14px] shrink-0 items-center justify-center rounded-full bg-[#2f9a45] text-white">
          <Check weight="bold" className="size-2.5" />
        </span>
      ) : (
        <span className={cn("mt-[5px] size-[6px] shrink-0", mark === "square" ? "rounded-[1px]" : "rounded-full", color)} />
      )}
      <span className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">{children}</span>
    </li>
  )
}

export function SchemeCheck({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-1.5">
      <span className="mt-[1px] flex size-[15px] shrink-0 items-center justify-center rounded-full bg-[#2f9a45] text-white">
        <Check weight="bold" className="size-2.5" />
      </span>
      <span className="text-[13px] leading-[1.2] font-semibold text-[#1d3354]">{children}</span>
    </li>
  )
}

export function SchemeGovCard({
  n,
  title,
  icon,
  items,
}: {
  n: number
  title: string
  icon: keyof typeof GOV_ICONS
  items: readonly string[]
}) {
  const Icon = GOV_ICONS[icon]
  return (
    <article className="flex h-full min-h-0 min-w-0 flex-1 flex-col rounded-[14px] bg-white px-2.5 py-1.5 ring-1 ring-[#d5e4f4]">
      <div className="mb-1 flex items-center gap-2">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#1d5fa8] text-[13px] font-extrabold text-white">
          {n}
        </span>
        <h3 className="text-[14px] leading-none font-extrabold text-[#143a72]">{title}</h3>
      </div>
      <div className="flex min-h-0 flex-1 items-start gap-2">
        <span className="mt-0.5 flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-[#eef5fc] text-[#1d5fa8]">
          <Icon weight="duotone" className="size-8" />
        </span>
        <ul className="flex min-w-0 flex-1 flex-col gap-[2px]">
          {items.map((item) => (
            <SchemeBullet key={item}>{item}</SchemeBullet>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function SchemeMsmeCard({
  n,
  title,
  icon,
  tone,
  lead,
  items,
  mark = "dot",
  className,
}: {
  n: number
  title: string
  icon: keyof typeof MSME_ICONS
  tone: "blue" | "purple" | "orange" | "green"
  lead: string
  items: readonly string[]
  mark?: "dot" | "square" | "check"
  className?: string
}) {
  const Icon = MSME_ICONS[icon]
  const palette = {
    blue: { num: "bg-[#1d5fa8]", icon: "text-[#1d5fa8]", card: "ring-[#d5e4f4]" },
    purple: { num: "bg-[#6a3aa3]", icon: "text-[#6a3aa3]", card: "ring-[#e0d4f0]" },
    orange: { num: "bg-[#e07a1f]", icon: "text-[#e07a1f]", card: "ring-[#f0d7b4]" },
    green: { num: "bg-[#2f8a3c]", icon: "text-[#2f8a3c]", card: "ring-[#c9e4cb]" },
  }[tone]
  const bulletTone = tone === "green" ? "green" : tone === "orange" ? "orange" : tone === "purple" ? "purple" : "blue"
  return (
    <article className={cn("flex h-full min-h-0 min-w-0 flex-col rounded-[14px] bg-white px-2 py-1.5 ring-1", palette.card, className)}>
      <div className="mb-1 flex items-start gap-1.5">
        <span className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold text-white", palette.num)}>
          {n}
        </span>
        <h3 className="text-[13px] leading-[1.12] font-extrabold text-[#143a72]">{title}</h3>
      </div>
      <div className="flex min-h-0 flex-1 items-start gap-1.5">
        <Icon weight="duotone" className={cn("mt-0.5 size-8 shrink-0", palette.icon)} />
        <div className="min-w-0 flex-1">
          {lead ? <p className="text-[13px] leading-[1.18] font-semibold text-[#1d3354]">{lead}</p> : null}
          {items.length ? (
            <ul className="flex flex-col gap-[1px]">
              {items.map((item) => (
                <SchemeBullet key={item} tone={bulletTone} mark={mark}>
                  {item}
                </SchemeBullet>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </article>
  )
}

export function SchemeExamplesPanel() {
  return (
    <section className="relative flex min-h-0 min-w-0 flex-[1.15] flex-col rounded-[16px] bg-[#f3faf4] px-2.5 pt-5 pb-2 ring-1 ring-[#cfe6d2]">
      <SectionPill className="absolute -top-3 left-3 px-3 py-1 text-[13px]">{SCHEMES.examples}</SectionPill>
      <div className="grid min-h-0 flex-1 grid-cols-3 gap-1.5">
        {SCHEME_EXAMPLES.map((item) => (
          <div key={item.id} className="flex items-center gap-1.5 rounded-[10px] bg-white px-1.5 py-1 ring-1 ring-[#d7ead9]">
            <img src={asset(LOGOS[item.logo], 1)} alt="" className="h-9 w-9 shrink-0 object-contain" />
            <p className="min-w-0 text-[13px] leading-[1.1] font-extrabold text-[#143a72]">
              {item.name}
              {item.note ? <span className="mt-0.5 block text-[13px] leading-[1.1] font-semibold text-[#3d5674]">{item.note}</span> : null}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-1.5 rounded-full bg-[#e7eef8] px-3 py-1 text-center text-[13px] font-bold text-[#1d4f86]">{SCHEMES.examplesMore}</p>
    </section>
  )
}

export function SchemeHighlightsPanel() {
  return (
    <section className="relative flex min-h-0 min-w-0 flex-[0.92] flex-col rounded-[16px] bg-[#f3faf4] px-3 pt-5 pb-2 ring-1 ring-[#cfe6d2]">
      <SectionPill tone="green" className="absolute -top-3 left-3 px-3 py-1 text-[13px]">
        {SCHEMES.highlights}
      </SectionPill>
      <ul className="flex min-h-0 flex-1 flex-col justify-center gap-1.5">
        {SCHEME_HIGHLIGHTS.map((item) => (
          <SchemeCheck key={item}>{item}</SchemeCheck>
        ))}
      </ul>
    </section>
  )
}

export function SchemeNoteBar({ show }: { show: boolean }) {
  return (
    <SchemeReveal show={show} className="px-3 pb-2.5">
      <div className="flex h-[64px] items-center overflow-hidden rounded-full bg-[#f7fbff] ring-[1.5px] ring-[#d5e3f2]">
        <div className="flex h-full w-[188px] shrink-0 items-center gap-2 rounded-r-full bg-[#143a72] px-4 text-white">
          <Info weight="bold" className="size-6 shrink-0" />
          <p className="text-[15px] leading-tight font-extrabold whitespace-nowrap">{SCHEMES.notes}</p>
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-4 items-center">
          {SCHEME_NOTES.map((item) => {
            const Icon = NOTE_ICONS[item.icon]
            const color = item.icon === "check" ? "text-[#2f8a3c]" : item.icon === "gear" ? "text-[#e07a1f]" : "text-[#1d5fa8]"
            return (
              <div key={item.id} className="flex items-center gap-1.5 border-l border-[#e1ebf4] px-2.5">
                <Icon weight="duotone" className={cn("size-6 shrink-0", color)} />
                <p className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">{item.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </SchemeReveal>
  )
}
