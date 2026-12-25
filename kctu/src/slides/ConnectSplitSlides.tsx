import { CONNECT, CONNECT_CAPABILITIES, CONNECT_DEMAND, CONNECT_OUTCOMES, CONNECT_SCENARIOS, CONNECT_SPLIT, CONNECT_STORY } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards, ListCards, RolePill, TwoWayLink } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { StoryStrip } from "@/components/story"
import { ArrowRight, Bell, Buildings, CheckCircle, Factory, FileText, GraduationCap, Handshake, MagnifyingGlass, ShieldCheck, ShoppingCart, SlidersHorizontal, Gear, Lightbulb, UsersThree, ArrowsClockwise, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[24px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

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

/** What the illustrative food unit does at this step, in the story's purple. */
function Example({ x, y, w, h, text }: { x: number; y: number; w: number; h: number; text: string }) {
  return (
    <p className="m-0 flex items-center justify-center rounded-[20px] bg-[#f3effc] px-3 text-center text-[20px] leading-[26px] font-bold text-[#2f1065] ring-2 ring-[#d5c8f4]" style={at(x, y, w, h)}>
      {text}
    </p>
  )
}

/** Marks the card that is the food unit's own case. */
function Tag({ x, y, w, text }: { x: number; y: number; w: number; text: string }) {
  return (
    <p className="m-0 flex items-center justify-center rounded-full bg-[#4f1d9e] text-[19px] font-extrabold whitespace-nowrap text-white" style={at(x, y, w, 36)}>
      {text}
    </p>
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
      <FinanceReveal show={beat >= 1}>
        <Tag x={440} y={292} w={210} text="Here: a retail chain" />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <Tag x={1392} y={292} w={210} text="Here: the food unit" />
      </FinanceReveal>
      <StoryStrip step={1} steps={CONNECT_STORY.steps} />
    </RefSlide>
  )
}

export function ConnectFlowSlide({ beat }: { beat: number }) {
  const t = CONNECT_SPLIT.flow
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[ShieldCheck, FileText, MagnifyingGlass, CheckCircle, Bell, Handshake]} beat={beat} y={244} h={402} gap={44} noteSize={20} />
      {t.example.map((text, i) => (
        <FinanceReveal key={text} show={beat >= i + 1}>
          <Example x={60 + i * 266} y={658} w={222} h={96} text={text} />
        </FinanceReveal>
      ))}
      <FinanceReveal show={beat >= 7}>
        <div className={`flex flex-col items-center justify-center gap-2 px-6 ${CARD}`} style={{ ...at(60, 766, 1552, 100), borderTop: "8px solid #4f1d9e" }}>
          <p className="m-0 text-[25px] font-extrabold text-[#4f1d9e]">{t.needLead}</p>
          <div className="flex justify-center gap-3">
            {t.need.map((item) => (
              <span key={item} className="rounded-full bg-[#f3effc] px-4 py-1.5 text-[20px] font-bold whitespace-nowrap text-[#2f1065]">{item}</span>
            ))}
          </div>
        </div>
      </FinanceReveal>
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
          const [from, to] = t.links[i]
          return (
            <div key={item.id} className={`flex flex-col items-center justify-center gap-3 px-4 text-center ${CARD}`} style={{ ...at(60 + i * 394, 240, 370, 300), borderTop: "10px solid #0a4296" }}>
              <Icon size={70} weight="duotone" className="text-[#0a4296]" />
              <p className="m-0 flex min-h-[62px] items-center text-[25px] leading-[31px] font-extrabold text-[#0b1f55]">{flat(item.label)}</p>
              <span className="flex items-center gap-2">
                <RolePill role={from} />
                <ArrowRight size={26} weight="bold" className="text-[#8aa6d1]" />
                <RolePill role={to} />
              </span>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 1}>
        <Tag x={534} y={256} w={210} text="The food unit" />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <div className="flex flex-wrap content-center justify-center gap-x-3 gap-y-2.5" style={at(60, 556, 1552, 180)}>
          {t.sectors.map((item) => (
            <span key={item} className="rounded-full bg-[#f3effc] px-4 py-1 text-[21px] font-bold whitespace-nowrap text-[#2f1065] ring-2 ring-[#d5c8f4]">{item}</span>
          ))}
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <div className="flex flex-col items-center justify-center rounded-[24px] bg-[#eef5fe] ring-2 ring-[#c4dbf5]" style={at(60, 750, 1552, 116)}>
          {[outcomes.slice(0, 3), outcomes.slice(3)].map((row) => (
            <p key={row[0]} className="m-0 text-[24px] leading-[38px] font-bold whitespace-nowrap text-[#0b1f55]">{row.join("  •  ")}</p>
          ))}
        </div>
      </FinanceReveal>
      <StoryStrip step={4} steps={CONNECT_STORY.steps} />
    </RefSlide>
  )
}

export function ConnectRulesSlide({ beat }: { beat: number }) {
  const t = CONNECT_SPLIT.rules
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <ListCards cards={t.columns} icons={[UsersThree, ArrowsClockwise, SlidersHorizontal]} beat={beat} y={236} h={564} arrows={false} />
      {t.example.map((text, i) => (
        <FinanceReveal key={text} show={beat >= i + 1}>
          <Example x={60 + i * 535.3} y={810} w={481.3} h={58} text={text} />
        </FinanceReveal>
      ))}
      <StoryStrip step={3} steps={CONNECT_STORY.steps} />
    </RefSlide>
  )
}
