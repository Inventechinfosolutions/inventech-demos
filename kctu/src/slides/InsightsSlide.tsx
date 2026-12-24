import { INSIGHTS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { CalendarBlank, ChartBar, DownloadSimple, FileText, Funnel } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [ChartBar, Funnel, FileText, CalendarBlank, DownloadSimple]

export function InsightsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={INSIGHTS.titleRight} subtitle={INSIGHTS.subtitle} highlight={INSIGHTS.highlight} layout={LAYOUT}>
      <FlowCards cards={INSIGHTS.cards} icons={ICONS} beat={beat} y={260} h={360} />
      <FinanceReveal show={beat >= 6}>
        <div className="flex items-stretch justify-center gap-8" style={at(60, 650, 1552, 190)}>
          {INSIGHTS.stats.map((stat) => (
            <div key={stat.label} className="flex w-[380px] flex-col items-center justify-center rounded-[24px] bg-[linear-gradient(180deg,#0b4a9e,#062a66)] text-white">
              <span className="text-[72px] leading-[80px] font-extrabold">{stat.value}</span>
              <span className="px-4 text-center text-[22px] leading-[28px] font-semibold">{stat.label}</span>
            </div>
          ))}
        </div>
        <p className="m-0 text-center text-[20px] font-semibold text-[#4a5a78] italic" style={at(60, 856, 1552, 28)}>
          {INSIGHTS.statsNote}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}
