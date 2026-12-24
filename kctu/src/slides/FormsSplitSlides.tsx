import { FORMS_BENEFITS, FORMS_EXAMPLE, FORMS_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, CalendarCheck, ChartBar, CheckCircle, ClipboardText, ListChecks, Megaphone, NotePencil, PaperPlaneTilt, UploadSimple, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"
const FIELD_ICONS: KctuIcon[] = [NotePencil, ListChecks, CalendarCheck, ClipboardText, UploadSimple, CheckCircle]

export function FormBuildSlide({ beat }: { beat: number }) {
  const t = FORMS_SPLIT.build
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <p className="m-0 flex items-center justify-center text-[26px] font-extrabold text-[#4a5a78]" style={at(60, 242, 1552, 46)}>
        {t.uses}
      </p>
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
            <div key={section} className="flex flex-1 flex-col rounded-2xl bg-white p-5 shadow-[0_6px_18px_rgba(11,31,85,0.10)]">
              <span className="text-[23px] font-extrabold text-[#4f1d9e]">{section}</span>
              {[0, 1].map((n) => (
                <span key={n} className="mt-3 h-[44px] rounded-lg bg-[#f2f6fd] ring-2 ring-[#dbe7f8]" />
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

function Field({ label, children }: { label: string; children?: string }) {
  return (
    <div>
      <span className="text-[22px] font-extrabold text-[#0b1f55]">
        {label} <span className="text-[#c4121a]">*</span>
      </span>
      <span className="mt-1 flex h-[46px] items-center rounded-lg px-4 text-[21px] font-semibold text-[#4a5a78] ring-2 ring-[#c4dbf5]">{children}</span>
    </div>
  )
}

export function FormAdaptSlide({ beat }: { beat: number }) {
  const t = FORMS_SPLIT.adapt
  const e = FORMS_EXAMPLE
  const panel = (x: number, label: string, chosen: boolean) => (
    <div className={`flex flex-col gap-3 px-8 py-5 ${CARD}`} style={{ ...at(x, 300, 740, 500), borderTop: `10px solid ${chosen ? "#15700d" : "#8aa6d1"}` }}>
      <span className="text-[28px] font-extrabold" style={{ color: chosen ? "#15700d" : "#4a5a78" }}>{label}</span>
      <Field label={e.business} />
      <Field label={e.type}>{chosen ? t.selected : e.select}</Field>
      {chosen && (
        <div className="flex flex-col gap-3 rounded-2xl border-[3px] border-dashed border-[#15700d] bg-[#f1f9ef] px-5 py-3">
          <Field label={e.project} />
          <Field label={e.documents}>{e.choose}</Field>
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
        <Banner text={t.note} y={822} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

export function FormCollectSlide({ beat }: { beat: number }) {
  const t = FORMS_SPLIT.collect
  const icons = [Megaphone, PaperPlaneTilt, ChartBar]
  const benefits = FORMS_BENEFITS.map((item) => item.text.replace(/\n/g, " "))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={icons} beat={beat} y={246} h={540} noteSize={24} gap={70} />
      <FinanceReveal show={beat >= 4}>
        {benefits.map((item, i) => (
          <span key={item} className="flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] text-[21px] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at([60, 518, 1016][i], 822, [438, 478, 596][i], 68)}>
            <CheckCircle size={30} weight="fill" className="text-[#15800d]" />
            {item}
          </span>
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}
