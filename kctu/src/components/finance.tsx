import type { ReactNode } from "react"
import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { FINANCE, FINANCE_DISCOVER, FINANCE_POINTS, FINANCE_PRODUCTS } from "@/content/facts"
import { Bank, CalendarBlank, CheckCircle, Target, XCircle } from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"
import { ease } from "@/components/ecosystem"
import { SectionPill } from "@/components/assessment"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export const PARTNER_LOGOS = [
  { id: "sidbi", src: ASSETS.financeLogoSidbi, className: "h-10" },
  { id: "nabard", src: ASSETS.financeLogoNabard, className: "h-12" },
  { id: "ksfc", src: ASSETS.financeLogoKsfc, className: "h-9" },
] as const

export const BUREAU_LOGOS = [
  { id: "cibil", src: ASSETS.financeLogoCibil, className: "h-8" },
  { id: "crif", src: ASSETS.financeLogoCrif, className: "h-6" },
  { id: "equifax", src: ASSETS.financeLogoEquifax, className: "h-6" },
  { id: "experian", src: ASSETS.financeLogoExperian, className: "h-7" },
] as const

const PRODUCT_ICONS = {
  coins: ASSETS.financeIconCoins,
  gear: ASSETS.financeIconGear,
  equip: ASSETS.financeIconEquip,
} as const

const PRODUCT_TITLES = {
  working: "Working\nCapital Loan",
  term: "Term Loan",
  equip: "Equipment\nFinance",
} as const

const DISCOVER_ICONS = {
  bank: ASSETS.financeIconDiscoverBank,
  coins: ASSETS.financeIconDiscoverCoins,
} as const

const STEP_ICONS = {
  login: ASSETS.financeIconLogin,
  apply: ASSETS.financeIconApply,
  upload: ASSETS.financeIconUpload,
  bank: ASSETS.financeIconBank,
  pdf: ASSETS.financeIconPdf,
  email: ASSETS.financeIconEmail,
  phone: ASSETS.financeIconPhone,
} as const

const POINT_ICONS = {
  check: CheckCircle,
  limit: XCircle,
  bank: Bank,
  release: CalendarBlank,
} as const

export function FinanceReveal({
  show,
  className,
  children,
}: {
  show: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <motion.div
      className={className}
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.36, ease }}
    >
      {children}
    </motion.div>
  )
}

export function FinanceSideArrow({ show, className }: { show: boolean; className?: string }) {
  return (
    <motion.div
      className={cn("flex items-center justify-center", className)}
      initial={false}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: capture ? 0 : 0.28, ease }}
    >
      <svg aria-hidden viewBox="0 0 16 26" className="h-8 w-4">
        <path d="M1.5 1.5 14.5 13 1.5 24.5Z" fill="#2b86d4" />
      </svg>
    </motion.div>
  )
}

export function FinanceDownArrow() {
  return (
    <div className="flex h-3 items-center justify-center">
      <svg aria-hidden viewBox="0 0 24 14" className="h-3 w-4">
        <path d="M2 1.5h20L12 13Z" fill="#2b86d4" />
      </svg>
    </div>
  )
}

export function FinanceDiscoverCard({
  n,
  title,
  body,
  icon,
}: {
  n: number
  title: string
  body: string
  icon: "bank" | "coins"
}) {
  return (
    <article className="flex min-h-0 flex-1 items-center gap-2.5 rounded-[14px] bg-white px-2.5 py-1.5 ring-1 ring-[#d5e4f4]">
      <div className="flex w-[72px] shrink-0 flex-col items-center">
        <span className="flex size-[22px] items-center justify-center rounded-full bg-[#1d5fa8] text-[13px] font-extrabold text-white">
          {n}
        </span>
        <img src={asset(DISCOVER_ICONS[icon], 1)} alt="" className="mt-0.5 h-[40px] w-auto object-contain" />
      </div>
      <div className="min-w-0">
        <h3 className="whitespace-pre-line text-[15px] leading-[1.12] font-extrabold text-[#143a72]">
          {title.replace("Explore Financial ", "Explore Financial\n")}
        </h3>
        <p className="mt-0.5 text-[13px] leading-[1.18] font-semibold text-[#1d3354]">{body}</p>
      </div>
    </article>
  )
}

