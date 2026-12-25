import { GAINS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, ArrowsClockwise, Bank, CheckCircle, Devices, Lightning, SealCheck, XCircle } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [SealCheck, ArrowsClockwise, Lightning, Bank, Devices]
const HEAD = "flex items-center justify-center rounded-full text-[24px] font-extrabold text-white"

export function GainsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={GAINS.titleRight} subtitle={GAINS.subtitle} highlight={GAINS.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <span className={`${HEAD} bg-[#8a5a44]`} style={at(440, 240, 500, 46)}>{GAINS.before}</span>
        <span className={`${HEAD} bg-[#15700d]`} style={at(1012, 240, 600, 46)}>{GAINS.after}</span>
      </FinanceReveal>
      {GAINS.cards.map((card, i) => {
        const Icon = ICONS[i]
        const y = 300 + i * 120
        return (
          <FinanceReveal key={card.title} show={beat >= i + 1}>
            <div className="flex items-center gap-5 rounded-[22px] border-l-[10px] border-[#0a4296] bg-white px-5 shadow-[0_10px_26px_rgba(11,31,85,0.10)]" style={at(60, y, 360, 106)}>
              <Icon size={56} weight="duotone" className="shrink-0 text-[#0a4296]" />
              <span className="text-[25px] leading-[30px] font-extrabold text-[#0b1f55]">{card.title}</span>
            </div>
            <p className="m-0 flex items-center justify-center gap-3 rounded-[22px] bg-[#f6f1ee] px-4 text-center text-[22px] leading-[28px] font-bold text-[#6b4a3a]" style={at(440, y, 500, 106)}>
              <XCircle size={28} weight="fill" className="shrink-0 text-[#b23f00]" />
              {card.before}
            </p>
            <ArrowRight size={40} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 956, top: y + 33 }} />
            <p className="m-0 flex items-center justify-center gap-3 rounded-[22px] bg-[#eef8ec] px-4 text-center text-[23px] leading-[29px] font-extrabold text-[#0d5408]" style={at(1012, y, 600, 106)}>
              <CheckCircle size={30} weight="fill" className="shrink-0 text-[#15800d]" />
              {card.after}
            </p>
          </FinanceReveal>
        )
      })}
    </RefSlide>
  )
}
