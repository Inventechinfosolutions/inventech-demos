import { DPR_LENDERS, DPR_SCHEMES, DPR_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, CaretDown, ChartBar, CheckCircle, ClipboardText, DownloadSimple, FilePdf, NotePencil, PencilSimpleLine, SealCheck } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const PILL = "flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]"
const flat = (text: string) => text.replace(/\n/g, " ")

function Sample({ text }: { text: string }) {
  return <span className="rounded-full bg-[#fff0e5] px-4 py-1 text-[18px] font-extrabold whitespace-nowrap text-[#b23f00] ring-2 ring-[#d9540a]">{text}</span>
}

function ReleaseHead({ tag, who, title, tone, sample }: { tag: string; who: string; title: string; tone: string; sample: string }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-4">
          <span className="rounded-full px-6 py-1 text-[24px] font-extrabold text-white" style={{ background: tone }}>{tag}</span>
          <RolePill role={who} />
        </span>
        <Sample text={sample} />
      </div>
      <p className="m-0 text-[34px] font-extrabold text-[#0b1f55]">{title}</p>
    </>
  )
}

export function DprReleasesSlide({ beat }: { beat: number }) {
  const t = DPR_SPLIT.releases
  const l = t.library
  const g = t.generate
  const panel = "flex flex-col gap-4 rounded-[28px] bg-[#f6f9fe] px-8 py-6 shadow-[0_14px_34px_rgba(11,31,85,0.12)]"
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className={panel} style={{ ...at(60, 244, 750, 652), borderTop: "12px solid #0a4296" }}>
          <ReleaseHead tag={l.tag} who={l.who} title={l.title} tone="#0a4296" sample={t.sample} />
          <p className="m-0 text-[52px] leading-[58px] font-extrabold text-[#0a4296]">{l.count}</p>
          <div className="flex gap-3">
            {l.filters.map((filter) => (
              <span key={filter} className="flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[20px] font-extrabold text-[#0a4296] ring-2 ring-[#c4dbf5]">
                {filter}
                <CaretDown size={18} weight="bold" />
              </span>
            ))}
          </div>
          {l.rows.map(([name, meta]) => (
            <div key={name} className="flex flex-1 items-center gap-5 rounded-2xl bg-white px-5 shadow-[0_6px_18px_rgba(11,31,85,0.10)]">
              <FilePdf size={52} weight="duotone" className="shrink-0 text-[#0a4296]" />
              <span className="min-w-0 flex-1">
                <span className="block text-[25px] font-extrabold text-[#0b1f55]">{name}</span>
                <span className="block text-[20px] font-bold text-[#4a5a78]">{meta}</span>
              </span>
              <span className="rounded-xl bg-[#0a4296] px-6 py-2 text-[21px] font-extrabold text-white">{l.view}</span>
            </div>
          ))}
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <div className={panel} style={{ ...at(862, 244, 750, 652), borderTop: "12px solid #4f1d9e" }}>
          <ReleaseHead tag={g.tag} who={g.who} title={g.title} tone="#4f1d9e" sample={t.sample} />
          {g.inputs.map(([label, value]) => (
            <div key={label} className="flex flex-1 items-center gap-4 rounded-2xl bg-white px-5 ring-2 ring-[#c4dbf5]">
              <span className="w-[180px] text-[21px] font-extrabold text-[#4a5a78]">{label}</span>
              <span className="text-[24px] font-extrabold text-[#0b1f55]">{value}</span>
            </div>
          ))}
          <span className="flex h-[70px] shrink-0 items-center justify-center rounded-2xl bg-[#4f1d9e] text-[27px] font-extrabold text-white">{g.button}</span>
          <p className="m-0 text-center text-[19px] font-bold text-[#4a5a78]">{g.note}</p>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}

