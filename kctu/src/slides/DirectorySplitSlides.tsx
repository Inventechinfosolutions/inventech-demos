import { DIRECTORY_OUTCOMES, DIRECTORY_PANELS, DIRECTORY_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowLeft, ArrowRight, ChartBar, CheckCircle, DownloadSimple, Factory, FilePdf, Gear, Globe, Handshake, IdentificationCard, ImageSquare, ListBullets, MagnifyingGlass, MapPin, ShieldCheck, SignIn, SquaresFour, ToggleRight, UploadSimple, type KctuIcon } from "@/lib/icons"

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

export function DirectorySearchSlide({ beat }: { beat: number }) {
  const t = DIRECTORY_SPLIT.search
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className="overflow-hidden rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={at(60, 246, 1552, 494)} />
        <div className="flex items-center gap-4" style={at(84, 262, 1504, 60)}>
          {t.tabs.map((tab, i) => (
            <span key={tab} className={`rounded-full px-6 py-2 text-[21px] font-extrabold whitespace-nowrap ${i === 2 ? "bg-[#0a4296] text-white" : "bg-white text-[#4a5a78] ring-2 ring-[#c4dbf5]"}`}>
              {tab}
            </span>
          ))}
          <span className="ml-auto rounded-full bg-[#fff0e5] px-5 py-2 text-[19px] font-extrabold whitespace-nowrap text-[#b23f00] ring-2 ring-[#d9540a]">{t.sample}</span>
        </div>
        <div className="flex items-center gap-4" style={at(84, 334, 1504, 62)}>
          <span className="flex h-full flex-1 items-center gap-3 rounded-xl bg-white px-5 text-[22px] font-semibold text-[#7a89a6] ring-2 ring-[#c4dbf5]">
            <MagnifyingGlass size={30} weight="bold" />
            {t.placeholder}
          </span>
          {[SquaresFour, ListBullets].map((Icon, i) => (
            <span key={t.views[i]} className={`flex h-full items-center gap-2 rounded-xl px-5 text-[21px] font-extrabold ${i === 0 ? "bg-[#0a4296] text-white" : "bg-white text-[#0b1f55] ring-2 ring-[#c4dbf5]"}`}>
              <Icon size={28} weight="bold" />
              {t.views[i]}
            </span>
          ))}
          <span className="flex h-full items-center gap-2 rounded-xl bg-[#15700d] px-6 text-[21px] font-extrabold whitespace-nowrap text-white">
            <DownloadSimple size={28} weight="bold" />
            {t.download}
          </span>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-4" style={at(84, 412, 270, 310)}>
          {t.sidebar.map((item) => (
            <div key={item} className="flex flex-1 items-center justify-between rounded-lg px-4 text-[20px] font-bold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#dbe7f8]">
              {item}
              <span className="text-[#7a89a6]">▾</span>
            </div>
          ))}
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        {t.results.map((item, i) => (
          <div key={item.name} className="flex flex-col rounded-2xl bg-white p-4 shadow-[0_6px_18px_rgba(11,31,85,0.10)]" style={at(372 + i * 408, 412, 392, 310)}>
            <div className="flex h-[96px] gap-2">
              {[0, 1, 2].map((n) => (
                <span key={n} className="flex flex-1 items-center justify-center rounded-lg bg-[#eef5fe] text-[#8aa6d1]">
                  <ImageSquare size={44} weight="duotone" />
                </span>
              ))}
            </div>
            <p className="m-0 mt-3 text-[25px] font-extrabold text-[#0b1f55]">{item.name}</p>
            <p className="m-0 mt-1 flex items-center gap-2 text-[20px] font-bold text-[#4a5a78]">
              <MapPin size={22} weight="fill" />
              {item.district}
            </p>
            <p className="m-0 mt-2 text-[19px] font-semibold text-[#4a5a78]">Udyam: UDYAM-KR-XX-XXXXXXX</p>
            <p className="m-0 mt-1 text-[19px] font-semibold text-[#4a5a78]">IEC: XXXXXXXXXX</p>
            <div className="mt-auto flex items-center gap-2">
              <Globe size={24} weight="bold" className="text-[#15700d]" />
              {item.markets.map((market) => (
                <span key={market} className="rounded-full bg-[#15700d14] px-3 py-0.5 text-[19px] font-extrabold text-[#15700d]">{market}</span>
              ))}
            </div>
          </div>
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        {t.filters.map((item, i) => (
          <div key={item.title} className="flex flex-col items-center justify-center rounded-2xl bg-white text-center shadow-[0_6px_18px_rgba(11,31,85,0.10)]" style={{ ...at(60 + i * 524, 766, 504, 122), borderTop: `8px solid ${KINDS[i].tone}` }}>
            <span className="text-[23px] font-extrabold" style={{ color: KINDS[i].tone }}>{item.title}</span>
            <span className="mt-2 text-[19px] font-bold whitespace-nowrap text-[#10192f]">{item.text}</span>
          </div>
        ))}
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
        <TakeawayRow items={outcomes.slice(0, 2)} y={740} />
        <TakeawayRow items={outcomes.slice(2)} y={832} />
      </FinanceReveal>
    </RefSlide>
  )
}
