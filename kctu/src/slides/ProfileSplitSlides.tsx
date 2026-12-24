import { PROFILE, PROFILE_CAPABILITIES, PROFILE_CHECKS, PROFILE_DETAILS, PROFILE_INTEGRATIONS, PROFILE_OUTCOMES, PROFILE_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { RolePill, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowsClockwise, Bell, Buildings, CheckCircle, Certificate, Envelope, Factory, Globe, IdentificationCard, Key, ListChecks, MagnifyingGlass, MapPin, ShieldCheck, SlidersHorizontal, Star, Tag, ToggleRight, Users, XCircle, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const DETAIL_ICONS = [Buildings, Factory, Tag, Users, MapPin, Globe, Certificate]
const CHECK_ICONS = [ShieldCheck, ListChecks, IdentificationCard, Buildings, Envelope]
const FEATURE_ICONS = [CheckCircle, Bell, SlidersHorizontal, ArrowsClockwise, MagnifyingGlass, Star, ToggleRight]

/** One line of a label stored with line breaks for the dense slide. */
const flat = (text: string) => text.replace(/\n/g, " ")

function Tile({ x, y, w, h, color, icon: Icon, title, body }: { x: number; y: number; w: number; h: number; color: string; icon: KctuIcon; title: string; body?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-[28px] bg-white px-3 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(x, y, w, h), borderTop: `8px solid ${color}` }}>
      <span className="flex size-[84px] shrink-0 items-center justify-center rounded-full" style={{ background: `${color}14`, color }}>
        <Icon size={50} weight="duotone" />
      </span>
      <p className="m-0 text-[24px] leading-[29px] font-extrabold text-[#0b1f55]">{title}</p>
      {body && <p className="m-0 text-[19px] leading-[24px] font-semibold text-[#4a5a78]">{body}</p>}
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

export function ProfileCreateSlide({ beat }: { beat: number }) {
  const t = PROFILE_SPLIT.create
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <Step y={244} role="MSME" icon={Key} text="1. Logs in with the Udyam number and OTP" />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <Step y={338} role="MSME" icon={ListChecks} text={`2. ${PROFILE.createLead.replace("Enter and complete your MSME enterprise details", "Enters and completes its enterprise details")}`} />
        {PROFILE_DETAILS.map((item, i) => (
          <Tile key={item} x={i < 4 ? 60 + i * 394 : 257 + (i - 4) * 394} y={446 + (i < 4 ? 0 : 228)} w={370} h={208} color={["#0a4296", "#4f1d9e", "#15700d", "#d9540a"][i % 4]} icon={DETAIL_ICONS[i]} title={item} />
        ))}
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
          <Tile key={item.id} x={60 + i * 314} y={336} w={296} h={230} color="#0a4296" icon={CHECK_ICONS[i]} title={item.title} body={item.note} />
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <p className="m-0 flex items-center justify-center text-[24px] font-bold text-[#4a5a78]" style={at(60, 582, 1552, 40)}>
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
  const outcomes = PROFILE_OUTCOMES.map((item) => item.label)
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {PROFILE_CAPABILITIES.map((item, i) => (
          <Tile key={item.id} x={i < 4 ? 60 + i * 394 : 257 + (i - 4) * 394} y={244 + (i < 4 ? 0 : 214)} w={370} h={198} color={["#0a4296", "#4f1d9e", "#15700d", "#d9540a"][i % 4]} icon={FEATURE_ICONS[i]} title={flat(item.title)} body={item.note} />
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <TakeawayRow items={outcomes.slice(0, 2)} y={690} />
        <TakeawayRow items={outcomes.slice(2, 4)} y={776} />
        <TakeawayRow items={outcomes.slice(4)} y={862} />
      </FinanceReveal>
    </RefSlide>
  )
}
