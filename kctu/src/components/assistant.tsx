/** AI virtual assistant panels. Positions are in the pixel space of slide-25-reference.jpg. */
import { ASSETS } from "@/content/registry"
import {
  ASSISTANT,
  ASSISTANT_CAPABILITIES,
  ASSISTANT_CHAT,
  ASSISTANT_POINTS,
  ASSISTANT_RFP,
  ASSISTANT_SCHEMES,
  ASSISTANT_SOURCES,
  ASSISTANT_STEPS,
} from "@/content/facts"
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { ArrowSquareOut, ChatCircleDots, CheckCircle, GearSix, Info, Star, Target } from "@/lib/icons"

const BLUE = { fill: "#eef6fe", ring: "#c2dcf6", badge: "#0a4296" }
const PURPLE = { fill: "#f6effd", ring: "#ddc6f3", badge: "#4f1d9e" }
const STRONG = "font-extrabold text-[#0b1f55]"
const BODY = "font-semibold text-[#10192f]"

const CARDS = [
  { x: 8, w: 283, cx: 61, cy: 209, titleX: 182, titleY: 185, checkX: 54, textX: 78, tone: BLUE },
  { x: 304, w: 227, cx: 343, cy: 212, titleX: 446, titleY: 186, checkX: 0, textX: 0, tone: PURPLE },
  { x: 546, w: 249, cx: 591, cy: 210, titleX: 707, titleY: 194, checkX: 581, textX: 605, tone: BLUE },
  { x: 810, w: 280, cx: 848, cy: 212, titleX: 975, titleY: 184, checkX: 0, textX: 0, tone: { fill: "#fff6ea", ring: "#f7dcb4", badge: "#f47a12" } },
  { x: 1104, w: 286, cx: 1144, cy: 212, titleX: 1279, titleY: 185, checkX: 1237, textX: 1258, tone: PURPLE },
  { x: 1403, w: 259, cx: 1440, cy: 212, titleX: 1564, titleY: 182, checkX: 1438, textX: 1463, tone: { fill: "#eef9ea", ring: "#c4e5ba", badge: "#1c7c10" } },
]

const ARROWS = [280, 521, 779, 1085, 1383]

function Check({ x, y, size = 27 }: { x: number; y: number; size?: number }) {
  return <CheckCircle weight="fill" size={size} className="absolute text-[#1f8a12]" style={{ left: x - size / 2, top: y - size / 2 }} />
}

function Language() {
  return (
    <>
      {[
        { y: 266, h: 59, icon: ASSETS.botEnglish, label: ASSISTANT.english, textY: 283, on: true, radio: 294 },
        { y: 336, h: 61, icon: ASSETS.botKannada, label: ASSISTANT.kannada, textY: 339, on: false, radio: 361 },
      ].map((option) => (
        <div key={option.label}>
          <div className="rounded-[10px] border-[1.5px] border-[#bfa6e8] bg-white" style={at(322, option.y, 199, option.h)} />
          <Art src={option.icon} x={330} y={option.y + 6} w={52} h={46} />
          <Lines text={option.label} x={391} y={option.textY} w={90} size={16.5} leading={22} className={STRONG} />
          <span className="rounded-full border-[2.5px]" style={{ ...at(487, option.radio - 12, 24, 24), borderColor: option.on ? "#1f8a12" : "#7d97c4" }} />
          {option.on && <span className="rounded-full bg-[#1f8a12]" style={at(492.5, option.radio - 6.5, 13, 13)} />}
        </div>
      ))}
      <Art src={ASSETS.botGlobe} x={320} y={422} w={52} h={50} />
      <Lines text={ASSISTANT.choose} x={376} y={421} w={150} size={14.8} leading={22} className={`text-center ${BODY}`} />
    </>
  )
}

const SOURCE_ICONS = { scheme: ASSETS.botPartScheme, faq: ASSETS.botPartFaq, link: ASSETS.botPartLink, media: ASSETS.botPartMedia } as const

function Sources() {
  return (
    <>
      <Art src={ASSETS.botChip} x={874} y={244} w={150} h={102} />
      {ASSISTANT_SOURCES.map((source, i) => {
        const y = [348, 383, 418, 452][i]
        return (
          <div key={source.id}>
            <div className="rounded-[8px] border-[1.5px] border-[#b9cdec] bg-white" style={at(818, y, 265, 31)} />
            <Art src={SOURCE_ICONS[source.id]} x={source.id === "media" ? 822 : 828} y={y + 2} w={source.id === "media" ? 58 : 40} h={28} />
            <Lines text={source.label} x={872} y={y + 5} w={208} size={13} leading={21} className={`text-center ${BODY}`} />
          </div>
        )
      })}
    </>
  )
}

