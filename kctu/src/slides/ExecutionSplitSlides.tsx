import { EXECUTION_OUTCOMES, EXECUTION_RATINGS, EXECUTION_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, ChartBar, CheckCircle, Database, FilePdf, IdentificationCard, ListChecks, Medal, QrCode, UploadSimple } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"
const PILL = "flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]"

export function ExecutionAttendSlide({ beat }: { beat: number }) {
  const t = EXECUTION_SPLIT.attend
  const icons = [QrCode, ListChecks, UploadSimple]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className="flex items-center justify-center gap-4" style={at(60, 244, 1552, 50)}>
          <RolePill role="IA" />
          <span className="text-[27px] font-extrabold text-[#0b1f55]">{t.conduct}</span>
        </div>
      </FinanceReveal>
      {t.ways.map(([title, note], i) => {
        const Icon = icons[i]
        return (
          <FinanceReveal key={title} show={beat >= i + 2}>
            <div className={`flex items-center gap-7 px-9 ${CARD}`} style={{ ...at(60, 316 + i * 196, 800, 176), borderLeft: "10px solid #0b6b8f" }}>
              <Icon size={96} weight="duotone" className="shrink-0 text-[#0b6b8f]" />
              <span>
                <span className="block text-[34px] font-extrabold text-[#0b1f55]">{title}</span>
                <span className="mt-1 block text-[24px] font-semibold text-[#4a5a78]">{note}</span>
              </span>
            </div>
          </FinanceReveal>
        )
      })}
      <FinanceReveal show={beat >= 5}>
        <ArrowRight size={76} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 930, top: 562 }} />
        <div className={`flex flex-col items-center justify-center px-12 text-center ${CARD}`} style={{ ...at(1072, 316, 540, 568), borderTop: "10px solid #15700d" }}>
          <span className="flex size-[190px] items-center justify-center rounded-full bg-[#15700d14] text-[#15700d]">
            <IdentificationCard size={112} weight="duotone" />
          </span>
          <p className="m-0 mt-6 text-[38px] leading-[46px] font-extrabold text-[#0b1f55]">{t.result[0]}</p>
          <p className="m-0 mt-4 text-[26px] leading-[34px] font-semibold text-[#4a5a78]">{t.result[1]}</p>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}

export function ExecutionAfterSlide({ beat }: { beat: number }) {
  const t = EXECUTION_SPLIT.after
  const tag = <span className="rounded-full bg-[#fff0e5] px-4 py-1 text-[18px] font-extrabold whitespace-nowrap text-[#b23f00] ring-2 ring-[#d9540a]">{t.sample}</span>
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className={`flex flex-col items-center px-8 py-6 ${CARD}`} style={{ ...at(60, 248, 764, 550), borderTop: "10px solid #0a4296" }}>
          <div className="flex w-full items-center justify-between">
            <span className="flex items-center gap-4 text-[30px] font-extrabold text-[#0b1f55]">
              {t.certificate.title}
              <RolePill role={t.certificate.role} />
            </span>
            {tag}
          </div>
          <div className="mt-5 flex w-full flex-1 flex-col items-center justify-center rounded-xl border-[10px] border-double border-[#d99a0b] bg-[#fffdf6] text-center">
            <span className="text-[40px] font-extrabold text-[#0b2a66]">{t.certificate.programme}</span>
            <span className="text-[32px] font-bold text-[#0b1f55]">{t.certificate.heading}</span>
            <span className="mt-6 h-[3px] w-[360px] bg-[#c9d5ea]" />
            <Medal size={90} weight="duotone" className="mt-6 text-[#d99a0b]" />
          </div>
          <p className="m-0 mt-4 text-[22px] font-bold text-[#4a5a78]">{t.certificate.note}</p>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <div className={`flex flex-col px-8 py-6 ${CARD}`} style={{ ...at(848, 248, 764, 550), borderTop: "10px solid #15700d" }}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-4 text-[30px] font-extrabold text-[#0b1f55]">
              {t.feedback.title}
              <RolePill role={t.feedback.role} />
            </span>
            {tag}
          </div>
          <p className="m-0 mt-5 text-[28px] font-extrabold text-[#0a4296]">{t.feedback.question}</p>
          <div className="mt-3 flex flex-1 flex-col gap-3">
            {EXECUTION_RATINGS.map((rating, i) => (
              <span key={rating} className={`flex flex-1 items-center gap-4 rounded-xl px-5 text-[26px] font-bold text-[#10192f] ring-2 ${i === 0 ? "bg-[#15700d14] ring-[#15700d]" : "ring-[#dbe7f8]"}`}>
                <span className={`size-[24px] rounded-full ${i === 0 ? "border-[8px] border-[#15700d] bg-white" : "border-[3px] border-[#8aa6d1]"}`} />
                {rating}
              </span>
            ))}
          </div>
          <p className="m-0 mt-4 text-center text-[21px] font-bold text-[#4a5a78]">{t.feedback.note}</p>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <p className={`m-0 text-[28px] ${PILL}`} style={at(160, 822, 1352, 76)}>
          <CheckCircle size={34} weight="fill" className="text-[#15800d]" />
          {t.message}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

export function ExecutionRecordsSlide({ beat }: { beat: number }) {
  const t = EXECUTION_SPLIT.records
  // The first outcome is reworded: the RFP does not promise tamper-proof attendance.
  const outcomes = ["Accurate attendance (QR, portal or bulk upload)", ...EXECUTION_OUTCOMES.slice(1).map((item) => item.replace(/\n/g, " "))]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[Database, FilePdf, ChartBar]} beat={beat} y={244} h={420} noteSize={23} gap={70} />
      <FinanceReveal show={beat >= 4}>
        {outcomes.map((item, i) => {
          const last = i === outcomes.length - 1
          return (
            <span key={item} className={`text-[21px] whitespace-nowrap ${PILL}`} style={at(last ? 310 : 60 + (i % 2) * 786, 696 + Math.floor(i / 2) * 68, last ? 1052 : 766, 56)}>
              <CheckCircle size={26} weight="fill" className="text-[#15800d]" />
              {item}
            </span>
          )
        })}
      </FinanceReveal>
    </RefSlide>
  )
}
