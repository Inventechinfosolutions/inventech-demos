/** Events slide panels. Positions are in the 1672×941 pixel space of slide-19-reference.jpg. */
import { ASSETS } from "@/content/registry"
import { EVENTS, EVENTS_CAPABILITIES, EVENTS_DETAILS, EVENTS_ROLES, EVENTS_STEPS } from "@/content/facts"
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { CalendarBlank, GearSix, UsersThree } from "@/lib/icons"

const BLUE = { fill: "#eef6fe", ring: "#c2dcf6", badge: "#0a4296" }
const PURPLE = { fill: "#f6effd", ring: "#ddc6f3", badge: "#4f1d9e" }

const CARDS = [
  { x: 8, w: 272, cx: 63, titleX: 175, textX: 149, textY: 399, leading: 22.3, tone: BLUE, art: { src: ASSETS.eventsCreate, x: 56, y: 266, w: 172, h: 126 } },
  { x: 297, w: 324, cx: 362, titleX: 487, textX: 0, textY: 0, leading: 0, tone: PURPLE, art: { src: ASSETS.eventsDetails, x: 312, y: 274, w: 122, h: 164 } },
  { x: 638, w: 226, cx: 673, titleX: 777, textX: 756, textY: 401, leading: 23, tone: { fill: "#fff4ea", ring: "#f8d8b8", badge: "#c85a0a" }, art: { src: ASSETS.eventsApproval, x: 698, y: 270, w: 124, h: 120 } },
  { x: 879, w: 239, cx: 920, titleX: 1017, textX: 1005, textY: 401, leading: 22.6, tone: BLUE, art: { src: ASSETS.eventsPublish, x: 910, y: 270, w: 190, h: 120 } },
  { x: 1132, w: 266, cx: 1176, titleX: 1293, textX: 1265, textY: 397, leading: 22.8, tone: PURPLE, art: { src: ASSETS.eventsRegister, x: 1178, y: 262, w: 186, h: 134 } },
  { x: 1414, w: 249, cx: 1461, titleX: 1564, textX: 1542, textY: 397, leading: 22.8, tone: { fill: "#eef9ea", ring: "#c4e5ba", badge: "#1c7c10" }, art: { src: ASSETS.eventsConfirmed, x: 1466, y: 260, w: 150, h: 130 } },
]

const ARROWS = [272, 620, 849, 1108, 1390]

/** Steps `from`..`to` (zero-based, inclusive) with the arrows leading into them. */
export function EventsSteps({ from, to }: { from: number; to: number }) {
  return (
    <>
      {EVENTS_STEPS.slice(from, to + 1).map((step, i) => {
        const index = from + i
        const card = CARDS[index]
        return (
          <div key={step.id}>
            <div className="rounded-[18px]" style={{ ...at(card.x, 185, card.w, 341), background: card.tone.fill, boxShadow: `inset 0 0 0 1.5px ${card.tone.ring}` }} />
            <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(card.cx - 24, 197, 48, 48), background: card.tone.badge, fontSize: 28 }}>
              {index + 1}
            </span>
            <Lines text={step.title} x={card.titleX - 130} y={194} w={260} size={20} leading={25} className="text-center font-extrabold text-[#0b1f55]" />
            <Art {...card.art} />
            {step.text ? (
              <Lines text={step.text} x={card.textX - 140} y={card.textY} w={280} size={16.4} leading={card.leading} className="text-center font-semibold text-[#10192f]" />
            ) : (
              EVENTS_DETAILS.map((item, row) => (
                <div key={item}>
                  <span className="bg-[#5a1f9e]" style={at(441, 295 + row * 29, 11, 11)} />
                  <Lines text={item} x={461} y={289 + row * 29} w={160} size={15.5} leading={23} className="font-semibold text-[#10192f]" />
                </div>
              ))
            )}
            {index > 0 && (
              <svg className="absolute" style={at(ARROWS[index - 1], 320, 36, 32)} viewBox="0 0 36 32" fill="#1266d6">
                <path d="M0 9h19V0l17 16-17 16v-9H0z" />
              </svg>
            )}
          </div>
        )
      })}
    </>
  )
}

