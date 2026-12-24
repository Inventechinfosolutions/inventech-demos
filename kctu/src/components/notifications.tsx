/** Notifications & collateral panels. Positions are in the pixel space of slide-27-reference.jpg. */
import { ASSETS } from "@/content/registry"
import {
  NOTIFY,
  NOTIFY_CAPABILITIES_LEFT,
  NOTIFY_CAPABILITIES_RIGHT,
  NOTIFY_CHANNELS,
  NOTIFY_COLLATERAL,
  NOTIFY_ENGINE,
  NOTIFY_EVENTS,
  NOTIFY_RFP,
  NOTIFY_STEPS,
} from "@/content/facts"
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { Bell, CheckCircle, GearSix, Info, Megaphone } from "@/lib/icons"

const BLUE = { fill: "#eef6fe", ring: "#c2dcf6", badge: "#0a4296" }
const PURPLE = { fill: "#f6effd", ring: "#ddc6f3", badge: "#4f1d9e" }
const STRONG = "font-extrabold text-[#0b1f55]"
const BODY = "font-semibold text-[#10192f]"

const CHANNEL_ICONS = { sms: ASSETS.notifySms, whatsapp: ASSETS.notifyWhatsapp, email: ASSETS.notifyEmail } as const

const CARDS = [
  { x: 8, w: 282, cx: 47, cy: 206, titleX: 178, checkX: 38, textX: 63, tone: BLUE, art: { src: ASSETS.notifyEvent, x: 98, y: 240, w: 120, h: 90 } },
  { x: 303, w: 238, cx: 347, cy: 208, titleX: 453, checkX: 331, textX: 354, tone: PURPLE, art: { src: ASSETS.notifyPortal, x: 354, y: 240, w: 168, h: 114 } },
  { x: 552, w: 269, cx: 585, cy: 206, titleX: 718, checkX: 581, textX: 604, tone: BLUE, art: null },
  { x: 835, w: 245, cx: 866, cy: 206, titleX: 990, checkX: 860, textX: 887, tone: { fill: "#fff6ea", ring: "#f7dcb4", badge: "#f47a12" }, art: { src: ASSETS.notifyReceive, x: 860, y: 240, w: 206, h: 106 } },
  { x: 1091, w: 290, cx: 1129, cy: 206, titleX: 1263, checkX: 1120, textX: 1143, tone: PURPLE, art: { src: ASSETS.notifyFolder, x: 1182, y: 240, w: 112, h: 84 } },
  { x: 1390, w: 273, cx: 1420, cy: 207, titleX: 1551, checkX: 1412, textX: 1432, tone: { fill: "#eef9ea", ring: "#c4e5ba", badge: "#1c7c10" }, art: { src: ASSETS.notifyRecords, x: 1434, y: 238, w: 176, h: 108 } },
]

const ARROWS = [284, 533, 813, 1073, 1369]

function Check({ x, y, size = 24 }: { x: number; y: number; size?: number }) {
  return <CheckCircle weight="fill" size={size} className="absolute text-[#1f8a12]" style={{ left: x - size / 2, top: y - size / 2 }} />
}

function BlueArrow({ x, y, w = 30, h = 32 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <svg className="absolute" style={at(x, y, w, h)} viewBox="0 0 30 32" fill="#1266d6">
      <path d="M0 9h14V0l16 16-16 16v-9H0z" />
    </svg>
  )
}

/** Steps `from`..`to` (zero-based, inclusive) with the arrows leading into them. */
export function NotifySteps({ from, to }: { from: number; to: number }) {
  return (
    <>
      {NOTIFY_STEPS.slice(from, to + 1).map((step, i) => {
        const index = from + i
        const card = CARDS[index]
        const single = step.points.length === 1
        return (
          <div key={step.id}>
            <div className="rounded-[18px]" style={{ ...at(card.x, 176, card.w, 282), background: card.tone.fill, boxShadow: `inset 0 0 0 1.5px ${card.tone.ring}` }} />
            <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(card.cx - 26, card.cy - 26, 52, 52), background: card.tone.badge, fontSize: 30 }}>
              {index + 1}
            </span>
            <Lines text={step.title} x={card.titleX - 130} y={179} w={260} size={step.id === "channel" || step.id === "receive" ? 15.2 : step.id === "manage" ? 16.6 : 17.4} leading={25} className={`text-center ${STRONG}`} />
            {card.art && <Art {...card.art} />}
            {step.id === "channel" &&
              NOTIFY_CHANNELS.map((channel, n) => {
                const x = [566, 654, 734][n]
                return (
                  <div key={channel.id}>
                    <Art src={CHANNEL_ICONS[channel.id]} x={x} y={253} w={76} h={66} />
                    <Lines text={channel.label} x={x - 12} y={324} w={100} size={15.5} leading={22} className={`text-center ${STRONG}`} />
                  </div>
                )
              })}
            {step.id === "manage" && <Lines text={NOTIFY.upload} x={1091} y={319} w={232} size={14.5} leading={21} className={`text-center ${STRONG}`} />}
            {step.points.map(([checkY, textY, text]) => (
              <div key={text}>
                <Check x={card.checkX} y={checkY} size={single ? 27 : 22} />
                <Lines text={text} x={card.textX} y={textY} w={230} size={step.id === "publish" ? 12.7 : step.id === "channel" ? 13.1 : step.id === "event" ? 13.3 : single ? 14.4 : 13.8} leading={single ? 19.6 : 19} className={BODY} />
              </div>
            ))}
            {index > 0 && <BlueArrow x={ARROWS[index - 1]} y={300} />}
          </div>
        )
      })}
    </>
  )
}

