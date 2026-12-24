/** Dynamic forms slide panels. Positions are in the pixel space of slide-22-reference.jpg. */
import { ASSETS } from "@/content/registry"
import {
  FORMS,
  FORMS_BENEFITS,
  FORMS_CAPABILITIES,
  FORMS_CREATE_LEAD,
  FORMS_CREATE_USES,
  FORMS_EXAMPLE,
  FORMS_FIELDS,
  FORMS_POINTS,
  FORMS_STEPS,
} from "@/content/facts"
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { CheckCircle, FileText, GearSix, GraduationCap, Info, Target, UploadSimple } from "@/lib/icons"

const BLUE = { fill: "#eef6fe", ring: "#c2dcf6", badge: "#0a4296" }
const PURPLE = { fill: "#f6effd", ring: "#ddc6f3", badge: "#4f1d9e" }

const CARDS = [
  { x: 8, w: 264, cx: 63, cy: 210, titleX: 181, titleY: 196, checkX: 41, textX: 63, tone: BLUE, art: { src: ASSETS.formsCreate, x: 50, y: 246, w: 182, h: 118 } },
  { x: 292, w: 264, cx: 333, cy: 210, titleX: 456, titleY: 182, checkX: 0, textX: 0, tone: PURPLE, art: null },
  { x: 570, w: 290, cx: 620, cy: 212, titleX: 750, titleY: 183, checkX: 597, textX: 618, tone: BLUE, art: { src: ASSETS.formsConditions, x: 594, y: 242, w: 244, h: 126 } },
  { x: 873, w: 249, cx: 915, cy: 210, titleX: 1028, titleY: 182, checkX: 898, textX: 920, tone: { fill: "#fff6ea", ring: "#f7dcb4", badge: "#f47a12" }, art: { src: ASSETS.formsPublish, x: 924, y: 250, w: 152, h: 118 } },
  { x: 1135, w: 273, cx: 1173, cy: 210, titleX: 1301, titleY: 182, checkX: 1165, textX: 1189, tone: PURPLE, art: { src: ASSETS.formsSubmit, x: 1170, y: 248, w: 192, h: 128 } },
  { x: 1420, w: 244, cx: 1458, cy: 210, titleX: 1567, titleY: 179, checkX: 1443, textX: 1467, tone: { fill: "#eef9ea", ring: "#c4e5ba", badge: "#1c7c10" }, art: { src: ASSETS.formsAnalyse, x: 1452, y: 250, w: 190, h: 122 } },
]

const ARROWS = [266, 550, 852, 1113, 1395]

const FIELD_ICONS = {
  text: ASSETS.formsFieldText,
  dropdown: ASSETS.formsFieldDropdown,
  date: ASSETS.formsFieldDate,
  number: ASSETS.formsFieldNumber,
  upload: ASSETS.formsFieldUpload,
  checkbox: ASSETS.formsFieldCheckbox,
} as const

function Check({ x, y, size = 27 }: { x: number; y: number; size?: number }) {
  return <CheckCircle weight="fill" size={size} className="absolute text-[#1f8a12]" style={{ left: x - size / 2, top: y - size / 2 }} />
}

/** Steps `from`..`to` (zero-based, inclusive) with the arrows leading into them. */
export function FormsSteps({ from, to }: { from: number; to: number }) {
  return (
    <>
      {FORMS_STEPS.slice(from, to + 1).map((step, i) => {
        const index = from + i
        const card = CARDS[index]
        const points = step.id === "create" || step.id === "fields" ? [] : FORMS_POINTS[step.id]
        return (
          <div key={step.id}>
            <div className="rounded-[18px]" style={{ ...at(card.x, 178, card.w, 315), background: card.tone.fill, boxShadow: `inset 0 0 0 1.5px ${card.tone.ring}` }} />
            <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(card.cx - 27, card.cy - 27, 54, 54), background: card.tone.badge, fontSize: 31 }}>
              {index + 1}
            </span>
            <Lines text={step.title} x={card.titleX - 130} y={card.titleY} w={260} size={step.id === "submit" ? 19.5 : 20.5} leading={27} className="text-center font-extrabold text-[#0b1f55]" />
            {card.art && <Art {...card.art} />}
            {step.id === "create" && <CreateUses />}
            {step.id === "fields" && <Fields />}
            {points.map(([checkY, textY, text]) => (
              <div key={text}>
                <Check x={card.checkX} y={checkY} />
                <Lines text={text} x={card.textX} y={textY} w={240} size={15.2} leading={21} className="font-semibold whitespace-pre text-[#10192f]" />
              </div>
            ))}
            {index > 0 && (
              <svg className="absolute" style={at(ARROWS[index - 1], 304, 34, 34)} viewBox="0 0 34 34" fill="#1266d6">
                <path d="M0 9h17V0l17 17-17 17v-9H0z" />
              </svg>
            )}
          </div>
        )
      })}
    </>
  )
}

