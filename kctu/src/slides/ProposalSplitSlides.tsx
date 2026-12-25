import { Fragment } from "react"
import { PROPOSAL_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, ArrowUUpLeft, CalendarCheck, CheckCircle, FileMagnifyingGlass, ListChecks, PaperPlaneTilt, SealCheck, SignIn, UploadSimple, XCircle, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"

export function ProposalSubmitSlide({ beat }: { beat: number }) {
  const t = PROPOSAL_SPLIT.submit
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      {t.steps.map((step, i) => {
        const Icon = [SignIn, ListChecks, PaperPlaneTilt][i]
        const tone = ["#0a4296", "#4f1d9e", "#15700d"][i]
        return (
          <FinanceReveal key={step.title} show={beat >= i + 1}>
            <div className="flex items-center gap-6 rounded-[28px] bg-white px-7 shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(60, 246 + i * 190, 720, 172), borderLeft: `10px solid ${tone}` }}>
              <Icon size={70} weight="duotone" className="shrink-0" style={{ color: tone }} />
              <span>
                <span className="flex items-center gap-4">
                  <span className="text-[29px] font-extrabold whitespace-nowrap text-[#0b1f55]">{step.title.replace("\n", " ")}</span>
                  <RolePill role={step.role} />
                </span>
                <span className="mt-2 block text-[21px] leading-[28px] font-semibold text-[#4a5a78]">{step.note.replace(/\n/g, " ")}</span>
              </span>
            </div>
          </FinanceReveal>
        )
      })}
      <FinanceReveal show={beat >= 2}>
        <div className="flex flex-col gap-2 rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] px-7 py-4 shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={at(820, 246, 792, 552)}>
          <div className="flex items-center justify-between">
            <span className="text-[30px] font-extrabold text-[#0b1f55]">{t.form.title}</span>
            <span className="rounded-full bg-[#fff0e5] px-4 text-[18px] leading-[30px] font-extrabold text-[#b23f00] ring-2 ring-[#d9540a]">{t.form.sample}</span>
          </div>
          {t.form.fields.map(([label, value]) => (
            <div key={label} className="flex flex-1 items-center gap-4 rounded-xl bg-white px-5 ring-2 ring-[#dbe7f8]">
              <span className="w-[170px] text-[20px] font-extrabold text-[#4a5a78]">{label}</span>
              <span className="text-[23px] font-extrabold text-[#0b1f55]">{value}</span>
            </div>
          ))}
          <span className="mt-1 self-end rounded-xl bg-[#15700d] px-9 py-2 text-[23px] font-extrabold text-white">{t.form.button}</span>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <p className="m-0 flex items-center justify-center gap-4 text-[30px] font-extrabold text-[#0b1f55]" style={at(60, 820, 1552, 60)}>
          {t.next}
          <ArrowRight size={38} weight="bold" className="text-[#0a4296]" />
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

function Box({ x, y, w, h, tone, icon: Icon, text, role }: { x: number; y: number; w: number; h: number; tone: string; icon: KctuIcon; text: readonly string[]; role?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[28px] bg-white px-5 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(x, y, w, h), borderTop: `10px solid ${tone}` }}>
      {role && (
        <span className="mb-4 flex">
          <RolePill role={role} />
        </span>
      )}
      <Icon size={76} weight="duotone" className="shrink-0" style={{ color: tone }} />
      <p className="m-0 mt-3 text-[32px] leading-[38px] font-extrabold text-[#0b1f55]">{text[0]}</p>
      <p className="m-0 mt-2 text-[22px] leading-[28px] font-semibold text-[#4a5a78]">{text[1]}</p>
    </div>
  )
}

export function ProposalVerifySlide({ beat }: { beat: number }) {
  const t = PROPOSAL_SPLIT.verify
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <Box x={60} y={290} w={420} h={360} tone="#0b6b8f" icon={PaperPlaneTilt} text={t.submitted} role="IA" />
        <ArrowRight size={54} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 510, top: 443 }} />
        <Box x={594} y={290} w={420} h={360} tone="#4f1d9e" icon={FileMagnifyingGlass} text={t.review} role="DIC" />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <ArrowRight size={54} weight="bold" className="absolute text-[#15700d]" style={{ left: 1070, top: 356, transform: "rotate(-28deg)" }} />
        <Box x={1172} y={244} w={440} h={250} tone="#15700d" icon={CheckCircle} text={t.yes} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <ArrowRight size={54} weight="bold" className="absolute text-[#c4121a]" style={{ left: 1070, top: 538, transform: "rotate(28deg)" }} />
        <Box x={1172} y={520} w={440} h={250} tone="#c4121a" icon={XCircle} text={t.no} />
        {/* Return path from "not verified" to a new submission */}
        <svg className="absolute" style={at(260, 660, 912, 110)} viewBox="0 0 912 110" fill="none" stroke="#c4121a" strokeWidth="6" strokeDasharray="16 12">
          <path d="M912 70H24Q10 70 10 56V8" />
          <path d="m-4 24 14-18 14 18" strokeDasharray="none" />
        </svg>
        <p className="m-0 flex items-center justify-center gap-3 text-[27px] font-extrabold text-[#c4121a]" style={at(420, 744, 560, 40)}>
          <ArrowUUpLeft size={34} weight="bold" />
          {t.rework}
        </p>
        <span className="flex items-center justify-center rounded-full bg-[#fff0e5] text-[20px] font-extrabold text-[#b23f00] ring-2 ring-[#d9540a]" style={at(90, 748, 340, 34)}>{t.suggestion}</span>
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <Banner text={t.warn} y={808} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

export function ProposalOrderSlide({ beat }: { beat: number }) {
  const t = PROPOSAL_SPLIT.order
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[SealCheck, UploadSimple, CalendarCheck]} beat={beat} y={244} h={440} noteSize={24} gap={70} />
      <FinanceReveal show={beat >= 4}>
        <p className="m-0 flex items-center justify-center text-[22px] font-extrabold text-[#4a5a78]" style={at(60, 694, 1552, 32)}>{t.status.title}</p>
        <div className="flex items-center justify-between rounded-[20px] bg-[#eef5fe] px-8 ring-2 ring-[#c4dbf5]" style={at(60, 732, 1552, 68)}>
          {t.status.stages.map((stage, i) => (
            <Fragment key={stage}>
              {i > 0 && <span className="mx-5 h-[6px] flex-1 rounded-full bg-[#15700d]" />}
              <span className="flex items-center gap-3 text-[24px] font-extrabold whitespace-nowrap text-[#0b1f55]">
                <CheckCircle size={32} weight="fill" className="text-[#15800d]" />
                {stage}
              </span>
            </Fragment>
          ))}
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 5}>
        <Banner text={t.warn} y={812} warn />
      </FinanceReveal>
    </RefSlide>
  )
}
