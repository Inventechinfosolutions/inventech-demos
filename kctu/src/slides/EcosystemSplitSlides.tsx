import { ECO_SPLIT, GOV_CHAIN, GOV_OM } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, Binoculars, Buildings, CheckCircle, Crown, Desktop, Gear, Link, MapPin, Monitor, UsersThree } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const PILL = "flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]"
const BOX = "rounded-[26px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.12)]"

/** Vertical connector, double headed. */
function Stem({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <svg className="absolute" style={{ left: x - 17, top: y }} width="34" height={h} fill="#1266d6">
      <path d={`M17 0 34 18H23v${h - 36}h11L17 ${h} 0 ${h - 18}h11V18H0z`} />
    </svg>
  )
}

/** Horizontal connector, double headed. */
function Bar({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <svg className="absolute" style={{ left: x, top: y - 17 }} width={w} height="34" fill="#1266d6">
      <path d={`M0 17 24 0v11h${w - 48}V0l24 17-24 17V23H24v11z`} />
    </svg>
  )
}

export function EcosystemMapSlide({ beat }: { beat: number }) {
  const t = ECO_SPLIT.map
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className="flex flex-col items-center justify-center gap-3 rounded-[28px] bg-[linear-gradient(180deg,#0a4296,#06296b)] text-center text-white shadow-[0_18px_40px_rgba(11,31,85,0.28)]" style={at(566, 448, 540, 250)}>
          <Desktop size={66} weight="duotone" />
          <p className="m-0 text-[42px] leading-[46px] font-extrabold whitespace-pre-line">{t.portal.title}</p>
          <p className="m-0 text-[24px] font-bold text-[#ffd34d]">{t.portal.note}</p>
        </div>
      </FinanceReveal>

      <FinanceReveal show={beat >= 2}>
        <div className={`flex flex-col items-center justify-center gap-4 border-t-[10px] border-[#4f1d9e] ${BOX}`} style={at(240, 238, 1192, 138)}>
          <p className="m-0 flex items-center gap-3 text-[28px] font-extrabold text-[#4f1d9e]">
            <Buildings size={34} weight="fill" />
            {t.government.title}
          </p>
          <div className="flex items-center gap-4 text-[25px] font-extrabold whitespace-nowrap text-[#0b1f55]">
            {t.government.chain.map((name, i) => (
              <span key={name} className="flex items-center gap-4">
                {i > 0 && <ArrowRight size={30} weight="bold" className="text-[#8aa6d1]" />}
                <span className="rounded-full bg-[#f3eef9] px-6 py-1">{name}</span>
              </span>
            ))}
          </div>
        </div>
        <Stem x={836} y={382} h={60} />
        <span className="text-[22px] font-extrabold text-[#4a5a78]" style={at(866, 396, 400, 32)}>{t.government.link}</span>
      </FinanceReveal>

      <FinanceReveal show={beat >= 3}>
        <div className={`flex flex-col items-center justify-center gap-3 border-t-[10px] border-[#15700d] ${BOX}`} style={at(60, 448, 420, 250)}>
          <p className="m-0 flex items-center gap-3 text-[34px] font-extrabold text-[#15700d]">
            <UsersThree size={44} weight="fill" />
            {t.msme.title}
          </p>
          {t.msme.lines.map((line) => (
            <p key={line} className="m-0 text-[26px] font-bold text-[#10192f]">{line}</p>
          ))}
        </div>
        <Bar x={488} y={573} w={70} />
      </FinanceReveal>

      <FinanceReveal show={beat >= 4}>
        <div className={`border-t-[10px] border-[#d9540a] ${BOX}`} style={at(1192, 404, 420, 362)}>
          <p className="m-0 mt-3 text-center text-[30px] font-extrabold text-[#d9540a]">{t.partners.title}</p>
          <ul className="m-0 mt-2 flex list-none flex-col gap-1 p-0 px-8">
            {t.partners.names.map((name) => (
              <li key={name} className="flex items-center gap-3 text-[22px] leading-[31px] font-bold whitespace-nowrap text-[#10192f]">
                <CheckCircle size={22} weight="fill" className="text-[#d9540a]" />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <Bar x={1114} y={573} w={70} />
      </FinanceReveal>

      <FinanceReveal show={beat >= 5}>
        <Stem x={836} y={704} h={68} />
        <div className={`flex flex-col items-center justify-center gap-3 border-b-[10px] border-[#0b6b8f] ${BOX}`} style={at(316, 778, 1040, 94)}>
          <div className="flex items-center gap-4 text-[23px] font-extrabold whitespace-nowrap text-[#0b1f55]">
            <Link size={30} weight="bold" className="text-[#0b6b8f]" />
            <span className="text-[#0b6b8f]">{t.connected.title}</span>
            {t.connected.links.map((name) => (
              <span key={name} className="rounded-full bg-[#e8f4f8] px-4">{name}</span>
            ))}
          </div>
          <p className="m-0 text-[21px] font-bold text-[#4a5a78]">{t.connected.guide}</p>
        </div>
      </FinanceReveal>

      <FinanceReveal show={beat >= 6}>
        <p className={`m-0 text-[23px] ${PILL}`} style={at(316, 884, 1040, 48)}>
          <Gear size={28} weight="fill" className="text-[#0a4296]" />
          {t.builder}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

export function EcosystemGovSlide({ beat }: { beat: number }) {
  const t = ECO_SPLIT.government
  const chain = [...GOV_CHAIN.map((item) => ({ title: item.title, note: item.subtitle })), { title: GOV_OM.title, note: t.agency }]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {chain.map((item, i) => (
          <div key={item.title} className={`flex flex-col items-center justify-center text-center ${BOX} ${i === 2 ? "border-[3px] border-dashed border-[#8aa6d1]" : "border-t-[10px] border-[#4f1d9e]"}`} style={at(60 + i * 529, 244, 494, 124)}>
            <p className="m-0 text-[25px] font-extrabold whitespace-nowrap text-[#0b1f55]">{item.title}</p>
            <p className="m-0 mt-1 text-[21px] font-bold text-[#4a5a78]">{item.note}</p>
          </div>
        ))}
        <ArrowRight size={32} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 555, top: 290 }} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <FlowCards cards={t.roles} icons={[Crown, Buildings, MapPin, Monitor, Binoculars]} beat={5} y={396} h={380} gap={24} noteSize={22} arrows={false} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        {t.highlights.map((text, i) => (
          <span key={text} className={`text-[22px] ${PILL}`} style={at(60 + (i % 2) * 786, 800 + Math.floor(i / 2) * 64, 766, 54)}>
            <CheckCircle size={26} weight="fill" className="text-[#15800d]" />
            {text}
          </span>
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}

export function EcosystemPeopleSlide({ beat }: { beat: number }) {
  const t = ECO_SPLIT.people
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      {t.heads.map((head, i) => (
        <span key={head} className="px-6 text-[25px] font-extrabold text-[#8d1d2c]" style={at([60, 560, 1096][i], 238, 480, 36)}>{head}</span>
      ))}
      {t.rows.map(([who, gives, gets], i) => (
        <FinanceReveal key={who} show={beat >= (i === 0 ? 1 : 2)}>
          <div className={`flex items-center rounded-2xl text-[23px] whitespace-nowrap ${i === 0 ? "bg-[#e9f6e7] ring-2 ring-[#15700d]" : "bg-white shadow-[0_6px_18px_rgba(11,31,85,0.10)]"}`} style={at(60, 278 + i * 62, 1552, 54)}>
            <span className="w-[500px] px-6 font-extrabold text-[#0b1f55]">{who}</span>
            <span className="w-[536px] px-6 font-semibold text-[#10192f]">{gives}</span>
            <span className="w-[516px] px-6 font-semibold text-[#10192f]">{gets}</span>
          </div>
        </FinanceReveal>
      ))}
      <FinanceReveal show={beat >= 3}>
        {t.highlights.map((text, i) => (
          <span key={text} className={`text-[22px] ${PILL}`} style={at(60 + i * 786, 850, 766, 56)}>
            <CheckCircle size={26} weight="fill" className="text-[#15800d]" />
            {text}
          </span>
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}
