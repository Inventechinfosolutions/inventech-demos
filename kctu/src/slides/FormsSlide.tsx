import { FORMS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FormsBenefitsPanel, FormsBuilderPanel, FormsCapabilitiesPanel, FormsExamplePanel, FormsSteps } from "@/components/forms"
import { RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 76, emblemX: 1144, titleX: 29, titleY: 71, titleSize: 40.2, subtitleSize: 25.2 }

export function FormsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={FORMS.titleLeft} titleRight={FORMS.titleRight} subtitle={FORMS.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <FormsSteps from={0} to={2} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <FormsSteps from={3} to={5} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <FormsBuilderPanel />
        <FormsExamplePanel />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <FormsCapabilitiesPanel />
        <FormsBenefitsPanel />
      </FinanceReveal>
    </RefSlide>
  )
}
