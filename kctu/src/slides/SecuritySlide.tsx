import { SECURITY } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, TakeawayRow } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { ArrowsClockwise, FileText, ShieldCheck, Wrench } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [ShieldCheck, ShieldCheck, ArrowsClockwise, Wrench, FileText]

export function SecuritySlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={SECURITY.titleRight} subtitle={SECURITY.subtitle} highlight={SECURITY.highlight} layout={LAYOUT}>
      <FlowCards cards={SECURITY.cards} icons={ICONS} beat={beat} y={255} h={370} />
      <FinanceReveal show={beat >= 6}>
        <Banner text={SECURITY.banner} y={664} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 7}>
        <TakeawayRow items={SECURITY.takeaways} y={810} />
      </FinanceReveal>
    </RefSlide>
  )
}