export function DprFlowSlide({ beat }: { beat: number }) {
  const t = DPR_SPLIT.flow
  const r = t.report
  const icons = [NotePencil, ClipboardText, ChartBar, PencilSimpleLine, DownloadSimple]
  const tones = ["#0a4296", "#4f1d9e", "#15700d", "#d9540a", "#0b6b8f"]
  const top = Math.max(...r.forecast.map(([, value]) => value))
  const box = "flex flex-col rounded-2xl bg-white px-5 py-3 shadow-[0_6px_18px_rgba(11,31,85,0.10)]"
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      {t.steps.map((step, i) => {
        const Icon = icons[i]
        const x = 60 + i * 318
        return (
          <FinanceReveal key={step.title} show={beat >= i + 1}>
            <div className="flex flex-col items-center rounded-[22px] bg-white px-2 pt-3 text-center shadow-[0_12px_28px_rgba(11,31,85,0.10)]" style={{ ...at(x, 236, 280, 280), borderTop: `9px solid ${tones[i]}` }}>
              <span className="flex items-center gap-3">
                <Icon size={38} weight="duotone" style={{ color: tones[i] }} />
                <RolePill role={step.role} />
              </span>
              <p className="m-0 mt-3 text-[25px] leading-[30px] font-extrabold text-[#0b1f55]">{flat(step.title)}</p>
              <p className="m-0 mt-2 text-[20px] leading-[25px] font-semibold whitespace-pre-line text-[#4a5a78]">{step.note}</p>
            </div>
            {i > 0 && <ArrowRight size={30} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: x - 34, top: 360 }} />}
          </FinanceReveal>
        )
      })}
      <FinanceReveal show={beat >= 6}>
        <div className="flex flex-col gap-3 rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] px-6 py-4 shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={at(60, 532, 1552, 376)}>
          <div className="flex items-center justify-between">
            <span className="text-[23px] font-extrabold whitespace-nowrap text-[#0b1f55]">{t.example}</span>
            <Sample text={r.sample} />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1fr_1fr_1.2fr] gap-4">
            <div className={box}>
              <span className="text-[22px] font-extrabold text-[#0a4296]">{r.summaryTitle}</span>
              {r.summary.map(([label, value]) => (
                <span key={label} className="flex flex-1 flex-col justify-center border-b-2 border-[#e3ecf9] last:border-0">
                  <span className="text-[17px] font-bold text-[#4a5a78]">{label}</span>
                  <span className="text-[22px] font-extrabold text-[#0b1f55]">{value}</span>
                </span>
              ))}
            </div>
            <div className={box}>
              <span className="text-[22px] font-extrabold text-[#15700d]">{r.forecastTitle}</span>
              <div className="flex min-h-0 flex-1 items-end justify-around pt-2">
                {r.forecast.map(([year, value]) => (
                  <div key={year} className="flex h-full flex-col items-center justify-end gap-1">
                    <span className="text-[21px] font-extrabold text-[#0b1f55]">{value}</span>
                    <span className="w-[70px] rounded-t-lg bg-[#15700d]" style={{ height: `${(value / top) * 62}%` }} />
                    <span className="text-[17px] font-bold text-[#4a5a78]">{year}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={box}>
              <span className="text-[22px] font-extrabold text-[#4f1d9e]">{r.swotTitle}</span>
              <div className="mt-2 grid min-h-0 flex-1 grid-cols-2 gap-3">
                {r.swot.map(([label, value], i) => (
                  <span key={label} className="flex flex-col justify-center rounded-xl px-4" style={{ background: `${tones[i]}14` }}>
                    <span className="text-[18px] font-extrabold" style={{ color: tones[i] }}>{label}</span>
                    <span className="text-[20px] font-extrabold text-[#0b1f55]">{value}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}

function Row({ y, title, names }: { y: number; title: string; names: string[] }) {
  return (
    <>
      <span className="flex items-center text-[25px] font-extrabold text-[#4a5a78]" style={at(60, y, 390, 170)}>{title}</span>
      <div className="flex gap-4" style={at(450, y, 1162, 170)}>
        {names.map((name) => (
          <span key={name} className="flex flex-1 flex-col items-center justify-center gap-3 rounded-2xl border-t-[8px] border-[#0a4296] bg-white text-[30px] font-extrabold whitespace-nowrap text-[#0b1f55] shadow-[0_8px_22px_rgba(11,31,85,0.12)]">
            <SealCheck size={68} weight="duotone" className="text-[#0a4296]" />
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
        <Row y={258} title={t.lenders} names={DPR_LENDERS.map((item) => flat(item.name))} />
        <Row y={458} title={t.schemes} names={DPR_SCHEMES.map((item) => item.name)} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <p className={`m-0 text-[28px] ${PILL}`} style={at(60, 674, 1552, 84)}>
          <CheckCircle size={34} weight="fill" className="text-[#15800d]" />
          {t.access}
        </p>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <Banner text={t.warn} y={808} warn />
      </FinanceReveal>
    </RefSlide>
  )
}
