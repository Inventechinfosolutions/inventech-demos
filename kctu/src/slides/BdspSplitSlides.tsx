import { BDSP, BDSP_OUTCOMES, BDSP_RANKING, BDSP_SERVICES, BDSP_SPLIT, BDSP_STORY } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { StoryStrip } from "@/components/story"
import { Briefcase, ChatCircleDots, Certificate, Coins, FileText, GearSix, ListChecks, MagnifyingGlass, NotePencil, Scales, SealCheck, ShieldCheck, Star, Target, ThumbsUp, UploadSimple, Lightbulb, ChartLineUp } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const SERVICE_ICONS = [Coins, ShieldCheck, Lightbulb, ChartLineUp, SealCheck, GearSix]
const RANK_ICONS = [Coins, Star, Target, ChatCircleDots]

/** One line of a label stored with line breaks for the dense slide. */
const flat = (text: string) => text.replace(/\n/g, " ")

export function BdspJoinSlide({ beat }: { beat: number }) {
  const t = BDSP_SPLIT.empanel
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[NotePencil, UploadSimple, ListChecks, SealCheck, Certificate]} beat={beat} y={250} h={460} />
      <FinanceReveal show={beat >= 6}>
        <Banner text={t.banner} y={752} />
      </FinanceReveal>
      <StoryStrip step={1} steps={BDSP_STORY.steps} />
    </RefSlide>
  )
}

export function BdspUseSlide({ beat }: { beat: number }) {
  const t = BDSP_SPLIT.use
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {BDSP_SERVICES.map((item, i) => {
          const Icon = SERVICE_ICONS[i]
          return (
            <div key={item.id} className="flex flex-col items-center justify-center gap-2 rounded-[22px] bg-[#f3ecfd] px-3 text-center ring-2 ring-[#d9c8f5]" style={at(60 + i * 262, 240, 242, 170)}>
              <Icon size={54} weight="duotone" className="text-[#4f1d9e]" />
              <p className="m-0 text-[21px] leading-[26px] font-extrabold text-[#0b1f55]">{flat(item.label)}</p>
            </div>
          )
        })}
      </FinanceReveal>
      <FlowCards cards={t.steps} icons={[MagnifyingGlass, Scales, FileText, Briefcase, ThumbsUp]} beat={beat - 1} y={430} h={436} noteSize={20} gap={44} />
      <StoryStrip step={2} steps={BDSP_STORY.steps} />
    </RefSlide>
  )
}

export function BdspRankSlide({ beat }: { beat: number }) {
  const t = BDSP_SPLIT.rank
  const outcomes = BDSP_OUTCOMES.filter((item) => item.id !== "release").map((item) => item.text)
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <p className="m-0 flex items-center justify-center text-[28px] font-extrabold text-[#0b1f55]" style={at(60, 236, 1552, 40)}>{BDSP.rankingLead}</p>
        {BDSP_RANKING.map((item, i) => {
          const Icon = RANK_ICONS[i]
          return (
            <div key={item} className="flex flex-col items-center justify-center gap-3 rounded-[28px] border-t-[8px] border-[#0a4296] bg-white px-4 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={at(60 + i * 394, 286, 370, 200)}>
              <Icon size={70} weight="duotone" className="text-[#0a4296]" />
              <p className="m-0 text-[24px] leading-[29px] font-extrabold text-[#0b1f55]">{item}</p>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        {t.manage.map((item, i) => (
          <p key={item.role} className="m-0 flex items-center justify-center gap-4 rounded-full bg-[#eef5fe] text-[25px] font-bold text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(60, 512 + i * 82, 1552, 68)}>
            <RolePill role={item.role} />
            {item.text}
          </p>
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <div className="flex flex-col items-center justify-center gap-1 rounded-[24px] bg-[#eef5fe] ring-2 ring-[#c4dbf5]" style={at(60, 692, 1552, 132)}>
          <p className="m-0 text-[22px] font-extrabold text-[#0a4296]">Outcomes</p>
          {[outcomes.slice(0, 2), outcomes.slice(2)].map((row) => (
            <p key={row[0]} className="m-0 text-[24px] leading-[34px] font-bold whitespace-nowrap text-[#0b1f55]">{row.join("  •  ")}</p>
          ))}
        </div>
      </FinanceReveal>
      <StoryStrip step={3} steps={BDSP_STORY.steps} />
    </RefSlide>
  )
}
