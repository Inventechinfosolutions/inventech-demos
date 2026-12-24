import { TIMELINE } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ClipboardText, Gear, GraduationCap, MagnifyingGlass, RocketLaunch } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [MagnifyingGlass, ClipboardText, Gear, RocketLaunch, Gear, RocketLaunch, GraduationCap]
const GAP = 40
const W = (1552 - GAP * 6) / 7

export function TimelineSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={TIMELINE.titleRight} subtitle={TIMELINE.subtitle} highlight={TIMELINE.highlight} layout={LAYOUT}>
      {TIMELINE.weeks.map((week, i) => (
        <FinanceReveal key={week} show={beat >= i + 1}>
          <p className="m-0 flex items-center justify-center rounded-full bg-[#eef5fe] text-[24px] font-extrabold whitespace-nowrap text-[#0a4296] ring-2 ring-[#c4dbf5]" style={at(60 + i * (W + GAP), 262, W, 56)}>
            {week}
          </p>
        </FinanceReveal>
      ))}
      <FlowCards cards={TIMELINE.cards} icons={ICONS} beat={beat} y={334} h={416} gap={GAP} noteSize={20} />
      <FinanceReveal show={beat >= 8}>
        <Banner text={TIMELINE.banner} y={766} />
        <p className="m-0 flex items-center justify-center gap-3 text-[22px] font-semibold text-[#4a5a78]" style={at(60, 874, 1552, 40)}>
          {TIMELINE.footnote}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}
