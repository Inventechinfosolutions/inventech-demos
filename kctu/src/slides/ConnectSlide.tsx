import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { CONNECT } from "@/content/facts"
import { DeckHeader } from "@/components/SlideChrome"
import {
  ConnectCapabilityPanel,
  ConnectDemandPanel,
  ConnectHowRow,
  ConnectLowerRow,
  ConnectMatchBar,
  ConnectOutcomeBar,
  ConnectSideArrow,
} from "@/components/connect"
import { FinanceReveal } from "@/components/finance"
import { ease } from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function ConnectSlide({ beat }: { beat: number }) {
  const showTop = beat >= 1
  const showMid = beat >= 2
  const showLower = beat >= 3
  const showOutcome = beat >= 4
  const enter = capture ? false : { opacity: 0, y: 10 }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_70%,#f4f8fc_100%)]">
      <DeckHeader />

      <motion.div
        className="relative z-10 -mt-1 px-7 pt-0"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.4, ease }}
      >
        <h1 className="max-w-[1090px] text-[22px] leading-none font-extrabold tracking-tight whitespace-nowrap">
          <span className="text-[#143a72]">{CONNECT.titleLeft} </span>
          <span className="text-[#8d1d2c]">{CONNECT.titleRight}</span>
        </h1>
        <p className="mt-1 max-w-[1180px] text-[13.5px] leading-snug font-medium text-[#3d5674]">{CONNECT.subtitle}</p>
        <span className="mt-1 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-3 pb-0">
        <FinanceReveal show={showTop} className="relative mt-3 flex min-h-0 flex-1 items-stretch gap-2">
          <div className="flex w-[412px] shrink-0 flex-col pt-3">
            <ConnectDemandPanel />
          </div>
          <div className="relative flex min-w-0 flex-1 items-center justify-center px-1">
            <div className="absolute top-1/2 left-0 z-20 -translate-y-1/2">
              <ConnectSideArrow dir="right" />
            </div>
            <img
              src={asset(ASSETS.connectHero, 4)}
              alt="SME Connect on the Karnataka MSME Portal"
              className="h-full max-h-full w-auto max-w-full object-contain"
            />
            <div className="absolute top-1/2 right-0 z-20 -translate-y-1/2">
              <ConnectSideArrow dir="left" />
            </div>
          </div>
          <div className="flex w-[424px] shrink-0 flex-col pt-3">
            <ConnectCapabilityPanel />
          </div>
        </FinanceReveal>

        <FinanceReveal show={showMid} className="shrink-0">
          <ConnectMatchBar />
          <ConnectHowRow />
        </FinanceReveal>

        <FinanceReveal show={showLower} className="shrink-0">
          <ConnectLowerRow />
        </FinanceReveal>

        <FinanceReveal show={showOutcome} className="shrink-0">
          <ConnectOutcomeBar show={showOutcome} />
        </FinanceReveal>
      </div>
    </div>
  )
}
