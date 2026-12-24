/** Physical & financial tracker panels. Positions are in the pixel space of slide-21-reference.jpg. */
import { ASSETS } from "@/content/registry"
import {
  TRACKER,
  TRACKER_APPROVE,
  TRACKER_CERTIFICATES,
  TRACKER_EXAMPLE,
  TRACKER_HIERARCHY,
  TRACKER_MONITOR,
  TRACKER_NOTES,
  TRACKER_STEPS,
} from "@/content/facts"
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { ChartBar, CheckCircle, Coins, Info, User } from "@/lib/icons"

const BLUE = { fill: "#eef6fe", ring: "#c2dcf6", badge: "#0a4296" }
const PURPLE = { fill: "#f6effd", ring: "#ddc6f3", badge: "#4f1d9e" }

const CARDS = [
  { x: 8, w: 268, cx: 58, cy: 225, titleX: 172, checkX: 47, textX: 69, tone: BLUE, art: { src: ASSETS.trackerTargets, x: 44, y: 272, w: 200, h: 138 } },
  { x: 286, w: 275, cx: 338, cy: 225, titleX: 460, checkX: 319, textX: 344, tone: PURPLE, art: { src: ASSETS.trackerFunds, x: 308, y: 266, w: 236, h: 174 } },
  { x: 573, w: 263, cx: 614, cy: 225, titleX: 739, checkX: 598, textX: 621, tone: BLUE, art: { src: ASSETS.trackerProgress, x: 606, y: 280, w: 208, h: 134 } },
  { x: 846, w: 262, cx: 880, cy: 226, titleX: 1011, checkX: 874, textX: 897, tone: { fill: "#fff6ea", ring: "#f7dcb4", badge: "#f47a12" }, art: { src: ASSETS.trackerInvoice, x: 904, y: 278, w: 160, h: 146 } },
  { x: 1118, w: 261, cx: 1148, cy: 229, titleX: 1280, checkX: 1147, textX: 1178, tone: PURPLE, art: null },
  { x: 1389, w: 275, cx: 1429, cy: 226, titleX: 1559, checkX: 1418, textX: 1438, tone: { fill: "#eef9ea", ring: "#c4e5ba", badge: "#1c7c10" }, art: null },
]

const ARROWS = [266, 553, 826, 1098, 1368]

/** Steps `from`..`to` (zero-based, inclusive) with the arrows leading into them. */
export function TrackerSteps({ from, to }: { from: number; to: number }) {
  return (
    <>
      {TRACKER_STEPS.slice(from, to + 1).map((step, i) => {
        const index = from + i
        const card = CARDS[index]
        return (
          <div key={step.id}>
            <div className="rounded-[18px]" style={{ ...at(card.x, 188, card.w, 379), background: card.tone.fill, boxShadow: `inset 0 0 0 1.5px ${card.tone.ring}` }} />
            <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(card.cx - 28, card.cy - 28, 56, 56), background: card.tone.badge, fontSize: 32 }}>
              {index + 1}
            </span>
            <Lines text={step.title} x={card.titleX - 130} y={198} w={260} size={step.id === "review" || step.id === "expenditure" ? 18.8 : 20.5} leading={26} className="text-center font-extrabold text-[#0b1f55]" />
            {card.art && <Art {...card.art} />}
            {step.id === "review" && <Hierarchy />}
            {step.id === "reports" && <Certificates />}
            {step.points.map(([checkY, textY, text]) => (
              <div key={text}>
                <CheckCircle weight="fill" size={30} className="absolute text-[#1f8a12]" style={{ left: card.checkX - 15, top: checkY - 15 }} />
                <Lines text={text} x={card.textX} y={textY} w={230} size={15.4} leading={23} className="font-semibold text-[#10192f]" />
              </div>
            ))}
            {index > 0 && (
              <svg className="absolute" style={at(ARROWS[index - 1], 355, 34, 36)} viewBox="0 0 34 36" fill="#1266d6">
                <path d="M0 10h17V1l17 17-17 17v-9H0z" />
              </svg>
            )}
          </div>
        )
      })}
    </>
  )
}

const HIERARCHY_STYLE = {
  district: { y: 270, ring: "#8fbcee", fill: "#e8f2fd", color: "#0a4296" },
  directorate: { y: 328, ring: "#c5a4ec", fill: "#f1e8fc", color: "#4f1d9e" },
} as const

function Hierarchy() {
  return (
    <>
      {TRACKER_HIERARCHY.map((level) => {
        const style = HIERARCHY_STYLE[level.id]
        return (
          <div key={level.id}>
            <div className="flex items-center rounded-[8px] border-[1.5px]" style={{ ...at(1152, style.y, 201, 40), borderColor: style.ring, background: style.fill }}>
              <User weight="fill" size={36} className="ml-3 shrink-0" style={{ color: style.color }} />
              <p className="flex-1 text-center font-extrabold whitespace-nowrap text-[#0b1f55]" style={{ fontSize: 14.5 }}>
                {level.name} <span className="font-semibold" style={{ fontSize: 13 }}>{level.action}</span>
              </p>
            </div>
            <svg className="absolute" style={at(1249, style.y + 40, 16, 18)} viewBox="0 0 16 18" fill="none" stroke="#0b2a66" strokeWidth="2.4">
              <path d="M8 0v15M3 11l5 5 5-5" />
            </svg>
          </div>
        )
      })}
      <div className="flex items-center justify-center gap-4 rounded-[10px] border-[1.5px] border-[#2f9a1c] bg-[#def3d6] font-extrabold text-[#0b1f55]" style={{ ...at(1156, 385, 197, 46), fontSize: 18 }}>
        <CheckCircle weight="fill" size={36} className="text-[#1f8a12]" />
        {TRACKER_APPROVE}
      </div>
    </>
  )
}

