import { BRAND_PRODUCTS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Pop, Rise } from "@/components/showcase"
import { CheckCircle, Coffee, Dress, FileText, ListChecks, MagnifyingGlass, MapPin, PuzzlePiece, SealCheck, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"

export function ProductsSlide({ beat }: { beat: number }) {
  const t = BRAND_PRODUCTS.list
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={BRAND_PRODUCTS.listCards} icons={[MagnifyingGlass, ListChecks, FileText, SealCheck]} beat={beat} y={236} h={418} gap={60} noteSize={22} />
      <FinanceReveal show={beat >= 5}>
        <div className="flex items-center justify-center gap-4 rounded-full bg-[#f3effc] ring-2 ring-[#d5c8f4]" style={at(60, 672, 1552, 62)}>
          <span className="text-[26px] font-extrabold text-[#4f1d9e]">{BRAND_PRODUCTS.criteriaLead}</span>
          {BRAND_PRODUCTS.criteria.map((item) => (
            <span key={item} className="flex items-center gap-2 rounded-full bg-white px-5 py-1 text-[23px] font-bold whitespace-nowrap text-[#0b1f55]">
              <CheckCircle size={26} weight="fill" className="text-[#15800d]" />
              {item}
            </span>
          ))}
        </div>
        <Banner text={BRAND_PRODUCTS.banner} y={750} />
        <TakeawayRow items={BRAND_PRODUCTS.listTakeaways} y={858} />
      </FinanceReveal>
    </RefSlide>
  )
}

const LOOKS: { from: string; to: string; icon: KctuIcon }[] = [
  { from: "#b4237a", to: "#6d1b7b", icon: Dress },
  { from: "#ff8a3d", to: "#d9480a", icon: PuzzlePiece },
  { from: "#8a5a2b", to: "#4a2c12", icon: Coffee },
]

/** A stand-in QR pattern: three corner squares and a fixed scatter. Not scannable. */
function QrArt({ seed, size }: { seed: number; size: number }) {
  const corner = (x: number, y: number) => x < 7 && y < 7 ? [x, y] : x > 13 && y < 7 ? [x - 14, y] : x < 7 && y > 13 ? [x, y - 14] : null
  return (
    <svg width={size} height={size} viewBox="0 0 21 21" fill="#0b1f55" shapeRendering="crispEdges" aria-label="Sample QR code">
      {Array.from({ length: 441 }, (_, i) => {
        const x = i % 21
        const y = Math.floor(i / 21)
        const c = corner(x, y)
        const on = c ? c[0] === 0 || c[0] === 6 || c[1] === 0 || c[1] === 6 || (c[0] > 1 && c[0] < 5 && c[1] > 1 && c[1] < 5) : (x * 7 + y * 13 + x * y * 3 + seed) % 5 < 2
        return on ? <rect key={i} x={x} y={y} width={1} height={1} /> : null
      })}
    </svg>
  )
}

export function ProductShowSlide({ beat }: { beat: number }) {
  const t = BRAND_PRODUCTS.show
  const store = BRAND_PRODUCTS.store
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={`${t.highlight} ${t.subtitle}`} layout={LAYOUT}>
      <Rise show={beat >= 1} className="overflow-hidden rounded-[28px] bg-[#f4f7fc] shadow-[0_18px_44px_rgba(11,31,85,0.18)]" style={at(60, 196, 1552, 546)}>
        <div className="h-[178px] bg-[linear-gradient(115deg,#8a1010,#c4161c_40%,#e2700a)]" />
      </Rise>
      <Rise show={beat >= 1} delay={0.15}>
        <div className="flex items-center gap-7" style={at(84, 214, 1504, 68)}>
          <p className="m-0 text-[40px] font-extrabold whitespace-nowrap text-white">
            {store.title[0]} <span className="text-[#ffd75e]">{store.title[1]}</span>
          </p>
          <span className="flex h-full flex-1 items-center gap-3 rounded-full bg-white pr-2 pl-6 text-[21px] font-semibold text-[#7a89a6] shadow-[0_12px_28px_rgba(80,10,10,0.35)]">
            <MagnifyingGlass size={28} weight="bold" className="text-[#c4161c]" />
            {store.search}
            <span className="ml-auto flex h-[52px] items-center rounded-full bg-[#0b1f55] px-8 text-[21px] font-extrabold text-white">{store.button}</span>
          </span>
        </div>
        <div className="flex items-center gap-3" style={at(84, 302, 1504, 48)}>
          {store.categories.map((item, i) => (
            <span key={item} className={`rounded-full px-5 py-1.5 text-[19px] font-extrabold whitespace-nowrap ${i === 0 ? "bg-white text-[#8a1010]" : "bg-white/15 text-white ring-1 ring-white/40"}`}>{item}</span>
          ))}
          <span className="ml-auto rounded-full bg-[#0b1f55] px-4 py-1.5 text-[17px] font-extrabold text-white">{store.sample}</span>
        </div>
      </Rise>
      {BRAND_PRODUCTS.products.map((item, i) => {
        const look = LOOKS[i]
        return (
          <Pop key={item.name} show={beat >= 2} delay={i * 0.18} className="flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_14px_30px_rgba(11,31,85,0.16)]" style={at(84 + i * 508, 394, 488, 326)}>
            <div className="relative flex h-[154px] shrink-0 items-center justify-center text-white" style={{ background: `linear-gradient(135deg,${look.from},${look.to})` }}>
              <look.icon size={112} weight="duotone" />
              <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[16px] font-extrabold text-[#15800d]">
                <SealCheck size={20} weight="fill" />
                {store.approved}
              </span>
            </div>
            <div className="flex flex-1 items-center gap-3 px-5">
              <div className="flex-1">
                <p className="m-0 text-[29px] leading-[34px] font-extrabold text-[#0b1f55]">{item.name}</p>
                <p className="m-0 mt-1 text-[19px] font-bold text-[#4a5a78]">{item.unit}</p>
                <p className="m-0 mt-1 flex items-center gap-1.5 text-[18px] font-semibold text-[#4a5a78]">
                  <MapPin size={18} weight="fill" style={{ color: look.from }} />
                  {item.place}
                </p>
              </div>
              <div className="flex flex-col items-center gap-1">
                <QrArt seed={i * 3 + 1} size={104} />
                <span className="text-[14px] font-extrabold text-[#4a5a78]">{store.scan}</span>
              </div>
            </div>
          </Pop>
        )
      })}
      <FinanceReveal show={beat >= 3}>
        {BRAND_PRODUCTS.showSteps.map((item, i) => (
          <div key={item.role} className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-white px-5 text-center shadow-[0_6px_18px_rgba(11,31,85,0.10)]" style={at(60 + i * 524, 758, 504, 98)}>
            <RolePill role={item.role} />
            <span className="text-[18px] font-bold text-[#10192f]">{item.text}</span>
          </div>
        ))}
        <TakeawayRow items={BRAND_PRODUCTS.showTakeaways} y={868} />
      </FinanceReveal>
    </RefSlide>
  )
}
