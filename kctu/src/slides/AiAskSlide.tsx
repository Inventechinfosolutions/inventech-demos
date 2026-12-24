import { AI_ASK } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { SystemCard } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { ArrowRight, ChatCircleDots, Devices, Translate } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const ICONS = [Devices, Translate, ChatCircleDots]

export function AiAskSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={AI_ASK.titleRight} subtitle={AI_ASK.subtitle} highlight={AI_ASK.highlight} layout={LAYOUT}>
      {AI_ASK.cards.map((card, i) => (
        <FinanceReveal key={card.title} show={beat >= i + 1}>
          <SystemCard x={60 + i * 546} y={260} w={460} h={590} tone={i} icon={ICONS[i]} {...card} />
          {i > 0 && <ArrowRight size={46} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: i * 546 - 6, top: 260 + 590 / 2 - 23 }} />}
        </FinanceReveal>
      ))}
    </RefSlide>
  )
}