function Extras({ id }: { id: (typeof ASSISTANT_STEPS)[number]["id"] }) {
  switch (id) {
    case "open":
      return (
        <>
          <Art src={ASSETS.botPortal} x={14} y={258} w={194} h={126} />
          <Art src={ASSETS.botWhatsapp} x={208} y={291} w={74} h={67} />
          <Lines text={ASSISTANT.access} x={8} y={388} w={283} size={15.8} leading={22} className={`text-center ${BODY}`} />
        </>
      )
    case "language":
      return <Language />
    case "ask":
      return (
        <>
          <Art src={ASSETS.botAsk} x={574} y={244} w={212} h={90} />
          <Lines text={ASSISTANT.askLead} x={571} y={336} w={150} size={16} leading={22} className={BODY} />
        </>
      )
    case "respond":
      return <Sources />
    case "guide":
      return <Art src={ASSETS.botClipboard} x={1116} y={250} w={98} h={126} />
    case "continue":
      return <Art src={ASSETS.botConversation} x={1454} y={248} w={182} h={112} />
  }
}

/** Steps `from`..`to` (zero-based, inclusive) with the arrows leading into them. */
export function AssistantSteps({ from, to }: { from: number; to: number }) {
  return (
    <>
      {ASSISTANT_STEPS.slice(from, to + 1).map((step, i) => {
        const index = from + i
        const card = CARDS[index]
        const points = step.id === "language" || step.id === "respond" ? [] : ASSISTANT_POINTS[step.id]
        return (
          <div key={step.id}>
            <div className="rounded-[18px]" style={{ ...at(card.x, 179, card.w, 314), background: card.tone.fill, boxShadow: `inset 0 0 0 1.5px ${card.tone.ring}` }} />
            <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(card.cx - 27, card.cy - 27, 54, 54), background: card.tone.badge, fontSize: 31 }}>
              {index + 1}
            </span>
            <Lines text={step.title} x={card.titleX - 130} y={card.titleY} w={260} size={step.id === "guide" ? 18.6 : 20} leading={26} className={`text-center ${STRONG}`} />
            <Extras id={step.id} />
            {points.map(([checkY, textY, text]) => (
              <div key={text}>
                <Check x={card.checkX} y={checkY} size={step.id === "ask" ? 23 : 27} />
                <Lines text={text} x={card.textX} y={textY} w={190} size={14.8} leading={20} className={BODY} />
              </div>
            ))}
            {index > 0 && (
              <svg className="absolute" style={at(ARROWS[index - 1], 325, 33, 34)} viewBox="0 0 33 34" fill="#1266d6">
                <path d="M0 9h16V0l17 17-17 17v-9H0z" />
              </svg>
            )}
          </div>
        )
      })}
    </>
  )
}

const BUBBLES = {
  ask: { y: 576, h: 60, textY: 585 },
  clarify: { y: 650, h: 78, textY: 657 },
  details: { y: 743, h: 40, textY: 752 },
  answer: { y: 797, h: 75, textY: 803 },
} as const

export function AssistantChatPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(5, 540, 540, 350)} />
      <Pill x={14} y={522} w={371} h={36}>
        <ChatCircleDots size={32} weight="fill" />
        <span style={{ fontSize: 18.5 }}>{ASSISTANT.chatTitle}</span>
      </Pill>
      <Pill x={394} y={524} w={145} h={30} className="bg-[linear-gradient(180deg,#2f8a1c,#135c0c)]">
        <span style={{ fontSize: 15.5 }}>{ASSISTANT.chatLanguages}</span>
      </Pill>
      {ASSISTANT_CHAT.map((message) => {
        const spot = BUBBLES[message.id]
        const bot = message.from === "bot"
        const [first, ...rest] = message.text.split("\n")
        return (
          <div key={message.id}>
            <div className="rounded-[10px] border-[1.5px]" style={{ ...at(96, spot.y, 438, spot.h), background: bot ? "#e4f0fd" : "#f2effc", borderColor: bot ? "#bcd7f5" : "#d8d0f0" }} />
            {bot ? <Art src={ASSETS.botAssistant} x={26} y={spot.y + (spot.h - 52) / 2} w={64} h={52} /> : <Art src={ASSETS.botStore} x={32} y={spot.y + (spot.h - 44) / 2} w={50} h={44} />}
            <div className={`absolute whitespace-nowrap ${BODY}`} style={{ left: 111, top: spot.textY, fontSize: 14, lineHeight: "21px" }}>
              <p>
                <span className={STRONG}>{message.name}</span> {first}
              </p>
              {rest.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        )
      })}
      <div className="rounded-full bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(18, 899, 482, 33)} />
      <Info size={32} weight="bold" className="absolute text-[#0b4a9e]" style={{ left: 21, top: 900 }} />
      <Lines text={ASSISTANT.footnote} x={62} y={905} w={430} size={13.6} leading={22} className={`italic ${BODY}`} />
    </>
  )
}

