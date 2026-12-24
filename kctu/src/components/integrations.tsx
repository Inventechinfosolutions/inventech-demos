/** Government integration panels. Positions are in the pixel space of slide-26-reference.jpg. */
import { ASSETS } from "@/content/registry"
import {
  INTEGRATION,
  INTEGRATION_LIST,
  INTEGRATION_OUTCOMES,
  INTEGRATION_PORTAL_POINTS,
  INTEGRATION_RFP,
  INTEGRATION_STEPS,
  INTEGRATION_TARGETS,
  INTEGRATION_UDYAM_POINTS,
} from "@/content/facts"
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { CheckCircle, GearSix, Info, Link, Target } from "@/lib/icons"

const BLUE = { fill: "#eef6fe", ring: "#c2dcf6", badge: "#0a4296" }
const PURPLE = { fill: "#f6effd", ring: "#ddc6f3", badge: "#4f1d9e" }
const STRONG = "font-extrabold text-[#0b1f55]"
const BODY = "font-semibold text-[#10192f]"

const CARDS = [
  { x: 8, w: 286, cx: 58, cy: 209, titleX: 188, checkX: 40, textX: 68, tone: BLUE, art: { src: ASSETS.integAccess, x: 50, y: 244, w: 214, h: 114 } },
  { x: 307, w: 248, cx: 345, cy: 211, titleX: 461, checkX: 336, textX: 359, tone: PURPLE, art: { src: ASSETS.integUdyam, x: 356, y: 244, w: 152, h: 108 } },
  { x: 563, w: 275, cx: 601, cy: 209, titleX: 733, checkX: 596, textX: 621, tone: BLUE, art: { src: ASSETS.integDatabase, x: 634, y: 246, w: 130, h: 84 } },
  { x: 848, w: 264, cx: 881, cy: 209, titleX: 1008, checkX: 882, textX: 907, tone: { fill: "#fff6ea", ring: "#f7dcb4", badge: "#f47a12" }, art: { src: ASSETS.integPortal, x: 886, y: 244, w: 158, h: 112 } },
  { x: 1124, w: 280, cx: 1162, cy: 210, titleX: 1292, checkX: 1155, textX: 1182, tone: PURPLE, art: { src: ASSETS.integPlatforms, x: 1178, y: 243, w: 180, h: 110 } },
  { x: 1407, w: 255, cx: 1444, cy: 209, titleX: 1567, checkX: 1435, textX: 1457, tone: { fill: "#eef9ea", ring: "#c4e5ba", badge: "#1c7c10" }, art: { src: ASSETS.integUnified, x: 1458, y: 246, w: 176, h: 110 } },
]

const ARROWS = [285, 543, 824, 1103, 1385]

function Check({ x, y, size = 27 }: { x: number; y: number; size?: number }) {
  return <CheckCircle weight="fill" size={size} className="absolute text-[#1f8a12]" style={{ left: x - size / 2, top: y - size / 2 }} />
}

/** Horizontal two-headed arrow; `vertical` turns it upright around its centre. */
function TwoWay({ x, y, w, vertical }: { x: number; y: number; w: number; vertical?: boolean }) {
  return (
    <svg className="absolute" style={{ ...at(x, y - 10, w, 20), transform: vertical ? "rotate(90deg)" : undefined }} viewBox={`0 0 ${w} 20`} fill="#1266d6">
      <path d={`M0 10L14 0v7H${w - 14}V0l14 10-14 10v-7H14v7z`} />
    </svg>
  )
}

/** Steps `from`..`to` (zero-based, inclusive) with the arrows leading into them. */
export function IntegrationSteps({ from, to }: { from: number; to: number }) {
  return (
    <>
      {INTEGRATION_STEPS.slice(from, to + 1).map((step, i) => {
        const index = from + i
        const card = CARDS[index]
        return (
          <div key={step.id}>
            <div className="rounded-[18px]" style={{ ...at(card.x, 179, card.w, 309), background: card.tone.fill, boxShadow: `inset 0 0 0 1.5px ${card.tone.ring}` }} />
            <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(card.cx - 26, card.cy - 26, 52, 52), background: card.tone.badge, fontSize: 30 }}>
              {index + 1}
            </span>
            <Lines text={step.title} x={card.titleX - 130} y={182} w={260} size={index === 0 ? 16.2 : 17.4} leading={26} className={`text-center ${STRONG}`} />
            <Art {...card.art} />
            {step.id === "connect" && <TwoWay x={1046} y={294} w={52} />}
            {step.points.map(([checkY, textY, text]) => (
              <div key={text}>
                <Check x={card.checkX} y={checkY} />
                <Lines text={text} x={card.textX} y={textY} w={210} size={step.id === "unified" ? 13.4 : 14.4} leading={20} className={BODY} />
              </div>
            ))}
            {index > 0 && (
              <svg className="absolute" style={at(ARROWS[index - 1], 304, 31, 32)} viewBox="0 0 31 32" fill="#1266d6">
                <path d="M0 9h15V0l16 16-16 16v-9H0z" />
              </svg>
            )}
          </div>
        )
      })}
    </>
  )
}

