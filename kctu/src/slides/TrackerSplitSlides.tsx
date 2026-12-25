import { TRACKER_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { CheckCircle, FileMagnifyingGlass, ListChecks, PaperPlaneTilt, SealCheck, Target, UploadSimple, Coins, FilePdf } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

/** One sample budget followed across the fund slides: an amount under each step. */
function Example({ label, amounts, beat }: { label: string; amounts: readonly string[]; beat: number }) {
  const w = (1552 - 54 * (amounts.length - 1)) / amounts.length
  return (
    <>
      <FinanceReveal show={beat >= 1}>
        <p className="m-0 flex items-center justify-center text-[24px] font-extrabold text-[#b23f00]" style={at(60, 236, 1552, 42)}>{label}</p>
      </FinanceReveal>
      {amounts.map((amount, i) => (
        <FinanceReveal key={amount} show={beat >= i + 1}>
          <span className="flex items-center justify-center rounded-full bg-[#fff0e5] text-[25px] font-extrabold whitespace-nowrap text-[#b23f00] ring-2 ring-[#d9540a]" style={at(60 + i * (w + 54), 752, w, 48)}>{amount}</span>
        </FinanceReveal>
      ))}
    </>
  )
}

export function FundReleaseSlide({ beat }: { beat: number }) {
  const t = TRACKER_SPLIT.release
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[Target, PaperPlaneTilt, SealCheck, Coins]} beat={beat} y={286} h={456} noteSize={22} />
      <Example label={t.example} amounts={t.amounts} beat={beat} />
      <FinanceReveal show={beat >= 5}>
        <Banner text={t.warn} y={812} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

export function FundSpendSlide({ beat }: { beat: number }) {
  const t = TRACKER_SPLIT.spend
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[ListChecks, UploadSimple, FileMagnifyingGlass, SealCheck]} beat={beat} y={286} h={456} noteSize={22} />
      <Example label={t.example} amounts={t.amounts} beat={beat} />
      <FinanceReveal show={beat >= 5}>
        <p className="m-0 flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] text-[25px] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(60, 820, 1552, 76)}>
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
  const cols = "grid grid-cols-[1.25fr_1.5fr_0.8fr_0.8fr] items-center gap-4 px-4"
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className={`flex flex-col gap-2 px-7 py-4 ${CARD}`} style={{ ...at(60, 242, 940, 306), borderTop: "10px solid #15700d" }}>
          <div className="flex items-center justify-between">
            <span className="text-[28px] font-extrabold text-[#0b1f55]">{t.table.title}</span>
            {tag}
          </div>
          <div className={`${cols} text-[18px] font-extrabold text-[#4a5a78]`}>
            {t.table.head.map((head) => <span key={head}>{head}</span>)}
          </div>
          {t.rows.map((row, i) => (
            <div key={row.name} className={`${cols} flex-1 rounded-xl text-[21px] font-extrabold text-[#0b1f55] ${i === 0 ? "bg-[#eef8ec] ring-2 ring-[#15700d]" : "bg-[#f6f9fe]"}`}>
              <span>{row.name}</span>
              <span className="flex items-center gap-3">
                <span className="h-[16px] flex-1 overflow-hidden rounded-full bg-[#dbe7f8]">
                  <span className="block h-full rounded-full bg-[#15700d]" style={{ width: `${(row.done / row.target) * 100}%` }} />
                </span>
                <span className="w-[100px] text-[19px]">{row.done}/{row.target}</span>
              </span>
              <span>{row.budget}</span>
              <span className="text-[#b23f00]">{row.spent}</span>
            </div>
          ))}
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <div className={`flex flex-col px-7 py-4 ${CARD}`} style={{ ...at(60, 564, 940, 336), borderTop: "10px solid #d9540a" }}>
          <span className="text-[26px] font-extrabold text-[#0b1f55]">{t.moneyTitle}</span>
          <div className="mt-2 flex flex-1 flex-col justify-around">
            {t.money.map(([label, value, share]) => (
              <div key={label} className="flex items-center gap-4">
                <span className="w-[290px] text-[20px] font-extrabold text-[#0b1f55]">{label}</span>
                <span className="h-[22px] flex-1 overflow-hidden rounded-full bg-[#eef1f7]">
                  <span className="block h-full rounded-full bg-[#d9540a]" style={{ width: `${share}%` }} />
                </span>
                <span className="w-[120px] text-right text-[24px] font-extrabold text-[#b23f00]">{value}</span>
              </div>
            ))}
          </div>
          <p className="m-0 mt-2 text-center text-[18px] font-bold text-[#4a5a78]">{t.periods}</p>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <div className="flex flex-col items-center gap-4 rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] px-7 py-5 shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={at(1024, 242, 588, 658)}>
          {tag}
          <div className="flex w-full flex-1 flex-col items-center rounded-xl border-[8px] border-double border-[#8aa6d1] bg-white px-6 py-5 text-center">
            <FilePdf size={62} weight="duotone" className="text-[#0a4296]" />
            <span className="mt-2 text-[30px] font-extrabold text-[#0b2a66]">{t.certificate.title}</span>
            <span className="text-[20px] font-bold text-[#4a5a78]">{t.certificate.scope}</span>
            <div className="mt-5 flex w-full flex-col">
              {t.certificate.lines.map(([label, value]) => (
                <div key={label} className="flex justify-between border-b-2 border-[#e3ecf9] py-3 text-[24px] font-extrabold text-[#0b1f55]">
                  <span>{label}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>
          <span className="rounded-xl bg-[#15700d] px-8 py-3 text-[23px] font-extrabold text-white">{t.certificate.button}</span>
          <p className="m-0 text-center text-[18px] leading-[24px] font-bold text-[#4a5a78]">{t.certificate.note}</p>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
