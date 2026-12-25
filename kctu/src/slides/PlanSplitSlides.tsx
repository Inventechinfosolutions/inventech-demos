import { RELEASES, SUPPORT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, ListCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { BookOpen, GraduationCap, Headset, RocketLaunch, UploadSimple } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"

export function ReleasesSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={TITLE} titleRight={RELEASES.titleRight} subtitle={RELEASES.subtitle} highlight={RELEASES.highlight} layout={LAYOUT}>
      <ListCards cards={RELEASES.cards} icons={[RocketLaunch, RocketLaunch]} beat={beat} y={240} h={590} arrows={false} />
      <FinanceReveal show={beat >= 3}>
        <p className="m-0 flex items-center justify-center text-[23px] font-extrabold text-[#b23f00]" style={at(60, 848, 1552, 44)}>{RELEASES.note}</p>
      </FinanceReveal>
    </RefSlide>
  )
}

export function SupportSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={TITLE} titleRight={SUPPORT.titleRight} subtitle={SUPPORT.subtitle} highlight={SUPPORT.highlight} layout={LAYOUT}>
      <FlowCards arrows={false} cards={SUPPORT.cards} icons={[BookOpen, GraduationCap, Headset, UploadSimple]} beat={beat} y={270} h={500} noteSize={25} />
      <FinanceReveal show={beat >= 5}>
        <Banner text={SUPPORT.banner} y={808} />
      </FinanceReveal>
    </RefSlide>
  )
}
