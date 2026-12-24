import { GRIEVANCE_BENEFITS, GRIEVANCE_REVIEW, GRIEVANCE_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowsClockwise, ChartBar, ChatCircleDots, CheckCircle, Database, FileMagnifyingGlass, Globe, ListChecks, NotePencil, PaperPlaneTilt, SealCheck, Target } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const flat = (text: string) => text.replace(/-\n/g, "-").replace(/\n/g, " ")

export function FeedbackGiveSlide({ beat }: { beat: number }) {
  const t = GRIEVANCE_SPLIT.feedback
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[NotePencil, Database, ChartBar]} beat={beat} y={270} h={560} noteSize={26} gap={70} />
    </RefSlide>
  )
}

export function GrievanceRaiseSlide({ beat }: { beat: number }) {
  const t = GRIEVANCE_SPLIT.redressal
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[Globe, PaperPlaneTilt, SealCheck]} beat={beat} y={246} h={536} noteSize={25} gap={70} />
      <FinanceReveal show={beat >= 4}>
        <Banner text={t.warn} y={808} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

export function FeedbackLearnSlide({ beat }: { beat: number }) {
  const t = GRIEVANCE_SPLIT.learn
  const icons = [ChatCircleDots, FileMagnifyingGlass, ListChecks, Target]
  // "Ensures timely redressal" is left out: a link to iPGRS cannot promise it.
  const benefits = GRIEVANCE_BENEFITS.map((item) => (item.id === "system" ? "Official state grievance system (iPGRS)" : flat(item.text)))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {GRIEVANCE_REVIEW.map((item, i) => {
          const Icon = icons[i]
          return (
            <div key={item.id} className="flex flex-col items-center justify-center gap-6 rounded-[28px] border-t-[10px] border-[#4f1d9e] bg-white px-6 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={at(60 + i * 394, 262, 370, 400)}>
              <span className="flex size-[140px] items-center justify-center rounded-full bg-[#4f1d9e14] text-[#4f1d9e]">
                <Icon size={84} weight="duotone" />
              </span>
              <p className="m-0 text-[30px] leading-[38px] font-extrabold text-[#0b1f55]">{flat(item.text)}</p>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <p className="m-0 flex items-center justify-center gap-3 text-[27px] font-extrabold text-[#4a5a78]" style={at(60, 694, 1552, 44)}>
          <ArrowsClockwise size={36} weight="bold" className="text-[#0a4296]" />
          Better services for MSMEs
        </p>
        {benefits.map((item, i) => (
          <span key={item} className="flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] text-[23px] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at([60, 846, 356][i], [756, 756, 842][i], [766, 766, 960][i], 68)}>
            <CheckCircle size={30} weight="fill" className="text-[#15800d]" />
            {item}
          </span>
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}
