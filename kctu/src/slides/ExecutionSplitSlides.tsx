import { EXECUTION_RATINGS, EXECUTION_SPLIT } from "@/content/facts"
import { Figures } from "@/components/dashboard"
import { FinanceReveal } from "@/components/finance"
import { RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, ChartBar, CheckCircle, Database, FilePdf, ListChecks, Medal, QrCode, UploadSimple } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"
const PILL = "flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]"
// Sample figures: 38 feedback replies, split by rating.
const RATING_COUNTS = [21, 12, 4, 1]
const RATING_TONES = ["#15700d", "#0a4296", "#d9a00b", "#d9540a"]
const REPORT_FIGURES = [[50, "Registered", "#0a4296"], [46, "Attended", "#15700d"], [44, "Certificates", "#4f1d9e"], [38, "Feedback", "#b23f00"]] as const

function Sample({ text }: { text: string }) {
  return <span className="rounded-full bg-[#fff0e5] px-4 py-1 text-[18px] font-extrabold whitespace-nowrap text-[#b23f00] ring-2 ring-[#d9540a]">{text}</span>
}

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
        <ArrowRight size={76} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 884, top: 562 }} />
        <div className={`flex flex-col gap-3 px-8 py-6 ${CARD}`} style={{ ...at(980, 316, 632, 568), borderTop: "10px solid #15700d" }}>
          <div className="flex items-center justify-between">
            <span className="text-[30px] font-extrabold text-[#0b1f55]">{t.sheet.title}</span>
            <Sample text={t.sheet.sample} />
          </div>
          <p className="m-0 text-[21px] font-bold text-[#4a5a78]">{t.sheet.event}</p>
          {t.sheet.rows.map(([name, way]) => (
            <div key={name} className="flex flex-1 items-center gap-4 rounded-xl bg-[#f6f9fe] px-5 ring-2 ring-[#dbe7f8]">
              <CheckCircle size={30} weight="fill" className="shrink-0 text-[#15800d]" />
              <span className="flex-1 text-[23px] font-extrabold text-[#0b1f55]">{name}</span>
              <span className="rounded-full bg-[#eef5fe] px-4 py-1 text-[18px] font-extrabold text-[#0a4296]">{way}</span>
            </div>
          ))}
          <div className="flex items-baseline justify-between whitespace-nowrap">
            <span className="text-[26px] font-extrabold text-[#15700d]">{t.sheet.total}</span>
            <span className="text-[20px] font-bold text-[#4a5a78]">{t.sheet.note}</span>
          </div>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}

export function ExecutionAfterSlide({ beat }: { beat: number }) {
  const t = EXECUTION_SPLIT.after
  const tag = <Sample text={t.sample} />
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
            <span className="text-[28px] leading-[34px] font-extrabold text-[#0b2a66]">{t.certificate.programme}</span>
            <span className="text-[25px] leading-[32px] font-bold text-[#0b1f55]">{t.certificate.heading}</span>
            <span className="mt-2 text-[19px] font-semibold text-[#4a5a78]">{t.certificate.intro}</span>
            <span className="mt-1 border-b-[3px] border-[#c9d5ea] px-10 pb-1 text-[31px] leading-[40px] font-extrabold text-[#0a4296]">{t.certificate.name}</span>
            <span className="mt-3 text-[22px] font-bold text-[#0b1f55]">{t.certificate.body}</span>
            <span className="text-[19px] font-semibold text-[#4a5a78]">{t.certificate.when}</span>
            <Medal size={46} weight="duotone" className="mt-2 text-[#d99a0b]" />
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
  const icons = [Database, FilePdf, ChartBar]
  const tones = ["#0a4296", "#4f1d9e", "#15700d"]
  const show = beat >= 4
  const most = Math.max(...RATING_COUNTS)
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      {t.steps.map((step, i) => {
        const Icon = icons[i]
        return (
          <FinanceReveal key={step.title} show={beat >= i + 1}>
            <div className={`flex items-center gap-6 px-8 ${CARD}`} style={{ ...at(60, 250 + i * 218, 720, 198), borderLeft: `10px solid ${tones[i]}` }}>
              <Icon size={76} weight="duotone" className="shrink-0" style={{ color: tones[i] }} />
              <span>
                <span className="flex items-center gap-4">
                  <span className="text-[30px] font-extrabold whitespace-nowrap text-[#0b1f55]">{step.title.replace("\n", " ")}</span>
                  <RolePill role={step.role} />
                </span>
                <span className="mt-2 block text-[23px] leading-[30px] font-semibold text-[#4a5a78]">{step.note}</span>
              </span>
            </div>
          </FinanceReveal>
        )
      })}
      <FinanceReveal show={show}>
        <div className="flex flex-col gap-5 rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] px-8 py-6 shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={at(820, 250, 792, 634)}>
          <div className="flex items-center justify-between">
            <span className="text-[32px] font-extrabold text-[#0b1f55]">{t.report.title}</span>
            <Sample text={t.report.sample} />
          </div>
          <p className="m-0 -mt-3 text-[21px] font-bold text-[#4a5a78]">{t.report.event}</p>
          <div className="rounded-2xl bg-white py-4 shadow-[0_6px_18px_rgba(11,31,85,0.10)]">
            <Figures items={REPORT_FIGURES} />
          </div>
          <div className="flex flex-1 flex-col justify-around rounded-2xl bg-white px-6 py-4 shadow-[0_6px_18px_rgba(11,31,85,0.10)]">
            <p className="m-0 text-[23px] font-extrabold text-[#0b1f55]">{t.report.ratingsTitle}</p>
            {EXECUTION_RATINGS.map((rating, i) => (
              <div key={rating} className="flex items-center gap-4 text-[21px] font-bold text-[#10192f]">
                <span className="w-[120px]">{rating}</span>
                <span className="h-[30px] flex-1 overflow-hidden rounded-full bg-[#eef5fe]">
                  <span className="block h-full rounded-full" style={{ width: `${(RATING_COUNTS[i] / most) * 100}%`, background: RATING_TONES[i] }} />
                </span>
                <span className="w-[40px] text-right font-extrabold">{RATING_COUNTS[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
