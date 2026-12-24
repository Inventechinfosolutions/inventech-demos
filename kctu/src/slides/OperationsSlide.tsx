import { OPERATIONS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards, TakeawayRow } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { ArrowsClockwise, ChartLineUp, Database, Headset, ShieldCheck } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [ChartLineUp, Headset, ShieldCheck, Database, ArrowsClockwise]

export function OperationsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={OPERATIONS.titleRight} subtitle={OPERATIONS.subtitle} highlight={OPERATIONS.highlight} layout={LAYOUT}>
      <FlowCards arrows={false} cards={OPERATIONS.cards} icons={ICONS} beat={beat} y={305} h={350} noteSize={26} />
      <FinanceReveal show={beat >= 6}>
        <TakeawayRow items={OPERATIONS.takeaways} y={735} />
      </FinanceReveal>
    </RefSlide>
  )
}
