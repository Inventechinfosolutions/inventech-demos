import { DIRECTORY_CAPABILITIES, DIRECTORY_FILTERS, DIRECTORY_NOTES, DIRECTORY_OUTCOMES, DIRECTORY_PANELS, DIRECTORY_SPLIT, DIRECTORY_STEPS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, ListCards, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Binoculars, Buildings, Certificate, Coins, Database, Factory, FilePdf, Gear, Globe, Handshake, IdentificationCard, ImageSquare, MagnifyingGlass, MapPin, Medal, NotePencil, Stack, Tag, UserGear, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const [ANCHOR, ANCILLARY, EXPORTERS] = DIRECTORY_PANELS
const [, PROFILES, VISIBLE, VIEWS, ADMIN] = DIRECTORY_NOTES
const EXPORT_ICONS = [UserGear, IdentificationCard, Tag, Globe, Coins, ImageSquare, Certificate, FilePdf]
const FILTER_ICONS = [Buildings, Stack, MapPin, Gear, Medal, Globe]

/** One line of a label stored with line breaks for the dense slide. */
const flat = (text: string) => text.replace(/\n/g, " ")

function Note({ text, y }: { text: string; y: number }) {
  return (
    <p className="m-0 flex items-center justify-center text-center text-[24px] font-bold text-[#4a5a78]" style={at(60, y, 1552, 44)}>
      {text}
    </p>
  )
}

function Tile({ x, y, w, h, icon: Icon, label }: { x: number; y: number; w: number; h: number; icon: KctuIcon; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-[28px] border-t-[10px] border-[#15700d] bg-white px-4 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={at(x, y, w, h)}>
      <span className="flex size-[92px] shrink-0 items-center justify-center rounded-full bg-[#15700d14] text-[#15700d]">
        <Icon size={54} weight="duotone" />
      </span>
      <p className="m-0 text-[24px] leading-[29px] font-extrabold text-[#0b1f55]">{label}</p>
    </div>
  )
}

export function DirectoryPairsSlide({ beat }: { beat: number }) {
  const t = DIRECTORY_SPLIT.pairs
  const cards = [ANCHOR, ANCILLARY].map((panel, i) => ({ title: `${panel.title} ${panel.subtitle}`, note: t.intros[i], items: panel.bullets }))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <ListCards cards={cards} icons={[Factory, Gear]} beat={beat} y={245} h={540} arrows={false} />
      <FinanceReveal show={beat >= 3}>
        <Note text={t.note} y={830} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function DirectoryExportSlide({ beat }: { beat: number }) {
  const t = DIRECTORY_SPLIT.export
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {EXPORTERS.bullets.map((item, i) => (
          <Tile key={item} x={60 + (i % 4) * 394} y={245 + Math.floor(i / 4) * 254} w={370} h={232} icon={EXPORT_ICONS[i]} label={item} />
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <Note text={PROFILES} y={756} />
        <Note text={VISIBLE} y={806} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <Note text={ADMIN} y={856} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function DirectorySearchSlide({ beat }: { beat: number }) {
  const t = DIRECTORY_SPLIT.search
  const capabilities = DIRECTORY_CAPABILITIES.map((item) => flat(item.label))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {DIRECTORY_FILTERS.map((item, i) => (
          <Tile key={item.id} x={60 + i * 262} y={250} w={242} h={260} icon={FILTER_ICONS[i]} label={(t.filterLabels as Partial<Record<string, string>>)[item.id] ?? flat(item.label)} />
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <TakeawayRow items={capabilities.slice(0, 2)} y={570} />
        <TakeawayRow items={capabilities.slice(2)} y={664} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <Banner text={VIEWS.replace(/\.$/, "")} y={780} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function DirectoryFlowSlide({ beat }: { beat: number }) {
  const t = DIRECTORY_SPLIT.flow
  const cards = DIRECTORY_STEPS.map((step, i) => ({ ...t.steps[i], note: step.id === "register" ? t.register : step.body }))
  const outcomes = DIRECTORY_OUTCOMES.filter((item) => item.id !== "release").map((item) => flat(item.text))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={cards} icons={[NotePencil, Database, MagnifyingGlass, Binoculars, Handshake]} beat={beat} y={245} h={450} gap={40} noteSize={21} />
      <FinanceReveal show={beat >= 6}>
        <TakeawayRow items={outcomes.slice(0, 2)} y={750} />
        <TakeawayRow items={outcomes.slice(2)} y={844} />
      </FinanceReveal>
    </RefSlide>
  )
}
