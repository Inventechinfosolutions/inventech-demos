import { ASSETS } from "@/content/registry"
import {
  DIRECTORIES,
  DIRECTORY_CAPABILITIES,
  DIRECTORY_FILTERS,
  DIRECTORY_NOTES,
  DIRECTORY_OUTCOMES,
  DIRECTORY_PANELS,
  DIRECTORY_STEPS,
} from "@/content/facts"
import { CheckCircle, Factory, GearSix, Globe, Info } from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

const DIR_VERSION = 3

const PANEL_ART = {
  anchor: ASSETS.dirFactoryAnchor,
  ancillary: ASSETS.dirFactoryAncillary,
  export: ASSETS.dirExport,
} as const

const CAP_ICONS = {
  search: ASSETS.dirIconSearch,
  grid: ASSETS.dirIconGrid,
  download: ASSETS.dirIconDownload,
  report: ASSETS.dirIconReport,
} as const

const FILTER_ICONS = {
  building: ASSETS.dirIconBuilding,
  layers: ASSETS.dirIconLayers,
  pin: ASSETS.dirIconPin,
  gear: ASSETS.dirIconGear,
  medal: ASSETS.dirIconMedal,
  globe: ASSETS.dirIconGlobe,
} as const

const STEP_ICONS = {
  profile: ASSETS.dirIconProfile,
  db: ASSETS.dirIconDb,
  find: ASSETS.dirIconFind,
  discover: ASSETS.dirIconDiscover,
  handshake: ASSETS.dirIconHandshake,
} as const

const OUTCOME_ICONS = {
  factory: ASSETS.dirIconOutFactory,
  globe: ASSETS.dirIconOutGlobe,
  people: ASSETS.dirIconOutPeople,
  chart: ASSETS.dirIconOutChart,
  calendar: ASSETS.dirIconOutCalendar,
} as const

const PANEL_TONE = {
  navy: {
    pill: "bg-[#143a72]",
    card: "bg-[#eef6fc] ring-[#c5daf0]",
    intro: "text-[#143a72]",
    bullet: "bg-[#1d6fd4]",
  },
  purple: {
    pill: "bg-[#5b2d8e]",
    card: "bg-[#f6f1fb] ring-[#ddd0ef]",
    intro: "text-[#5b2d8e]",
    bullet: "bg-[#6d3aa3]",
  },
  green: {
    pill: "bg-[#1f7a38]",
    card: "bg-[#f1faf3] ring-[#c9e6d0]",
    intro: "text-[#1f7a38]",
    bullet: "bg-[#2f9a45]",
  },
} as const

const STEP_TONE = {
  blue: { card: "bg-[#f4f9ff] ring-[#cfe0f4]", num: "bg-[#1d6fd4]", title: "text-[#143a72]" },
  purple: { card: "bg-[#f8f4fd] ring-[#e0d4f2]", num: "bg-[#6d3aa3]", title: "text-[#5b2d8e]" },
  orange: { card: "bg-[#fff8f1] ring-[#f0dcc4]", num: "bg-[#e07a1f]", title: "text-[#c45f10]" },
  green: { card: "bg-[#f3fbf5] ring-[#cfe8d4]", num: "bg-[#2f9a45]", title: "text-[#1f7a38]" },
} as const

function Mark({ src, className }: { src: string; className?: string }) {
  return <img src={asset(src, DIR_VERSION)} alt="" className={cn("object-contain", className)} />
}

