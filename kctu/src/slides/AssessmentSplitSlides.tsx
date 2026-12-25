import { ASSESSMENT, ASSESSMENT_OUTCOMES, ASSESSMENT_SPLIT, FOCUS_AREAS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Loop, Pop, Rise } from "@/components/showcase"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, CheckCircle, ClipboardText, FileMagnifyingGlass, Calculator, ChartBar, Lightbulb, Scales, SealCheck, UsersThree, CalendarCheck, Coins, FileText, Handshake, MagnifyingGlass, ShareNetwork, Target, WarningCircle } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const PILL = "flex items-center justify-center gap-2 rounded-full bg-[#eef5fe] text-[20px] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]"

const NEED_ICONS = [ShareNetwork, FileText, Handshake, CalendarCheck, ChartBar]
const ANSWER_ICONS = [Target, MagnifyingGlass, UsersThree, CalendarCheck, Coins]
const NEED_TONES = ["#0a4296", "#4f1d9e", "#15700d", "#0b6b8f", "#8d1d2c"]

export function NeedsSlide({ beat }: { beat: number }) {
  const t = ASSESSMENT_SPLIT.needs
  return (
    <RefSlide titleLeft={ASSESSMENT.titleLeft} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      {t.rows.map((row, i) => {
        const x = 60 + i * 314
        const tone = NEED_TONES[i]
        const Need = NEED_ICONS[i]
        const Answer = ANSWER_ICONS[i]
        return (
          <FinanceReveal key={row.need} show={beat >= i + 1}>
            <div className="flex flex-col items-center rounded-[28px] bg-white px-4 text-center shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={{ ...at(x, 244, 296, 330), borderTop: `10px solid ${tone}` }}>
              <span className="mt-4">
                <RolePill role={row.who} />
              </span>
              <Pop show={beat >= i + 1} delay={0.15} className="mt-4 flex size-[128px] items-center justify-center rounded-full" style={{ background: `${tone}14`, color: tone }}>
                <Need size={76} weight="duotone" />
              </Pop>
              <p className="m-0 mt-4 text-[27px] leading-[34px] font-extrabold text-[#0b1f55]">{row.need}</p>
            </div>
            <Loop to={{ y: [0, 12, 0] }} duration={1.3} delay={i * 0.12} className="absolute" style={{ left: x + 126, top: 588, color: tone }}>
              <ArrowRight size={44} weight="bold" className="rotate-90" />
            </Loop>
            <Rise show={beat >= i + 1} delay={0.45} className="flex flex-col items-center justify-center gap-3 rounded-[28px] px-4 text-center text-white shadow-[0_18px_36px_rgba(11,31,85,0.25)]" style={{ ...at(x, 646, 296, 186), background: tone }}>
              <Answer size={56} weight="duotone" className="text-[#ffc43c]" />
              <p className="m-0 text-[24px] leading-[30px] font-extrabold">{row.answer}</p>
            </Rise>
          </FinanceReveal>
        )
      })}
      <FinanceReveal show={beat >= 6}>
        <p className="m-0 flex items-center justify-center gap-3 rounded-full bg-[#fdf0e7] text-[22px] font-extrabold text-[#b23f00] ring-2 ring-[#efb48d]" style={at(60, 860, 1552, 56)}>
          <WarningCircle size={32} weight="fill" />
          {t.source}: {t.note}
        </p>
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
