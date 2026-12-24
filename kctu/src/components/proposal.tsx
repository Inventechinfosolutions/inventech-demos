/** IA proposal slide panels. Positions are in the 1672×941 pixel space of slide-18-reference.jpg. */
import { ASSETS } from "@/content/registry"
import {
  PROPOSAL,
  PROPOSAL_DECISIONS,
  PROPOSAL_FIELDS,
  PROPOSAL_OUTCOMES,
  PROPOSAL_POINTS,
  PROPOSAL_ROLES,
  PROPOSAL_STEPS,
} from "@/content/facts"
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { CheckCircle, Info, Target, XCircle } from "@/lib/icons"

const BLUE = { fill: "#eef6fe", ring: "#c2dcf6", badge: "#0a4296" }
const PURPLE = { fill: "#f7effd", ring: "#ddc6f3", badge: "#5a1f9e" }

const CARDS = [
  { x: 13, y: 211, w: 202, h: 394, cx: 117, cy: 226, tone: BLUE, titleY: 266, titleSize: 28, textY: 483, textSize: 16, leading: 22 },
  { x: 234, y: 213, w: 212, h: 393, cx: 336, cy: 224, tone: PURPLE, titleY: 253, titleSize: 21.5, textY: 483, textSize: 16, leading: 22.4 },
  { x: 463, y: 213, w: 199, h: 393, cx: 555, cy: 224, tone: BLUE, titleY: 253, titleSize: 22, textY: 482, textSize: 15.3, leading: 23 },
  { x: 673, y: 216, w: 312, h: 392, cx: 812, cy: 224, tone: { fill: "#fff6ea", ring: "#f7dcb4", badge: "#f47a12" }, titleY: 257, titleSize: 26, textY: 413, textSize: 18, leading: 23.5 },
  { x: 1007, y: 216, w: 211, h: 391, cx: 1101, cy: 223, tone: PURPLE, titleY: 253, titleSize: 21.5, textY: 468, textSize: 16.5, leading: 23.3 },
  { x: 1237, y: 216, w: 185, h: 391, cx: 1325, cy: 224, tone: BLUE, titleY: 253, titleSize: 22, textY: 467, textSize: 16.5, leading: 26 },
  { x: 1441, y: 214, w: 219, h: 395, cx: 1549, cy: 229, tone: { fill: "#eef9ea", ring: "#c4e5ba", badge: "#1f8a12" }, titleY: 254, titleSize: 22, textY: 455, textSize: 16, leading: 22.8 },
]

const STEP_ART = [
  { src: ASSETS.proposalLogin, x: 30, y: 336, w: 168, h: 114 },
  null,
  { src: ASSETS.proposalProposal, x: 501, y: 334, w: 127, h: 118 },
  { src: ASSETS.proposalVerify, x: 770, y: 297, w: 132, h: 113 },
  { src: ASSETS.proposalWorkorder, x: 1047, y: 318, w: 141, h: 128 },
  { src: ASSETS.proposalUpload, x: 1252, y: 340, w: 160, h: 106 },
  { src: ASSETS.proposalCalendar, x: 1488, y: 318, w: 142, h: 118 },
]

const ARROWS = [210, 448, 649, 983, 1218, 1421]

function Step({ index }: { index: number }) {
  const card = CARDS[index]
  const step = PROPOSAL_STEPS[index]
  const art = STEP_ART[index]
  const center = card.x + card.w / 2
  return (
    <>
      <div className="rounded-[18px]" style={{ ...at(card.x, card.y, card.w, card.h), background: card.tone.fill, boxShadow: `inset 0 0 0 1.5px ${card.tone.ring}` }} />
      <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(card.cx - 26, card.cy - 26, 52, 52), background: card.tone.badge, fontSize: 30 }}>
        {index + 1}
      </span>
      <Lines text={step.title} x={center - 160} y={card.titleY} w={320} size={card.titleSize} leading={index === 0 || index === 3 ? 30 : 26.5} className="text-center font-extrabold text-[#0b1f55]" />
      {art && <Art src={art.src} x={art.x} y={art.y} w={art.w} h={art.h} />}
      <Lines text={step.text} x={center - 150} y={card.textY} w={300} size={card.textSize} leading={card.leading} className="text-center font-semibold text-[#10192f]" />
    </>
  )
}

function Arrow({ x }: { x: number }) {
  return (
    <svg className="absolute" style={at(x, 372, 28, 34)} viewBox="0 0 28 34" fill="#1266d6">
      <path d="M0 10h13V1l15 16-15 16v-9H0z" />
    </svg>
  )
}

/** Steps `from`..`to` (zero-based, inclusive) with the arrows leading into them. */
export function ProposalSteps({ from, to }: { from: number; to: number }) {
  return (
    <>
      {PROPOSAL_STEPS.slice(from, to + 1).map((step, i) => (
        <div key={step.id}>
          <Step index={from + i} />
          {from + i > 0 && <Arrow x={ARROWS[from + i - 1]} />}
          {step.id === "select" && <SelectFields />}
          {step.id === "verify" && <Decision />}
        </div>
      ))}
    </>
  )
}

function SelectFields() {
  return (
    <>
      {PROPOSAL_FIELDS.map((label, i) => (
        <div key={label} className="rounded-[8px] border-2 border-[#7a3fc0] bg-white font-extrabold text-[#2b1568]" style={{ ...at(252, 363 + i * 51, 178, 43), fontSize: 17 }}>
          <span className="absolute top-[7px] left-3">{label}</span>
          <svg className="absolute top-[14px] right-3 h-3 w-4" viewBox="0 0 16 12" fill="none" stroke="#5a1f9e" strokeWidth="3.2">
            <path d="M2 2.5l6 6 6-6" />
          </svg>
        </div>
      ))}
    </>
  )
}