export function FinanceDiscoverPanel() {
  return (
    <section className="relative flex min-h-0 flex-[1.28] flex-col rounded-[16px] bg-[#f4f9ff] px-2 pt-5 pb-2 ring-1 ring-[#d3e4f5]">
      <SectionPill className="absolute -top-3 left-3 px-3 py-1 text-[13px]">
        <span className="mr-1.5 inline-flex size-5 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-[#143a72]">
          A
        </span>
        {FINANCE.discover}
      </SectionPill>
      <div className="flex min-h-0 flex-1 flex-col gap-1.5">
        {FINANCE_DISCOVER.map((item, index) => (
          <FinanceDiscoverCard key={item.id} n={index + 1} title={item.title} body={item.body} icon={item.icon} />
        ))}
      </div>
    </section>
  )
}

export function FinancePartnersPanel() {
  return (
    <section className="relative flex min-h-0 flex-[1.02] flex-col rounded-[16px] bg-[#f8f4fc] px-2 pt-7 pb-2 ring-1 ring-[#e0d4f0]">
      <SectionPill
        tone="purple"
        className="absolute -top-4 left-1/2 w-[86%] -translate-x-1/2 flex-col gap-0 px-3 py-1 text-center text-[13px] leading-[1.15] whitespace-normal"
      >
        <span>{FINANCE.partners}</span>
        <span className="font-semibold">{FINANCE.partnersNote}</span>
      </SectionPill>
      <div className="flex min-h-0 flex-1 items-center justify-around rounded-[12px] bg-white px-2 ring-1 ring-[#eadff4]">
        {PARTNER_LOGOS.map((logo) => (
          <img key={logo.id} src={asset(logo.src, 1)} alt="" className={cn("w-auto object-contain", logo.className)} />
        ))}
      </div>
      <div className="mt-1.5 flex items-center justify-center gap-2 rounded-full bg-[#efe7f8] px-3 py-1">
        <img src={asset(ASSETS.financeIconPartnerBank, 1)} alt="" className="h-7 w-auto shrink-0 object-contain" />
        <p className="max-w-[168px] text-center text-[13px] leading-[1.15] font-bold text-[#143a72]">{FINANCE.partnersMore}</p>
      </div>
    </section>
  )
}

export function FinanceCreditPanel() {
  return (
    <section className="relative flex min-h-0 flex-[1.08] flex-col rounded-[16px] bg-[#f3faf4] px-2 pt-5 pb-2 ring-1 ring-[#cfe6d2]">
      <SectionPill tone="green" className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-[13px]">
        {FINANCE.credit}
      </SectionPill>
      <div className="flex min-h-0 flex-1 items-center gap-2.5 px-1">
        <img src={asset(ASSETS.financeGauge, 1)} alt="" className="h-[68px] w-auto shrink-0 object-contain" />
        <p className="text-[13px] leading-[1.2] font-semibold text-[#1d3354]">{FINANCE.creditBody}</p>
      </div>
      <div className="mt-1 flex items-center justify-around rounded-[12px] bg-white px-1.5 py-1.5 ring-1 ring-[#d7ead9]">
        {BUREAU_LOGOS.map((logo) => (
          <img key={logo.id} src={asset(logo.src, 1)} alt="" className={cn("w-auto object-contain", logo.className)} />
        ))}
      </div>
    </section>
  )
}

