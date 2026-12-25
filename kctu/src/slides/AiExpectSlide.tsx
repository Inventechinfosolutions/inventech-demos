import { AI_EXPECT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { SystemCard } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { CalendarBlank, ChartBar, ImageSquare, Lock, ShareNetwork, ThumbsUp, Translate, WarningCircle, XCircle } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const ICONS = [CalendarBlank, ShareNetwork, Translate, ImageSquare, ChartBar, Lock]

export function AiExpectSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={AI_EXPECT.titleRight} subtitle={AI_EXPECT.subtitle} highlight={AI_EXPECT.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {AI_EXPECT.cards.map((card, i) => (
          <SystemCard key={card.title} x={60 + i * 262} y={250} w={242} h={366} tone={i} icon={ICONS[i]} {...card} />
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <div className="flex flex-col items-center justify-center gap-3 rounded-[20px] bg-[linear-gradient(180deg,#d9540a,#b23f00)] text-white" style={at(60, 632, 1552, 190)}>
          <p className="m-0 flex items-center gap-4 text-[31px] font-extrabold">
            <WarningCircle size={46} weight="fill" />
            {AI_EXPECT.limitsTitle}
          </p>
          <div className="grid w-full grid-cols-2 gap-3 px-6">
            {AI_EXPECT.limits.map((limit) => (
              <span key={limit} className="flex items-center justify-center gap-2 rounded-full bg-white px-5 py-1.5 text-[22px] font-extrabold whitespace-nowrap text-[#b23f00]">
                <XCircle size={26} weight="fill" />
                {limit}
              </span>
            ))}
          </div>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <div className="flex items-center justify-center gap-4 rounded-[20px] bg-[#eef5fe] text-[28px] font-extrabold text-[#0b1f55]" style={at(60, 834, 1552, 70)}>
          <ThumbsUp size={42} weight="fill" />
          {AI_EXPECT.outcome}
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
