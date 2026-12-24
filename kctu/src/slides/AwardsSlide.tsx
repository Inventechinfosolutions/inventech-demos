import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { AWARDS } from "@/content/facts"
import { DeckHeader } from "@/components/SlideChrome"
import { AwardsCapabilityBar, AwardsFlowRow, AwardsNoteBar, AwardsOutcomeBar } from "@/components/awards"
import { FinanceReveal } from "@/components/finance"
import { ease } from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function AwardsSlide({ beat }: { beat: number }) {
  const showDept = beat >= 1
  const showMsme = beat >= 2
  const showCaps = beat >= 3
  const showClose = beat >= 4
  const enter = capture ? false : { opacity: 0, y: 10 }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#fffdf8_58%,#f7fbf8_100%)]">
      <DeckHeader />

      <motion.div
        className="relative z-10 -mt-1 px-7 pt-0"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.4, ease }}
      >
        <h1 className="max-w-[1080px] text-[21px] leading-none font-extrabold tracking-tight whitespace-nowrap">
          <span className="text-[#143a72]">{AWARDS.titleLeft} </span>
          <span className="text-[#8d1d2c]">{AWARDS.titleRight}</span>
        </h1>
        <p className="mt-1 max-w-[1140px] text-[13.5px] leading-snug font-medium text-[#3d5674]">{AWARDS.subtitle}</p>
        <span className="mt-1 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-between gap-0.5 px-2 pt-0.5 pb-1">
        <FinanceReveal show={showDept} className="shrink-0">
          <AwardsFlowRow lane="dept" />
        </FinanceReveal>

        <FinanceReveal show={showDept} className="shrink-0">
          <img
            src={asset(ASSETS.awHero, 1)}
            alt="MSME Awards trophy, portal dashboard, podium and certificate"
            className="mx-auto h-auto max-h-[198px] w-full object-contain object-center"
          />
        </FinanceReveal>

        <FinanceReveal show={showMsme} className="shrink-0">
          <AwardsFlowRow lane="msme" />
        </FinanceReveal>

        <FinanceReveal show={showCaps} className="shrink-0 px-1">
          <AwardsCapabilityBar />
        </FinanceReveal>

        <FinanceReveal show={showClose} className="flex shrink-0 flex-col gap-1 px-1">
          <AwardsNoteBar />
          <AwardsOutcomeBar />
        </FinanceReveal>
      </div>
    </div>
  )
}
