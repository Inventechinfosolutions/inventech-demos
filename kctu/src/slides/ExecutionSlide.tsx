import { EXECUTION } from "@/content/facts"
import { ExecutionOutcomesPanel, ExecutionRolesPanel, ExecutionScreensPanel, ExecutionSteps } from "@/components/execution"
import { FinanceReveal } from "@/components/finance"
import { RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 76, emblemX: 1121, titleX: 30, titleY: 66, titleSize: 35.5, subtitleSize: 23 }

export function ExecutionSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={EXECUTION.titleLeft} titleRight={EXECUTION.titleRight} subtitle={EXECUTION.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <ExecutionSteps from={0} to={2} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <ExecutionSteps from={3} to={5} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <ExecutionScreensPanel />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <ExecutionRolesPanel />
        <ExecutionOutcomesPanel />
      </FinanceReveal>
    </RefSlide>
  )
}
