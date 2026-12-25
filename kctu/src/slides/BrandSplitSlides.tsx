import { BRAND_OUTCOMES, BRAND_PILLARS, BRAND_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Loop, Pop, Rise } from "@/components/showcase"
import { ArrowsClockwise, Browser, CalendarCheck, CheckCircle, Coffee, Database, Dress, Flower, Globe, Handshake, MagnifyingGlass, Package, PaintBrush, Pepper, Megaphone, PaperPlaneTilt, PencilSimpleLine, PuzzlePiece, Scissors, SealCheck, ShareNetwork, Target, Trophy, UsersThree, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"
const TONES = ["#4f1d9e", "#15700d", "#d9540a", "#0a4296"]
const flat = (text: string) => text.replace(/\n/g, " ")
const TYPE_ICONS = [Dress, Coffee, PuzzlePiece, Flower, Pepper, PaintBrush, Scissors, Package]

export function BrandWhySlide({ beat }: { beat: number }) {
  const t = BRAND_SPLIT.why
  const icons = [Megaphone, Handshake, Trophy, Globe]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <Rise show={beat >= 1}>
        <Loop to={{ rotate: [0, 360] }} duration={24} ease="linear" className="rounded-full border-[6px] border-dashed border-[#e2700a]" style={at(668, 236, 336, 336)} />
        <div className="flex flex-col items-center justify-center rounded-full bg-[linear-gradient(150deg,#e2700a,#c4161c_55%,#8a1010)] text-center text-white shadow-[0_18px_40px_rgba(196,22,28,0.35)]" style={at(688, 256, 296, 296)}>
          <SealCheck size={64} weight="fill" className="text-[#ffd75e]" />
          <span className="mt-2 text-[34px] leading-[38px] font-extrabold">{t.badge[0]}</span>
          <span className="text-[46px] leading-[52px] font-extrabold text-[#ffd75e]">{t.badge[1]}</span>
        </div>
      </Rise>
      {t.types.map((item, i) => {
        const Icon = TYPE_ICONS[i]
        const right = i % 2 === 1
        const row = Math.floor(i / 2)
        const inset = row === 0 || row === 3 ? 270 : 180
        return (
          <Pop key={item} show={beat >= 1} delay={0.2 + i * 0.09} className="flex items-center gap-4 rounded-full bg-white px-3 text-[26px] font-extrabold text-[#0b1f55] shadow-[0_10px_24px_rgba(11,31,85,0.12)]" style={at(right ? 1672 - inset - 330 : inset, 240 + row * 85, 330, 70)}>
            <span className="flex size-[50px] shrink-0 items-center justify-center rounded-full text-white" style={{ background: TONES[row] }}>
              <Icon size={30} weight="fill" />
            </span>
            {item}
          </Pop>
        )
      })}
      <FinanceReveal show={beat >= 2}>
        {BRAND_PILLARS.map((pillar, i) => {
          const Icon = icons[i]
          return (
            <div key={pillar.id} className={`flex flex-col items-center justify-center px-5 text-center ${CARD}`} style={{ ...at(60 + i * 394, 596, 370, 196), borderTop: `8px solid ${TONES[i]}` }}>
              <Icon size={54} weight="duotone" style={{ color: TONES[i] }} />
              <p className="m-0 mt-2 text-[28px] font-extrabold text-[#0b1f55]">{pillar.title}</p>
              <p className="m-0 mt-1 text-[20px] leading-[26px] font-semibold text-[#4a5a78]">{flat(pillar.text)}</p>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <div className="flex flex-col items-center justify-center gap-1 rounded-[20px] bg-[#eef5fe] text-center ring-2 ring-[#c4dbf5]" style={at(60, 812, 1552, 96)}>
          <span className="text-[25px] font-extrabold text-[#0b1f55]">{t.microsite}</span>
          <span className="text-[21px] font-bold text-[#4a5a78]">{t.support}</span>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}

export function BrandCycleSlide({ beat }: { beat: number }) {
  const t = BRAND_SPLIT.cycle
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[Target, PencilSimpleLine, PuzzlePiece, Scissors, SealCheck, PaperPlaneTilt, UsersThree, MagnifyingGlass]} beat={beat} y={248} h={510} gap={34} noteSize={21} />
      <FinanceReveal show={beat >= 7}>
        {/* Return path from the last step to the first */}
        <svg className="absolute" style={at(150, 760, 1372, 80)} viewBox="0 0 1372 80" fill="none" stroke="#8aa6d1" strokeWidth="6">
          <path d="M1372 6v38q0 24-24 24H24Q0 68 0 44V14" />
          <path d="m-14 28 14-18 14 18" />
        </svg>
        <p className="m-0 flex items-center justify-center gap-3 text-[28px] font-extrabold text-[#0b1f55]" style={at(60, 846, 1552, 50)}>
          <ArrowsClockwise size={38} weight="bold" className="text-[#0a4296]" />
          {t.loop}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

function ToolRow({ y, title, role, items, icons, tone }: { y: number; title: string; role: string; items: readonly (readonly string[])[]; icons: KctuIcon[]; tone: string }) {
  return (
    <>
      <div className="flex items-center gap-4" style={at(60, y, 1552, 40)}>
        <span className="text-[28px] font-extrabold text-[#0b1f55]">{title}</span>
        <RolePill role={role} />
      </div>
      {items.map(([name, note], i) => {
        const Icon = icons[i]
        return (
          <div key={name} className={`flex items-center gap-4 px-5 ${CARD}`} style={{ ...at(60 + i * 394, y + 50, 370, 150), borderTop: `8px solid ${tone}` }}>
            <Icon size={56} weight="duotone" className="shrink-0" style={{ color: tone }} />
            <span>
              <span className="block text-[25px] leading-[30px] font-extrabold text-[#0b1f55]">{name}</span>
              <span className="mt-1 block text-[19px] leading-[24px] font-semibold text-[#4a5a78]">{note}</span>
            </span>
          </div>
        )
      })}
    </>
  )
}

export function BrandToolsSlide({ beat }: { beat: number }) {
  const t = BRAND_SPLIT.tools
  const outcomes = BRAND_OUTCOMES.map((item) => flat(item.text))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <ToolRow y={246} title={t.channels} role="Agency" items={t.where} icons={[Megaphone, Browser, ShareNetwork, MagnifyingGlass]} tone="#0a4296" />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <ToolRow y={478} title={t.activities} role="Agency + KCTU" items={t.how} icons={[Database, Trophy, UsersThree, CalendarCheck]} tone="#15700d" />
      </FinanceReveal>
      {outcomes.map((item, i) => (
        <FinanceReveal key={item} show={beat >= 3 + Math.floor(i / 2)}>
          <span className="flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] text-[24px] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(60 + (i % 2) * 786, 724 + Math.floor(i / 2) * 84, 766, 68)}>
            <CheckCircle size={30} weight="fill" className="text-[#15800d]" />
            {item}
          </span>
        </FinanceReveal>
      ))}
    </RefSlide>
  )
}
