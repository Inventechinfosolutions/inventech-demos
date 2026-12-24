import { AI_GUIDE } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, SystemCard } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { ArrowRight, ArrowsClockwise, ListChecks, Robot } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const ICONS = [Robot, ListChecks, ArrowsClockwise]

export function AiGuideSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={AI_GUIDE.titleRight} subtitle={AI_GUIDE.subtitle} highlight={AI_GUIDE.highlight} layout={LAYOUT}>
      {AI_GUIDE.cards.map((card, i) => (
        <FinanceReveal key={card.title} show={beat >= i + 1}>
          <SystemCard x={60 + i * 546} y={250} w={460} h={550} tone={i} icon={ICONS[i]} {...card} />
          {i > 0 && <ArrowRight size={46} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: i * 546 - 6, top: 250 + 550 / 2 - 23 }} />}
        </FinanceReveal>
      ))}
      <FinanceReveal show={beat >= 4}>
        <Banner text={AI_GUIDE.banner} y={822} />
      </FinanceReveal>
    </RefSlide>
  )
}
