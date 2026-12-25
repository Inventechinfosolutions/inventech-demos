import { OPERATIONS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowsClockwise, ChartLineUp, Database, Headset, ShieldCheck } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [ChartLineUp, Headset, ShieldCheck, Database, ArrowsClockwise]

export function OperationsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={OPERATIONS.titleRight} subtitle={OPERATIONS.subtitle} highlight={OPERATIONS.highlight} layout={LAYOUT}>
      <FlowCards arrows={false} cards={OPERATIONS.cards} icons={ICONS} beat={beat} y={262} h={350} noteSize={26} />
      <FinanceReveal show={beat >= 6}>
        <div className="flex items-center justify-center gap-8 rounded-[24px] bg-[linear-gradient(180deg,#1d7a14,#0d5408)] text-white" style={at(60, 660, 1552, 190)}>
          <span className="text-[110px] leading-[120px] font-extrabold">{OPERATIONS.uptime}</span>
          <span className="max-w-[520px] text-[34px] leading-[44px] font-extrabold">{OPERATIONS.uptimeLabel}</span>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
