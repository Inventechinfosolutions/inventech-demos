import { ASSISTANT } from "@/content/facts"
import { AssistantCapabilitiesPanel, AssistantChatPanel, AssistantResponsePanel, AssistantRfpPanel, AssistantSteps } from "@/components/assistant"
import { FinanceReveal } from "@/components/finance"
import { RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 76, emblemX: 1124, titleX: 28, titleY: 69, titleSize: 37.5, subtitleSize: 24 }

export function AssistantSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={ASSISTANT.titleLeft} titleRight={ASSISTANT.titleRight} subtitle={ASSISTANT.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <AssistantSteps from={0} to={2} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <AssistantSteps from={3} to={5} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <AssistantChatPanel />
        <AssistantResponsePanel />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <AssistantCapabilitiesPanel />
        <AssistantRfpPanel />
      </FinanceReveal>
    </RefSlide>
  )
}
