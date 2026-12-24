/** Feedback & grievance panels. Positions are in the pixel space of slide-23-reference.jpg. */
import type { ReactNode } from "react"
import { ASSETS } from "@/content/registry"
import { GRIEVANCE, GRIEVANCE_BENEFITS, GRIEVANCE_COLLECT, GRIEVANCE_REVIEW, GRIEVANCE_SCOPE, GRIEVANCE_STEPS } from "@/content/facts"
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { ChartBar, ChatCircleDots, CheckCircle, Info, Megaphone, ThumbsUp } from "@/lib/icons"

const PURPLE = "linear-gradient(180deg,#5b22a0,#37106f)"
const ORANGE = "linear-gradient(180deg,#e85a0c,#b83c02)"

function Check({ x, y, size = 29 }: { x: number; y: number; size?: number }) {
  return <CheckCircle weight="fill" size={size} className="absolute text-[#1f8a12]" style={{ left: x - size / 2, top: y - size / 2 }} />
}

function Chevron({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <svg className="absolute" style={at(x, y, 16, 22)} viewBox="0 0 16 22" fill="none" stroke={color} strokeWidth="4">
      <path d="M3 3l9 8-9 8" />
    </svg>
  )
}

/** Step 1: the portal, the two choices and the connectors into each flow. */
export function GrievanceEntry() {
  return (
    <>
      <div className="rounded-[18px] bg-[#eef6fe] ring-[1.5px] ring-[#c2dcf6]" style={at(10, 198, 276, 502)} />
      <span className="flex items-center justify-center rounded-full bg-[#0a4296] font-extrabold text-white" style={{ ...at(38, 204, 56, 56), fontSize: 32 }}>
        1
      </span>
      <Lines text={GRIEVANCE.visit} x={83} y={209} w={200} size={20.5} leading={27} className="text-center font-extrabold text-[#0b1f55]" />
      <Art src={ASSETS.grievPortal} x={24} y={286} w={254} h={146} />

      <div className="rounded-[14px] border-[1.5px] border-[#b99be6] bg-[#ece1fb]" style={at(24, 443, 250, 64)} />
      <Art src={ASSETS.grievChat} x={38} y={452} w={56} h={46} />
      <Lines text={GRIEVANCE.feedback} x={105} y={463} w={120} size={19} leading={25} className="font-extrabold text-[#2b1060]" />
      <Chevron x={242} y={464} color="#4f1d9e" />

      <div className="rounded-[14px] border-[1.5px] border-[#f2b985] bg-[#fdebd9]" style={at(24, 519, 250, 85)} />
      <Art src={ASSETS.grievHorn} x={36} y={530} w={62} h={54} />
      <Lines text={GRIEVANCE.grievance} x={83} y={524} w={160} size={18} leading={25} className="text-center font-extrabold text-[#0b1f55]" />
      <Chevron x={242} y={550} color="#d9560a" />
      <Art src={ASSETS.grievCursor} x={218} y={580} w={36} h={46} />
      <Lines text={GRIEVANCE.choose} x={24} y={623} w={250} size={16.5} leading={22.5} className="text-center font-semibold text-[#10192f]" />
    </>
  )
}

function Connector({ d, head, color }: { d: string; head: string; color: string }) {
  return (
    <svg className="absolute" style={at(270, 300, 80, 330)} viewBox="270 300 80 330" fill="none">
      <path d={d} stroke={color} strokeWidth="9" strokeLinejoin="round" />
      <path d={head} fill={color} />
    </svg>
  )
}

const CARDS = {
  "2a": { x: 348, y: 228, w: 432, h: 192, badge: [416, 250], titleX: 466, titleY: 230, checkX: 571, textX: 597 },
  "3a": { x: 793, y: 228, w: 379, h: 192, badge: [846, 250], titleX: 893, titleY: 231, checkX: 0, textX: 0 },
  "4a": { x: 1193, y: 228, w: 464, h: 192, badge: [1261, 250], titleX: 1308, titleY: 230, checkX: 1447, textX: 1472 },
  "2b": { x: 348, y: 493, w: 464, h: 205, badge: [416, 516], titleX: 465, titleY: 501, checkX: 612, textX: 636 },
  "3b": { x: 823, y: 493, w: 412, h: 205, badge: [882, 516], titleX: 912, titleY: 494, checkX: 1056, textX: 1081 },
  "4b": { x: 1247, y: 493, w: 410, h: 205, badge: [1308, 514], titleX: 1356, titleY: 489, checkX: 1441, textX: 1465 },
} as const