const CAPS = {
  calendar: { src: ASSETS.eventsCapCalendar, x: 662, y: 612, w: 64, h: 58, cx: 695, ty: 670, sy: 692 },
  target: { src: ASSETS.eventsCapTarget, x: 838, y: 610, w: 62, h: 60, cx: 870, ty: 669, sy: 691 },
  collateral: { src: ASSETS.eventsCapCollateral, x: 1012, y: 612, w: 64, h: 53, cx: 1044, ty: 665, sy: 708 },
  recommend: { src: ASSETS.eventsCapRecommend, x: 666, y: 750, w: 70, h: 58, cx: 697, ty: 810, sy: 853 },
  bell: { src: ASSETS.eventsCapBell, x: 840, y: 750, w: 62, h: 60, cx: 871, ty: 810, sy: 853 },
  types: { src: ASSETS.eventsCapTypes, x: 1010, y: 754, w: 68, h: 60, cx: 1046, ty: 815, sy: 838 },
} as const

export function EventsCapabilities() {
  return (
    <>
      <Art src={ASSETS.eventsPortal} x={12} y={554} w={586} h={363} />
      <div className="rounded-[18px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(601, 578, 543, 337)} />
      <Pill x={616} y={556} w={314} h={44}>
        <GearSix size={40} weight="fill" />
        {EVENTS.capabilitiesTitle}
      </Pill>
      <span className="bg-[#c9d8ee]" style={at(780, 615, 1.5, 284)} />
      <span className="bg-[#c9d8ee]" style={at(955, 615, 1.5, 284)} />
      <span className="bg-[#c9d8ee]" style={at(615, 745, 515, 1.5)} />
      {EVENTS_CAPABILITIES.map((cap) => {
        const spot = CAPS[cap.id]
        return (
          <div key={cap.id}>
            <Art src={spot.src} x={spot.x} y={spot.y} w={spot.w} h={spot.h} />
            <Lines text={cap.title} x={spot.cx - 90} y={spot.ty} w={180} size={15.5} leading={21} className="text-center font-extrabold text-[#0b1f55]" />
            <Lines text={cap.text} x={spot.cx - 90} y={spot.sy} w={180} size={14} leading={21} className="text-center font-semibold text-[#10192f]" />
          </div>
        )
      })}
    </>
  )
}

const ROLE_STYLE = {
  ia: { fill: "#d8e9fc", y: 606, h: 31, ty: 610 },
  dic: { fill: "#e9ddfa", y: 641, h: 31, ty: 645 },
  portal: { fill: "#fdf0bd", y: 677, h: 47, ty: 678 },
  msme: { fill: "#d9f0d0", y: 731, h: 33, ty: 737 },
} as const

export function EventsRolesPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f6fcf3] ring-[1.5px] ring-[#b9dfae]" style={at(1157, 578, 503, 197)} />
      <Pill x={1171} y={561} w={290} h={39} className="bg-[linear-gradient(180deg,#2f8a1c,#135c0c)]">
        <UsersThree size={38} weight="fill" />
        {EVENTS.rolesTitle}
      </Pill>
      {EVENTS_ROLES.map((role) => {
        const style = ROLE_STYLE[role.id]
        return (
          <div key={role.id}>
            <div className="rounded-[6px]" style={{ ...at(1171, style.y, 219, style.h), background: style.fill }} />
            <Lines text={role.name} x={1184} y={style.y + style.h / 2 - 11} w={195} size={13.4} leading={22} className="font-extrabold text-[#0b1f55]" />
            <Lines text={role.text} x={1399} y={style.ty} w={258} size={14.2} leading={23} className="font-semibold text-[#10192f]" />
          </div>
        )
      })}
    </>
  )
}

export function EventsReleaseBar() {
  return (
    <>
      <div className="rounded-[18px] bg-[#f3ecfd] ring-[1.5px] ring-[#dccbf3]" style={at(1155, 803, 505, 100)} />
      <div
        className="flex items-center gap-3 rounded-l-full bg-[linear-gradient(180deg,#5b24a8,#3c1079)] pl-5 font-extrabold text-white [clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%)]"
        style={{ ...at(1167, 823, 186, 60), fontSize: 22 }}
      >
        <CalendarBlank size={38} weight="fill" />
        {EVENTS.releaseTitle}
      </div>
      <Lines text={EVENTS.release} x={1369} y={815} w={285} size={17.5} leading={25} className="font-semibold text-[#10192f]" />
    </>
  )
}
