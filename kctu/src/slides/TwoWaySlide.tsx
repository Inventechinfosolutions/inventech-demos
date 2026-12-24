import { TWO_WAY } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, SystemCard, TwoWayLink } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { IdentificationCard, Laptop } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }

export function TwoWaySlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={TWO_WAY.titleRight} subtitle={TWO_WAY.subtitle} highlight={TWO_WAY.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <SystemCard x={110} y={260} w={560} h={470} tone={3} icon={IdentificationCard} {...TWO_WAY.udyam} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <TwoWayLink x={702} y={420} w={268} label={TWO_WAY.apiLink} />
        <SystemCard x={1002} y={260} w={560} h={470} tone={0} icon={Laptop} {...TWO_WAY.portal} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <Banner text={TWO_WAY.banner} y={766} />
      </FinanceReveal>
    </RefSlide>
  )
}