function CreateUses() {
  return (
    <>
      <Check x={41} y={383} />
      <Lines text={FORMS_CREATE_LEAD} x={63} y={372} w={220} size={16} leading={22} className="font-semibold text-[#10192f]" />
      {FORMS_CREATE_USES.map((use, i) => (
        <div key={use}>
          <span className="rounded-full bg-[#0b1f55]" style={at(58, 402 + i * 21.6, 8, 8)} />
          <Lines text={use} x={77} y={395 + i * 21.6} w={200} size={16} leading={22} className="font-semibold text-[#10192f]" />
        </div>
      ))}
    </>
  )
}

function Fields() {
  return (
    <>
      {FORMS_FIELDS.map((field, i) => {
        const y = 246 + i * 39.8
        return (
          <div key={field.id}>
            <div className="rounded-[8px] border-[1.5px] border-[#bfa6e8] bg-white" style={at(326, y, 200, 34)} />
            <Art src={FIELD_ICONS[field.id]} x={336} y={y + 3} w={44} h={28} />
            <Lines text={field.label} x={404} y={y + 6} w={130} size={16} leading={22} className="font-extrabold text-[#0b1f55]" />
          </div>
        )
      })}
    </>
  )
}

export function FormsBuilderPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(6, 533, 554, 368)} />
      <Art src={ASSETS.formsBuilder} x={17} y={568} w={539} h={324} />
      <Pill x={12} y={513} w={315} h={40}>
        <GearSix size={36} weight="fill" />
        <span style={{ fontSize: 21 }}>
          {FORMS.builderTitle} <span className="font-semibold">{FORMS.builderRole}</span>
        </span>
      </Pill>
      <Info size={30} weight="bold" className="absolute text-[#0b4a9e]" style={{ left: 7, top: 906 }} />
      <Lines text={FORMS.footnote} x={43} y={911} w={1040} size={13.5} leading={21} className="font-semibold text-[#10192f] italic" />
    </>
  )
}

function Label({ text, x, y }: { text: string; x: number; y: number }) {
  return (
    <p className="absolute font-extrabold whitespace-nowrap text-[#0b1f55]" style={{ left: x, top: y - 11, fontSize: 13.6, lineHeight: "22px" }}>
      {text} <span className="text-[#cf1820]">*</span>
    </p>
  )
}

export function FormsExamplePanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(576, 533, 484, 370)} />
      <Pill x={579} y={514} w={446} h={39}>
        <FileText size={32} weight="fill" />
        <span style={{ fontSize: 21 }}>{FORMS.exampleTitle}</span>
      </Pill>
      <div className="rounded-[10px] border-[1.5px] border-[#c4dbf5] bg-white" style={at(591, 565, 454, 325)} />
      <div className="flex items-center justify-center rounded-t-[10px] bg-[#dbeafc] font-extrabold whitespace-nowrap text-[#0b1f55]" style={{ ...at(592, 566, 452, 49), fontSize: 17 }}>
        {FORMS_EXAMPLE.heading}
      </div>
      <Label text={FORMS_EXAMPLE.business} x={609} y={643} />
      <div className="rounded-[8px] border-[1.5px] border-[#9db8dc]" style={at(813, 627, 205, 30)} />
      <Label text={FORMS_EXAMPLE.type} x={609} y={687} />
      <div className="rounded-[8px] border-[1.5px] border-[#9db8dc]" style={at(812, 671, 214, 33)} />
      <Lines text={FORMS_EXAMPLE.select} x={824} y={677} w={120} size={15} leading={22} className="font-semibold text-[#10192f]" />
      <svg className="absolute" style={at(1000, 682, 16, 12)} viewBox="0 0 16 12" fill="none" stroke="#0b2a66" strokeWidth="3">
        <path d="M2 2.5l6 6 6-6" />
      </svg>

      <div className="rounded-[10px] border-[1.5px] border-dashed border-[#5fae4c] bg-[#eef9ea]" style={at(608, 720, 426, 150)} />
      <Lines text={FORMS_EXAMPLE.condition} x={628} y={727} w={400} size={14} leading={22} className="font-extrabold text-[#14561a]" />
      <Label text={FORMS_EXAMPLE.project} x={630} y={771} />
      <div className="rounded-[8px] border-[1.5px] border-[#9db8dc] bg-white" style={at(798, 757, 212, 46)} />
      <span className="rounded-full bg-[#c3ccd9]" style={at(811, 777, 172, 6)} />
      <Label text={FORMS_EXAMPLE.documents} x={636} y={828} />
      <div className="flex items-center justify-center gap-2.5 rounded-[8px] border-[1.5px] border-[#8fb4e6] bg-[#e6f0fd] font-extrabold text-[#0b2f73]" style={{ ...at(798, 815, 160, 37), fontSize: 15 }}>
        <UploadSimple size={24} weight="bold" />
        {FORMS_EXAMPLE.choose}
      </div>
    </>
  )
}