const CERT_STYLE = {
  uc: { x: 1425, color: "#0f5fc4" },
  ec: { x: 1543, color: "#ee6c0a" },
} as const

function Certificates() {
  return (
    <>
      {TRACKER_CERTIFICATES.map((cert) => {
        const { x, color } = CERT_STYLE[cert.id]
        return (
          <div key={cert.id}>
            <svg className="absolute" style={at(x, 279, 104, 128)} viewBox="0 0 104 128" fill="#fff" stroke={color} strokeWidth="4" strokeLinejoin="round">
              <path d="M12 2h62l28 28v88a8 8 0 01-8 8H10a8 8 0 01-8-8V12A10 10 0 0112 2z" />
              <path d="M74 2v28h28" />
            </svg>
            <p className="text-center font-extrabold" style={{ ...at(x, 299, 104, 30), fontSize: 24, color }}>
              {cert.code}
            </p>
            <Lines text={cert.name} x={x - 8} y={331} w={120} size={13} leading={19} className="text-center font-extrabold text-[#0b1f55]" />
            <span className="rounded-full bg-white" style={at(x + 66, 377, 38, 38)} />
            <CheckCircle weight="fill" size={40} className="absolute text-[#1f8a12]" style={{ left: x + 65, top: 376 }} />
          </div>
        )
      })}
    </>
  )
}

const MONITOR_STYLE = {
  physical: { x: 612, w: 188, head: "#177208", check: "text-[#1f8a12]", checkX: 626, textX: 649 },
  financial: { x: 824, w: 182, head: "#ee6c0a", check: "text-[#f47a12]", checkX: 839, textX: 862 },
} as const

export function TrackerMonitorPanel() {
  return (
    <>
      <Art src={ASSETS.trackerDashboard} x={16} y={596} w={592} h={326} />
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(601, 618, 411, 299)} />
      <Pill x={605} y={597} w={372} h={44}>
        <ChartBar size={38} weight="fill" />
        <span style={{ fontSize: 21 }}>{TRACKER.monitorTitle}</span>
      </Pill>
      {TRACKER_MONITOR.map((column) => {
        const style = MONITOR_STYLE[column.id]
        return (
          <div key={column.id}>
            <div className="flex items-center justify-center rounded-[8px] font-extrabold whitespace-nowrap text-white" style={{ ...at(style.x, 656, style.w, 33), background: style.head, fontSize: 17 }}>
              {column.title}
            </div>
            {column.items.map((item, i) => (
              <div key={item}>
                <CheckCircle weight="fill" size={29} className={`absolute ${style.check}`} style={{ left: style.checkX - 14, top: 704 + i * 35.2 }} />
                <Lines text={item} x={style.textX} y={707 + i * 35.2} w={170} size={14.2} leading={23} className="font-semibold text-[#10192f]" />
              </div>
            ))}
          </div>
        )
      })}
    </>
  )
}

export function TrackerExamplePanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(1025, 620, 321, 296)} />
      <Pill x={1025} y={598} w={270} h={42}>
        <Coins size={36} weight="fill" />
        <span style={{ fontSize: 20 }}>{TRACKER.exampleTitle}</span>
      </Pill>
      {TRACKER_EXAMPLE.map(([label, value], i) => {
        const y = 651 + i * 36.7
        const last = i === TRACKER_EXAMPLE.length - 1
        return (
          <div key={label}>
            <div className="border border-[#c3d3ec]" style={{ ...at(1037, y, 300, 37), background: last ? "#d9f2c4" : "#fff" }} />
            <Lines text={label} x={1048} y={y + 8} w={190} size={13.4} leading={22} className="font-extrabold text-[#0b1f55]" />
            <Lines text={value} x={1252} y={y + 8} w={85} size={14.5} leading={22} className="font-extrabold text-[#0b1f55]" />
          </div>
        )
      })}
      <span className="bg-[#c3d3ec]" style={at(1240, 651, 1.5, 147)} />
      <div className="rounded-[24px] bg-[#e3f0fd]" style={at(1031, 835, 310, 72)} />
      <Info size={36} weight="bold" className="absolute text-[#0b4a9e]" style={{ left: 1035, top: 845 }} />
      <Lines text={TRACKER.exampleNote} x={1076} y={843} w={262} size={11} leading={18} className="font-semibold text-[#10192f] italic" />
    </>
  )
}

const NOTE_ROWS = [
  { check: 675, text: 647 },
  { check: 724, text: 710 },
  { check: 778, text: 759 },
  { check: 828, text: 807 },
]

export function TrackerNotesPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(1362, 618, 301, 298)} />
      <Pill x={1374} y={598} w={204} h={42}>
        <Info size={36} weight="bold" />
        {TRACKER.notesTitle}
      </Pill>
      {TRACKER_NOTES.map((text, i) => (
        <div key={text}>
          <CheckCircle weight="fill" size={31} className="absolute text-[#1f8a12]" style={{ left: 1373, top: NOTE_ROWS[i].check - 15 }} />
          <Lines text={text} x={1413} y={NOTE_ROWS[i].text} w={245} size={13.4} leading={19} className="font-semibold text-[#10192f]" />
        </div>
      ))}
    </>
  )
}