const LIST_SPOTS = {
  udyam: { src: ASSETS.integListUdyam, x: 32, y: 564, w: 100, h: 62, ty: 569 },
  portal: { src: ASSETS.integListPortal, x: 46, y: 636, w: 74, h: 56, ty: 635 },
  central: { src: ASSETS.integListCentral, x: 52, y: 700, w: 62, h: 66, ty: 702 },
  karnataka: { src: ASSETS.integListKarnataka, x: 42, y: 770, w: 80, h: 58, ty: 770 },
  micro: { src: ASSETS.integListMicro, x: 50, y: 840, w: 66, h: 60, ty: 840 },
} as const

export function IntegrationListPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(10, 530, 433, 394)} />
      <Pill x={14} y={513} w={426} h={39}>
        <Link size={32} weight="bold" />
        <span style={{ fontSize: 19.5 }}>{INTEGRATION.listTitle}</span>
      </Pill>
      {[630, 698, 767, 836].map((y) => (
        <span key={y} className="bg-[#c9d8ee]" style={at(24, y, 405, 1.5)} />
      ))}
      {INTEGRATION_LIST.map((item) => {
        const spot = LIST_SPOTS[item.id]
        return (
          <div key={item.id}>
            <Art src={spot.src} x={spot.x} y={spot.y} w={spot.w} h={spot.h} />
            <Lines text={item.title} x={158} y={spot.ty} w={280} size={14} leading={19} className={STRONG} />
            <Lines text={item.text} x={158} y={spot.ty + 18} w={280} size={14} leading={19} className={BODY} />
          </div>
        )
      })}
    </>
  )
}

const TARGET_SPOTS = {
  central: { src: ASSETS.integLinkCentral, x: 472, w: 173, fill: "#e8f2fd", ring: "#9cc4ee", ix: 536, titleY: 851, textY: 891 },
  karnataka: { src: ASSETS.integLinkKarnataka, x: 653, w: 162, fill: "#fff6e2", ring: "#f0d08a", ix: 708, titleY: 843, textY: 896 },
  micro: { src: ASSETS.integLinkMicro, x: 838, w: 132, fill: "#f4ecfd", ring: "#d2bbef", ix: 878, titleY: 846, textY: 887 },
  dashboard: { src: ASSETS.integLinkDashboard, x: 987, w: 164, fill: "#eef9ea", ring: "#b9dfae", ix: 1044, titleY: 834, textY: 892 },
} as const

