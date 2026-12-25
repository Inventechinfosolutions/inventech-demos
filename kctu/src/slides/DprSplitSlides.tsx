import { DPR_LENDERS, DPR_OUTCOMES, DPR_SCHEMES, DPR_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, ChartBar, CheckCircle, ClipboardText, DownloadSimple, NotePencil, PencilSimpleLine, SealCheck } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const PILL = "flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]"
const flat = (text: string) => text.replace(/\n/g, " ")

export function DprReleasesSlide({ beat }: { beat: number }) {
  const t = DPR_SPLIT.releases
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      {t.cards.map((card, i) => {
        const tone = i === 0 ? "#0a4296" : "#4f1d9e"
        return (
          <FinanceReveal key={card.tag} show={beat >= i + 1}>
            <div className="flex flex-col items-center rounded-[28px] bg-white px-10 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(60 + i * 812, 248, 740, 642), borderTop: `12px solid ${tone}` }}>
              <span className="mt-6 rounded-full px-8 py-2 text-[28px] font-extrabold text-white" style={{ background: tone }}>{card.tag}</span>
              <p className="m-0 mt-4 text-[36px] font-extrabold text-[#0b1f55]">{card.title}</p>
              <p className="m-0 mt-2 text-[110px] leading-[120px] font-extrabold" style={{ color: tone }}>{card.figure}</p>
              <p className="m-0 flex items-center gap-4 text-[26px] font-extrabold text-[#4a5a78]">
                {card.unit}
                <RolePill role={card.who} />
              </p>
              <ul className="m-0 mt-7 flex list-none flex-col gap-4 self-stretch p-0 text-left">
                {card.points.map((point) => (
                  <li key={point} className="flex items-center gap-4 rounded-xl bg-[#f2f6fd] px-5 py-3 text-[25px] font-bold text-[#10192f]">
                    <CheckCircle size={32} weight="fill" className="shrink-0 text-[#15800d]" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </FinanceReveal>
        )
      })}
      <FinanceReveal show={beat >= 2}>
        <ArrowRight size={54} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 809, top: 542 }} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function DprFlowSlide({ beat }: { beat: number }) {
  const t = DPR_SPLIT.flow
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[NotePencil, ClipboardText, ChartBar, PencilSimpleLine, DownloadSimple]} beat={beat} y={248} h={540} gap={40} noteSize={22} />
      <FinanceReveal show={beat >= 6}>
        <p className={`m-0 text-[25px] ${PILL}`} style={at(60, 816, 1552, 76)}>{t.example}</p>
      </FinanceReveal>
    </RefSlide>
  )
}

function Row({ y, title, names }: { y: number; title: string; names: string[] }) {
  return (
    <>
      <span className="flex items-center text-[25px] font-extrabold text-[#4a5a78]" style={at(60, y, 390, 100)}>{title}</span>
      <div className="flex gap-4" style={at(450, y, 1162, 100)}>
        {names.map((name) => (
          <span key={name} className="flex flex-1 items-center justify-center gap-3 rounded-2xl border-t-[8px] border-[#0a4296] bg-white text-[28px] font-extrabold whitespace-nowrap text-[#0b1f55] shadow-[0_8px_22px_rgba(11,31,85,0.12)]">
            <SealCheck size={36} weight="duotone" className="text-[#0a4296]" />
            {name}
          </span>
        ))}
      </div>
    </>
  )
}

export function DprStandardsSlide({ beat }: { beat: number }) {
  const t = DPR_SPLIT.standards
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <Row y={250} title={t.lenders} names={DPR_LENDERS.map((item) => flat(item.name))} />
        <Row y={368} title={t.schemes} names={DPR_SCHEMES.map((item) => item.name)} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        {DPR_OUTCOMES.map((item, i) => {
          const last = i === DPR_OUTCOMES.length - 1
          return (
            <span key={item} className={`text-[21px] ${PILL}`} style={at(last ? 310 : 60 + (i % 2) * 786, 504 + Math.floor(i / 2) * 68, last ? 1052 : 766, 56)}>
              <CheckCircle size={26} weight="fill" className="text-[#15800d]" />
              {item.replace(/\.$/, "")}
            </span>
          )
        })}
        <p className="m-0 flex items-center justify-center text-[22px] font-bold text-[#4a5a78]" style={at(60, 728, 1552, 40)}>{t.access}</p>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <Banner text={t.warn} y={808} warn />
      </FinanceReveal>
    </RefSlide>
  )
}
