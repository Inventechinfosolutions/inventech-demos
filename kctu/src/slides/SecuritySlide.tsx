import { SECURITY } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowsClockwise, FileText, ShieldCheck, Wrench } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [ShieldCheck, ShieldCheck, ArrowsClockwise, FileText, Wrench]

export function SecuritySlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={SECURITY.titleRight} subtitle={SECURITY.subtitle} highlight={SECURITY.highlight} layout={LAYOUT}>
      <p className="m-0 flex items-center justify-center text-[24px] font-extrabold text-[#4a5a78]" style={at(60, 234, 1552, 36)}>{SECURITY.meaning}</p>
      <FlowCards cards={SECURITY.cards} icons={ICONS} beat={beat} y={276} h={366} />
      <FinanceReveal show={beat >= 6}>
        <Banner text={SECURITY.banner} y={664} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 7}>
        <TakeawayRow items={SECURITY.takeaways} y={810} />
      </FinanceReveal>
    </RefSlide>
  )
}