export function NotifyExamplePanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(5, 500, 420, 424)} />
      <Pill x={8} y={478} w={417} h={42}>
        <Megaphone size={36} weight="fill" />
        <span style={{ fontSize: 19.5 }}>{NOTIFY.exampleTitle}</span>
      </Pill>
      <div className="rounded-[12px] bg-white ring-[1.5px] ring-[#cfdcf2]" style={at(12, 542, 408, 98)} />
      <Art src={ASSETS.notifyAnnouncement} x={24} y={554} w={58} h={60} />
      <Lines text={NOTIFY.announcement} x={95} y={553} w={230} size={15.6} leading={23} className={STRONG} />
      <div className="flex items-center justify-center rounded-[8px] bg-[#1c7c10] font-extrabold text-white" style={{ ...at(328, 562, 85, 34), fontSize: 13.5 }}>
        {NOTIFY.published}
      </div>
      <Lines text={NOTIFY.illustrative} x={26} y={618} w={240} size={14} leading={20} className="font-semibold text-[#4a5a78] italic" />

      <div className="rounded-[12px] bg-[#e8f2fd] ring-[1.5px] ring-[#c4dbf5]" style={at(18, 650, 400, 140)} />
      <Art src={ASSETS.notifyMessage} x={30} y={684} w={62} h={68} />
      <Lines text={NOTIFY.messageTitle} x={105} y={659} w={310} size={15.4} leading={23} className={STRONG} />
      <Lines text={NOTIFY.messageFirst} x={105} y={691} w={310} size={13.4} leading={20} className={BODY} />
      <Lines text={NOTIFY.messageSecond} x={105} y={735} w={310} size={13.4} leading={20} className={BODY} />

      {NOTIFY_CHANNELS.map((channel, i) => {
        const x = [28, 162, 294][i]
        return (
          <div key={channel.id}>
            <div className="rounded-[10px] bg-white ring-[1.5px] ring-[#cfdcf2]" style={at(x, 806, [115, 123, 122][i], 106)} />
            <Art src={CHANNEL_ICONS[channel.id]} x={x + 24} y={815} w={68} h={62} />
            <Lines text={channel.label} x={x} y={879} w={[115, 123, 122][i]} size={16} leading={22} className={`text-center ${STRONG}`} />
          </div>
        )
      })}
    </>
  )
}

export function NotifyFlowPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(440, 500, 698, 245)} />
      <Pill x={567} y={482} w={440} h={38}>
        <Bell size={32} weight="fill" />
        <span style={{ fontSize: 17.5 }}>{NOTIFY.flowTitle}</span>
      </Pill>

      <div className="rounded-[10px] bg-white ring-[1.5px] ring-[#a9c8f0]" style={at(451, 536, 220, 180)} />
      <Art src={ASSETS.notifyEventsGear} x={460} y={544} w={52} h={52} />
      <Lines text={NOTIFY.eventsTitle} x={518} y={546} w={150} size={16.5} leading={23} className={STRONG} />
      <Lines text={NOTIFY.eventsText} x={518} y={570} w={150} size={13.6} leading={20} className={BODY} />
      {NOTIFY_EVENTS.map((text, i) => (
        <div key={text}>
          <Check x={475} y={615 + i * 26} size={21} />
          <Lines text={text} x={499} y={605 + i * 26} w={170} size={13.4} leading={20} className={BODY} />
        </div>
      ))}
      <BlueArrow x={677} y={616} w={28} h={30} />

      <div className="rounded-[10px] bg-[#eef5fe] ring-[1.5px] ring-[#0a4296]" style={at(710, 536, 232, 186)} />
      <div className="rounded-t-[6px] bg-[#06357f]" style={at(715, 540, 222, 56)} />
      <Megaphone size={46} weight="fill" className="absolute text-white" style={{ left: 737, top: 545 }} />
      <Lines text={NOTIFY.engine} x={798} y={543} w={134} size={15.6} leading={23} className="text-center font-extrabold text-white" />
      {NOTIFY_ENGINE.map((text, i) => (
        <div key={text}>
          <div className="rounded-[6px] border border-[#a9c8f0] bg-white" style={at(720, 599 + i * 30.6, 212, 28)} />
          <GearSix size={22} weight="fill" className="absolute text-[#0a4296]" style={{ left: 733, top: 602 + i * 30.6 }} />
          <Lines text={text} x={755} y={603 + i * 30.6} w={176} size={12.8} leading={20} className={`text-center ${BODY}`} />
        </div>
      ))}

      <svg className="absolute" style={at(940, 550, 52, 156)} viewBox="940 550 52 156" fill="none" stroke="#1266d6" strokeWidth="2.6">
        <path d="M943 630h44M970 563v129M970 563h17M970 692h17" />
        <path d="M980 557l11 6-11 6zM980 624l11 6-11 6zM980 686l11 6-11 6z" fill="#1266d6" stroke="none" />
      </svg>
      {NOTIFY_CHANNELS.map((channel, i) => {
        const y = [536, 600, 665][i]
        return (
          <div key={channel.id}>
            <div className="rounded-[8px] bg-white ring-[1.5px] ring-[#a9c8f0]" style={at(992, y, 130, 54)} />
            <Art src={CHANNEL_ICONS[channel.id]} x={1000} y={y + 6} w={44} h={42} />
            <Lines text={channel.label} x={1046} y={y + 16} w={74} size={channel.id === "whatsapp" ? 13.4 : 16} leading={22} className={`text-center ${STRONG}`} />
          </div>
        )
      })}
    </>
  )
}