const ART = {
  "2a": { src: ASSETS.grievSubmit, x: 378, y: 282, w: 174, h: 130 },
  "3a": { src: ASSETS.grievCollect, x: 836, y: 290, w: 152, h: 120 },
  "4a": { src: ASSETS.grievAnalysis, x: 1208, y: 290, w: 226, h: 122 },
  "2b": { src: ASSETS.grievIpgrs, x: 368, y: 550, w: 228, h: 143 },
  "3b": { src: ASSETS.grievRegister, x: 852, y: 556, w: 180, h: 137 },
  "4b": { src: ASSETS.grievResolution, x: 1274, y: 552, w: 138, h: 134 },
} as const

function Step({ id }: { id: keyof typeof CARDS }) {
  const step = GRIEVANCE_STEPS.find((item) => item.id === id)!
  const card = CARDS[id]
  const feedback = id.endsWith("a")
  const badge = id === "2a" || id === "3a" || id === "4a" ? { "2a": "#4f1d9e", "3a": "#0a4296", "4a": "#1c7c10" }[id] : { "2b": "#f47a12", "3b": "#0a4296", "4b": "#1c7c10" }[id]
  const centred = step.title.includes("\n")
  return (
    <>
      <div className="rounded-[14px] bg-white ring-[1.5px]" style={{ ...at(card.x, card.y, card.w, card.h), ["--tw-ring-color" as string]: feedback ? "#d5c2f0" : "#f7d3ac" }} />
      <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(card.badge[0] - 30, card.badge[1] - 24, 60, 48), background: badge, fontSize: 25 }}>
        {step.code}
      </span>
      <Lines
        text={step.title}
        x={card.titleX}
        y={card.titleY}
        w={centred ? 260 : 300}
        size={centred ? 19 : 21}
        leading={25}
        className={centred ? "text-center font-extrabold text-[#0b1f55]" : "pt-[2px] font-extrabold text-[#0b1f55]"}
      />
      <Art {...ART[id]} />
      {step.points.map(([checkY, textY, text]) => (
        <div key={text}>
          <Check x={card.checkX} y={checkY} />
          <Lines text={text} x={card.textX} y={textY} w={200} size={feedback ? 15.3 : id === "2b" ? 13.4 : 14.2} leading={20.5} className="font-semibold text-[#10192f]" />
        </div>
      ))}
      {id === "3a" && <Lines text={GRIEVANCE_COLLECT} x={975} y={281} w={192} size={16.5} leading={23} className="text-center font-extrabold text-[#10192f]" />}
    </>
  )
}

function BlueArrow({ x, y }: { x: number; y: number }) {
  return (
    <svg className="absolute" style={at(x, y, 34, 34)} viewBox="0 0 34 34" fill="#1266d6">
      <path d="M0 9h17V0l17 17-17 17v-9H0z" />
    </svg>
  )
}

function Band({ x, y, w, h, fill, children }: { x: number; y: number; w: number; h: number; fill: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-full pl-6 font-extrabold whitespace-nowrap text-white" style={{ ...at(x, y, w, h), background: fill, fontSize: 21 }}>
      {children}
    </div>
  )
}

export function GrievanceFeedbackFlow() {
  return (
    <>
      <div className="rounded-[18px] bg-[#f8f4fe] ring-[1.5px] ring-[#c9aef0]" style={at(328, 189, 1334, 247)} />
      <Connector d="M276 481H305V325H332" head="M327 309l19 16-19 16z" color="#4f1d9e" />
      <Band x={355} y={170} w={635} h={41} fill={PURPLE}>
        <ChatCircleDots size={36} weight="fill" />
        <span>
          {GRIEVANCE.feedbackBand} <span className="font-bold">{GRIEVANCE.feedbackBandText}</span>
        </span>
      </Band>
      <Step id="2a" />
      <Step id="3a" />
      <Step id="4a" />
      <BlueArrow x={771} y={308} />
      <BlueArrow x={1171} y={308} />
    </>
  )
}

