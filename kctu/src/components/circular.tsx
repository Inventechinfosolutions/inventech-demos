import { ASSETS } from "@/content/registry"
import { CIRCULAR, CIRCULAR_CARDS, CIRCULAR_OUTCOMES, CIRCULAR_STEPS } from "@/content/facts"
import { CheckCircle } from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

const CE_VERSION = 2

const STEP_ICONS = {
  list: ASSETS.ceIconList,
  id: ASSETS.ceIconId,
  shield: ASSETS.ceIconShield,
  search: ASSETS.ceIconSearch,
  chat: ASSETS.ceIconChat,
  clear: ASSETS.ceIconClear,
} as const

const CARD_ICONS = {
  waste: ASSETS.ceIconWaste,
  docs: ASSETS.ceIconDocs,
  dash: ASSETS.ceIconDash,
} as const

const HEAD_ICONS = {
  waste: ASSETS.ceIconHeadWaste,
  docs: ASSETS.ceIconHeadDocs,
  dash: ASSETS.ceIconHeadDash,
} as const

const OUTCOME_ICONS = {
  reuse: ASSETS.ceIconReuse,
  factory: ASSETS.ceIconFactory,
  hand: ASSETS.ceIconHand,
  chart: ASSETS.ceIconChart,
  release: ASSETS.ceIconRelease,
} as const

const STEP_TONE = {
  blue: { card: "bg-[#f4f9ff] ring-[#b9d4f2]", num: "bg-[#1d6fd4]", title: "text-[#143a72]" },
  purple: { card: "bg-[#f8f4fd] ring-[#d7c6ef]", num: "bg-[#6d3aa3]", title: "text-[#5b2d8e]" },
  orange: { card: "bg-[#fff8f1] ring-[#f0d2b0]", num: "bg-[#e07a1f]", title: "text-[#c45f10]" },
  green: { card: "bg-[#f3fbf5] ring-[#c5e4cc]", num: "bg-[#2f9a45]", title: "text-[#1f7a38]" },
} as const

const CARD_TONE = {
  navy: { head: "bg-[#143a72]", card: "bg-[#f4f9ff] ring-[#c9ddf4]" },
  purple: { head: "bg-[#5b2d8e]", card: "bg-[#f8f4fd] ring-[#e0d4f2]" },
  green: { head: "bg-[#1f7a38]", card: "bg-[#f3fbf5] ring-[#cfe8d4]" },
} as const

function Mark({ src, className }: { src: string; className?: string }) {
  return <img src={asset(src, CE_VERSION)} alt="" className={cn("object-contain", className)} />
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

export function CircularProcessRow() {
  return (
    <div className="flex shrink-0 items-stretch gap-2 px-1 pt-2">
      <div className="flex w-[156px] shrink-0 items-center gap-2 bg-[#143a72] py-2 pr-8 pl-3 text-white [clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)]">
        <Mark src={ASSETS.ceIconGear} className="size-9 shrink-0" />
        <p className="text-[14px] leading-[1.1] font-extrabold">
          <span className="block">{CIRCULAR.flow}</span>
          <span className="block">{CIRCULAR.flowSub}</span>
        </p>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-6 gap-3">
        {CIRCULAR_STEPS.map((step, index) => {
          const tone = STEP_TONE[step.tone]
          return (
            <article key={step.id} className={cn("relative flex min-h-[124px] flex-col rounded-[14px] px-1.5 pt-2.5 pb-2 ring-[1.5px]", tone.card)}>
              <span className={cn("absolute top-1.5 left-1.5 flex size-[22px] items-center justify-center rounded-full text-[13px] font-extrabold text-white", tone.num)}>
                {step.n}
              </span>
              <Mark src={STEP_ICONS[step.icon]} className="absolute top-1.5 right-1.5 size-7" />
              <Lines text={step.title} className={cn("mt-5 px-1 text-center text-[13px] leading-[1.08] font-extrabold", tone.title)} />
              <p className="mt-1 text-center text-[13px] leading-[1.12] font-medium text-[#2a4464]">{step.body}</p>
              {index < CIRCULAR_STEPS.length - 1 ? (
                <span className="absolute top-1/2 -right-[13px] z-10 -translate-y-1/2">
                  <svg aria-hidden viewBox="0 0 12 16" className="h-4 w-3">
                    <path d="M1 1.2 11 8 1 14.8Z" fill="#2b86d4" />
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

export function CircularDetailCard({ card }: { card: (typeof CIRCULAR_CARDS)[number] }) {
  const tone = CARD_TONE[card.tone]
  return (
    <section className={cn("flex min-h-0 flex-1 flex-col overflow-hidden rounded-[14px] ring-1", tone.card)}>
      <div className={cn("flex items-center gap-2 px-3 py-1.5 text-[14px] leading-tight font-extrabold text-white", tone.head)}>
        <Mark src={HEAD_ICONS[card.icon]} className={cn("shrink-0", card.icon === "dash" ? "h-5 w-6" : "h-5 w-6")} />
        <span>{card.title}</span>
      </div>
      <div className="flex min-h-0 flex-1 items-stretch gap-3 px-3 py-2">
        <Mark src={CARD_ICONS[card.icon]} className={cn("my-auto shrink-0", card.icon === "dash" ? "h-[96px] w-[142px]" : "h-[96px] w-[74px]")} />
        <ul className="flex min-w-0 flex-1 flex-col justify-evenly">
          {card.items.map((item) => (
            <li key={item} className="flex items-start gap-1.5">
              <CheckCircle weight="fill" className="mt-[1px] size-4 shrink-0 text-[#2f8a3c]" />
              <span className="text-[13px] leading-[1.15] font-semibold text-[#1d3354]">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function CircularOutcomeBar({ show }: { show: boolean }) {
  return (
    <div className={cn("px-1 pt-1.5 pb-2", show ? "opacity-100" : "opacity-0")}>
      <div className="flex h-[70px] items-stretch overflow-hidden rounded-[16px] bg-[#f7fbff] ring-[1.5px] ring-[#d5e3f2]">
        <div className="flex w-[196px] shrink-0 items-center gap-2 bg-[#1f7a34] py-2 pr-7 pl-3 text-white [clip-path:polygon(0_0,90%_0,100%_50%,90%_100%,0_100%)]">
          <Mark src={ASSETS.ceIconTarget} className="size-9 shrink-0" />
          <p className="text-[16px] leading-tight font-extrabold whitespace-nowrap">{CIRCULAR.outcome}</p>
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-5 items-center">
          {CIRCULAR_OUTCOMES.map((item) => (
            <div
              key={item.id}
              className={cn(
                "mx-0.5 flex h-[56px] items-center gap-1.5 px-1.5",
                item.id === "release" ? "rounded-[12px] bg-[#f3eefe]" : "border-l border-[#e1ebf4]",
              )}
            >
              <Mark src={OUTCOME_ICONS[item.icon]} className="size-8 shrink-0" />
              <Lines
                text={item.text}
                className={cn(
                  "text-[13px] leading-[1.08] font-semibold",
                  item.id === "release" ? "text-[#5b2d8e]" : "text-[#1d3354]",
                )}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
