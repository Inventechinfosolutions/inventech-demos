import { DIRECTORY_OUTCOMES, DIRECTORY_PANELS, DIRECTORY_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Pop, Rise } from "@/components/showcase"
import { ArrowLeft, ArrowRight, ChartBar, CheckCircle, Coffee, Cookie, DownloadSimple, Drop, Factory, FilePdf, Gear, Globe, Handshake, IdentificationCard, ListBullets, MagnifyingGlass, MapPin, Nut, Package, Pepper, Plant, ShieldCheck, SignIn, SquaresFour, ToggleRight, UploadSimple, WarningCircle, Wrench, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const [ANCHOR, ANCILLARY] = DIRECTORY_PANELS
const KINDS: { icon: KctuIcon; tone: string }[] = [
  { icon: Factory, tone: "#0a4296" },
  { icon: Gear, tone: "#4f1d9e" },
  { icon: Globe, tone: "#15700d" },
]
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

/** One line of a label stored with line breaks for the dense slide. */
const flat = (text: string) => text.replace(/\n/g, " ")

function Medallion({ icon: Icon, tone, size = 104 }: { icon: KctuIcon; tone: string; size?: number }) {
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full" style={{ width: size, height: size, background: `${tone}14`, color: tone }}>
      <Icon size={size * 0.6} weight="duotone" />
    </span>
  )
}

