import { HUB_SPLIT, HUB_STEPS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards, ListCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Bank, BookOpen, Buildings, DownloadSimple, Factory, FileText, Folder, Globe, GraduationCap, ListChecks, MagnifyingGlass, Medal, Phone, Rocket } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"

type Icons = Parameters<typeof ListCards>[0]["icons"]

function Areas({ beat, part, icons }: { beat: number; part: "first" | "second" | "grow"; icons: Icons }) {
  const t = HUB_SPLIT[part]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <ListCards cards={t.cards} icons={icons} beat={beat} y={238} h={694} arrows={false} />
    </RefSlide>
  )
}

export function HubFirstSlide({ beat }: { beat: number }) {
  return <Areas beat={beat} part="first" icons={[BookOpen, ListChecks, Folder]} />
}

export function HubSecondSlide({ beat }: { beat: number }) {
  return <Areas beat={beat} part="second" icons={[Bank, Buildings, Globe]} />
}

export function HubGrowSlide({ beat }: { beat: number }) {
  return <Areas beat={beat} part="grow" icons={[Factory, Rocket, Medal, GraduationCap]} />
}

export function HubUseSlide({ beat }: { beat: number }) {
  const t = HUB_SPLIT.use
  const cards = HUB_STEPS.map((step) => ({ role: "MSME", title: step.title, note: step.body.replace(/[()]/g, "") }))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={cards} icons={[MagnifyingGlass, FileText, DownloadSimple, Phone]} beat={beat} y={244} h={380} />
      <FinanceReveal show={beat >= 5}>
        <p className="m-0 flex items-center justify-center rounded-full bg-[#4f1d9e] text-[27px] font-extrabold text-white" style={at(60, 660, 1552, 60)}>
          {t.story}
        </p>
        {t.example.map((text, i) => (
          <p key={text} className="m-0 flex items-center justify-center rounded-[24px] bg-[#f3effc] px-6 text-center text-[27px] leading-[36px] font-bold text-[#2f1065] ring-2 ring-[#d5c8f4]" style={at(60 + i * (347.5 + 54), 744, 347.5, 140)}>
            {text}
          </p>
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}