export function GrievanceRedressalFlow() {
  return (
    <>
      <div className="rounded-[18px] bg-[#fff6ec] ring-[1.5px] ring-[#f6bd85]" style={at(328, 464, 1334, 248)} />
      <Connector d="M276 553H305V611H334" head="M329 595l19 16-19 16z" color="#f0660c" />
      <Band x={358} y={442} w={850} h={41} fill={ORANGE}>
        <Megaphone size={36} weight="fill" />
        <span>
          {GRIEVANCE.redressalBand} <span className="font-bold">{GRIEVANCE.redressalBandText}</span>{" "}
          <span className="text-[#ffe14a]">{GRIEVANCE.redressalSystem}</span>
        </span>
      </Band>
      <Step id="2b" />
      <Step id="3b" />
      <Step id="4b" />
      <BlueArrow x={802} y={597} />
      <BlueArrow x={1221} y={597} />
    </>
  )
}

const REVIEW_SPOTS = {
  feedback: { src: ASSETS.grievReviewFeedback, ix: 66, cx: 101, ty: 846 },
  report: { src: ASSETS.grievReviewReport, ix: 212, cx: 247, ty: 836 },
  insights: { src: ASSETS.grievReviewInsights, ix: 362, cx: 393, ty: 836 },
  trends: { src: ASSETS.grievReviewTrends, ix: 502, cx: 533, ty: 832 },
} as const

export function GrievanceReviewPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(8, 752, 597, 170)} />
      <Pill x={24} y={731} w={486} h={40}>
        <ChartBar size={34} weight="fill" />
        <span style={{ fontSize: 21 }}>{GRIEVANCE.reviewTitle}</span>
      </Pill>
      {[175, 320, 464].map((x) => (
        <span key={x} className="bg-[#c9d8ee]" style={at(x, 785, 1.5, 122)} />
      ))}
      {GRIEVANCE_REVIEW.map((item) => {
        const spot = REVIEW_SPOTS[item.id]
        return (
          <div key={item.id}>
            <Art src={spot.src} x={spot.ix} y={780} w={62} h={52} />
            <Lines text={item.text} x={spot.cx - 70} y={spot.ty} w={140} size={14.6} leading={19.5} className="text-center font-extrabold text-[#10192f]" />
          </div>
        )
      })}
    </>
  )
}

export function GrievanceScopePanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#fff8ee] ring-[1.5px] ring-[#f7dcb4]" style={at(620, 752, 510, 170)} />
      <Pill x={627} y={729} w={335} h={43} className="bg-[linear-gradient(180deg,#fb8a1f,#e66204)]">
        <Info size={36} weight="bold" />
        <span style={{ fontSize: 21 }}>{GRIEVANCE.scopeTitle}</span>
      </Pill>
      {GRIEVANCE_SCOPE.map((text, i) => (
        <div key={text}>
          <Check x={660} y={[805, 885][i]} size={32} />
          <Lines text={text} x={687} y={[779, 856][i]} w={440} size={13.8} leading={20.5} className="font-semibold text-[#10192f]" />
        </div>
      ))}
    </>
  )
}

const BENEFIT_SPOTS = {
  access: { src: ASSETS.grievBenefitAccess, ix: 1202, cx: 1232, ty: 832 },
  system: { src: ASSETS.grievBenefitSystem, ix: 1362, cx: 1391, ty: 829 },
  improve: { src: ASSETS.grievBenefitImprove, ix: 1538, cx: 1570, ty: 824 },
} as const

export function GrievanceBenefitsPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f1faee] ring-[1.5px] ring-[#c4e5ba]" style={at(1147, 754, 515, 168)} />
      <Pill x={1161} y={731} w={253} h={43} className="bg-[linear-gradient(180deg,#2f8a1c,#135c0c)]">
        <ThumbsUp size={36} weight="fill" />
        {GRIEVANCE.benefitsTitle}
      </Pill>
      {[1313, 1475].map((x) => (
        <span key={x} className="bg-[#c4ddbd]" style={at(x, 785, 1.5, 125)} />
      ))}
      {GRIEVANCE_BENEFITS.map((item) => {
        const spot = BENEFIT_SPOTS[item.id]
        return (
          <div key={item.id}>
            <Art src={spot.src} x={spot.ix} y={780} w={60} h={48} />
            <Lines text={item.text} x={spot.cx - 90} y={spot.ty} w={180} size={14.6} leading={21} className="text-center font-extrabold text-[#10192f]" />
          </div>
        )
      })}
    </>
  )
}