export function DirectoryIntroSlide({ beat }: { beat: number }) {
  const t = DIRECTORY_SPLIT.intro
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      {t.cards.map((card, i) => (
        <FinanceReveal key={card.title} show={beat >= i + 1}>
          <div className={`flex flex-col items-center px-7 text-center ${CARD}`} style={{ ...at(60 + i * 530, 248, 492, 580), borderTop: `10px solid ${KINDS[i].tone}` }}>
            <span className="mt-7 flex">
              <Medallion {...KINDS[i]} size={136} />
            </span>
            <p className="m-0 mt-5 text-[32px] leading-[38px] font-extrabold text-[#0b1f55]">{card.title}</p>
            <p className="m-0 mt-3 text-[24px] leading-[30px] font-semibold text-[#4a5a78]">{card.what}</p>
            <div className="mt-auto mb-7 flex w-full flex-col gap-4">
              {[
                [t.listed, card.listed],
                [t.searches, card.searches],
              ].map(([label, value]) => (
                <div key={label} className="flex h-[118px] flex-col items-center justify-center rounded-2xl bg-[#f2f6fd] px-4">
                  <span className="text-[18px] font-extrabold tracking-wide uppercase" style={{ color: KINDS[i].tone }}>{label}</span>
                  <span className="mt-1 text-[25px] leading-[30px] font-extrabold text-[#0b1f55]">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </FinanceReveal>
      ))}
      <FinanceReveal show={beat >= 4}>
        <p className="m-0 flex items-center justify-center text-[25px] font-bold text-[#4a5a78]" style={at(60, 852, 1552, 44)}>
          {t.note}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

function Side({ x, kind, role, ask, title, items }: { x: number; kind: number; role: string; ask: string; title: string; items: readonly string[] }) {
  return (
    <div className={`flex flex-col items-center px-9 ${CARD}`} style={{ ...at(x, 248, 610, 520), borderTop: `10px solid ${KINDS[kind].tone}` }}>
      <span className="mt-5 flex items-center gap-4">
        <Medallion {...KINDS[kind]} size={82} />
        <RolePill role={role} />
      </span>
      <p className="m-0 mt-3 text-[42px] leading-[50px] font-extrabold" style={{ color: KINDS[kind].tone }}>{ask}</p>
      <p className="m-0 text-[22px] font-bold text-[#4a5a78]">{title}</p>
      <ul className="m-0 mt-5 flex list-none flex-col gap-4 self-stretch p-0">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[25px] leading-[32px] font-semibold text-[#10192f]">
            <CheckCircle size={28} weight="fill" className="mt-0.5 shrink-0 text-[#15800d]" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function DirectoryPairsSlide({ beat }: { beat: number }) {
  const t = DIRECTORY_SPLIT.pairs
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <Side x={60} kind={0} {...t.need} title={ANCHOR.title} items={ANCHOR.bullets} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <Side x={1002} kind={1} {...t.make} title={ANCILLARY.title} items={ANCILLARY.bullets} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <ArrowRight size={52} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 684, top: 482 }} />
        <ArrowLeft size={52} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 936, top: 482 }} />
        <div className="flex flex-col items-center justify-center gap-2 rounded-full bg-[linear-gradient(180deg,#0b4a9e,#062a66)] text-center text-white shadow-[0_14px_34px_rgba(11,31,85,0.25)]" style={at(736, 408, 200, 200)}>
          <Handshake size={66} weight="duotone" />
          <span className="text-[21px] leading-[25px] font-extrabold whitespace-pre-line">{t.match}</span>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <Banner text={t.note} y={808} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function DirectoryJoinSlide({ beat }: { beat: number }) {
  const t = DIRECTORY_SPLIT.join
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[SignIn, ToggleRight, IdentificationCard, UploadSimple, Globe]} beat={beat} y={248} h={520} gap={40} noteSize={22} />
      <FinanceReveal show={beat >= 6}>
        <Banner text={t.warn} y={808} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

const RESULT_LOOKS: { from: string; to: string; icon: KctuIcon; products: KctuIcon[] }[] = [
  { from: "#ff8a3d", to: "#d9480a", icon: Coffee, products: [Coffee, Pepper, Cookie] },
  { from: "#2f7bff", to: "#0a3fb0", icon: Gear, products: [Gear, Wrench, Nut] },
  { from: "#22b573", to: "#0a7a48", icon: Plant, products: [Package, Drop, Plant] },
]

export function DirectorySearchSlide({ beat }: { beat: number }) {
  const t = DIRECTORY_SPLIT.search
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={`${t.highlight} ${t.subtitle}`} layout={LAYOUT}>
      <Rise show={beat >= 1} className="overflow-hidden rounded-[28px] bg-[#f4f7fc] shadow-[0_18px_44px_rgba(11,31,85,0.18)]" style={at(60, 196, 1552, 582)}>
        <div className="h-[216px] bg-[linear-gradient(115deg,#041a4d,#0a3a94_55%,#5b21b6)]" />
      </Rise>
      <Rise show={beat >= 1} delay={0.15}>
        <div className="flex items-center gap-3" style={at(84, 212, 1504, 44)}>
          {t.tabs.map((tab, i) => (
            <span key={tab} className={`rounded-full px-5 py-1.5 text-[19px] font-extrabold whitespace-nowrap ${i === 2 ? "bg-white text-[#0a3a94]" : "bg-white/12 text-white ring-1 ring-white/35"}`}>
              {tab}
            </span>
          ))}
          <span className="ml-auto rounded-full bg-[#d9540a] px-4 py-1.5 text-[17px] font-extrabold whitespace-nowrap text-white">{t.sample}</span>
        </div>
        <div className="flex items-center gap-7" style={at(84, 270, 1504, 66)}>
          <p className="m-0 text-[36px] font-extrabold whitespace-nowrap text-white">
            {t.heading[0]} <span className="text-[#ffc43c]">{t.heading[1]}</span>
          </p>
          <span className="flex h-full flex-1 items-center gap-3 rounded-full bg-white pr-2 pl-6 text-[21px] font-semibold text-[#7a89a6] shadow-[0_12px_28px_rgba(2,10,40,0.35)]">
            <MagnifyingGlass size={28} weight="bold" className="text-[#0a3a94]" />
            {t.placeholder}
            <span className="ml-auto flex h-[50px] items-center rounded-full bg-[linear-gradient(90deg,#ff8a3d,#e2500a)] px-8 text-[21px] font-extrabold text-white">{t.button}</span>
          </span>
        </div>
        <div className="flex items-center justify-center gap-4" style={at(84, 352, 1504, 44)}>
          {t.sidebar.map((item) => (
            <span key={item} className="rounded-full bg-white/14 px-5 py-1.5 text-[19px] font-bold whitespace-nowrap text-white ring-1 ring-white/30">
              {item} ▾
            </span>
          ))}
        </div>
      </Rise>
      <Rise show={beat >= 2}>
        <div className="flex items-center gap-3" style={at(84, 426, 1504, 48)}>
          <p className="m-0 mr-auto text-[24px] font-extrabold text-[#0b1f55]">{t.count}</p>
          {[SquaresFour, ListBullets].map((Icon, i) => (
            <span key={t.views[i]} className={`flex h-full items-center gap-2 rounded-xl px-4 text-[19px] font-extrabold ${i === 0 ? "bg-[#0a4296] text-white" : "bg-white text-[#0b1f55] ring-2 ring-[#c4dbf5]"}`}>
              <Icon size={24} weight="bold" />
              {t.views[i]}
            </span>
          ))}
          <span className="flex h-full items-center gap-2 rounded-xl bg-[#15700d] px-5 text-[19px] font-extrabold whitespace-nowrap text-white">
            <DownloadSimple size={24} weight="bold" />
            {t.download}
          </span>
        </div>
      </Rise>
      {t.results.map((item, i) => {
        const look = RESULT_LOOKS[i]
        return (
          <Pop key={item.name} show={beat >= 2} delay={0.15 + i * 0.18} className="flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_14px_30px_rgba(11,31,85,0.14)]" style={at(84 + i * 508, 488, 488, 272)}>
            <div className="relative flex h-[76px] shrink-0 items-center gap-3 overflow-hidden px-5 text-white" style={{ background: `linear-gradient(135deg,${look.from},${look.to})` }}>
              <look.icon size={110} weight="fill" className="absolute -right-3 -bottom-6 opacity-20" />
              <div>
                <p className="m-0 text-[25px] leading-[30px] font-extrabold">{item.name}</p>
                <p className="m-0 flex items-center gap-1.5 text-[18px] font-semibold text-white/90">
                  <MapPin size={18} weight="fill" />
                  {item.district} · {item.line}
                </p>
              </div>
            </div>
            <div className="flex gap-3 px-4 pt-3">
              {item.products.map((product, k) => {
                const Icon = look.products[k]
                return (
                  <span key={product} className="flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2" style={{ background: `${look.to}12`, color: look.to }}>
                    <Icon size={40} weight="duotone" />
                    <span className="text-[16px] font-extrabold text-[#0b1f55]">{product}</span>
                  </span>
                )
              })}
            </div>
            <p className="m-0 mt-2.5 px-4 text-[16px] font-semibold whitespace-nowrap text-[#4a5a78]">Udyam: UDYAM-KR-XX-XXXXXXX · IEC: ••••••••4F</p>
            <div className="mt-auto flex items-center gap-2 px-4 pb-3">
              <Globe size={22} weight="bold" className="text-[#15700d]" />
              {item.markets.map((market) => (
                <span key={market} className="rounded-full bg-[#15700d14] px-3 py-0.5 text-[17px] font-extrabold text-[#15700d]">{market}</span>
              ))}
              <span className="ml-auto rounded-full px-4 py-1 text-[17px] font-extrabold text-white" style={{ background: look.to }}>{t.profile} →</span>
            </div>
          </Pop>
        )
      })}
      <FinanceReveal show={beat >= 3}>
        {t.filters.map((item, i) => (
          <div key={item.title} className="flex flex-col items-center justify-center rounded-2xl bg-white text-center shadow-[0_6px_18px_rgba(11,31,85,0.10)]" style={{ ...at(60 + i * 524, 798, 504, 92), borderLeft: `8px solid ${KINDS[i].tone}` }}>
            <span className="text-[21px] font-extrabold" style={{ color: KINDS[i].tone }}>{item.title}</span>
            <span className="mt-1 text-[18px] font-bold whitespace-nowrap text-[#10192f]">{item.text}</span>
          </div>
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <p className="m-0 flex items-center justify-center gap-3 text-[21px] font-bold text-[#b23f00]" style={at(60, 900, 1552, 32)}>
          <WarningCircle size={26} weight="fill" />
          {t.iecNote}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

export function DirectoryAdminSlide({ beat }: { beat: number }) {
  const t = DIRECTORY_SPLIT.admin
  const outcomes = DIRECTORY_OUTCOMES.filter((item) => item.id !== "release").map((item) => flat(item.text))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[ShieldCheck, ChartBar, FilePdf]} beat={beat} y={248} h={450} noteSize={24} />
      <FinanceReveal show={beat >= 4}>
        <div className="flex flex-col items-center justify-center gap-1 rounded-[24px] bg-[#eef5fe] ring-2 ring-[#c4dbf5]" style={at(60, 738, 1552, 150)}>
          <p className="m-0 text-[22px] font-extrabold text-[#0a4296]">Outcomes</p>
          {[outcomes.slice(0, 2), outcomes.slice(2)].map((row) => (
            <p key={row[0]} className="m-0 text-[26px] leading-[40px] font-bold whitespace-nowrap text-[#0b1f55]">{row.join("  •  ")}</p>
          ))}
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
