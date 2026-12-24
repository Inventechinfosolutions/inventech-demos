import { DPR } from "@/content/facts"
import { DprExamplePanel, DprFundingPanel, DprOutcomesPanel, DprReleasePanel, DprSteps } from "@/components/dpr"
import { FinanceReveal } from "@/components/finance"
import { RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 76, emblemX: 1124, titleX: 28, titleY: 73, titleSize: 40.8, subtitleSize: 25.5 }

export function DprSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={DPR.titleLeft} titleRight={DPR.titleRight} subtitle={DPR.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <DprSteps from={0} to={2} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <DprSteps from={3} to={5} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <DprExamplePanel />
        <DprReleasePanel />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <DprFundingPanel />
        <DprOutcomesPanel />
      </FinanceReveal>
    </RefSlide>
  )
}