export function IntegrationOverviewPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(461, 522, 696, 402)} />
      <Pill x={637} y={507} w={331} h={35}>
        <GearSix size={32} weight="fill" />
        <span style={{ fontSize: 19.5 }}>{INTEGRATION.overviewTitle}</span>
      </Pill>

      <div className="rounded-[10px] border-2 border-[#d96aa8] bg-white" style={at(470, 574, 139, 87)} />
      <Art src={ASSETS.integGoi} x={478} y={586} w={42} h={60} />
      <p className="text-center font-extrabold text-[#d3141c]" style={{ ...at(520, 583, 86, 22), fontSize: 18.5, lineHeight: "22px" }}>
        {INTEGRATION.udyam}
      </p>
      <Lines text={INTEGRATION.udyamText} x={520} y={608} w={86} size={13.4} leading={20} className={`text-center ${STRONG}`} />

      <Art src={ASSETS.integHub} x={686} y={564} w={246} h={134} />

      <div className="rounded-[10px] border-2 border-[#8d6ad0] bg-white" style={at(1004, 574, 144, 87)} />
      <Lines text={INTEGRATION.portal} x={1004} y={581} w={144} size={16} leading={21} className={`text-center ${STRONG}`} />
      <Lines text={INTEGRATION.portalText} x={1004} y={630} w={144} size={13.5} leading={20} className={`text-center ${BODY}`} />

      <TwoWay x={611} y={619} w={98} />
      <TwoWay x={909} y={619} w={92} />
      <Lines text={INTEGRATION.apiLink} x={598} y={558} w={124} size={12.6} leading={17} className={`text-center ${STRONG}`} />
      <Lines text={INTEGRATION.link} x={894} y={558} w={120} size={12.6} leading={17} className={`text-center ${STRONG}`} />

      {INTEGRATION_UDYAM_POINTS.map((text, i) => (
        <div key={text}>
          <Check x={490} y={678 + i * 21} size={21} />
          <Lines text={text} x={514} y={668 + i * 21} w={190} size={13} leading={20} className={BODY} />
        </div>
      ))}
      {INTEGRATION_PORTAL_POINTS.map((text, i) => (
        <div key={text}>
          <Check x={984} y={[677, 697][i]} size={21} />
          <Lines text={text} x={1013} y={[667, 687][i]} w={130} size={13} leading={19} className={BODY} />
        </div>
      ))}
      <TwoWay x={789} y={716} w={36} vertical />

      <svg className="absolute" style={at(540, 750, 550, 50)} viewBox="540 750 550 50" fill="none" stroke="#1266d6" strokeWidth="2.4">
        <path d="M620 754H563q-6 0-6 6v28M992 754h65q6 0 6 6v28M732 772v16M892 772v16" />
        <path d="M551 783l6 10 6-10zM726 783l6 10 6-10zM886 783l6 10 6-10zM1057 783l6 10 6-10z" fill="#1266d6" stroke="none" />
      </svg>
      <div className="flex items-center justify-center rounded-[8px] border-2 border-[#6f9fe0] bg-white font-extrabold whitespace-nowrap text-[#0b1f55]" style={{ ...at(618, 737, 376, 35), fontSize: 16.5 }}>
        {INTEGRATION.links}
      </div>

      {INTEGRATION_TARGETS.map((target) => {
        const spot = TARGET_SPOTS[target.id]
        const centre = spot.x + spot.w / 2
        return (
          <div key={target.id}>
            <div className="rounded-[10px] border-[1.5px]" style={{ ...at(spot.x, 795, spot.w, 122), background: spot.fill, borderColor: spot.ring }} />
            <Art src={spot.src} x={spot.ix} y={798} w={48} h={target.id === "dashboard" ? 36 : 48} />
            <Lines text={target.title} x={centre - 85} y={spot.titleY} w={170} size={13.6} leading={17.5} className={`text-center ${STRONG}`} />
            <Lines text={target.text} x={centre - 85} y={spot.textY} w={170} size={11.2} leading={18} className={`text-center ${BODY}`} />
          </div>
        )
      })}
    </>
  )
}

export function IntegrationOutcomesPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f4fbf2] ring-[1.5px] ring-[#c4e5ba]" style={at(1167, 525, 495, 147)} />
      <Pill x={1172} y={508} w={252} h={34} className="bg-[linear-gradient(180deg,#2f8a1c,#135c0c)]">
        <Target size={32} weight="bold" />
        <span style={{ fontSize: 19.5 }}>{INTEGRATION.outcomesTitle}</span>
      </Pill>
      {INTEGRATION_OUTCOMES.map((text, i) => {
        const y = [565, 585, 606, 627, 648][i]
        return (
          <div key={text}>
            <Check x={1201} y={y} size={21} />
            <Lines text={text} x={1233} y={y - 10} w={420} size={14.4} leading={20} className={BODY} />
          </div>
        )
      })}
    </>
  )
}

export function IntegrationRfpPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#fff8ee] ring-[1.5px] ring-[#f7dcb4]" style={at(1167, 704, 495, 218)} />
      <Pill x={1172} y={688} w={393} h={37} className="bg-[linear-gradient(180deg,#f2641c,#cf3f06)]">
        <Info size={32} weight="bold" />
        <span style={{ fontSize: 19.5 }}>{INTEGRATION.rfpTitle}</span>
      </Pill>
      {INTEGRATION_RFP.map((text, i) => (
        <div key={text}>
          <Check x={1199} y={[748, 785, 816, 856][i]} size={23} />
          <Lines text={text} x={1228} y={[734, 776, 803, 846][i]} w={430} size={13} leading={18} className={BODY} />
        </div>
      ))}
    </>
  )
}
