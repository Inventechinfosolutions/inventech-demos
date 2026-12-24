import { BRAND_PRODUCTS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, TakeawayRow } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { ChartBar, ClipboardText, FileText, ListChecks, MagnifyingGlass, QrCode } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const ICONS = [MagnifyingGlass, ListChecks, FileText, ClipboardText, QrCode, ChartBar]

export function ProductsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={BRAND_PRODUCTS.titleRight} subtitle={BRAND_PRODUCTS.subtitle} highlight={BRAND_PRODUCTS.highlight} layout={LAYOUT}>
      <FlowCards cards={BRAND_PRODUCTS.cards} icons={ICONS} beat={beat} y={255} h={390} gap={44} noteSize={20} />
      <FinanceReveal show={beat >= 7}>
        <Banner text={BRAND_PRODUCTS.banner} y={680} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 8}>
        <TakeawayRow items={BRAND_PRODUCTS.takeaways} y={816} />
      </FinanceReveal>
    </RefSlide>
  )
}
