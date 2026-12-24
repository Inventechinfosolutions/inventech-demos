import { LIBRARY } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { SystemCard } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { FileText, Gavel, ImageSquare, Lock, MagnifyingGlass, Stack, Video } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const ICONS = [FileText, Gavel, Lock, Stack, ImageSquare, Video, MagnifyingGlass]

export function LibrarySlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={LIBRARY.titleRight} subtitle={LIBRARY.subtitle} highlight={LIBRARY.highlight} layout={LAYOUT}>
      {LIBRARY.cards.map((card, i) => (
        <FinanceReveal key={card.title} show={beat >= i + 1}>
          <SystemCard x={i < 4 ? 60 + i * 400 : 260 + (i - 4) * 400} y={i < 4 ? 255 : 590} w={352} h={305} tone={i} icon={ICONS[i]} {...card} />
        </FinanceReveal>
      ))}
    </RefSlide>
  )
}
