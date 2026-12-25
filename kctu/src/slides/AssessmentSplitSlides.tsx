import { ASSESSMENT, ASSESSMENT_OUTCOMES, ASSESSMENT_SPLIT, FOCUS_AREAS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, CheckCircle, ClipboardText, FileMagnifyingGlass, Calculator, ChartBar, Lightbulb, Scales, SealCheck, UsersThree } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const PILL = "flex items-center justify-center gap-2 rounded-full bg-[#eef5fe] text-[20px] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]"

export function NeedsSlide({ beat }: { beat: number }) {
  const t = ASSESSMENT_SPLIT.needs
  return (
    <RefSlide titleLeft={ASSESSMENT.titleLeft} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <span className="text-center text-[25px] font-extrabold text-[#8d1d2c]" style={at(60, 244, 746, 36)}>{t.needHead}</span>
      <span className="text-center text-[25px] font-extrabold text-[#0a4296]" style={at(866, 244, 746, 36)}>{t.answerHead}</span>
      {t.rows.map((row, i) => {
        const y = 290 + i * 104
        return (
          <FinanceReveal key={row.need} show={beat >= i + 1}>
            <div className="flex items-center gap-5 rounded-[20px] border-l-[10px] border-[#8d1d2c] bg-white px-6 shadow-[0_8px_22px_rgba(11,31,85,0.10)]" style={at(60, y, 746, 90)}>
              <span className="flex w-[130px] shrink-0 justify-center">
                <RolePill role={row.who} />
              </span>
              <span className="text-[26px] font-extrabold whitespace-nowrap text-[#0b1f55]">{row.need}</span>
            </div>
            <ArrowRight size={36} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 818, top: y + 27 }} />
            <div className="flex items-center gap-4 rounded-[20px] border-l-[10px] border-[#0a4296] bg-[#eef5fe] px-6" style={at(866, y, 746, 90)}>
              <CheckCircle size={34} weight="fill" className="shrink-0 text-[#15800d]" />
              <span className="text-[26px] font-bold whitespace-nowrap text-[#10192f]">{row.answer}</span>
            </div>
          </FinanceReveal>
        )
      })}
      <FinanceReveal show={beat >= 6}>
        <Banner text={t.note} y={824} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

export function ApproachSlide({ beat }: { beat: number }) {
  const t = ASSESSMENT_SPLIT.approach
  return (
    <RefSlide titleLeft={ASSESSMENT.titleLeft} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[FileMagnifyingGlass, UsersThree, Scales, ClipboardText, Lightbulb]} beat={beat} y={240} h={440} gap={40} noteSize={21} />
      <FinanceReveal show={beat >= 6}>
        <span className="flex items-center text-[25px] font-extrabold text-[#8d1d2c]" style={at(60, 694, 220, 104)}>{t.focusHead}</span>
        {FOCUS_AREAS.map((item, i) => (
          <span key={item.id} className={PILL} style={at(290 + (i % 3) * 444, 694 + Math.floor(i / 3) * 54, 434, 48)}>{item.label}</span>
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 7}>
        <span className="flex items-center text-[25px] font-extrabold text-[#4f1d9e]" style={at(60, 812, 220, 104)}>{t.outcomesHead}</span>
        {ASSESSMENT_OUTCOMES.map((item, i) => (
          <span key={item.id} className={PILL} style={at(290 + (i % 2) * 666, 812 + Math.floor(i / 2) * 54, 656, 48)}>
            <CheckCircle size={26} weight="fill" className="shrink-0 text-[#15800d]" />
            {item.label}
          </span>
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}

export function LeadingSlide({ beat }: { beat: number }) {
  const t = ASSESSMENT_SPLIT.leading
  return (
    <RefSlide titleLeft={ASSESSMENT.titleLeft} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[Calculator, SealCheck, ChartBar]} beat={beat} y={250} h={540} noteSize={26} arrows={false} />
      <FinanceReveal show={beat >= 4}>
        <Banner text={t.note} y={824} warn />
      </FinanceReveal>
    </RefSlide>
  )
}
