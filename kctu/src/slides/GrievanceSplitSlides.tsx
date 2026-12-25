import { GRIEVANCE_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, ChartBar, CheckCircle, Database, NotePencil, SealCheck, WarningCircle } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"
const SCREEN = "flex flex-col rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] shadow-[0_14px_34px_rgba(11,31,85,0.12)]"
const flat = (text: string) => text.replace(/\n/g, " ")

function Sample({ text }: { text: string }) {
  return <span className="rounded-full bg-[#fff0e5] px-4 py-1 text-[18px] font-extrabold whitespace-nowrap text-[#b23f00] ring-2 ring-[#d9540a]">{text}</span>
}

export function FeedbackGiveSlide({ beat }: { beat: number }) {
  const t = GRIEVANCE_SPLIT.feedback
  const f = t.form
  const icons = [NotePencil, Database, ChartBar]
  const tones = ["#0a4296", "#4f1d9e", "#15700d"]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className={`gap-3 px-8 py-6 ${SCREEN}`} style={at(60, 250, 760, 640)}>
          <div className="flex items-center justify-between">
            <span className="text-[34px] font-extrabold text-[#0b1f55]">{f.title}</span>
            <Sample text={f.sample} />
          </div>
          <span className="mt-2 text-[22px] font-extrabold text-[#0b1f55]">{f.serviceLabel}</span>
          <span className="flex h-[60px] shrink-0 items-center rounded-xl bg-white px-5 text-[23px] font-bold text-[#10192f] ring-2 ring-[#c4dbf5]">{f.service}</span>
          <span className="mt-2 text-[22px] font-extrabold text-[#0b1f55]">{f.ratingLabel}</span>
          <div className="flex gap-4">
            {f.ratings.map((rating, i) => (
              <span key={rating} className={`flex-1 rounded-xl py-3 text-center text-[23px] font-extrabold ring-2 ${i === 0 ? "bg-[#15700d14] text-[#15700d] ring-[#15700d]" : "bg-white text-[#10192f] ring-[#c4dbf5]"}`}>{rating}</span>
            ))}
          </div>
          <span className="mt-2 text-[22px] font-extrabold text-[#0b1f55]">{f.textLabel}</span>
          <span className="flex-1 rounded-xl bg-white px-5 py-4 text-[23px] font-semibold text-[#4a5a78] ring-2 ring-[#c4dbf5]">{f.text}</span>
          <span className="mt-2 self-start rounded-xl bg-[#15700d] px-9 py-3 text-[24px] font-extrabold text-white">{f.button}</span>
        </div>
      </FinanceReveal>
      {t.steps.map((step, i) => {
        const Icon = icons[i]
        return (
          <FinanceReveal key={step.title} show={beat >= i + 1}>
            <div className={`flex items-center gap-6 px-7 ${CARD}`} style={{ ...at(860, 250 + i * 220, 752, 200), borderLeft: `10px solid ${tones[i]}` }}>
              <Icon size={76} weight="duotone" className="shrink-0" style={{ color: tones[i] }} />
              <span>
                <span className="flex items-center gap-4">
                  <span className="text-[30px] font-extrabold whitespace-nowrap text-[#0b1f55]">{flat(step.title)}</span>
                  <RolePill role={step.role} />
                </span>
                <span className="mt-2 block text-[23px] leading-[30px] font-semibold text-[#4a5a78]">{flat(step.note)}</span>
              </span>
            </div>
          </FinanceReveal>
        )
      })}
    </RefSlide>
  )
}