const CAP_SPOTS = {
  fields: { src: ASSETS.formsCapFields, ix: 1100, iy: 562, tx: 1168, ty: 564 },
  logic: { src: ASSETS.formsCapLogic, ix: 1098, iy: 620, tx: 1168, ty: 622 },
  sections: { src: ASSETS.formsCapSections, ix: 1098, iy: 682, tx: 1170, ty: 684 },
  loop: { src: ASSETS.formsCapLoop, ix: 1382, iy: 546, tx: 1456, ty: 547 },
  bulk: { src: ASSETS.formsCapBulk, ix: 1384, iy: 594, tx: 1456, ty: 595 },
  feedback: { src: ASSETS.formsCapFeedback, ix: 1386, iy: 643, tx: 1456, ty: 643 },
  analytics: { src: ASSETS.formsCapAnalytics, ix: 1384, iy: 694, tx: 1456, ty: 695 },
} as const

export function FormsCapabilitiesPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f6fcf3] ring-[1.5px] ring-[#c4e5ba]" style={at(1077, 533, 586, 214)} />
      <Pill x={1082} y={511} w={288} h={42} className="bg-[linear-gradient(180deg,#2f8a1c,#135c0c)]">
        <GraduationCap size={40} weight="fill" />
        {FORMS.capabilitiesTitle}
      </Pill>
      {[611, 672].map((y) => (
        <span key={y} className="bg-[#cfe3cb]" style={at(1096, y, 262, 1.5)} />
      ))}
      {[590, 638, 688].map((y) => (
        <span key={y} className="bg-[#cfe3cb]" style={at(1382, y, 268, 1.5)} />
      ))}
      {FORMS_CAPABILITIES.map((cap) => {
        const spot = CAP_SPOTS[cap.id]
        return (
          <div key={cap.id}>
            <Art src={spot.src} x={spot.ix} y={spot.iy} w={48} h={42} />
            <Lines text={cap.title} x={spot.tx} y={spot.ty} w={200} size={15.2} leading={20} className="font-extrabold text-[#0b1f55]" />
            <Lines text={cap.text} x={spot.tx} y={spot.ty + 20} w={200} size={12.3} leading={19} className="font-semibold text-[#10192f]" />
          </div>
        )
      })}
    </>
  )
}

const BENEFIT_SPOTS = {
  quick: { src: ASSETS.formsBenefitQuick, ix: 1154, cx: 1176 },
  flexible: { src: ASSETS.formsBenefitFlexible, ix: 1340, cx: 1366 },
  data: { src: ASSETS.formsBenefitData, ix: 1534, cx: 1565 },
} as const

export function FormsBenefitsPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#fff8ee] ring-[1.5px] ring-[#f7dcb4]" style={at(1077, 782, 586, 125)} />
      <Pill x={1080} y={763} w={254} h={40} className="bg-[linear-gradient(180deg,#f2641c,#cf3f06)]">
        <Target size={36} weight="bold" />
        {FORMS.benefitsTitle}
      </Pill>
      {[1270, 1461].map((x) => (
        <span key={x} className="bg-[#efd3ad]" style={at(x, 815, 1.5, 78)} />
      ))}
      {FORMS_BENEFITS.map((benefit) => {
        const spot = BENEFIT_SPOTS[benefit.id]
        return (
          <div key={benefit.id}>
            <Art src={spot.src} x={spot.ix} y={808} w={benefit.id === "data" ? 62 : 48} h={46} />
            <Lines text={benefit.text} x={spot.cx - 100} y={852} w={200} size={15.5} leading={22} className="text-center font-extrabold text-[#0b1f55]" />
          </div>
        )
      })}
    </>
  )
}
