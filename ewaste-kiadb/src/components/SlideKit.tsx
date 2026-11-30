import type { ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"
import { QUALIFIER_LABEL, type Fact, type Qualifier } from "@/content/facts"
import { cn } from "@/lib/utils"

export type AccentTone = "teal" | "green" | "amber" | "coral" | "sky" | "violet" | "navy"

const ACCENT: Record<
  AccentTone,
  {
    soft: string
    border: string
    bar: string
    text: string
    chip: string
    number: string
  }
> = {
  teal: {
    soft: "bg-teal-soft/80",
    border: "border-teal/25",
    bar: "bg-teal",
    text: "text-teal",
    chip: "bg-teal text-white",
    number: "bg-teal text-white",
  },
  green: {
    soft: "bg-green-soft/90",
    border: "border-green/25",
    bar: "bg-green",
    text: "text-green",
    chip: "bg-green text-white",
    number: "bg-green text-white",
  },
  amber: {
    soft: "bg-amber-soft/90",
    border: "border-amber/30",
    bar: "bg-amber",
    text: "text-[#9a6a08]",
    chip: "bg-amber text-navy",
    number: "bg-amber text-navy",
  },
  coral: {
    soft: "bg-coral-soft/90",
    border: "border-coral/25",
    bar: "bg-coral",
    text: "text-coral",
    chip: "bg-coral text-white",
    number: "bg-coral text-white",
  },
  sky: {
    soft: "bg-sky-soft/90",
    border: "border-sky/25",
    bar: "bg-sky",
    text: "text-sky",
    chip: "bg-sky text-white",
    number: "bg-sky text-white",
  },
  violet: {
    soft: "bg-violet-soft/90",
    border: "border-violet/25",
    bar: "bg-violet",
    text: "text-violet",
    chip: "bg-violet text-white",
    number: "bg-violet text-white",
  },
  navy: {
    soft: "bg-navy/5",
    border: "border-navy/20",
    bar: "bg-navy",
    text: "text-navy",
    chip: "bg-navy text-white",
    number: "bg-navy text-white",
  },
}

const KPI_CYCLE: AccentTone[] = ["teal", "green", "amber", "coral", "sky", "violet"]

export function DataTable({
  headers,
  rows,
  className,
}: {
  headers: string[]
  rows: (string | number)[][]
  className?: string
}) {
  return (
    <div className={cn("overflow-auto rounded-2xl border border-teal/15 bg-white shadow-[0_8px_24px_rgba(8,126,139,0.06)]", className)}>
      <table className="w-full min-w-[28rem] border-collapse text-left text-[12px]">
        <thead className="bg-linear-to-r from-teal-soft via-sky-soft to-green-soft text-[10px] font-bold tracking-[0.08em] text-navy uppercase">
          <tr>
            {headers.map((header) => (
              <th key={header} className="border-b border-teal/15 px-3 py-2.5 whitespace-nowrap">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="odd:bg-white even:bg-mist/80">
              {row.map((cell, cellIndex) => (
                <td key={`${index}-${cellIndex}`} className="border-b border-line/70 px-3 py-1.5 align-top text-ink tabular-nums">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const easeOut = [0.22, 1, 0.36, 1] as const

export function Reveal({
  beat,
  at,
  children,
  className,
}: {
  beat: number
  at: number
  children: ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  const on = beat >= at
  return (
    <motion.div
      className={cn(!on && "pointer-events-none", className)}
      initial={false}
      animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 10 }}
      transition={{ duration: reduce ? 0 : 0.35, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

export function SlideHeader({
  number,
  title,
  kicker,
  project = "E-Waste Facility · KIADB Proposal",
}: {
  number: string
  title: ReactNode
  kicker?: ReactNode
  project?: string
}) {
  return (
    <header className="relative overflow-hidden rounded-2xl border border-teal/15 bg-linear-to-r from-teal-soft via-white to-amber-soft/70 px-4 py-3 shadow-[0_10px_30px_rgba(8,126,139,0.08)]">
      <div className="absolute inset-y-0 left-0 w-1.5 bg-linear-to-b from-teal via-green to-amber" />
      <div className="flex items-start justify-between gap-4 pl-2">
        <div className="min-w-0">
          {kicker ? (
            <p className="inline-flex rounded-full bg-teal/10 px-2.5 py-0.5 text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
              {kicker}
            </p>
          ) : null}
          <h1 className="mt-1.5 font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-tight font-bold tracking-[-0.02em] text-navy">{title}</h1>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[10px] font-bold tracking-[0.14em] text-slate uppercase">{project}</p>
          <p className="mt-1 inline-flex rounded-xl bg-navy px-2.5 py-1 font-display text-xl font-bold tabular-nums text-gold">{number}</p>
        </div>
      </div>
    </header>
  )
}

export function QualifierChip({ value }: { value: Qualifier }) {
  const tone =
    value === "assumption" || value === "projection" || value === "indicative" || value === "estimate" || value === "to-verify"
      ? "bg-amber-soft text-[#8a6210] ring-amber/35"
      : "bg-green-soft text-[#1f6b48] ring-green/30"
  return (
    <span className={cn("inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide ring-1 ring-inset", tone)}>
      {QUALIFIER_LABEL[value]}
    </span>
  )
}

export function KpiCard({
  fact,
  large = false,
  tone,
  index = 0,
}: {
  fact: Fact
  large?: boolean
  tone?: AccentTone
  index?: number
}) {
  const accent = ACCENT[tone ?? KPI_CYCLE[index % KPI_CYCLE.length]]
  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-2xl border p-4 shadow-[0_12px_28px_rgba(16,42,67,0.07)]",
        accent.border,
        accent.soft,
      )}
    >
      <div className={cn("absolute inset-x-0 top-0 h-1.5", accent.bar)} />
      <p className={cn("text-[11px] font-semibold tracking-[0.08em] uppercase", accent.text)}>{fact.label}</p>
      <p className={cn("mt-2 font-display font-bold tabular-nums text-navy", large ? "text-3xl" : "text-2xl")}>
        {fact.value}
        {fact.unit ? <span className="ml-1 text-sm font-medium text-slate">{fact.unit}</span> : null}
      </p>
      {fact.qualifier ? (
        <div className="mt-3">
          <QualifierChip value={fact.qualifier} />
        </div>
      ) : null}
      {fact.note ? <p className="mt-2 text-xs leading-5 text-slate">{fact.note}</p> : null}
    </article>
  )
}

export function SectionPanel({
  title,
  children,
  className,
  tone = "white",
}: {
  title?: ReactNode
  children: ReactNode
  className?: string
  tone?: "white" | "surface" | "navy" | "teal" | "green" | "amber" | "sky" | "coral"
}) {
  const tones = {
    white: "border-teal/15 bg-white text-ink shadow-[0_12px_28px_rgba(8,126,139,0.06)]",
    surface: "border-teal/20 bg-linear-to-br from-teal-soft/80 to-sky-soft/60 text-ink",
    navy: "border-navy/20 bg-linear-to-br from-navy-deep to-navy-mid text-white shadow-[0_16px_36px_rgba(7,24,38,0.28)]",
    teal: "border-teal/20 bg-linear-to-br from-teal to-teal-bright text-white shadow-[0_16px_36px_rgba(8,126,139,0.28)]",
    green: "border-green/20 bg-linear-to-br from-green to-[#3bb57d] text-white",
    amber: "border-amber/30 bg-linear-to-br from-amber-soft to-[#ffe7a8] text-ink",
    sky: "border-sky/20 bg-linear-to-br from-sky to-[#4b93e4] text-white",
    coral: "border-coral/20 bg-linear-to-br from-coral to-[#ef8768] text-white",
  }
  const titleTone =
    tone === "white" || tone === "surface" || tone === "amber" ? "text-navy" : "text-white"
  return (
    <section className={cn("rounded-2xl border p-4", tones[tone], className)}>
      {title ? (
        <h2 className={cn("flex items-center gap-2 text-sm font-bold tracking-wide", titleTone)}>
          <span
            className={cn(
              "inline-block size-2 rounded-full",
              tone === "white" || tone === "surface" || tone === "amber" ? "bg-teal" : "bg-gold",
            )}
          />
          {title}
        </h2>
      ) : null}
      <div className={cn(title ? "mt-3" : null)}>{children}</div>
    </section>
  )
}

export function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-sky/15 bg-sky-soft/50 px-3 py-2 text-[11px] leading-5 text-slate">
      {children}
    </p>
  )
}

export function GapPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <SectionPanel title={title} tone="amber" className="border-dashed">
      <p className="text-sm leading-6 text-ink">
        Visual layout is ready. Fill these report extracts before publishing — do not invent values.
      </p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-5 text-ink">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </SectionPanel>
  )
}

export function ProcessStep({
  index,
  title,
  body,
  active = true,
}: {
  index: number
  title: string
  body: string
  active?: boolean
}) {
  const accent = ACCENT[KPI_CYCLE[(index - 1) % KPI_CYCLE.length]]
  return (
    <article
      className={cn(
        "relative flex min-h-[8.5rem] flex-col overflow-hidden rounded-2xl border p-3.5",
        active ? cn(accent.border, accent.soft, "shadow-[0_12px_28px_rgba(8,126,139,0.1)]") : "border-line bg-surface opacity-70",
      )}
    >
      <div className={cn("absolute inset-x-0 top-0 h-1", accent.bar)} />
      <span className={cn("inline-flex size-8 items-center justify-center rounded-full font-display text-sm font-bold", accent.number)}>
        {index}
      </span>
      <h3 className="mt-3 text-sm font-bold text-navy">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-slate">{body}</p>
    </article>
  )
}
