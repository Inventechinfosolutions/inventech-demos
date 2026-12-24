import { FINANCE, FINANCE_DISCOVER, FINANCE_POINTS, FINANCE_PRODUCTS, FINANCE_SPLIT } from "@/content/facts"
import { BUREAU_LOGOS, FinanceReveal, PARTNER_LOGOS } from "@/components/finance"
import { Banner, FlowCards, RolePill, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { asset } from "@/lib/asset"
import { Bank, ChatCircleDots, Coins, Envelope, FilePdf, FileText, Gear, ListChecks, Lock, Phone, UploadSimple, Wrench, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const PRODUCT_ICONS = [Coins, Gear, Wrench]
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

function Head({ y, text }: { y: number; text: string }) {
  return (
    <p className="m-0 flex items-center justify-center text-[28px] font-extrabold text-[#0b1f55]" style={at(60, y, 1552, 40)}>
      {text}
    </p>
  )
}

function Logos({ x, role, title, note, logos }: { x: number; role: string; title: string; note: string; logos: readonly { id: string; src: string }[] }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-4 px-6 text-center ${CARD}`} style={at(x, 618, 764, 210)}>
      <p className="m-0 flex items-center gap-3 text-[26px] font-extrabold text-[#0b1f55]">
        <RolePill role={role} />
        {title}
      </p>
      <div className="flex items-center justify-center gap-7">
        {logos.map((logo) => (
          <img key={logo.id} src={asset(logo.src, 1)} alt="" className="h-[46px] w-auto object-contain" />
        ))}
      </div>
      <p className="m-0 text-[19px] leading-[24px] font-semibold text-[#4a5a78]">{note}</p>
    </div>
  )
}

export function FinanceFindSlide({ beat }: { beat: number }) {
  const t = FINANCE_SPLIT.find
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {FINANCE_DISCOVER.map((item, i) => {
          const Icon: KctuIcon = i === 0 ? Bank : ListChecks
          return (
            <div key={item.id} className={`flex items-center gap-6 px-7 ${CARD}`} style={{ ...at(60 + i * 788, 244, 764, 140), borderTop: "8px solid #0a4296" }}>
              <Icon size={76} weight="duotone" className="shrink-0 text-[#0a4296]" />
              <div>
                <p className="m-0 text-[28px] font-extrabold text-[#0b1f55]">{item.title}</p>
                <p className="m-0 mt-1 text-[20px] leading-[26px] font-semibold text-[#4a5a78]">{item.body}</p>
              </div>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <Head y={402} text={FINANCE.products} />
        {FINANCE_PRODUCTS.map((item, i) => {
          const Icon = PRODUCT_ICONS[i]
          return (
            <div key={item.id} className={`flex items-center gap-5 px-6 ${CARD}`} style={{ ...at(60 + i * 526, 454, 500, 134), borderTop: "8px solid #4f1d9e" }}>
              <Icon size={66} weight="duotone" className="shrink-0 text-[#4f1d9e]" />
              <div>
                <p className="m-0 text-[25px] leading-[29px] font-extrabold text-[#0b1f55]">{item.title}</p>
                <p className="m-0 mt-1 text-[18px] leading-[23px] font-semibold text-[#4a5a78]">{item.note.replace(/[()]/g, "")}</p>
              </div>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <Logos x={60} role="Bank" title={`${FINANCE.partners}`} note={`Examples. ${FINANCE.partnersMore.replace("NBFCsand", "NBFCs and")} too.`} logos={PARTNER_LOGOS} />
        <Logos x={848} role="MSME" title={FINANCE.credit} note={FINANCE.creditBody} logos={BUREAU_LOGOS} />
        <p className="m-0 flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] text-[23px] font-bold text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(60, 850, 1552, 60)}>
          <RolePill role="Bank" />
          {FINANCE_SPLIT.banks}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

export function FinanceApplySlide({ beat }: { beat: number }) {
  const t = FINANCE_SPLIT.apply
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[Lock, FileText, UploadSimple, Bank, ChatCircleDots]} beat={beat} y={255} h={480} />
    </RefSlide>
  )
}

export function FinanceAfterSlide({ beat }: { beat: number }) {
  const t = FINANCE_SPLIT.after
  const [facilitate, limit, banks] = FINANCE_POINTS.map((item) => item.text.replace(/\.$/, ""))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[FilePdf, Envelope, Phone]} beat={beat} y={245} h={380} />
      <FinanceReveal show={beat >= 4}>
        <Banner warn text={limit} y={662} />
        <TakeawayRow items={[facilitate]} y={778} />
        <TakeawayRow items={[banks]} y={862} />
      </FinanceReveal>
    </RefSlide>
  )
}
