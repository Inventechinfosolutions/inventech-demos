import { SCHEMES, SCHEME_EXAMPLES, SCHEME_GOV_STEPS, SCHEME_HIGHLIGHTS, SCHEME_MSME_STEPS, SCHEME_NOTES, SCHEME_SPLIT, SCHEME_STORY } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, ListCards, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { StoryStrip } from "@/components/story"
import { LOGOS } from "@/components/schemes"
import { asset } from "@/lib/asset"
import { Bell, Buildings, Factory, GearSix, MagnifyingGlass, NotePencil, ArrowSquareOut, RocketLaunch, Scales, ShareNetwork, Target, UsersThree } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const [SEARCH, FILTERS, VIEW, NOTIFY, APPLY] = SCHEME_MSME_STEPS
const [INFO, ELIGIBILITY, LIMIT, FINAL] = SCHEME_NOTES
const FILTER_ICONS = [Factory, Scales, Buildings, RocketLaunch, UsersThree, Target]

function Note({ text, y }: { text: string; y: number }) {
  return (
    <p className="m-0 flex items-center justify-center text-center text-[24px] font-bold text-[#4a5a78]" style={at(60, y, 1552, 44)}>
      {text}
    </p>
  )
}

export function SchemePublishSlide({ beat }: { beat: number }) {
  const t = SCHEME_SPLIT.publish
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <ListCards cards={SCHEME_GOV_STEPS} icons={[NotePencil, GearSix, ShareNetwork]} beat={beat} y={250} h={600} />
      <StoryStrip step={1} steps={SCHEME_STORY.steps} />
    </RefSlide>
  )
}

export function SchemeSearchSlide({ beat }: { beat: number }) {
  const t = SCHEME_SPLIT.search
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <p className="m-0 flex items-center justify-center gap-4 rounded-full bg-[#eef5fe] text-[28px] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(60, 240, 1552, 76)}>
          <MagnifyingGlass size={40} weight="bold" className="text-[#0a4296]" />
          {SEARCH.lead}
        </p>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        {FILTERS.items.map((item, i) => {
          const Icon = FILTER_ICONS[i]
          return (
            <div key={item} className="flex items-center gap-6 rounded-[28px] border-t-[10px] border-[#4f1d9e] bg-white px-7 shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={at(60 + (i % 3) * 526, 348 + Math.floor(i / 3) * 204, 500, 180)}>
              <span className="flex size-[104px] shrink-0 items-center justify-center rounded-full bg-[#4f1d9e14] text-[#4f1d9e]">
                <Icon size={60} weight="duotone" />
              </span>
              <p className="m-0 text-[27px] leading-[33px] font-extrabold text-[#0b1f55]">{item}</p>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <Banner text={ELIGIBILITY.text.replace(/\.$/, "")} y={766} />
      </FinanceReveal>
      <StoryStrip step={2} steps={SCHEME_STORY.steps} />
    </RefSlide>
  )
}

export function SchemeMatchSlide({ beat }: { beat: number }) {
  const t = SCHEME_SPLIT.match
  const cards = [
    { role: "MSME", title: VIEW.title, items: VIEW.items },
    { role: "Portal", title: "Recommendations & Notifications", items: NOTIFY.items },
    { role: "MSME", title: APPLY.title, items: APPLY.items },
  ]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <ListCards cards={cards} icons={[MagnifyingGlass, Bell, ArrowSquareOut]} beat={beat} y={232} h={510} />
      <FinanceReveal show={beat >= 4}>
        <Banner warn text={LIMIT.text.replace(/\.$/, "")} y={750} />
        <Note text={FINAL.text} y={838} />
      </FinanceReveal>
      <StoryStrip step={3} steps={SCHEME_STORY.steps} />
    </RefSlide>
  )
}

export function SchemeListSlide({ beat }: { beat: number }) {
  const t = SCHEME_SPLIT.list
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {SCHEME_EXAMPLES.map((item, i) => (
          <div key={item.id} className="flex flex-col items-center justify-center gap-3 rounded-[28px] bg-white px-3 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={at(60 + i * 262, 245, 242, 240)}>
            <img src={asset(LOGOS[item.logo], 1)} alt="" className="size-[100px] object-contain" />
            <p className="m-0 text-[26px] leading-[30px] font-extrabold text-[#0b1f55]">
              {item.name}
              {item.note && <span className="mt-1 block text-[19px] leading-[24px] font-semibold text-[#4a5a78]">{item.note}</span>}
            </p>
          </div>
        ))}
        <Note text={SCHEMES.examplesMore} y={498} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <TakeawayRow items={SCHEME_HIGHLIGHTS.slice(0, 2)} y={560} />
        <TakeawayRow items={SCHEME_HIGHLIGHTS.slice(2, 3)} y={640} />
        <TakeawayRow items={SCHEME_HIGHLIGHTS.slice(3)} y={720} />
        <Note text={INFO.text} y={812} />
      </FinanceReveal>
      <StoryStrip step={5} steps={SCHEME_STORY.steps} />
    </RefSlide>
  )
}
