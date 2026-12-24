import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { FINANCE, FINANCE_STEPS } from "@/content/facts"
import { DeckHeader } from "@/components/SlideChrome"
import { SectionPill } from "@/components/assessment"
import {
  FinanceCreditPanel,
  FinanceDiscoverPanel,
  FinanceDownArrow,
  FinancePartnersPanel,
  FinancePointsBar,
  FinanceProductsPanel,
  FinanceReveal,
  FinanceSideArrow,
  FinanceStepRow,
} from "@/components/finance"
import { ease } from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function FinanceSlide({ beat }: { beat: number }) {
  const showLeft = beat >= 1
  const showCenter = beat >= 2
  const showRight = beat >= 3
  const showPoints = beat >= 4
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
        <h1 className="max-w-[1088px] text-[24px] leading-none font-extrabold tracking-tight whitespace-nowrap">
          <span className="text-[#143a72]">{FINANCE.titleLeft} </span>
          <span className="text-[#8d1d2c]">{FINANCE.titleRight}</span>
        </h1>
        <p className="mt-1 text-[15px] leading-snug font-medium text-[#3d5674]">{FINANCE.subtitle}</p>
        <span className="mt-1 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 mt-3 flex min-h-0 flex-1 items-stretch gap-1 px-2.5 pb-1">
        <FinanceReveal show={showLeft} className="flex w-[400px] shrink-0 flex-col gap-2.5 pt-2">
          <FinanceDiscoverPanel />
          <FinancePartnersPanel />
          <FinanceCreditPanel />
        </FinanceReveal>

        <FinanceSideArrow show={showCenter} className="w-4 shrink-0" />

        <FinanceReveal show={showCenter} className="flex min-w-0 flex-1 flex-col pt-1">
          <div className="flex min-h-0 flex-1 items-start justify-center pb-2.5">
            <img
              src={asset(ASSETS.financeHero, 1)}
              alt="Access to Finance and Credit Facilitation on the Karnataka MSME Portal"
              className="h-full w-auto max-w-full object-contain"
            />
          </div>
          <FinanceProductsPanel />
        </FinanceReveal>

        <FinanceSideArrow show={showRight} className="w-4 shrink-0" />

        <FinanceReveal show={showRight} className="relative flex w-[548px] shrink-0 flex-col rounded-[16px] bg-[#f8f4fc] px-2 pt-5 pb-1.5 ring-1 ring-[#e0d4f0]">
          <SectionPill tone="purple" className="absolute -top-3 left-3 px-3 py-1 text-[13px]">
            <span className="mr-1.5 inline-flex size-5 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-[#5b2d8e]">
              B
            </span>
            {FINANCE.process}
          </SectionPill>
          <div className="flex min-h-0 flex-1 flex-col justify-between pt-0.5">
            {FINANCE_STEPS.map((step, index) => (
              <div key={step.id} className="flex flex-col">
                <FinanceStepRow
                  n={index + 1}
                  title={step.title}
                  body={step.body}
                  icon={step.icon}
                  tone={step.tone}
                  items={step.items}
                />
                {index < FINANCE_STEPS.length - 1 ? <FinanceDownArrow /> : null}
              </div>
            ))}
          </div>
        </FinanceReveal>
      </div>

      <FinancePointsBar show={showPoints} />
    </div>
  )
}
