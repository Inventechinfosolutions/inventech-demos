import { RAMP } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { RampNotesBar, RampOutcomesPanel, RampProcessPanel, RampStructurePanel, RampTargetsPanel } from "@/components/ramp"
import { RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 82, emblemX: 1154, titleX: 33, titleY: 66, titleSize: 43, subtitleSize: 23.8 }

export function RampSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={RAMP.titleLeft} titleRight={RAMP.titleRight} subtitle={RAMP.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <RampProcessPanel />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <RampStructurePanel />
        <RampTargetsPanel />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <RampOutcomesPanel />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <RampNotesBar />
      </FinanceReveal>
    </RefSlide>
  )
}
