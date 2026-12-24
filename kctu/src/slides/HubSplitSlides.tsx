import { HUB_SERVICES, HUB_SPLIT, HUB_STEPS } from "@/content/facts"
import { FlowCards, ListCards } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { Bank, BookOpen, DownloadSimple, Factory, FileText, Folder, GraduationCap, MagnifyingGlass, Medal, Phone } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"

/** One line of a label stored with line breaks for the dense slide. */
const flat = (text: string) => text.replace(/\n/g, " ")

function Areas({ beat, part, from, icons }: { beat: number; part: "first" | "second"; from: number; icons: Parameters<typeof ListCards>[0]["icons"] }) {
  const t = HUB_SPLIT[part]
  const cards = HUB_SERVICES.slice(from, from + 3).map((item) => ({ title: item.title, items: item.bullets.map(flat) }))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <ListCards cards={cards} icons={icons} beat={beat} y={250} h={610} arrows={false} />
    </RefSlide>
  )
}

export function HubFirstSlide({ beat }: { beat: number }) {
  return <Areas beat={beat} part="first" from={0} icons={[Bank, BookOpen, Factory]} />
}

export function HubSecondSlide({ beat }: { beat: number }) {
  return <Areas beat={beat} part="second" from={3} icons={[Medal, GraduationCap, Folder]} />
}

export function HubUseSlide({ beat }: { beat: number }) {
  const t = HUB_SPLIT.use
  const cards = HUB_STEPS.map((step) => ({ role: "MSME", title: step.title, note: step.body.replace(/[()]/g, "") }))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={cards} icons={[MagnifyingGlass, FileText, DownloadSimple, Phone]} beat={beat} y={290} h={430} />
    </RefSlide>
  )
}