const SCHEME_SPOTS = {
  pmegp: { src: ASSETS.botPmegp, y: 578, h: 90, fill: "#f5effd", iy: 591, ny: 636, ys: [588, 610, 632] },
  msecdp: { src: ASSETS.botMsecdp, y: 682, h: 90, fill: "#fff6ea", iy: 691, ny: 743, ys: [690, 714, 739] },
  cgtmse: { src: ASSETS.botCgtmse, y: 788, h: 94, fill: "#eef9ea", iy: 798, ny: 846, ys: [798, 822, 846] },
} as const

export function AssistantResponsePanel() {
  return (
    <>
      <div className="rounded-[16px] bg-white ring-[1.5px] ring-[#c4dbf5]" style={at(557, 540, 383, 355)} />
      <Pill x={558} y={523} w={377} h={33}>
        <Star size={26} weight="fill" />
        <span style={{ fontSize: 15 }}>{ASSISTANT.responseTitle}</span>
      </Pill>
      {ASSISTANT_SCHEMES.map((scheme) => {
        const spot = SCHEME_SPOTS[scheme.id]
        return (
          <div key={scheme.id}>
            <div className="rounded-[10px]" style={{ ...at(564, spot.y, 369, spot.h), background: spot.fill }} />
            <Art src={spot.src} x={598} y={spot.iy} w={48} h={46} />
            <Lines text={scheme.name} x={572} y={spot.ny} w={100} size={17} leading={22} className={`text-center ${STRONG}`} />
            {spot.ys.map((y, i) => (
              <div key={y}>
                <span className="bg-[#5a1f9e]" style={at(693, y + 6, 8, 8)} />
                <div className={`absolute whitespace-nowrap ${BODY}`} style={{ left: 708, top: y, fontSize: 12.3, lineHeight: "20px" }}>
                  {i < 2 ? (
                    scheme.points[i]
                  ) : (
                    <span className="flex items-center gap-1">
                      {scheme.lead} <span className="font-extrabold text-[#0f55b8] underline">{scheme.link}</span>
                      <ArrowSquareOut size={17} weight="bold" className="text-[#0f55b8]" />
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      })}
    </>
  )
}

const CAPABILITY_SPOTS = {
  always: { src: ASSETS.botCapAlways, y: 572, textY: 559 },
  chat: { src: ASSETS.botCapChat, y: 609, textY: 588 },
  language: { src: ASSETS.botCapLanguage, y: 646, textY: 626 },
  context: { src: ASSETS.botCapContext, y: 680, textY: 667 },
  guidance: { src: ASSETS.botCapGuidance, y: 712, textY: 690 },
  steps: { src: ASSETS.botCapSteps, y: 746, textY: 728 },
  media: { src: ASSETS.botCapMedia, y: 782, textY: 765 },
  feedback: { src: ASSETS.botCapFeedback, y: 825, textY: 804 },
  secure: { src: ASSETS.botCapSecure, y: 864, textY: 846 },
} as const

export function AssistantCapabilitiesPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(955, 532, 335, 361)} />
      <Pill x={958} y={515} w={246} h={33}>
        <GearSix size={28} weight="fill" />
        <span style={{ fontSize: 18.5 }}>{ASSISTANT.capabilitiesTitle}</span>
      </Pill>
      {ASSISTANT_CAPABILITIES.map((item) => {
        const spot = CAPABILITY_SPOTS[item.id]
        return (
          <div key={item.id}>
            <Check x={979} y={spot.y} />
            <Art src={spot.src} x={1002} y={spot.y - 17} w={52} h={34} />
            <Lines text={item.text} x={1071} y={spot.textY} w={215} size={12.4} leading={18} className={BODY} />
          </div>
        )
      })}
    </>
  )
}

export function AssistantRfpPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#fff8ee] ring-[1.5px] ring-[#f7dcb4]" style={at(1297, 534, 366, 254)} />
      <Pill x={1300} y={516} w={358} h={34} className="bg-[linear-gradient(180deg,#f2641c,#cf3f06)]">
        <Info size={30} weight="bold" />
        <span style={{ fontSize: 19 }}>{ASSISTANT.rfpTitle}</span>
      </Pill>
      {ASSISTANT_RFP.map((text, i) => (
        <div key={text}>
          <Check x={1328} y={[579, 653, 697, 745][i]} size={29} />
          <Lines text={text} x={1357} y={[560, 640, 683, 734][i]} w={300} size={14} leading={18.4} className={BODY} />
        </div>
      ))}
      <div className="rounded-[16px] bg-[#f5effd] ring-[1.5px] ring-[#ddc6f3]" style={at(1298, 824, 364, 74)} />
      <Pill x={1304} y={807} w={204} h={35} className="bg-[linear-gradient(180deg,#5b24a8,#3c1079)]">
        <Target size={30} weight="bold" />
        <span style={{ fontSize: 19 }}>{ASSISTANT.outcomeTitle}</span>
      </Pill>
      <Lines text={ASSISTANT.outcome} x={1298} y={850} w={364} size={15.2} leading={22} className={`text-center ${STRONG}`} />
    </>
  )
}
