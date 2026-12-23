import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import {
  ACCESS,
  ACCESS_AUTH,
  ACCESS_CATEGORIES,
  ACCESS_ENABLERS,
  ACCESS_INTEGRATIONS,
  ACCESS_OUTCOMES,
} from "@/content/facts"
import {
  ArrowsClockwise,
  Buildings,
  ChartBar,
  CheckCircle,
  Database,
  DeviceMobile,
  Factory,
  Gear,
  Handshake,
  Info,
  Key,
  Lightning,
  List,
  Lock,
  QrCode,
  Shield,
  TreeStructure,
  UsersThree,
} from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"
import { ease } from "@/components/ecosystem"
import { SectionPill } from "@/components/assessment"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export const ENABLER_ICONS = {
  category: Gear,
  users: Database,
  password: Lock,
  rbac: List,
  sync: ArrowsClockwise,
} as const

export const AUTH_ICONS = {
  otp: DeviceMobile,
  twofa: Shield,
  recovery: Key,
  rbac: UsersThree,
} as const

export const OUTCOME_ICONS = {
  onboarding: Lightning,
  data: Database,
  access: TreeStructure,
  login: Gear,
  identity: QrCode,
  growth: ChartBar,
} as const

const CATEGORY_TONE = {
  green: {
    card: "bg-[#f4fbf4] ring-[#b7d8b4]",
    header: "bg-[#e5f4e4]",
    badge: "bg-[#2f7a3a]",
    title: "text-[#1d5a2c]",
    note: "bg-[#eaf6ea] text-[#2a5534]",
  },
  purple: {
    card: "bg-[#f8f3fc] ring-[#d3c0e8]",
    header: "bg-[#efe4f8]",
    badge: "bg-[#6a3aa0]",
    title: "text-[#5b2d8e]",
    note: "bg-[#f1e8f8] text-[#4d3470]",
  },
  orange: {
    card: "bg-[#fff8f0] ring-[#f0d0a8]",
    header: "bg-[#fdecd8]",
    badge: "bg-[#d56a12]",
    title: "text-[#b85a10]",
    note: "bg-[#fff1e2] text-[#7a4314]",
  },
} as const

const CATEGORY_MARK = {
  msme: Factory,
  stakeholder: Handshake,
  officer: Buildings,
} as const

const CATEGORY_ART = {
  msme: ASSETS.udyamCard,
  stakeholder: ASSETS.stakeholderIdCard,
  officer: ASSETS.officerLockLaptop,
} as const

export function IntegrationCheck({
  label,
  show,
  delay = 0,
}: {
  label: string
  show: boolean
  delay?: number
}) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : -8 }}
      transition={{ duration: capture ? 0 : 0.3, delay: show && !capture ? delay : 0, ease }}
      className="flex items-start gap-1.5 px-1 py-[2px]"
    >
      <CheckCircle weight="fill" className="mt-0.5 size-[16px] shrink-0 text-[#2f7a3a]" />
      <p className="text-[13px] leading-[1.22] font-semibold text-[#1d3354]">{label}</p>
    </motion.div>
  )
}

export function EnablerItem({
  id,
  label,
  show,
  delay = 0,
}: {
  id: keyof typeof ENABLER_ICONS
  label: string
  show: boolean
  delay?: number
}) {
  const Icon = ENABLER_ICONS[id]
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : -8 }}
      transition={{ duration: capture ? 0 : 0.3, delay: show && !capture ? delay : 0, ease }}
      className="flex min-h-0 items-center gap-2.5 border-b border-[#e4eef6] px-2.5 py-[7px] last:border-b-0"
    >
      <Icon weight="duotone" className="size-[26px] shrink-0 text-[#1f5f9a]" />
      <p className="text-[13px] leading-[1.22] font-bold text-[#1d3354]">{label}</p>
    </motion.div>
  )
}

