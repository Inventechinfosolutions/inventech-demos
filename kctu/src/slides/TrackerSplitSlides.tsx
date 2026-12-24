import { TRACKER_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { CheckCircle, FileMagnifyingGlass, ListChecks, PaperPlaneTilt, SealCheck, Target, UploadSimple, Coins, FilePdf } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

export function FundReleaseSlide({ beat }: { beat: number }) {
  const t = TRACKER_SPLIT.release
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[Target, PaperPlaneTilt, SealCheck, Coins]} beat={beat} y={246} h={536} noteSize={24} />
      <FinanceReveal show={beat >= 5}>
        <Banner text={t.warn} y={808} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

export function FundSpendSlide({ beat }: { beat: number }) {
  const t = TRACKER_SPLIT.spend
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[ListChecks, UploadSimple, FileMagnifyingGlass, SealCheck]} beat={beat} y={254} h={520} noteSize={24} />
      <FinanceReveal show={beat >= 5}>
        <p className="m-0 flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] text-[28px] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(360, 812, 952, 76)}>
          <CheckCircle size={34} weight="fill" className="text-[#15800d]" />
          {t.note}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

export function FundViewSlide({ beat }: { beat: number }) {
  const t = TRACKER_SPLIT.view
  const tag = <span className="rounded-full bg-[#fff0e5] px-4 py-1 text-[18px] font-extrabold whitespace-nowrap text-[#b23f00] ring-2 ring-[#d9540a]">{t.sample}</span>
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className={`flex flex-col items-center px-8 py-5 ${CARD}`} style={{ ...at(60, 246, 600, 540), borderTop: "10px solid #15700d" }}>
          <div className="flex w-full items-center justify-between">
            <span className="text-[30px] font-extrabold text-[#0b1f55]">{t.physical}</span>
            {tag}
          </div>
          <div className="mt-4 flex size-[230px] shrink-0 items-center justify-center rounded-full" style={{ background: `conic-gradient(#15700d ${t.percent}%, #e3ecf9 0)` }}>
            <div className="flex size-[170px] items-center justify-center rounded-full bg-white text-[56px] font-extrabold text-[#15700d]">{t.percent}%</div>
          </div>
          <div className="mt-4 grid w-full grid-cols-2 gap-4">
            {[t.target, t.achieved].map(([label, value]) => (
              <div key={label} className="flex flex-col items-center rounded-2xl bg-[#f2f6fd] py-2">
                <span className="text-[20px] font-extrabold text-[#4a5a78]">{label}</span>
                <span className="text-[42px] leading-[50px] font-extrabold text-[#0b1f55]">{value}</span>
              </div>
            ))}
          </div>
          <p className="m-0 mt-4 text-center text-[19px] leading-[25px] font-bold text-[#4a5a78]">{t.watch}</p>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <div className={`flex flex-col px-8 py-5 ${CARD}`} style={{ ...at(690, 246, 922, 540), borderTop: "10px solid #d9540a" }}>
          <div className="flex items-center justify-between">
            <span className="text-[30px] font-extrabold text-[#0b1f55]">{t.financial}</span>
            {tag}
          </div>
          <div className="mt-4 flex flex-1 flex-col justify-between">
            {t.money.map(([label, value, share]) => (
              <div key={label}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[24px] font-extrabold text-[#0b1f55]">{label}</span>
                  <span className="text-[32px] font-extrabold text-[#d9540a]">{value}</span>
                </div>
                <div className="h-[24px] rounded-full bg-[#eef1f7]">
                  <div className="h-full rounded-full bg-[#d9540a]" style={{ width: `${share}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="m-0 mt-5 text-center text-[20px] font-bold text-[#4a5a78]">{t.periods}</p>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <div className="flex items-center justify-center gap-4 rounded-[20px] bg-[#eef5fe] text-[25px] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(60, 812, 1552, 88)}>
          <FilePdf size={44} weight="duotone" className="text-[#0a4296]" />
          {t.certificates}
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
