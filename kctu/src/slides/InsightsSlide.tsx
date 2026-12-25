import { INSIGHTS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { CalendarBlank, CaretDown, ChartBar, DownloadSimple, FileText, Funnel } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [ChartBar, Funnel, FileText, CalendarBlank, DownloadSimple]

export function InsightsSlide({ beat }: { beat: number }) {
  const r = INSIGHTS.report
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={INSIGHTS.titleRight} subtitle={INSIGHTS.subtitle} highlight={INSIGHTS.highlight} layout={LAYOUT}>
      <FlowCards cards={INSIGHTS.cards} icons={ICONS} beat={beat} y={234} h={368} />
      <FinanceReveal show={beat >= 6}>
        <div className="flex flex-col items-center justify-center rounded-[24px] bg-[linear-gradient(180deg,#0b4a9e,#062a66)] px-6 text-center text-white" style={at(60, 622, 360, 282)}>
          <span className="text-[72px] leading-[80px] font-extrabold">{r.figure}</span>
          <span className="text-[22px] leading-[28px] font-semibold">{r.figureLabel}</span>
        </div>
        <div className="flex flex-col gap-2 rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] px-6 py-3 shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={at(440, 622, 1172, 282)}>
          <div className="flex items-center justify-between">
            <span className="text-[25px] font-extrabold text-[#0b1f55]">{r.title}</span>
            <span className="rounded-full bg-[#fff0e5] px-4 text-[18px] leading-[30px] font-extrabold text-[#b23f00] ring-2 ring-[#d9540a]">{r.sample}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex gap-3">
              {r.filters.map((filter) => (
                <span key={filter} className="flex items-center gap-2 rounded-full bg-white px-4 py-1 text-[19px] font-extrabold text-[#0a4296] ring-2 ring-[#c4dbf5]">
                  {filter}
                  <CaretDown size={16} weight="bold" />
                </span>
              ))}
            </span>
            <span className="flex gap-3">
              {r.exports.map((format) => (
                <span key={format} className="flex items-center gap-2 rounded-lg bg-[#15700d] px-4 py-1 text-[19px] font-extrabold text-white">
                  <DownloadSimple size={18} weight="bold" />
                  {format}
                </span>
              ))}
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-around rounded-xl bg-white px-5 py-1">
            {r.districts.map(([district, count]) => (
              <div key={district} className="flex items-center gap-4 text-[18px] font-bold text-[#10192f]">
                <span className="w-[110px]">{district}</span>
                <span className="h-[17px] flex-1 overflow-hidden rounded-full bg-[#eef5fe]">
                  <span className="block h-full rounded-full bg-[#0a4296]" style={{ width: `${(count / r.districts[0][1]) * 100}%` }} />
                </span>
                <span className="w-[40px] text-right font-extrabold">{count}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[18px] font-extrabold text-[#4a5a78]">
            <span>{r.total}</span>
            <span>{r.note}</span>
          </div>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