function Lines({ text, className }: { text: string; className?: string }) {
  return (
    <p className={className}>
      {text.split("\n").map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </p>
  )
}

export function DirectoryCurveArrow({ side }: { side: "left" | "right" }) {
  return (
    <svg aria-hidden viewBox="0 0 108 52" className="h-[44px] w-[92px]">
      {side === "left" ? (
        <>
          <path d="M6 12c28-2 48 8 68 24" fill="none" stroke="#7c4dff" strokeWidth="8" strokeLinecap="round" />
          <path d="M70 26 102 38 68 46Z" fill="#7c4dff" />
        </>
      ) : (
        <>
          <path d="M102 12C74 10 54 20 34 36" fill="none" stroke="#7c4dff" strokeWidth="8" strokeLinecap="round" />
          <path d="M38 26 6 38 40 46Z" fill="#7c4dff" />
        </>
      )}
    </svg>
  )
}

export function DirectoryPanel({ panel }: { panel: (typeof DIRECTORY_PANELS)[number] }) {
  const tone = PANEL_TONE[panel.tone]
  const Icon = panel.id === "anchor" ? Factory : panel.id === "ancillary" ? GearSix : Globe
  const compact = panel.id === "ancillary"

  return (
    <section className={cn("relative flex h-full flex-col rounded-[18px] px-2.5 pt-[46px] pb-2 ring-1", tone.card)}>
      <div
        className={cn(
          "absolute top-1.5 right-3 left-3 flex h-[40px] items-center gap-2 rounded-full px-3 text-white shadow-sm",
          tone.pill,
        )}
      >
        <Icon weight="fill" className="size-6 shrink-0" />
        <div className="min-w-0">
          <p className="truncate text-[14px] leading-none font-extrabold">{panel.title}</p>
          <p className="mt-0.5 text-[13px] leading-none font-semibold text-white/90">{panel.subtitle}</p>
        </div>
      </div>
      <div className={cn("flex min-h-0 flex-1 items-center gap-2")}>
        <Mark
          src={PANEL_ART[panel.art]}
          className={cn("shrink-0 self-center", compact ? "h-[112px] w-[132px]" : "h-[188px] w-[168px]")}
        />
        <div className="flex min-w-0 flex-1 flex-col rounded-[12px] bg-white/95 px-2 py-1.5 ring-1 ring-white">
          <p className={cn("text-[13px] leading-[1.15] font-extrabold", tone.intro)}>{panel.intro}</p>
          <ul className="mt-1 flex flex-col gap-[3px]">
            {panel.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-1.5">
                <span className={cn("mt-[5px] size-[7px] shrink-0 rounded-[2px]", tone.bullet)} />
                <span className="text-[13px] leading-[1.15] font-semibold text-[#24384f]">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function DirectoryCapabilityBar() {
  return (
    <section className="relative flex h-full flex-col rounded-[16px] bg-white px-2 pt-7 pb-1.5 ring-1 ring-[#d3e3f3]">
      <div className="absolute -top-0.5 left-3 rounded-full bg-[#143a72] px-3 py-1 text-[13px] leading-none font-extrabold text-white">
        {DIRECTORIES.capabilities}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-4 items-center">
        {DIRECTORY_CAPABILITIES.map((item, index) => (
          <div
            key={item.id}
            className={cn("flex h-full flex-col items-center justify-center gap-1 px-1", index > 0 && "border-l border-[#e1ebf4]")}
          >
            <Mark src={CAP_ICONS[item.icon]} className="h-8 w-8" />
            <Lines text={item.label} className="text-center text-[13px] leading-[1.08] font-bold text-[#1d3354]" />
          </div>
        ))}
      </div>
    </section>
  )
}

export function DirectoryFilterBar() {
  return (
    <section className="relative flex h-full flex-col rounded-[16px] bg-white px-2 pt-7 pb-1.5 ring-1 ring-[#d3e3f3]">
      <div className="absolute -top-0.5 left-3 rounded-full bg-[#143a72] px-3 py-1 text-[13px] leading-none font-extrabold text-white">
        {DIRECTORIES.filters}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-6 items-center">
        {DIRECTORY_FILTERS.map((item, index) => (
          <div
            key={item.id}
            className={cn("flex h-full flex-col items-center justify-center gap-1 px-0.5", index > 0 && "border-l border-[#e1ebf4]")}
          >
            <Mark src={FILTER_ICONS[item.icon]} className="h-7 w-7" />
            <Lines text={item.label} className="text-center text-[13px] leading-[1.08] font-bold text-[#1d3354]" />
          </div>
        ))}
      </div>
    </section>
  )
}

export function DirectoryProcessRow() {
  return (
    <div className="flex shrink-0 items-stretch gap-1.5 px-1 pt-1.5">
      <div className="flex w-[108px] shrink-0 flex-col items-center justify-center rounded-[14px] bg-[#143a72] px-2 text-center text-white">
        <p className="text-[13px] leading-tight font-extrabold">{DIRECTORIES.process}</p>
        <p className="text-[13px] leading-tight font-semibold text-white/90">{DIRECTORIES.processSub}</p>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-5 gap-1.5">
        {DIRECTORY_STEPS.map((step, index) => {
          const tone = STEP_TONE[step.tone]
          return (
            <article key={step.id} className={cn("relative flex min-h-[92px] items-start gap-1.5 rounded-[12px] px-1.5 py-1.5 ring-1", tone.card)}>
              <span className={cn("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold text-white", tone.num)}>
                {step.n}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start gap-1">
                  <Mark src={STEP_ICONS[step.icon]} className="mt-0.5 size-6 shrink-0" />
                  <Lines text={step.title} className={cn("text-[13px] leading-[1.08] font-extrabold", tone.title)} />
                </div>
                <p className="mt-0.5 text-[13px] leading-[1.12] font-medium text-[#2a4464]">{step.body}</p>
              </div>
              {index < DIRECTORY_STEPS.length - 1 ? (
                <span className="absolute top-1/2 -right-[8px] z-10 -translate-y-1/2">
                  <svg aria-hidden viewBox="0 0 10 12" className="h-3 w-2.5">
                    <path d="M1 1.2 9 6 1 10.8Z" fill="#2b86d4" />
                  </svg>
                </span>
              ) : null}
            </article>
          )
        })}
      </div>
    </div>
  )
}

export function DirectoryNotesBar() {
  return (
    <div className="px-1 pt-1.5">
      <div className="flex items-stretch gap-2 rounded-[14px] bg-[#f7fbff] px-2 py-1.5 ring-1 ring-[#d5e3f2]">
        <div className="flex w-[168px] shrink-0 items-center gap-1.5 rounded-[12px] bg-[#143a72] px-2 text-white">
          <Info weight="fill" className="size-5 shrink-0" />
          <p className="text-[13px] leading-tight font-extrabold">{DIRECTORIES.notes}</p>
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-5 gap-1.5">
          {DIRECTORY_NOTES.map((note) => (
            <div key={note} className="flex items-start gap-1">
              <CheckCircle weight="fill" className="mt-[1px] size-4 shrink-0 text-[#2f8a3c]" />
              <p className="text-[13px] leading-[1.12] font-semibold text-[#1d3354]">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DirectoryOutcomeBar({ show }: { show: boolean }) {
  return (
    <div className={cn("px-1 pt-1.5 pb-2", show ? "opacity-100" : "opacity-0")}>
      <div className="flex h-[62px] items-stretch overflow-hidden rounded-[16px] bg-[#f7fbff] ring-[1.5px] ring-[#d5e3f2]">
        <div className="flex w-[148px] shrink-0 items-center gap-2 bg-[#2f7a3a] px-3 text-white">
          <span className="flex size-7 items-center justify-center rounded-full bg-white/15">
            <CheckCircle weight="fill" className="size-5" />
          </span>
          <p className="text-[14px] leading-tight font-extrabold">{DIRECTORIES.outcome}</p>
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-5 items-center">
          {DIRECTORY_OUTCOMES.map((item) => (
            <div
              key={item.id}
              className={cn(
                "mx-0.5 flex h-[50px] items-center gap-1.5 px-1.5",
                item.id === "release" ? "rounded-[12px] bg-[#f3eefe]" : "border-l border-[#e1ebf4]",
              )}
            >
              <Mark src={OUTCOME_ICONS[item.icon]} className="size-8 shrink-0" />
              <Lines text={item.text} className="text-[13px] leading-[1.08] font-semibold text-[#1d3354]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
