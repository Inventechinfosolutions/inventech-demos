import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { BDSP } from "@/content/facts"
import { DeckHeader } from "@/components/SlideChrome"
import { BdspEmpanelPanel, BdspMarketPanel, BdspOutcomeBar, BdspServicesPanel } from "@/components/bdsp"
import { FinanceReveal } from "@/components/finance"
import { ease } from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function BdspSlide({ beat }: { beat: number }) {
  const showLeft = beat >= 1
  const showCenter = beat >= 2
  const showRight = beat >= 3
  const showOutcome = beat >= 4
  const enter = capture ? false : { opacity: 0, y: 10 }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_68%,#f4f8fc_100%)]">
      <DeckHeader />

      <motion.div
        className="relative z-10 -mt-1 px-7 pt-0"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.4, ease }}
      >
        <h1 className="max-w-[1088px] text-[23px] leading-none font-extrabold tracking-tight whitespace-nowrap">
          <span className="text-[#143a72]">{BDSP.titleLeft} </span>
          <span className="text-[#8d1d2c]">{BDSP.titleRight}</span>
        </h1>
        <p className="mt-1 max-w-[1120px] text-[14px] leading-snug font-medium text-[#3d5674]">{BDSP.subtitle}</p>
        <span className="mt-1 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 mt-3 flex min-h-0 flex-1 items-stretch gap-2.5 px-3 pb-1">
        <FinanceReveal show={showLeft} className="flex w-[448px] shrink-0 flex-col pt-3">
          <BdspEmpanelPanel />
        </FinanceReveal>

        <FinanceReveal show={showCenter} className="flex min-w-0 flex-1 flex-col pt-1">
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <img
              src={asset(ASSETS.bdspHero, 3)}
              alt="BDSP Marketplace on the Karnataka MSME Portal"
              className="h-full w-auto max-w-full object-contain"
            />
          </div>
          <BdspServicesPanel />
        </FinanceReveal>

        <FinanceReveal show={showRight} className="flex w-[468px] shrink-0 flex-col pt-3">
          <BdspMarketPanel />
        </FinanceReveal>
      </div>

      <FinanceReveal show={showOutcome}>
        <BdspOutcomeBar show={showOutcome} />
      </FinanceReveal>
    </div>
  )
}
