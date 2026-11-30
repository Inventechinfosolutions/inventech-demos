import { DOWNSTREAM, PROCESS_STEPS } from "@/content/facts"
import { Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import {
  ArrowDown,
  ArrowRight,
  Cpu,
  Factory,
  Funnel,
  HardDrives,
  Scales,
  Stack,
  Warning,
  Wrench,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

const STEP_META: {
  Icon: CessIcon
  soft: string
  border: string
  bar: string
  ink: string
  number: string
}[] = [
  {
    Icon: Scales,
    soft: "from-teal-soft to-white",
    border: "border-teal/30",
    bar: "bg-teal",
    ink: "text-teal",
    number: "bg-teal text-white",
  },
  {
    Icon: HardDrives,
    soft: "from-green-soft to-white",
    border: "border-green/30",
    bar: "bg-green",
    ink: "text-green",
    number: "bg-green text-white",
  },
  {
    Icon: Wrench,
    soft: "from-amber-soft to-white",
    border: "border-amber/35",
    bar: "bg-amber",
    ink: "text-[#9a6a08]",
    number: "bg-amber text-navy",
  },
  {
    Icon: Funnel,
    soft: "from-coral-soft to-white",
    border: "border-coral/30",
    bar: "bg-coral",
    ink: "text-coral",
    number: "bg-coral text-white",
  },
  {
    Icon: Cpu,
    soft: "from-sky-soft to-white",
    border: "border-sky/30",
    bar: "bg-sky",
    ink: "text-sky",
    number: "bg-sky text-white",
  },
  {
    Icon: Stack,
    soft: "from-violet-soft to-white",
    border: "border-violet/30",
    bar: "bg-violet",
    ink: "text-violet",
    number: "bg-violet text-white",
  },
]

const DOWNSTREAM_META = [
  {
    Icon: Factory,
    soft: "border-coral/30 bg-linear-to-br from-coral-soft to-white",
    number: "bg-coral text-white",
    ink: "text-coral",
  },
  {
    Icon: Warning,
    soft: "border-violet/30 bg-linear-to-br from-violet-soft to-white",
    number: "bg-violet text-white",
    ink: "text-violet",
  },
] as const

export function ProcessScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(7)} title="Process Flow & Operating Boundary" kicker="Technology" />

      <Reveal beat={beat} at={0}>
        <section className="relative overflow-hidden rounded-3xl border-2 border-dashed border-teal/45 bg-linear-to-br from-teal-soft/55 via-white to-sky-soft/45 p-4 shadow-[0_16px_36px_rgba(8,126,139,0.1)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-2 rounded-full bg-teal px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-white uppercase">
              <span className="size-1.5 rounded-full bg-gold" />
              Facility boundary · in-scope
            </p>
            <p className="text-[11px] font-semibold tracking-wide text-teal uppercase">
              Collection → dismantling → segregation → pre-processing
            </p>
          </div>

          {/* Pipeline track */}
          <div className="relative mt-5">
            <div
              aria-hidden
              className="pointer-events-none absolute top-9 right-[4%] left-[4%] h-1.5 rounded-full bg-linear-to-r from-teal via-amber to-violet opacity-80"
            />

            <ol className="relative grid grid-cols-6 gap-2">
              {PROCESS_STEPS.map((step, index) => {
                const meta = STEP_META[index]
                const Icon = meta.Icon
                const showAt = index < 3 ? 0 : 1
                return (
                  <Reveal key={step.id} beat={beat} at={showAt} className="relative min-w-0">
                    <li
                      className={cn(
                        "relative flex min-h-[11.5rem] flex-col overflow-hidden rounded-2xl border bg-linear-to-b p-2.5 shadow-[0_10px_24px_rgba(16,42,67,0.07)]",
                        meta.border,
                        meta.soft,
                      )}
                    >
                      <div className={cn("absolute inset-x-0 top-0 h-1.5", meta.bar)} />
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={cn(
                            "inline-flex size-8 items-center justify-center rounded-full font-display text-sm font-bold shadow-sm",
                            meta.number,
                          )}
                        >
                          {index + 1}
                        </span>
                        <span className={cn("inline-flex size-8 items-center justify-center rounded-xl bg-white/85", meta.ink)}>
                          <Icon weight="bold" className="size-4" />
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-[12px] leading-tight font-bold text-navy">{step.title}</h3>
                      <p className="mt-1.5 line-clamp-5 text-[10px] leading-4 text-slate">{step.body}</p>

                      {index < PROCESS_STEPS.length - 1 ? (
                        <span
                          aria-hidden
                          className="pointer-events-none absolute top-[1.9rem] -right-2.5 z-10 flex size-5 items-center justify-center rounded-full bg-white text-teal shadow ring-1 ring-teal/25"
                        >
                          <ArrowRight weight="bold" className="size-3" />
                        </span>
                      ) : null}
                    </li>
                  </Reveal>
                )
              })}
            </ol>
          </div>
        </section>
      </Reveal>

      <Reveal beat={beat} at={2} className="flex flex-col items-center gap-0.5 py-0.5">
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-slate uppercase">
          <span className="h-px w-10 bg-linear-to-r from-transparent to-slate/40" />
          Leaves the facility
          <span className="h-px w-10 bg-linear-to-l from-transparent to-slate/40" />
        </div>
        <div className="relative flex w-full max-w-xl items-start justify-center">
          <svg aria-hidden viewBox="0 0 400 36" className="h-9 w-full text-navy/35">
            <path d="M200 0 V12" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M80 12 H320" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M80 12 V28" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M320 12 V28" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          <ArrowDown weight="bold" className="absolute top-0 size-4 text-navy/45" />
        </div>
      </Reveal>

      <Reveal beat={beat} at={3} className="grid gap-3 sm:grid-cols-2">
        {DOWNSTREAM.map((item, index) => {
          const meta = DOWNSTREAM_META[index]
          const Icon = meta.Icon
          return (
            <article
              key={item.id}
              className={cn("relative overflow-hidden rounded-2xl border p-3.5 shadow-[0_12px_28px_rgba(16,42,67,0.07)]", meta.soft)}
            >
              <div className="flex items-start gap-3">
                <span className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-2xl", meta.number)}>
                  <Icon weight="bold" className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className={cn("text-[10px] font-bold tracking-[0.12em] uppercase", meta.ink)}>Downstream · outside plant</p>
                  <h3 className="mt-1 text-sm font-bold text-navy">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate">{item.body}</p>
                </div>
              </div>
            </article>
          )
        })}
      </Reveal>

      <SourceNote>Source: Technology (p.6). Final refining is not represented as on-site.</SourceNote>
    </div>
  )
}
