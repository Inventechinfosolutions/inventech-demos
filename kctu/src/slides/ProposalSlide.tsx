import { PROPOSAL } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { ProposalOutcomePanel, ProposalPointsPanel, ProposalRolesPanel, ProposalSteps } from "@/components/proposal"
import { RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 54, emblemX: 1054, titleX: 49, titleY: 79, titleSize: 40.6, subtitleSize: 26.6, ribbon: false }

export function ProposalSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={PROPOSAL.titleLeft} titleRight={PROPOSAL.titleRight} subtitle={PROPOSAL.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <ProposalSteps from={0} to={2} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <ProposalSteps from={3} to={3} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <ProposalSteps from={4} to={6} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <ProposalRolesPanel />
        <ProposalPointsPanel />
        <ProposalOutcomePanel />
      </FinanceReveal>
    </RefSlide>
  )
}
