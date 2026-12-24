import { AWARDS_OUTCOMES, AWARDS_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, ChartBar, ChatCircleDots, CheckCircle, ClipboardText, Coins, DownloadSimple, IdentificationCard, ListChecks, Medal, Megaphone, NotePencil, PaperPlaneTilt, PresentationChart, SealCheck, SignIn, SquaresFour, Trophy, UploadSimple, UserPlus, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

export function AwardsSetupSlide({ beat }: { beat: number }) {
  const t = AWARDS_SPLIT.setup
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className={`flex flex-col px-9 py-6 ${CARD}`} style={{ ...at(60, 248, 980, 650), borderTop: "10px solid #4f1d9e" }}>
          <div className="flex items-center gap-4">
            <Trophy size={62} weight="duotone" className="text-[#4f1d9e]" />
            <span className="text-[34px] font-extrabold text-[#0b1f55]">{t.panel}</span>
            <span className="ml-auto">
              <RolePill role="Department" />
            </span>
          </div>
          <ul className="m-0 mt-5 flex flex-1 list-none flex-col gap-3 p-0">
            {t.items.map((item) => (
              <li key={item} className="flex flex-1 items-center gap-4 rounded-xl bg-[#f4f1fc] px-5 text-[27px] font-bold text-[#10192f]">
                <CheckCircle size={32} weight="fill" className="shrink-0 text-[#15800d]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <ArrowRight size={60} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 1062, top: 544 }} />
        <div className={`flex flex-col items-center px-8 text-center ${CARD}`} style={{ ...at(1144, 248, 468, 650), borderTop: "10px solid #d9540a" }}>
          <span className="mt-8 flex size-[150px] items-center justify-center rounded-full bg-[#d9540a14] text-[#d9540a]">
            <Megaphone size={90} weight="duotone" />
          </span>
          <p className="m-0 mt-5 text-[36px] font-extrabold text-[#0b1f55]">{t.invite}</p>
          <p className="m-0 mt-3 text-[25px] leading-[32px] font-semibold text-[#4a5a78]">{t.publish}</p>
          <p className="m-0 mt-auto text-[23px] font-extrabold text-[#4a5a78]">{t.notify}</p>
          <div className="mt-4 mb-9 flex w-full flex-col gap-3">
            {t.channels.map((channel) => (
              <span key={channel} className="rounded-full bg-[#eef5fe] py-2 text-[26px] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]">{channel}</span>
            ))}
          </div>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}

function Step({ x, y, w, h, tone, icon: Icon, text }: { x: number; y: number; w: number; h: number; tone: string; icon: KctuIcon; text: readonly string[] }) {
  return (
    <div className={`flex flex-col items-center justify-center px-5 text-center ${CARD}`} style={{ ...at(x, y, w, h), borderTop: `10px solid ${tone}` }}>
      <span className="flex size-[82px] shrink-0 items-center justify-center rounded-full" style={{ background: `${tone}14`, color: tone }}>
        <Icon size={50} weight="duotone" />
      </span>
      <p className="m-0 mt-3 text-[29px] leading-[34px] font-extrabold text-[#0b1f55]">{text[0]}</p>
      <p className="m-0 mt-1 text-[22px] leading-[28px] font-semibold text-[#4a5a78]">{text[1]}</p>
    </div>
  )
}

export function AwardsApplySlide({ beat }: { beat: number }) {
  const t = AWARDS_SPLIT.apply
  const arrow = (left: number, top: number, turn = 0) => <ArrowRight size={46} weight="bold" className="absolute text-[#8aa6d1]" style={{ left, top, transform: `rotate(${turn}deg)` }} />
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <Step x={60} y={248} w={470} h={255} tone="#15700d" icon={SignIn} text={t.existing} />
        {arrow(548, 352)}
        <Step x={612} y={248} w={470} h={255} tone="#15700d" icon={IdentificationCard} text={t.filled} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <Step x={60} y={527} w={470} h={255} tone="#0a4296" icon={UserPlus} text={t.fresh} />
        {arrow(548, 631)}
        <Step x={612} y={527} w={470} h={255} tone="#0a4296" icon={NotePencil} text={t.profile} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        {arrow(1102, 396, 30)}
        {arrow(1102, 588, -30)}
        <Step x={1172} y={330} w={440} h={370} tone="#d9540a" icon={UploadSimple} text={t.submit} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <Banner text={t.note} y={808} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function AwardsJudgeSlide({ beat }: { beat: number }) {
  const t = AWARDS_SPLIT.judge
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[ListChecks, ChartBar, Medal, SealCheck, Trophy]} beat={beat} y={248} h={520} gap={40} noteSize={22} />
      <FinanceReveal show={beat >= 6}>
        <Banner text={t.warn} y={808} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

export function AwardsReportSlide({ beat }: { beat: number }) {
  const t = AWARDS_SPLIT.report
  const icons = [SquaresFour, ClipboardText, PresentationChart, PaperPlaneTilt, DownloadSimple, Coins, ChatCircleDots, Megaphone]
  const outcomes = AWARDS_OUTCOMES.map((item) => item.text.replace(/\n/g, " "))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {t.tiles.map(([title, note], i) => {
          const Icon = icons[i]
          return (
            <div key={title} className={`flex flex-col items-center justify-center px-5 text-center ${CARD}`} style={{ ...at(60 + (i % 4) * 394, 246 + Math.floor(i / 4) * 238, 370, 220), borderTop: "8px solid #4f1d9e" }}>
              <Icon size={58} weight="duotone" className="text-[#4f1d9e]" />
              <p className="m-0 mt-2 text-[26px] font-extrabold text-[#0b1f55]">{title}</p>
              <p className="m-0 mt-1 text-[20px] leading-[26px] font-semibold text-[#4a5a78]">{note}</p>
            </div>
          )
        })}
      </FinanceReveal>
      {outcomes.map((item, i) => (
        <FinanceReveal key={item} show={beat >= 2 + Math.floor(i / 2)}>
          <span className="flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] text-[24px] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(60 + (i % 2) * 786, 742 + Math.floor(i / 2) * 82, 766, 66)}>
            <CheckCircle size={30} weight="fill" className="text-[#15800d]" />
            {item}
          </span>
        </FinanceReveal>
      ))}
    </RefSlide>
  )
}
