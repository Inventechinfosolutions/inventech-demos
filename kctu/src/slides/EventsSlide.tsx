import { EVENTS } from "@/content/facts"
import { EventsCapabilities, EventsReleaseBar, EventsRolesPanel, EventsSteps } from "@/components/events"
import { FinanceReveal } from "@/components/finance"
import { RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 76, emblemX: 1127, titleX: 37, titleY: 72, titleSize: 34, subtitleSize: 26 }

export function EventsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={EVENTS.titleLeft} titleRight={EVENTS.titleRight} subtitle={EVENTS.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <EventsSteps from={0} to={2} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <EventsSteps from={3} to={5} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <EventsCapabilities />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <EventsRolesPanel />
        <EventsReleaseBar />
      </FinanceReveal>
    </RefSlide>
  )
}
