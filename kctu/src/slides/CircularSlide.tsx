import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { CIRCULAR, CIRCULAR_CARDS } from "@/content/facts"
import { DeckHeader } from "@/components/SlideChrome"
import { CircularDetailCard, CircularOutcomeBar, CircularProcessRow } from "@/components/circular"
import { FinanceReveal } from "@/components/finance"
import { ease } from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function CircularSlide({ beat }: { beat: number }) {
  const showHero = beat >= 1
  const showFlow = beat >= 2
  const showCards = beat >= 3
  const showOutcome = beat >= 4
  const enter = capture ? false : { opacity: 0, y: 10 }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f4fbf6_72%,#f7fbff_100%)]">
      <DeckHeader />

      <motion.div
        className="relative z-10 -mt-1 px-7 pt-0"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.4, ease }}
      >
        <h1 className="max-w-[1120px] text-[21px] leading-none font-extrabold tracking-tight whitespace-nowrap">
          <span className="text-[#143a72]">{CIRCULAR.titleLeft} </span>
          <span className="text-[#1a7a34]">{CIRCULAR.titleRight}</span>
        </h1>
        <p className="mt-1 max-w-[1140px] text-[13.5px] leading-snug font-medium text-[#3d5674]">{CIRCULAR.subtitle}</p>
        <span className="mt-1 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-2 pb-0">
        <FinanceReveal show={showHero} className="shrink-0 px-0 pt-0.5">
          <img
            src={asset(ASSETS.ceHero, 2)}
            alt="Circular economy linking MSME waste generators and approved recyclers"
            className="h-auto w-full object-contain object-center"
          />
        </FinanceReveal>

        <FinanceReveal show={showFlow} className="shrink-0">
          <CircularProcessRow />
        </FinanceReveal>

        <FinanceReveal show={showCards} className="flex min-h-0 flex-1 flex-col px-1 pt-1.5">
          <div className="grid min-h-[162px] flex-1 grid-cols-3 gap-2">
            {CIRCULAR_CARDS.map((card) => (
              <CircularDetailCard key={card.id} card={card} />
            ))}
          </div>
        </FinanceReveal>

        <CircularOutcomeBar show={showOutcome} />
      </div>
    </div>
  )
}
