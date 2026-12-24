import { RECORDS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { MagnifyingGlass, Megaphone, Stack, UploadSimple } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const ICONS = [UploadSimple, Megaphone, MagnifyingGlass, Stack]

export function RecordsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={RECORDS.titleRight} subtitle={RECORDS.subtitle} highlight={RECORDS.highlight} layout={LAYOUT}>
      <FlowCards cards={RECORDS.cards} icons={ICONS} beat={beat} y={260} h={460} />
      <FinanceReveal show={beat >= 5}>
        <Banner text={RECORDS.banner} y={780} />
      </FinanceReveal>
    </RefSlide>
  )
}
