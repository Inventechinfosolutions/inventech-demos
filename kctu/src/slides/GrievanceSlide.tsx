import { GRIEVANCE } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import {
  GrievanceBenefitsPanel,
  GrievanceEntry,
  GrievanceFeedbackFlow,
  GrievanceRedressalFlow,
  GrievanceReviewPanel,
  GrievanceScopePanel,
} from "@/components/grievance"
import { RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 76, emblemX: 1143, titleX: 34, titleY: 71, titleSize: 41.8, subtitleSize: 25.9 }

export function GrievanceSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={GRIEVANCE.titleLeft} titleRight={GRIEVANCE.titleRight} subtitle={GRIEVANCE.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <GrievanceEntry />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <GrievanceFeedbackFlow />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <GrievanceRedressalFlow />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <GrievanceReviewPanel />
        <GrievanceScopePanel />
        <GrievanceBenefitsPanel />
      </FinanceReveal>
    </RefSlide>
  )
}
