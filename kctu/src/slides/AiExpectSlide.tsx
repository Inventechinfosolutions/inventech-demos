import { AI_EXPECT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, SystemCard } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { CalendarBlank, ChartBar, ImageSquare, Lock, ShareNetwork, ThumbsUp, Translate } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const ICONS = [CalendarBlank, ShareNetwork, Translate, ImageSquare, ChartBar, Lock]

export function AiExpectSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={AI_EXPECT.titleRight} subtitle={AI_EXPECT.subtitle} highlight={AI_EXPECT.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {AI_EXPECT.cards.map((card, i) => (
          <SystemCard key={card.title} x={60 + i * 262} y={260} w={242} h={335} tone={i} icon={ICONS[i]} {...card} />
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <Banner warn text={AI_EXPECT.banner} y={620} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <div className="flex items-center justify-center gap-4 rounded-[20px] bg-[#f4ecfd] text-[28px] font-extrabold text-[#4f1d9e]" style={at(60, 726, 1552, 76)}>
          <CalendarBlank size={42} weight="fill" />
          {AI_EXPECT.release}
        </div>
        <div className="flex items-center justify-center gap-4 rounded-[20px] bg-[#eef5fe] text-[28px] font-extrabold text-[#0b1f55]" style={at(60, 822, 1552, 76)}>
          <ThumbsUp size={42} weight="fill" />
          {AI_EXPECT.outcome}
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