export function FinanceProductsPanel() {
  return (
    <section className="relative mt-2 h-[132px] shrink-0 rounded-[16px] bg-[#f4f9ff] px-2 pt-5 pb-1 ring-1 ring-[#d3e4f5]">
      <SectionPill className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-[13px]">
        <CheckCircle weight="fill" className="size-4" />
        {FINANCE.products}
      </SectionPill>
      <div className="grid h-full grid-cols-3 divide-x divide-[#d5e3f2]">
        {FINANCE_PRODUCTS.map((item) => (
          <div key={item.id} className="flex flex-col items-center justify-center px-1.5 text-center">
            <img src={asset(PRODUCT_ICONS[item.icon], 1)} alt="" className="h-8 w-auto object-contain" />
            <p className="mt-0.5 whitespace-pre-line text-[13px] leading-[1.08] font-extrabold text-[#143a72]">
              {PRODUCT_TITLES[item.id]}
            </p>
            <p className="text-[13px] leading-[1.12] font-semibold text-[#3d5674]">{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function FinanceStepRow({
  n,
  title,
  body,
  icon,
  tone,
  items,
}: {
  n: number
  title: string
  body: string
  icon: keyof typeof STEP_ICONS
  tone: "purple" | "orange" | "green"
  items: readonly string[]
}) {
  const palette = {
    purple: { num: "bg-[#6a3aa3]", title: "text-[#5b2d8e]", card: "bg-[#faf7fd] ring-[#e0d4f0]", bullet: "bg-[#6a3aa3]" },
    orange: { num: "bg-[#e07a1f]", title: "text-[#c45d10]", card: "bg-[#fff8f1] ring-[#f0d7b4]", bullet: "bg-[#e07a1f]" },
    green: { num: "bg-[#2f8a3c]", title: "text-[#2f7a3a]", card: "bg-[#f4fbf5] ring-[#c9e4cb]", bullet: "bg-[#2f8a3c]" },
  }[tone]
  return (
    <article className={cn("flex items-center gap-2 rounded-[12px] px-2 py-1.5 ring-1", palette.card)}>
      <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold text-white", palette.num)}>
        {n}
      </span>
      <img src={asset(STEP_ICONS[icon], 1)} alt="" className="h-8 w-[34px] shrink-0 object-contain" />
      <div className="min-w-0 flex-1">
        <h3 className={cn("text-[14px] leading-[1.1] font-extrabold", palette.title)}>{title}</h3>
        {body ? <p className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">{body}</p> : null}
        {items.length ? (
          <ul className="mt-0.5 flex flex-col">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-1.5">
                <span className={cn("mt-[5px] size-[6px] shrink-0 rounded-[1px]", palette.bullet)} />
                <span className="text-[13px] leading-[1.12] font-semibold whitespace-nowrap text-[#1d3354]">{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  )
}

export function FinancePointsBar({ show }: { show: boolean }) {
  return (
    <FinanceReveal show={show} className="px-3 pb-2.5">
      <div className="flex h-[62px] items-stretch overflow-hidden rounded-[18px] bg-[#f7fbff] ring-[1.5px] ring-[#d5e3f2]">
        <div className="flex w-[188px] shrink-0 items-center gap-2 bg-[#143a72] px-4 text-white">
          <Target weight="bold" className="size-6 shrink-0" />
          <p className="text-[15px] leading-tight font-extrabold whitespace-nowrap">{FINANCE.points}</p>
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-4 items-center">
          {FINANCE_POINTS.map((item) => {
            const Icon = POINT_ICONS[item.icon]
            const color =
              item.icon === "check" ? "text-[#2f8a3c]" : item.icon === "limit" ? "text-[#d23b3b]" : item.icon === "bank" ? "text-[#e07a1f]" : "text-[#6a3aa3]"
            return (
              <div
                key={item.id}
                className={cn(
                  "mx-1 flex h-[48px] items-center gap-1.5 px-2",
                  item.id === "release" ? "rounded-[12px] bg-[#f3eefe]" : "border-l border-[#e1ebf4]",
                )}
              >
                <Icon weight="duotone" className={cn("size-6 shrink-0", color)} />
                <p className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">{item.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </FinanceReveal>
  )
}