export function CategoryCard({
  id,
  title,
  subtitle,
  tone,
  steps,
  note,
  show,
  delay = 0,
}: {
  id: (typeof ACCESS_CATEGORIES)[number]["id"]
  title: string
  subtitle: string
  tone: keyof typeof CATEGORY_TONE
  steps: readonly string[]
  note: string
  show: boolean
  delay?: number
}) {
  const palette = CATEGORY_TONE[tone]
  const Mark = CATEGORY_MARK[id]
  return (
    <motion.article
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 14 }}
      transition={{ duration: capture ? 0 : 0.4, delay: show && !capture ? delay : 0, ease }}
      className={cn("flex h-full min-w-0 flex-1 flex-col overflow-hidden rounded-[18px] ring-[1.5px]", palette.card)}
    >
      <div className={cn("flex items-center gap-2.5 px-3 py-2", palette.header)}>
        <span className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-full text-white", palette.badge)}>
          <Mark weight="fill" className="size-[22px]" />
        </span>
        <div className="min-w-0">
          <h3 className={cn("text-[17px] leading-none font-extrabold", palette.title)}>{title}</h3>
          <p className="mt-0.5 text-[13px] leading-tight font-semibold whitespace-nowrap text-[#3d5674]">{subtitle}</p>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 items-center gap-1.5 px-2.5 pt-2 pb-1.5">
        <ol className="flex min-w-0 flex-1 flex-col justify-center gap-[7px]">
          {steps.map((step, index) => (
            <li key={step} className="flex items-start gap-1.5">
              <span className={cn("mt-px inline-flex size-[18px] shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white", palette.badge)}>
                {index + 1}
              </span>
              <span className="text-[13px] leading-[1.2] font-semibold whitespace-nowrap text-[#1d3354]">{step}</span>
            </li>
          ))}
        </ol>
        <img
          src={asset(CATEGORY_ART[id], 3)}
          alt=""
          className="h-[80px] w-auto max-w-[84px] shrink-0 object-contain"
        />
      </div>
      <div className={cn("mt-auto flex min-h-[54px] items-start gap-1.5 px-2 py-1.5", palette.note)}>
        <Info weight="fill" className={cn("mt-0.5 size-4 shrink-0", palette.title)} />
        <p className="text-[13px] leading-[1.25] font-medium">{note}</p>
      </div>
    </motion.article>
  )
}

function AuthGlyph({ id }: { id: keyof typeof AUTH_ICONS }) {
  if (id === "twofa") {
    return (
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold tracking-tight text-[#1f5f9a] ring-[2px] ring-[#1f5f9a]">
        2FA
      </span>
    )
  }
  const Icon = AUTH_ICONS[id]
  return <Icon weight="duotone" className="size-9 shrink-0 text-[#1f5f9a]" />
}

export function AuthBar({ show }: { show: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }}
      transition={{ duration: capture ? 0 : 0.38, ease }}
      className="relative flex h-[78px] items-center rounded-[22px] bg-[#eef6fd] px-2 ring-[1.5px] ring-[#c5d8ee]"
    >
      <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <SectionPill className="px-4 py-1 text-[14px]">
          <Lock weight="fill" className="size-4" />
          {ACCESS.auth}
        </SectionPill>
      </div>
      <div className="grid w-full grid-cols-4 items-center pt-3">
        {ACCESS_AUTH.map((item) => (
          <div key={item.id} className="flex items-center justify-center gap-2.5 border-l border-[#d5e4f4] px-2 first:border-l-0">
            <AuthGlyph id={item.id} />
            <p className="text-[14px] leading-[1.15] font-extrabold text-[#143a72]">
              {item.id === "rbac" ? (
                <>
                  Role-Based Access
                  <br />
                  (RBAC)
                </>
              ) : (
                item.label
              )}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export function PortalAccessBar({ show }: { show: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }}
      transition={{ duration: capture ? 0 : 0.38, ease }}
      className="flex h-full min-w-0 flex-1 items-center gap-3 rounded-[20px] bg-[#f3faf3] px-3.5 ring-[1.5px] ring-[#b7d8b4]"
    >
      <img src={asset(ASSETS.portalAccessLaptop, 3)} alt="" className="h-[72px] w-auto shrink-0 object-contain" />
      <div className="min-w-0 flex-1">
        <h3 className="text-[22px] leading-none font-extrabold text-[#1d5a2c]">{ACCESS.portal}</h3>
        <p className="mt-1 max-w-[520px] text-[13px] leading-[1.28] font-medium text-[#3d5674]">{ACCESS.portalBody}</p>
      </div>
      <img src={asset(ASSETS.accessDashboard, 4)} alt="" className="h-[74px] w-auto shrink-0 object-contain" />
    </motion.div>
  )
}

export function QrIdentityCard({ show }: { show: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : 12 }}
      transition={{ duration: capture ? 0 : 0.38, ease }}
      className="flex h-full w-[308px] shrink-0 items-center gap-2.5 rounded-[20px] bg-[#fff8ea] px-3 ring-[1.5px] ring-[#ead7a8]"
    >
      <img src={asset(ASSETS.digitalQr, 5)} alt="Digital QR identity" className="h-[70px] w-auto shrink-0 object-contain" />
      <div className="min-w-0">
        <h3 className="text-[17px] leading-tight font-extrabold text-[#143a72]">{ACCESS.qr}</h3>
        <p className="mt-1 max-w-[168px] text-[13px] leading-[1.28] font-medium text-[#3d5674]">{ACCESS.qrBody}</p>
      </div>
    </motion.div>
  )
}

