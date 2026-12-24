import { CMS, CMS_CAPABILITIES, CMS_CONTENT_TYPES, CMS_MICROSITES, CMS_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowsClockwise, Bell, CalendarBlank, ChartBar, Devices, FileText, Folder, GraduationCap, ImageSquare, Lightbulb, ListChecks, NotePencil, ShareNetwork, Translate, UploadSimple, Video, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const TYPE_ICONS = [Lightbulb, Bell, FileText, CalendarBlank, ImageSquare, Video, Folder]
const TOOL_ICONS = [Translate, ArrowsClockwise, CalendarBlank, ImageSquare, ChartBar, Devices]

function Tile({ x, y, w, h, color, icon: Icon, title, body }: { x: number; y: number; w: number; h: number; color: string; icon: KctuIcon; title: string; body?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-[28px] bg-white px-4 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(x, y, w, h), borderTop: `8px solid ${color}` }}>
      <span className="flex size-[88px] shrink-0 items-center justify-center rounded-full" style={{ background: `${color}14`, color }}>
        <Icon size={52} weight="duotone" />
      </span>
      <p className="m-0 text-[23px] leading-[28px] font-extrabold text-[#0b1f55]">{title}</p>
      {body && <p className="m-0 text-[21px] leading-[27px] font-semibold text-[#4a5a78]">{body}</p>}
    </div>
  )
}

export function CmsFlowSlide({ beat }: { beat: number }) {
  const t = CMS_SPLIT.flow
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[NotePencil, UploadSimple, ListChecks, ShareNetwork, ArrowsClockwise]} beat={beat} y={250} h={450} />
      <FinanceReveal show={beat >= 6}>
        <Banner text={t.banner} y={760} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function CmsContentSlide({ beat }: { beat: number }) {
  const t = CMS_SPLIT.content
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {CMS_CONTENT_TYPES.map((item, i) => (
          <Tile key={item.id} x={60 + i * 224} y={245} w={208} h={300} color="#0a4296" icon={TYPE_ICONS[i]} title={item.label} />
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <p className="m-0 flex items-center justify-center gap-3 text-[30px] font-extrabold text-[#0b1f55]" style={at(60, 578, 1552, 46)}>
          <GraduationCap size={40} weight="duotone" className="text-[#4f1d9e]" />
          {CMS.microsites}: {CMS.micrositesBody.toLowerCase()}
        </p>
        {CMS_MICROSITES.map((item, i) => (
          <div key={item.id} className="flex items-center justify-center rounded-[24px] bg-[#f3ecfd] px-5 text-center text-[25px] leading-[31px] font-extrabold text-[#0b1f55] ring-2 ring-[#d9c8f5]" style={at(60 + i * 314, 648, 296, 140)}>
            {item.label}
          </div>
        ))}
        <p className="m-0 flex items-center justify-center text-[22px] font-semibold text-[#4a5a78]" style={at(60, 820, 1552, 40)}>
          Examples of the programme microsites
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

export function CmsToolsSlide({ beat }: { beat: number }) {
  const t = CMS_SPLIT.tools
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {CMS_CAPABILITIES.map((item, i) => (
          <Tile key={item.id} x={60 + (i % 3) * 526} y={250 + Math.floor(i / 3) * 310} w={500} h={286} color={["#0a4296", "#4f1d9e", "#15700d"][i % 3]} icon={TOOL_ICONS[i]} title={item.title} body={item.body} />
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}
