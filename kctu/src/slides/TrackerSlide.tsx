import { TRACKER } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { RefSlide } from "@/components/refSlide"
import { TrackerExamplePanel, TrackerMonitorPanel, TrackerNotesPanel, TrackerSteps } from "@/components/tracker"

const LAYOUT = { logoX: 77, emblemX: 1119, titleX: 34, titleY: 71, titleSize: 42.5, subtitleSize: 27 }

export function TrackerSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={TRACKER.titleLeft} titleRight={TRACKER.titleRight} subtitle={TRACKER.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <TrackerSteps from={0} to={2} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <TrackerSteps from={3} to={5} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <TrackerMonitorPanel />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <TrackerExamplePanel />
        <TrackerNotesPanel />
      </FinanceReveal>
    </RefSlide>
  )
}
