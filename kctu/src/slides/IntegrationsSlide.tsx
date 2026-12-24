import { INTEGRATION } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { IntegrationListPanel, IntegrationOutcomesPanel, IntegrationOverviewPanel, IntegrationRfpPanel, IntegrationSteps } from "@/components/integrations"
import { RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 76, emblemX: 1120, titleX: 28, titleY: 69, titleSize: 38.4, subtitleSize: 22.7 }

export function IntegrationsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={INTEGRATION.titleLeft} titleRight={INTEGRATION.titleRight} subtitle={INTEGRATION.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <IntegrationSteps from={0} to={2} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <IntegrationSteps from={3} to={5} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <IntegrationListPanel />
        <IntegrationOverviewPanel />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <IntegrationOutcomesPanel />
        <IntegrationRfpPanel />
      </FinanceReveal>
    </RefSlide>
  )
}