export function GrievanceRaiseSlide({ beat }: { beat: number }) {
  const t = GRIEVANCE_SPLIT.redressal
  const v = t.screens
  const tones = ["#0a4296", "#d9540a", "#15700d"]
  const screens = [
    <>
      <span className="self-stretch rounded-xl bg-[#0a4296] py-3 text-center text-[22px] font-extrabold text-white">{v.portal}</span>
      <span className="mt-6 rounded-xl bg-[#15700d] px-8 py-4 text-[24px] font-extrabold text-white">{v.button}</span>
      <span className="mt-3 text-[20px] font-bold text-[#4a5a78]">{v.opens}</span>
    </>,
    <>
      <span className="self-stretch rounded-xl bg-[#d9540a] py-3 text-center text-[22px] font-extrabold text-white">{v.system}</span>
      <span className="mt-5 flex h-[74px] items-center self-stretch rounded-xl bg-white px-4 text-[21px] font-bold text-[#4a5a78] ring-2 ring-[#c4dbf5]">{v.fields[0]}</span>
      <span className="mt-4 flex items-center gap-2 self-stretch rounded-xl bg-[#eef8ec] px-4 py-3 text-[21px] font-extrabold text-[#15700d]">
        <CheckCircle size={28} weight="fill" />
        {v.fields[1]}
      </span>
    </>,
    <>
      <SealCheck size={130} weight="duotone" className="text-[#15700d]" />
      <span className="mt-2 text-[32px] font-extrabold text-[#15700d]">{v.done}</span>
    </>,
  ]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <span className="flex items-center justify-end" style={at(1212, 236, 400, 40)}>
        <Sample text={t.sample} />
      </span>
      {t.steps.map((step, i) => (
        <FinanceReveal key={step.title} show={beat >= i + 1}>
          <div className={`flex flex-col items-center px-6 py-5 text-center ${CARD}`} style={{ ...at(60 + i * 541, 286, 470, 500), borderTop: `10px solid ${tones[i]}` }}>
            <RolePill role={step.role} />
            <div className={`mt-4 h-[250px] w-full items-center justify-center p-4 ${SCREEN}`}>{screens[i]}</div>
            <p className="m-0 mt-4 text-[29px] leading-[33px] font-extrabold text-[#0b1f55]">{flat(step.title)}</p>
            <p className="m-0 mt-2 text-[21px] leading-[27px] font-semibold text-[#4a5a78]">{flat(step.note)}</p>
          </div>
          {i > 0 && <ArrowRight size={48} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 60 + i * 541 - 60, top: 512 }} />}
        </FinanceReveal>
      ))}
      <FinanceReveal show={beat >= 4}>
        <Banner text={t.warn} y={808} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

export function FeedbackLearnSlide({ beat }: { beat: number }) {
  const t = GRIEVANCE_SPLIT.learn
  const r = t.report
  const cols = "grid grid-cols-[1.6fr_1fr_1fr_1fr] items-center gap-3 px-5"
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className={`gap-3 px-7 py-5 ${SCREEN}`} style={at(60, 246, 800, 534)}>
          <div className="flex items-center justify-between">
            <span className="text-[28px] font-extrabold text-[#0b1f55]">{r.title}</span>
            <Sample text={r.sample} />
          </div>
          <div className={`${cols} mt-2 text-[19px] font-extrabold text-[#4a5a78]`}>
            {r.head.map((label, i) => <span key={label} className={i ? "text-center" : ""}>{label}</span>)}
          </div>
          {r.rows.map(([type, received, reviewed, acted]) => (
            <div key={type} className={`${cols} flex-1 rounded-xl bg-white text-[23px] font-extrabold text-[#0b1f55] shadow-[0_6px_18px_rgba(11,31,85,0.08)]`}>
              <span>{type}</span>
              <span className="text-center text-[34px] text-[#0a4296]">{received}</span>
              <span className="text-center text-[34px] text-[#4f1d9e]">{reviewed}</span>
              <span className="text-center text-[34px] text-[#15700d]">{acted}</span>
            </div>
          ))}
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <div className={`gap-3 px-7 py-5 ${CARD} flex flex-col`} style={{ ...at(892, 246, 720, 534), borderTop: "10px solid #15700d" }}>
          <span className="text-[28px] font-extrabold text-[#0b1f55]">{r.themesTitle}</span>
          {r.themes.map(([theme, action]) => (
            <div key={theme} className="flex flex-1 flex-col justify-center rounded-xl bg-[#f6f9fe] px-5 ring-2 ring-[#dbe7f8]">
              <span className="text-[24px] font-extrabold text-[#0b1f55]">{theme}</span>
              <span className="mt-1 flex items-center gap-2 text-[21px] font-bold text-[#15700d]">
                <ArrowRight size={22} weight="bold" />
                {action}
              </span>
            </div>
          ))}
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <div className="flex flex-col items-center justify-center gap-1 rounded-[20px] bg-[#fff0e5] text-[#b23f00] ring-2 ring-[#d9540a]" style={at(60, 802, 1552, 96)}>
          <span className="flex items-center gap-3 text-[27px] font-extrabold">
            <WarningCircle size={34} weight="fill" />
            {r.grievanceTitle}
          </span>
          <span className="text-[22px] font-bold">{r.grievanceNote}</span>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
