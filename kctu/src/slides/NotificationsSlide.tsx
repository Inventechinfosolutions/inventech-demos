import { NOTIFY } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import {
  NotifyCapabilitiesPanel,
  NotifyCollateralPanel,
  NotifyExamplePanel,
  NotifyFlowPanel,
  NotifyRfpPanel,
  NotifySteps,
} from "@/components/notifications"
import { RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 74, emblemX: 1115, titleX: 32, titleY: 70, titleSize: 31.2, subtitleSize: 23.7 }

export function NotificationsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={NOTIFY.titleLeft} titleRight={NOTIFY.titleRight} subtitle={NOTIFY.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <NotifySteps from={0} to={2} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <NotifySteps from={3} to={5} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <NotifyExamplePanel />
        <NotifyFlowPanel />
        <NotifyCollateralPanel />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <NotifyCapabilitiesPanel />
        <NotifyRfpPanel />
      </FinanceReveal>
    </RefSlide>
  )
}
