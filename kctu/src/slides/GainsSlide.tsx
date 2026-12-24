import { GAINS } from "@/content/facts"
import { FlowCards } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { ArrowsClockwise, Bank, Devices, Lightning, SealCheck } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [SealCheck, ArrowsClockwise, Lightning, Bank, Devices]

export function GainsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={GAINS.titleRight} subtitle={GAINS.subtitle} highlight={GAINS.highlight} layout={LAYOUT}>
      <FlowCards arrows={false} cards={GAINS.cards} icons={ICONS} beat={beat} y={270} h={430} />
    </RefSlide>
  )
}