export function AccessOutcomeBar({ show }: { show: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }}
      transition={{ duration: capture ? 0 : 0.4, ease }}
      className="flex h-[62px] items-center overflow-hidden rounded-full bg-white ring-1 ring-[#d5e3f0]"
    >
      <div className="flex h-full w-[128px] shrink-0 items-center justify-center bg-[#143a72] px-3 text-white">
        <p className="text-[16px] font-extrabold">{ACCESS.outcomes}</p>
      </div>
      <div className="grid flex-1 grid-cols-6 items-center px-0.5">
        {ACCESS_OUTCOMES.map((item) => {
          const Icon = OUTCOME_ICONS[item.id]
          const color =
            item.id === "onboarding"
              ? "text-[#e0b03a]"
              : item.id === "data"
                ? "text-[#1f8a8a]"
                : item.id === "access"
                  ? "text-[#e08a12]"
                  : item.id === "login"
                    ? "text-[#e08a12]"
                    : item.id === "identity"
                      ? "text-[#6a4aa0]"
                      : "text-[#2f7a3a]"
          return (
            <div key={item.id} className="flex items-center gap-1.5 border-l border-[#e4eef6] px-1.5">
              <Icon weight="duotone" className={cn("size-6 shrink-0", color)} />
              <p className="text-[13px] leading-[1.12] font-bold text-[#1d3354]">{item.label}</p>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}

export function IntegrationsPanel({ show }: { show: boolean }) {
  return (
    <motion.section
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : -14 }}
      transition={{ duration: capture ? 0 : 0.4, ease }}
      className="relative flex shrink-0 flex-col rounded-[18px] bg-white px-2 pt-5 pb-2 ring-[1.5px] ring-[#c9daf0]"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <SectionPill className="px-3.5 py-1 text-[13px]">{ACCESS.integrations}</SectionPill>
      </div>
      <img
        src={asset(ASSETS.udyamApiMarks, 3)}
        alt="API integration with Udyam Registration"
        className="mx-auto h-[68px] w-auto object-contain"
      />
      <div className="mt-1.5 flex flex-col gap-1">
        {ACCESS_INTEGRATIONS.map((item, index) => (
          <IntegrationCheck key={item.id} label={item.label} show={show} delay={0.04 + index * 0.03} />
        ))}
      </div>
    </motion.section>
  )
}

export function EnablersPanel({ show }: { show: boolean }) {
  return (
    <motion.section
      initial={false}
      animate={{ opacity: show ? 1 : 0, x: show ? 0 : -14 }}
      transition={{ duration: capture ? 0 : 0.4, delay: show && !capture ? 0.06 : 0, ease }}
      className="relative flex min-h-0 flex-1 flex-col rounded-[18px] bg-white px-1 pt-5 pb-1.5 ring-[1.5px] ring-[#c9daf0]"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <SectionPill className="px-4 py-1 text-[13px]">{ACCESS.enablers}</SectionPill>
      </div>
      <div className="flex flex-1 flex-col justify-evenly">
        {ACCESS_ENABLERS.map((item, index) => (
          <EnablerItem key={item.id} id={item.id} label={item.label} show={show} delay={0.05 + index * 0.03} />
        ))}
      </div>
    </motion.section>
  )
}

function DownHead({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`block h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent border-t-[#1f5f9a] ${className ?? ""}`}
    />
  )
}

export function CategoryFork({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-x-0", className)}>
      <svg className="h-full w-full" viewBox="0 0 1000 32" preserveAspectRatio="none">
        <path d="M500 0 V8" fill="none" stroke="#1f5f9a" strokeWidth="2.6" />
        <path
          d="M167 24 V16 C167 8 175 8 190 8 H810 C825 8 833 8 833 16 V24"
          fill="none"
          stroke="#1f5f9a"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <DownHead className="absolute bottom-0 left-[16.7%] -translate-x-1/2" />
      <DownHead className="absolute bottom-0 left-1/2 -translate-x-1/2" />
      <DownHead className="absolute bottom-[1px] left-[83.3%] -translate-x-1/2" />
    </div>
  )
}

export function MergeFork({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none relative", className)}>
      <svg className="h-full w-full" viewBox="0 0 1000 30" preserveAspectRatio="none">
        <path
          d="M167 0 V10 C167 18 175 18 190 18 H810 C825 18 833 18 833 10 V0"
          fill="none"
          stroke="#1f5f9a"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path d="M500 18 V22" fill="none" stroke="#1f5f9a" strokeWidth="2.6" />
      </svg>
      <DownHead className="absolute bottom-0 left-1/2 -translate-x-1/2" />
    </div>
  )
}

export function DownStem({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex flex-col items-center justify-center", className)}>
      <span className="h-[10px] w-[2.5px] bg-[#1f5f9a]" />
      <DownHead />
    </div>
  )
}
