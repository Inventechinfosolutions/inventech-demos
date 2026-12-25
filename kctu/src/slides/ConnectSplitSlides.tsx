import { CONNECT, CONNECT_CAPABILITIES, CONNECT_DEMAND, CONNECT_FEATURES, CONNECT_OUTCOMES, CONNECT_SCENARIOS, CONNECT_SPLIT, CONNECT_STORY } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards, TakeawayRow, TwoWayLink } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { StoryStrip } from "@/components/story"
import { Bell, Buildings, CheckCircle, Factory, FileText, GraduationCap, Handshake, ListChecks, Lock, MagnifyingGlass, ShieldCheck, ShoppingCart, SlidersHorizontal, Gear, Lightbulb, UsersThree, ArrowsClockwise, ChartBar, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[24px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"
const FEATURE_ICONS = [ShieldCheck, ListChecks, ArrowsClockwise, SlidersHorizontal, ChartBar, Lock]

/** One line of a label stored with line breaks for the dense slide. */
const flat = (text: string) => text.replace(/\n/g, " ")

function Column({ x, color, title, sub, items, icons }: { x: number; color: string; title: string; sub: string; items: readonly { id: string; label: string }[]; icons: KctuIcon[] }) {
  const h = (620 - 70 - 14 * (items.length - 1)) / items.length
  return (
    <>
      <p className="m-0 flex items-center justify-center gap-3 text-[30px] font-extrabold" style={{ ...at(x, 236, 600, 56), color }}>
        {title}
        <span className="text-[21px] text-[#4a5a78]">{sub}</span>
      </p>
      {items.map((item, i) => {
        const Icon = icons[i]
        return (
          <div key={item.id} className={`flex items-center gap-5 px-6 ${CARD}`} style={{ ...at(x, 306 + i * (h + 14), 600, h), borderLeft: `10px solid ${color}` }}>
            <Icon size={56} weight="duotone" className="shrink-0" style={{ color }} />
            <p className="m-0 text-[23px] leading-[28px] font-extrabold text-[#0b1f55]">{flat(item.label)}</p>
          </div>
        )
      })}
    </>
  )
}

export function ConnectWhoSlide({ beat }: { beat: number }) {
  const t = CONNECT_SPLIT.who
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <Column x={60} color="#4f1d9e" title="Who needs" sub={CONNECT.demandSub.replace(/[()]/g, "")} items={CONNECT_DEMAND} icons={[ShoppingCart, Buildings, GraduationCap, Factory]} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <Column x={1012} color="#15700d" title="Who offers" sub={CONNECT.capabilitiesSub.replace(/[()]/g, "")} items={CONNECT_CAPABILITIES} icons={[Factory, Gear, Lightbulb, MagnifyingGlass, UsersThree]} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <TwoWayLink x={690} y={360} w={292} label={"Automated\nmatching"} />
        <p className={`m-0 flex items-center justify-center px-5 text-center text-[20px] leading-[27px] font-semibold text-[#0b1f55] ${CARD}`} style={at(690, 520, 292, 300)}>
          {CONNECT.matchBody}
        </p>
      </FinanceReveal>
      <StoryStrip step={1} steps={CONNECT_STORY.steps} />
    </RefSlide>
  )
}

export function ConnectFlowSlide({ beat }: { beat: number }) {
  const t = CONNECT_SPLIT.flow
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[ShieldCheck, FileText, MagnifyingGlass, CheckCircle, Bell, Handshake]} beat={beat} y={260} h={490} gap={44} noteSize={20} />
      <StoryStrip step={2} steps={CONNECT_STORY.steps} />
    </RefSlide>
  )
}

export function ConnectResultsSlide({ beat }: { beat: number }) {
  const t = CONNECT_SPLIT.results
  const icons = [Gear, ShoppingCart, Lightbulb, GraduationCap]
  const outcomes = CONNECT_OUTCOMES.filter((item) => item.id !== "release").map((item) => flat(item.text).replace("utilizations", "utilization"))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {CONNECT_SCENARIOS.map((item, i) => {
          const Icon = icons[i]
          return (
            <div key={item.id} className={`flex flex-col items-center justify-center gap-4 px-5 text-center ${CARD}`} style={{ ...at(60 + i * 394, 244, 370, 290), borderTop: "10px solid #0a4296" }}>
              <Icon size={96} weight="duotone" className="text-[#0a4296]" />
              <p className="m-0 text-[27px] leading-[33px] font-extrabold text-[#0b1f55]">{flat(item.label)}</p>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <TakeawayRow items={outcomes.slice(0, 2)} y={590} />
        <TakeawayRow items={outcomes.slice(2, 4)} y={682} />
        <TakeawayRow items={outcomes.slice(4)} y={774} />
      </FinanceReveal>
      <StoryStrip step={4} steps={CONNECT_STORY.steps} />
    </RefSlide>
  )
}

export function ConnectRulesSlide({ beat }: { beat: number }) {
  const t = CONNECT_SPLIT.rules
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {CONNECT_FEATURES.map((item, i) => {
          const Icon = FEATURE_ICONS[i]
          return (
            <div key={item} className={`flex flex-col items-center justify-center gap-4 px-6 text-center ${CARD}`} style={{ ...at(60 + (i % 3) * 526, 244 + Math.floor(i / 3) * 262, 500, 240), borderTop: `10px solid ${["#0a4296", "#4f1d9e", "#15700d"][i % 3]}` }}>
              <Icon size={84} weight="duotone" className="text-[#0a4296]" />
              <p className="m-0 text-[25px] leading-[31px] font-extrabold text-[#0b1f55]">{item}</p>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <TakeawayRow items={t.extra} y={784} />
      </FinanceReveal>
      <StoryStrip step={3} steps={CONNECT_STORY.steps} />
    </RefSlide>
  )
}