function Decision() {
  const { yes, no } = PROPOSAL_DECISIONS
  return (
    <>
      <svg className="absolute" style={at(817, 466, 16, 24)} viewBox="0 0 16 24" fill="none" stroke="#7a2a20" strokeWidth="2.2">
        <path d="M8 1v20M3 16l5 6 5-6" />
      </svg>
      <div className="rounded-[10px] bg-[#e3f4dc] ring-[1.5px] ring-[#b5dca8]" style={at(686, 501, 134, 91)} />
      <CheckCircle weight="fill" size={42} className="absolute text-[#1f8a12]" style={{ left: 730, top: 486 }} />
      <Lines text={`${yes.title}\n${yes.text}`} x={686} y={530} w={134} size={17} leading={23} className="text-center font-extrabold text-[#0f3d12]" />
      <div className="rounded-[10px] bg-[#fde5e4] ring-[1.5px] ring-[#f2b8b5]" style={at(836, 501, 136, 91)} />
      <XCircle weight="fill" size={42} className="absolute text-[#cf1820]" style={{ left: 882, top: 482 }} />
      <Lines text={no.title} x={836} y={526} w={136} size={16.5} leading={22} className="text-center font-extrabold text-[#7c1014]" />
      <Lines text={no.text} x={836} y={548} w={136} size={14.5} leading={19} className="text-center font-bold text-[#7c1014]" />

      {/* rework loop back to step 3 */}
      <svg className="absolute" style={at(540, 590, 390, 72)} viewBox="540 590 390 72" fill="none">
        <path d="M908 600V643H556V606" stroke="#d3141c" strokeWidth="2.6" strokeDasharray="10 7" />
        <path d="M556 591l10 17h-20z" fill="#d3141c" />
      </svg>
      <div className="flex items-center justify-center rounded-full border-[1.5px] border-[#e8696c] bg-[#fff1f1] font-extrabold whitespace-nowrap text-[#b51218]" style={{ ...at(653, 622, 198, 38), fontSize: 16.5 }}>
        {PROPOSAL.rework}
      </div>
    </>
  )
}

const ROLE_STYLE = {
  ia: { fill: "#eaf3fd", icon: ASSETS.proposalRoleIa, y: 727 },
  dic: { fill: "#f4edfc", icon: ASSETS.proposalRoleDic, y: 792 },
  dept: { fill: "#fff3e6", icon: ASSETS.proposalRoleDept, y: 854 },
} as const

export function ProposalRolesPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-white ring-[1.5px] ring-[#c4dbf5]" style={at(10, 698, 566, 219)} />
      <Pill x={27} y={682} w={172} h={40}>{PROPOSAL.rolesTitle}</Pill>
      {PROPOSAL_ROLES.map((role) => {
        const style = ROLE_STYLE[role.id]
        const two = role.name.includes("\n")
        return (
          <div key={role.id}>
            <div className="rounded-[8px]" style={{ ...at(24, style.y, 543, 60), background: style.fill }} />
            <Art src={style.icon} x={40} y={style.y + 6} w={56} h={50} />
            <Lines text={role.name} x={119} y={style.y + (two ? 6 : 17)} w={180} size={15.5} leading={24} className="font-extrabold text-[#0b1f55]" />
            <span className="bg-[#9db2d6]" style={at(299, style.y + 9, 1.5, 42)} />
            <Lines text={role.text} x={315} y={style.y + (role.text.includes("\n") ? 6 : 16)} w={250} size={16.4} leading={24} className="font-semibold text-[#10192f]" />
          </div>
        )
      })}
    </>
  )
}

export function ProposalPointsPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#fff8ee] ring-[1.5px] ring-[#f7dcb4]" style={at(594, 698, 518, 221)} />
      <Pill x={596} y={680} w={291} h={47} className="bg-[linear-gradient(180deg,#fb8a1f,#e66204)]">
        <Info size={32} weight="bold" />
        {PROPOSAL.pointsTitle}
      </Pill>
      {PROPOSAL_POINTS.map((text, i) => (
        <div key={text}>
          <CheckCircle weight="fill" size={36} className="absolute text-[#1f8a12]" style={{ left: 606, top: [746, 786, 830][i] }} />
          <Lines text={text} x={655} y={[750, 791, 830][i]} w={450} size={17} leading={25} className="font-semibold text-[#10192f]" />
        </div>
      ))}
    </>
  )
}

export function ProposalOutcomePanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#eff9ea] ring-[1.5px] ring-[#b9dfae]" style={at(1129, 696, 531, 224)} />
      <Pill x={1135} y={680} w={218} h={44} className="bg-[linear-gradient(180deg,#2f9a1c,#146c0c)]">
        <Target size={34} weight="bold" />
        {PROPOSAL.outcomeTitle}
      </Pill>
      <Art src={ASSETS.proposalTarget} x={1152} y={755} w={122} h={127} />
      {PROPOSAL_OUTCOMES.map((text, i) => (
        <div key={text}>
          <CheckCircle weight="fill" size={34} className="absolute text-[#1f8a12]" style={{ left: 1304, top: [735, 775, 816][i] }} />
          <Lines text={text} x={1346} y={[738, 778, 818][i]} w={310} size={17} leading={25.5} className="font-semibold text-[#10192f]" />
        </div>
      ))}
    </>
  )
}
