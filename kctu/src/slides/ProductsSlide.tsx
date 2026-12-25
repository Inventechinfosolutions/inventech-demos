import { BRAND_PRODUCTS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, TakeawayRow } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { ChartBar, ClipboardText, FileText, ListChecks, MagnifyingGlass, QrCode, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
/** One half of the product journey: three steps, then what else applies. */
function Half({ beat, head, cards, icons, banner, takeaways }: { beat: number; head: { titleRight: string; highlight: string; subtitle: string }; cards: readonly { role: string; title: string; note: string }[]; icons: KctuIcon[]; banner?: string; takeaways: readonly string[] }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={head.titleRight} subtitle={head.subtitle} highlight={head.highlight} layout={LAYOUT}>
      <FlowCards cards={cards} icons={icons} beat={beat} y={255} h={banner ? 410 : 500} gap={80} noteSize={27} />
      <FinanceReveal show={beat >= 4}>
        {banner && <Banner text={banner} y={700} />}
        <TakeawayRow items={takeaways} y={banner ? 828 : 810} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function ProductsSlide({ beat }: { beat: number }) {
  return <Half beat={beat} head={BRAND_PRODUCTS.list} cards={BRAND_PRODUCTS.listCards} icons={[MagnifyingGlass, ListChecks, FileText]} banner={BRAND_PRODUCTS.banner} takeaways={BRAND_PRODUCTS.listTakeaways} />
}

export function ProductShowSlide({ beat }: { beat: number }) {
  return <Half beat={beat} head={BRAND_PRODUCTS.show} cards={BRAND_PRODUCTS.showCards} icons={[ClipboardText, QrCode, ChartBar]} takeaways={BRAND_PRODUCTS.showTakeaways} />
}
