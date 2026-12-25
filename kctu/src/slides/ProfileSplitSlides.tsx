import type { ReactNode } from "react"
import { PROFILE, PROFILE_CHECKS, PROFILE_INTEGRATIONS, PROFILE_OUTCOMES, PROFILE_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards, ListCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Pop } from "@/components/showcase"
import { ArrowsClockwise, Buildings, CheckCircle, Database, Envelope, Gauge, IdentificationCard, Key, ListChecks, MagnifyingGlass, ShieldCheck, Star, WarningCircle, XCircle, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CHECK_ICONS = [ShieldCheck, ListChecks, IdentificationCard, Buildings, Envelope]
function Tile({ x, y, w, h, color, icon: Icon, title, body, footer }: { x: number; y: number; w: number; h: number; color: string; icon: KctuIcon; title: string; body?: string; footer?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-[28px] bg-white px-3 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(x, y, w, h), borderTop: `8px solid ${color}` }}>
      <span className="flex size-[84px] shrink-0 items-center justify-center rounded-full" style={{ background: `${color}14`, color }}>
        <Icon size={50} weight="duotone" />
      </span>
      <p className="m-0 text-[24px] leading-[29px] font-extrabold text-[#0b1f55]">{title}</p>
      {body && <p className="m-0 text-[19px] leading-[24px] font-semibold text-[#4a5a78]">{body}</p>}
      {footer}
    </div>
  )
}

function Step({ y, role, text, icon: Icon }: { y: number; role: string; text: string; icon: KctuIcon }) {
  return (
    <div className="flex items-center justify-center gap-5 rounded-full bg-[#eef5fe] text-[28px] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(60, y, 1552, 76)}>
      <Icon size={42} weight="duotone" className="text-[#0a4296]" />
      <RolePill role={role} />
      {text}
    </div>
  )
}

const STEP_ICONS = [Key, Database, ListChecks, Gauge]
const GROUP_ICONS = [ArrowsClockwise, MagnifyingGlass, Star]

function FieldGroup({ x, w, color, title, items }: { x: number; w: number; color: string; title: string; items: readonly string[] }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-[28px] bg-white px-5 shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(x, 642, w, 216), borderTop: `8px solid ${color}` }}>
      <p className="m-0 text-[28px] font-extrabold" style={{ color }}>{title}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {items.map((item) => (
          <span key={item} className="rounded-full px-5 py-2 text-[21px] font-bold whitespace-nowrap text-[#0b1f55]" style={{ background: `${color}14` }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export function ProfileCreateSlide({ beat }: { beat: number }) {
  const t = PROFILE_SPLIT.create
  const { steps, fromUdyam, byMsme, mappingNote } = PROFILE_SPLIT
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={steps} icons={STEP_ICONS} beat={beat} y={244} h={378} />
      <FinanceReveal show={beat >= 5}>
        <FieldGroup x={60} w={820} color="#0a4296" title={fromUdyam.title} items={fromUdyam.items} />
        <FieldGroup x={904} w={708} color="#15700d" title={byMsme.title} items={byMsme.items} />
        <p className="m-0 flex items-center justify-center gap-3 text-[22px] font-bold text-[#b23f00]" style={at(60, 874, 1552, 40)}>
          <WarningCircle size={28} weight="fill" />
          {mappingNote}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

export function ProfileVerifySlide({ beat }: { beat: number }) {
  const t = PROFILE_SPLIT.verify
  const results = [
    { x: 60, role: "Portal", icon: CheckCircle, color: "#15700d", title: PROFILE.successTitle, body: PROFILE.successBody },
    { x: 848, role: "MSME", icon: XCircle, color: "#c4161c", title: PROFILE.failTitle, body: PROFILE.failBody },
  ]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <Step y={240} role="Portal" icon={ShieldCheck} text={PROFILE.verifyLead.replace("System validates your", "Validates the").replace("your ", "")} />
        {PROFILE_CHECKS.map((item, i) => (
          <Tile key={item.id} x={60 + i * 314} y={332} w={296} h={258} color={beat >= 2 ? "#15700d" : "#0a4296"} icon={CHECK_ICONS[i]} title={item.title} body={item.note} footer={<span className="block h-[44px]" />} />
        ))}
      </FinanceReveal>
      {PROFILE_CHECKS.map((item, i) => (
        <Pop key={item.id} show={beat >= 2} delay={0.2 + i * 0.35} className="flex items-center justify-center" style={at(60 + i * 314, 532, 296, 48)}>
          <span className="flex items-center gap-2 rounded-full bg-[#15800d] px-5 py-1.5 text-[22px] font-extrabold text-white shadow-[0_8px_18px_rgba(21,128,13,0.35)]">
            <CheckCircle size={30} weight="fill" />
            Validated
          </span>
        </Pop>
      ))}
      <FinanceReveal show={beat >= 2}>
        <p className="m-0 flex items-center justify-center text-[24px] font-bold text-[#4a5a78]" style={at(60, 598, 1552, 36)}>
          Checked against: {PROFILE_INTEGRATIONS.map((item) => `${item.name} ${item.note}`).join("  •  ")}
        </p>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        {results.map(({ x, role, icon: Icon, color, title, body }) => (
          <div key={title} className="flex flex-col items-center justify-center gap-3 rounded-[28px] bg-white px-8 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(x, 640, 764, 250), borderTop: `10px solid ${color}` }}>
            <RolePill role={role} />
            <p className="m-0 flex items-center gap-3 text-[32px] font-extrabold" style={{ color }}>
              <Icon size={46} weight="fill" />
              {title}
            </p>
            <p className="m-0 text-[24px] leading-[30px] font-semibold text-[#0b1f55]">{body}</p>
          </div>
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}

export function ProfileManageSlide({ beat }: { beat: number }) {
  const t = PROFILE_SPLIT.manage
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <ListCards cards={PROFILE_SPLIT.groups} icons={GROUP_ICONS} beat={beat} y={240} h={552} arrows={false} />
      <FinanceReveal show={beat >= 4}>
        <div className="flex flex-col items-center justify-center gap-1 rounded-[24px] bg-[#eef5fe] ring-2 ring-[#c4dbf5]" style={at(60, 806, 1552, 122)}>
          <p className="m-0 text-[22px] font-extrabold text-[#0a4296]">{PROFILE.outcomes}</p>
          {[PROFILE_OUTCOMES.slice(0, 3), PROFILE_OUTCOMES.slice(3)].map((row) => (
            <p key={row[0].id} className="m-0 text-[24px] leading-[32px] font-bold whitespace-nowrap text-[#0b1f55]">{row.map((item) => item.label).join("  •  ")}</p>
          ))}
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
