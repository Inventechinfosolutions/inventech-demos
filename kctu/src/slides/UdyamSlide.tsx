import { UDYAM_SIGNIN } from "@/content/facts"
import { FlowCards } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { Database, DeviceMobile, Laptop, PlugsConnected } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [Laptop, PlugsConnected, DeviceMobile, Database]

export function UdyamSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={UDYAM_SIGNIN.titleRight} subtitle={UDYAM_SIGNIN.subtitle} highlight={UDYAM_SIGNIN.highlight} layout={LAYOUT}>
      <FlowCards cards={UDYAM_SIGNIN.cards} icons={ICONS} beat={beat} y={270} h={430} />
    </RefSlide>
  )
}
