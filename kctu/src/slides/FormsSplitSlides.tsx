import { FORMS_EXAMPLE, FORMS_SPLIT } from "@/content/facts"
import { Figures } from "@/components/dashboard"
import { FinanceReveal } from "@/components/finance"
import { RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, CalendarCheck, ChartBar, CheckCircle, ClipboardText, ListChecks, Megaphone, NotePencil, PaperPlaneTilt, UploadSimple, WarningCircle, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"
const FIELD_ICONS: KctuIcon[] = [NotePencil, ListChecks, CalendarCheck, ClipboardText, UploadSimple, CheckCircle]

const FORM_FIGURES = [[120, "Shared with", "#0a4296"], [86, "Submitted", "#15700d"], [34, "Pending", "#b23f00"]] as const

export function FormBuildSlide({ beat }: { beat: number }) {
  const t = FORMS_SPLIT.build
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <div className="flex items-center justify-center gap-4" style={at(60, 242, 1552, 46)}>
        <span className="text-[24px] font-extrabold text-[#4a5a78]">{t.usedFor}</span>
        {t.uses.map((use) => (
          <span key={use} className="rounded-full bg-[#eef5fe] px-5 py-1 text-[21px] font-extrabold text-[#0a4296] ring-2 ring-[#c4dbf5]">{use}</span>
        ))}
      </div>
      <FinanceReveal show={beat >= 1}>
        <div className={`flex flex-col gap-3 px-5 py-5 ${CARD}`} style={{ ...at(60, 300, 340, 596), borderTop: "10px solid #0a4296" }}>
          <span className="text-[26px] font-extrabold text-[#0b1f55]">{t.palette}</span>
          {t.fields.map((field, i) => {
            const Icon = FIELD_ICONS[i]
            return (
              <span key={field} className="flex flex-1 items-center gap-4 rounded-xl px-4 text-[23px] font-bold text-[#10192f] ring-2 ring-[#c4dbf5]">
                <Icon size={32} weight="duotone" className="shrink-0 text-[#0a4296]" />
                {field}
              </span>
            )
          })}
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <ArrowRight size={52} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 420, top: 572 }} />
        <div className="flex flex-col gap-4 rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] p-6" style={at(492, 300, 560, 596)}>
          <span className="text-[26px] font-extrabold text-[#0b1f55]">{t.canvas}</span>
          {t.sections.map((section) => (
            <div key={section.title} className={`flex flex-1 flex-col justify-center gap-2 rounded-2xl bg-white px-5 shadow-[0_6px_18px_rgba(11,31,85,0.10)] ${section.badge ? "border-[3px] border-dashed border-[#4f1d9e]" : ""}`}>
              <span className="flex items-center justify-between text-[23px] font-extrabold text-[#4f1d9e]">
                {section.title}
                {section.badge && <span className="rounded-full bg-[#4f1d9e] px-4 text-[17px] leading-[28px] text-white">{section.badge}</span>}
              </span>
              {section.fields.map(([label, rule]) => (
                <span key={label} className="block">
                  <span className="flex items-center justify-between text-[18px] font-extrabold text-[#0b1f55]">
                    {label}
                    {rule && <span className="rounded-full bg-[#eef8ec] px-3 text-[15px] text-[#15700d]">{rule}</span>}
                  </span>
                  <span className="mt-1 block h-[36px] rounded-lg bg-[#f2f6fd] ring-2 ring-[#dbe7f8]" />
                </span>
              ))}
            </div>
          ))}
          <span className="flex h-[62px] shrink-0 items-center justify-center rounded-2xl border-[3px] border-dashed border-[#8aa6d1] text-[23px] font-extrabold text-[#0a4296]">+ Add section</span>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        {t.rules.map((rule, i) => (
          <div key={rule} className={`flex items-center gap-5 px-6 ${CARD}`} style={{ ...at(1084, 300 + i * 151, 528, 137), borderLeft: "10px solid #4f1d9e" }}>
            <CheckCircle size={46} weight="fill" className="shrink-0 text-[#15800d]" />
            <span className="text-[27px] leading-[34px] font-extrabold text-[#0b1f55]">{rule}</span>
          </div>
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}

function Field({ label, children, tag }: { label: string; children?: string; tag?: string }) {
  return (
    <div>
      <span className="text-[22px] font-extrabold text-[#0b1f55]">
        {label} <span className="text-[#c4121a]">*</span>
      </span>
      <span className="mt-1 flex h-[42px] items-center justify-between rounded-lg bg-white px-4 text-[21px] font-semibold text-[#4a5a78] ring-2 ring-[#c4dbf5]">
        {children}
        {tag && <span className="rounded-full bg-[#eef8ec] px-3 text-[16px] font-extrabold text-[#15700d]">{tag}</span>}
      </span>
    </div>
  )
}

export function FormAdaptSlide({ beat }: { beat: number }) {
  const t = FORMS_SPLIT.adapt
  const e = FORMS_EXAMPLE
  const panel = (x: number, label: string, chosen: boolean) => (
    <div className={`flex flex-col gap-3 px-8 py-5 ${CARD}`} style={{ ...at(x, 298, 740, 544), borderTop: `10px solid ${chosen ? "#15700d" : "#8aa6d1"}` }}>
      <span className="text-[28px] font-extrabold" style={{ color: chosen ? "#15700d" : "#4a5a78" }}>{label}</span>
      <Field label={e.business} tag={t.prefillTag}>{t.prefill}</Field>
      <Field label={e.type}>{chosen ? t.selected : e.select}</Field>
      {chosen && (
        <div className="flex flex-col gap-3 rounded-2xl border-[3px] border-dashed border-[#15700d] bg-[#f1f9ef] px-5 py-3">
          <Field label={t.machine} />
          <Field label={e.documents}>{e.choose}</Field>
          <span className="flex h-[42px] items-center justify-center rounded-lg border-[3px] border-dashed border-[#15700d] text-[20px] font-extrabold text-[#15700d]">{t.addMore}</span>
        </div>
      )}
    </div>
  )
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <p className="m-0 flex items-center justify-center gap-4 text-[28px] font-extrabold text-[#0b1f55]" style={at(60, 242, 1552, 48)}>
        {e.heading}
        <span className="rounded-full bg-[#fff0e5] px-4 py-1 text-[18px] font-extrabold text-[#b23f00] ring-2 ring-[#d9540a]">{t.sample}</span>
      </p>
      <FinanceReveal show={beat >= 1}>{panel(60, t.before, false)}</FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <ArrowRight size={60} weight="bold" className="absolute text-[#15700d]" style={{ left: 806, top: 520 }} />
        {panel(872, t.after, true)}
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <p className="m-0 flex items-center justify-center gap-3 rounded-full bg-[#fff0e5] text-[22px] font-extrabold text-[#b23f00] ring-2 ring-[#d9540a]" style={at(360, 856, 952, 46)}>
          <WarningCircle size={28} weight="fill" />
          {t.note}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

export function FormCollectSlide({ beat }: { beat: number }) {
  const t = FORMS_SPLIT.collect
  const r = t.results
  const icons = [Megaphone, PaperPlaneTilt, ChartBar]
  const tones = ["#0a4296", "#4f1d9e", "#15700d"]
  const most = Math.max(...r.districts.map(([, count]) => count))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      {t.steps.map((step, i) => {
        const Icon = icons[i]
        return (
          <FinanceReveal key={step.title} show={beat >= i + 1}>
            <div className={`flex items-center gap-6 px-7 ${CARD}`} style={{ ...at(60, 250 + i * 220, 740, 200), borderLeft: `10px solid ${tones[i]}` }}>
              <Icon size={72} weight="duotone" className="shrink-0" style={{ color: tones[i] }} />
              <span>
                <span className="flex items-center gap-4">
                  <span className="text-[30px] font-extrabold whitespace-nowrap text-[#0b1f55]">{step.title.replace("\n", " ")}</span>
                  <RolePill role={step.role} />
                </span>
                <span className="mt-2 block text-[21px] leading-[28px] font-semibold text-[#4a5a78]">{step.note.replace(/\n/g, " ")}</span>
              </span>
            </div>
          </FinanceReveal>
        )
      })}
      <FinanceReveal show={beat >= 4}>
        <div className="flex flex-col gap-4 rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] px-8 py-5 shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={at(840, 250, 772, 640)}>
          <div className="flex items-center justify-between">
            <span className="text-[32px] font-extrabold text-[#0b1f55]">{r.title}</span>
            <span className="rounded-full bg-[#fff0e5] px-4 py-1 text-[18px] font-extrabold text-[#b23f00] ring-2 ring-[#d9540a]">{r.sample}</span>
          </div>
          <p className="m-0 -mt-2 text-[21px] font-bold text-[#4a5a78]">{r.form}</p>
          <div className="rounded-2xl bg-white py-3 shadow-[0_6px_18px_rgba(11,31,85,0.10)]">
            <Figures items={FORM_FIGURES} />
          </div>
          <div className="flex flex-1 flex-col justify-around rounded-2xl bg-white px-6 py-3 shadow-[0_6px_18px_rgba(11,31,85,0.10)]">
            <p className="m-0 text-[22px] font-extrabold text-[#0b1f55]">{r.chartTitle}</p>
            {r.districts.map(([district, count]) => (
              <div key={district} className="flex items-center gap-4 text-[20px] font-bold text-[#10192f]">
                <span className="w-[120px]">{district}</span>
                <span className="h-[24px] flex-1 overflow-hidden rounded-full bg-[#eef5fe]">
                  <span className="block h-full rounded-full bg-[#0a4296]" style={{ width: `${(count / most) * 100}%` }} />
                </span>
                <span className="w-[36px] text-right font-extrabold">{count}</span>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-white px-6 py-4 shadow-[0_6px_18px_rgba(11,31,85,0.10)]">
            <p className="m-0 text-[20px] font-extrabold text-[#0b1f55]">{r.question}</p>
            <div className="mt-3 flex gap-3">
              {r.answers.map((answer, i) => (
                <span key={answer} className={`flex-1 rounded-xl py-2 text-center text-[20px] font-extrabold ring-2 ${i === 0 ? "bg-[#15700d14] text-[#15700d] ring-[#15700d]" : "text-[#10192f] ring-[#dbe7f8]"}`}>{answer}</span>
              ))}
            </div>
          </div>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