const COLLATERAL_SPOTS = {
  orders: { src: ASSETS.notifyOrders, x: 452, w: 99, fill: "#eef6fe", textY: 845 },
  tenders: { src: ASSETS.notifyTenders, x: 557, w: 77, fill: "#fff6e8", textY: 849 },
  minutes: { src: ASSETS.notifyMinutes, x: 640, w: 97, fill: "#f4ecfd", textY: 843 },
  documents: { src: ASSETS.notifyDocuments, x: 744, w: 94, fill: "#eef6fe", textY: 843 },
  photos: { src: ASSETS.notifyPhotos, x: 844, w: 85, fill: "#eef9ea", textY: 847 },
  videos: { src: ASSETS.notifyVideos, x: 933, w: 96, fill: "#f4ecfd", textY: 843 },
  version: { src: ASSETS.notifyVersion, x: 1036, w: 87, fill: "#f4ecfd", textY: 843 },
} as const

export function NotifyCollateralPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8f4fe] ring-[1.5px] ring-[#d9c6f2]" style={at(448, 768, 690, 153)} />
      <Pill x={520} y={749} w={524} h={38} className="bg-[linear-gradient(180deg,#5b24a8,#3c1079)]">
        <Megaphone size={32} weight="fill" />
        <span style={{ fontSize: 17 }}>{NOTIFY.collateralTitle}</span>
      </Pill>
      {NOTIFY_COLLATERAL.map((item) => {
        const spot = COLLATERAL_SPOTS[item.id]
        const centre = spot.x + spot.w / 2
        return (
          <div key={item.id}>
            <div className="rounded-[8px] ring-[1.5px] ring-[#cfd6ee]" style={{ ...at(spot.x, 795, spot.w, 113), background: spot.fill }} />
            <Art src={spot.src} x={centre - 27} y={800} w={54} h={42} />
            <Lines text={item.title} x={centre - 60} y={spot.textY} w={120} size={12.4} leading={18} className={`text-center ${STRONG}`} />
            {item.note && <Lines text={item.note} x={centre - 60} y={881} w={120} size={10.6} leading={18} className={`text-center ${STRONG}`} />}
          </div>
        )
      })}
    </>
  )
}

export function NotifyCapabilitiesPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f4fbf2] ring-[1.5px] ring-[#c4e5ba]" style={at(1145, 498, 517, 219)} />
      <Pill x={1149} y={478} w={251} h={37} className="bg-[linear-gradient(180deg,#2f8a1c,#135c0c)]">
        <GearSix size={32} weight="fill" />
        <span style={{ fontSize: 19.5 }}>{NOTIFY.capabilitiesTitle}</span>
      </Pill>
      <span className="bg-[#c4ddbd]" style={at(1420, 518, 1.5, 190)} />
      {NOTIFY_CAPABILITIES_LEFT.map(([y, text]) => (
        <div key={text}>
          <Check x={1168} y={y} size={20} />
          <Lines text={text} x={1194} y={y - 10} w={222} size={12.4} leading={17} className={BODY} />
        </div>
      ))}
      {NOTIFY_CAPABILITIES_RIGHT.map(([y, text]) => (
        <div key={text}>
          <Check x={1444} y={y} size={20} />
          <Lines text={text} x={1468} y={y - 9} w={190} size={11.7} leading={17} className={BODY} />
        </div>
      ))}
    </>
  )
}

export function NotifyRfpPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#fff8ee] ring-[1.5px] ring-[#f7dcb4]" style={at(1145, 746, 517, 173)} />
      <Pill x={1149} y={729} w={358} h={36} className="bg-[linear-gradient(180deg,#f2641c,#cf3f06)]">
        <Info size={32} weight="bold" />
        <span style={{ fontSize: 18.5 }}>{NOTIFY.rfpTitle}</span>
      </Pill>
      {NOTIFY_RFP.map((text, i) => {
        const y = [783, 809, 836, 863, 890][i]
        return (
          <div key={text}>
            <Check x={1170} y={y} size={21} />
            <Lines text={text} x={1194} y={y - 10} w={465} size={12.6} leading={20} className={BODY} />
          </div>
        )
      })}
    </>
  )
}
