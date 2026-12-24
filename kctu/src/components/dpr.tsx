/** AI-based DPR panels. Positions are in the pixel space of slide-24-reference.jpg. */
import { ASSETS } from "@/content/registry"
import {
  DPR,
  DPR_EXAMPLE_FACTS,
  DPR_EXAMPLE_FLOW,
  DPR_FIELDS,
  DPR_LENDERS,
  DPR_OUTCOMES,
  DPR_PARTS,
  DPR_RELEASES,
  DPR_REVIEW,
  DPR_SCHEMES,
  DPR_STEPS,
  DPR_TEMPLATE_BASIS,
} from "@/content/facts"
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { CalendarBlank, CheckCircle, Coins, Factory, Info, Target } from "@/lib/icons"

const BLUE = { fill: "#eef6fe", ring: "#c2dcf6", badge: "#0a4296" }
const PURPLE = { fill: "#f6effd", ring: "#ddc6f3", badge: "#4f1d9e" }

const CARDS = [
  { x: 10, w: 275, cx: 59, cy: 221, titleX: 178, titleY: 196, tone: BLUE },
  { x: 296, w: 276, cx: 338, cy: 222, titleX: 469, titleY: 207, tone: PURPLE },
  { x: 584, w: 251, cx: 623, cy: 220, titleX: 741, titleY: 194, tone: BLUE },
  { x: 846, w: 288, cx: 890, cy: 220, titleX: 1024, titleY: 207, tone: { fill: "#fff6ea", ring: "#f7dcb4", badge: "#f47a12" } },
  { x: 1146, w: 237, cx: 1190, cy: 221, titleX: 1296, titleY: 193, tone: PURPLE },
  { x: 1394, w: 268, cx: 1437, cy: 222, titleX: 1563, titleY: 206, tone: { fill: "#eef9ea", ring: "#c4e5ba", badge: "#1c7c10" } },
]

/** Arrows leading into steps 3–6. */
const ARROWS: Record<number, number> = { 2: 562, 3: 825, 4: 1129, 5: 1374 }

function Check({ x, y, size = 28 }: { x: number; y: number; size?: number }) {
  return <CheckCircle weight="fill" size={size} className="absolute text-[#1f8a12]" style={{ left: x - size / 2, top: y - size / 2 }} />
}

const BODY = "text-center font-semibold text-[#10192f]"
const STRONG = "font-extrabold text-[#0b1f55]"

function OpenPortal() {
  return (
    <>
      <Art src={ASSETS.dprPortal} x={30} y={272} w={246} h={148} />
      <div className="flex items-center justify-center rounded-full bg-[#0a57c2] font-extrabold whitespace-nowrap text-white" style={{ ...at(48, 429, 200, 40), fontSize: 16 }}>
        {DPR.launch}
      </div>
      <Art src={ASSETS.dprCursor} x={228} y={452} w={32} h={40} />
      <Lines text={DPR.access} x={10} y={483} w={275} size={15.8} leading={20} className={BODY} />
    </>
  )
}

const FIELD_ICONS = {
  sector: ASSETS.dprFieldSector,
  type: ASSETS.dprFieldType,
  amount: ASSETS.dprFieldAmount,
  location: ASSETS.dprFieldLocation,
  loan: ASSETS.dprFieldLoan,
  details: ASSETS.dprFieldDetails,
} as const

function Fields() {
  return (
    <>
      {DPR_FIELDS.map((field, i) => {
        const y = [264, 310, 355, 402, 451, 502][i]
        return (
          <div key={field.id}>
            <div className="rounded-[8px] border-[1.5px] border-[#bfa6e8] bg-white" style={at(313, y, 244, 39)} />
            <Art src={FIELD_ICONS[field.id]} x={322} y={y + 2} w={42} h={35} />
            <Lines text={field.label} x={366} y={y + 9} w={164} size={14.6} leading={22} className={`text-center ${STRONG}`} />
            <svg className="absolute" style={at(531, y + 14, 16, 12)} viewBox="0 0 16 12" fill="none" stroke="#0b4a9e" strokeWidth="3.2">
              <path d="M2 2.5l6 6 6-6" />
            </svg>
          </div>
        )
      })}
    </>
  )
}

function Template() {
  return (
    <>
      {[
        [652, 265, 112],
        [640, 281, 140],
        [624, 297, 168],
      ].map(([x, y, w]) => (
        <div key={y} className="rounded-[10px] border-[2.5px] border-[#8db4ea] bg-white" style={at(x, y, w, 56)} />
      ))}
      <div className="rounded-[10px] border-[3px] border-[#5b22a0] bg-white" style={at(607, 314, 202, 75)} />
      <Art src={ASSETS.dprTemplate} x={614} y={330} w={60} h={54} />
      <Lines text={DPR.template} x={668} y={327} w={138} size={14.6} leading={23} className={`text-center ${STRONG}`} />
      <span className="rounded-full bg-white" style={at(765, 377, 42, 42)} />
      <Check x={786} y={398} size={46} />
      <Lines text={DPR.templateLead} x={584} y={430} w={251} size={15.6} leading={22} className={BODY} />
      {DPR_TEMPLATE_BASIS.map((item, i) => (
        <div key={item}>
          <Check x={626} y={491 + i * 26} />
          <Lines text={item} x={649} y={480 + i * 26} w={170} size={15.6} leading={22} className="font-semibold text-[#10192f]" />
        </div>
      ))}
    </>
  )
}

const PART_SPOTS = {
  project: { src: ASSETS.dprPartProject, x: 857, y: 372, ix: 864, tx: 896, ty: 381 },
  finance: { src: ASSETS.dprPartFinance, x: 998, y: 372, ix: 1004, tx: 1044, ty: 386 },
  swot: { src: ASSETS.dprPartSwot, x: 857, y: 469, ix: 862, tx: 914, ty: 487 },
  funding: { src: ASSETS.dprPartFunding, x: 998, y: 469, ix: 1002, tx: 1052, ty: 479 },
} as const

function Prepare() {
  return (
    <>
      <Art src={ASSETS.dprChip} x={932} y={246} w={124} h={94} />
      <svg className="absolute" style={at(846, 336, 288, 40)} viewBox="846 336 288 40" fill="none" stroke="#0b4a9e" strokeWidth="2.6">
        <path d="M976 338v12q0 6-6 6h-44q-6 0-6 6v7M1010 338v12q0 6 6 6h62q6 0 6 6v7" />
        <path d="M914 363l6 8 6-8M1078 363l6 8 6-8" />
      </svg>
      {DPR_PARTS.map((part) => {
        const spot = PART_SPOTS[part.id]
        return (
          <div key={part.id}>
            <div className="rounded-[10px] border-[1.5px] border-[#a9c8f0] bg-white" style={at(spot.x, spot.y, 128, 82)} />
            <Art src={spot.src} x={spot.ix} y={spot.y + 18} w={44} h={46} />
            <Lines text={part.text} x={spot.tx} y={spot.ty} w={1128 - spot.tx > 86 ? 86 : 1124 - spot.tx} size={12.6} leading={20} className={`text-center ${STRONG}`} />
          </div>
        )
      })}
    </>
  )
}

function Review() {
  return (
    <>
      <Art src={ASSETS.dprDraft} x={1174} y={268} w={204} h={154} />
      {DPR_REVIEW.map((text, i) => (
        <div key={text}>
          <Check x={1182} y={[450, 497, 542][i]} />
          <Lines text={text} x={1204} y={[432, 482, 531][i]} w={176} size={14.6} leading={21} className="font-semibold text-[#10192f]" />
        </div>
      ))}
    </>
  )
}

function Download() {
  return (
    <>
      <Art src={ASSETS.dprFinal} x={1456} y={256} w={154} h={162} />
      {[
        { x: 1415, w: 107, src: ASSETS.dprPdf, label: DPR.pdf, color: "#cf1820", tx: 1466 },
        { x: 1540, w: 112, src: ASSETS.dprWord, label: DPR.word, color: "#0a4296", tx: 1591 },
      ].map((file) => (
        <div key={file.label}>
          <div className="rounded-[8px] border-[1.5px] border-[#a9c8f0] bg-white" style={at(file.x, 431, file.w, 43)} />
          <Art src={file.src} x={file.x + 10} y={434} w={38} h={37} />
          <p className="absolute font-extrabold" style={{ left: file.tx, top: 439, fontSize: 19, lineHeight: "26px", color: file.color }}>
            {file.label}
          </p>
        </div>
      ))}
      <Lines text={DPR.export} x={1394} y={483} w={268} size={15.4} leading={20.5} className={BODY} />
    </>
  )
}

const STEP_BODY = [OpenPortal, Fields, Template, Prepare, Review, Download]

/** Steps `from`..`to` (zero-based, inclusive) with the arrows leading into them. */
export function DprSteps({ from, to }: { from: number; to: number }) {
  return (
    <>
      {DPR_STEPS.slice(from, to + 1).map((step, i) => {
        const index = from + i
        const card = CARDS[index]
        const Body = STEP_BODY[index]
        return (
          <div key={step.id}>
            <div className="rounded-[18px]" style={{ ...at(card.x, 188, card.w, 385), background: card.tone.fill, boxShadow: `inset 0 0 0 1.5px ${card.tone.ring}` }} />
            <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(card.cx - 28, card.cy - 28, 56, 56), background: card.tone.badge, fontSize: 32 }}>
              {index + 1}
            </span>
            <Lines text={step.title} x={card.titleX - 130} y={card.titleY} w={260} size={step.id === "details" ? 18.6 : 20} leading={26} className={`text-center ${STRONG}`} />
            <Body />
            {ARROWS[index] && (
              <svg className="absolute" style={at(ARROWS[index], 359, 32, 36)} viewBox="0 0 32 36" fill="#1266d6">
                <path d="M0 10h15V1l17 17-17 17v-9H0z" />
              </svg>
            )}
          </div>
        )
      })}
    </>
  )
}

export function DprExamplePanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(8, 612, 466, 284)} />
      <Pill x={18} y={592} w={436} h={41}>
        <Factory size={36} weight="fill" />
        <span style={{ fontSize: 21 }}>{DPR.exampleTitle}</span>
      </Pill>
      <Art src={ASSETS.dprFactory} x={26} y={634} w={170} h={138} />
      {DPR_EXAMPLE_FACTS.map((fact, i) => {
        const y = [645, 698, 732][i]
        const [first, second] = fact.text.split("\n")
        const icon = { project: ASSETS.dprProject, investment: ASSETS.dprInvestment, requirement: ASSETS.dprRequirement }[fact.id]
        return (
          <div key={fact.id}>
            <Art src={icon} x={198} y={[646, 694, 734][i]} w={40} h={38} />
            <div className="absolute font-semibold whitespace-nowrap text-[#10192f]" style={{ left: 251, top: y, fontSize: 14.6, lineHeight: "20px" }}>
              <p>
                <span className={STRONG}>{fact.label}</span> {first}
              </p>
              {second && <p>{second}</p>}
            </div>
          </div>
        )
      })}
      <div className="rounded-[14px] bg-[#eef9ea] ring-[1.5px] ring-[#c4e5ba]" style={at(16, 783, 450, 107)} />
      {DPR_EXAMPLE_FLOW.map((text, i) => (
        <div key={text}>
          <Check x={53} y={800 + i * 24.4} size={24} />
          <Lines text={text} x={79} y={790 + i * 24.4} w={380} size={13.9} leading={20} className="font-semibold text-[#10192f]" />
        </div>
      ))}
      <div className="rounded-full bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(14, 906, 932, 30)} />
      <Info size={30} weight="bold" className="absolute text-[#0b4a9e]" style={{ left: 20, top: 906 }} />
      <Lines text={DPR.footnote} x={60} y={910} w={880} size={14} leading={22} className="font-semibold text-[#10192f] italic" />
    </>
  )
}

const RELEASE_SPOTS = {
  one: { pill: 643, box: 657, h: 100, color: "#0a4296", art: ASSETS.dprSamples, ix: 508, iy: 666, iw: 86, ty: 675, size: 14, leading: 18.6 },
  two: { pill: 764, box: 778, h: 115, color: "#5b22a0", art: ASSETS.dprAi, ix: 522, iy: 800, iw: 80, ty: 794, size: 12.6, leading: 16 },
} as const

export function DprReleasePanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(489, 612, 351, 285)} />
      <Pill x={500} y={594} w={320} h={40}>
        <CalendarBlank size={34} weight="fill" />
        <span style={{ fontSize: 21 }}>{DPR.releaseTitle}</span>
      </Pill>
      {DPR_RELEASES.map((release) => {
        const spot = RELEASE_SPOTS[release.id]
        return (
          <div key={release.id}>
            <div className="rounded-[12px] bg-white ring-[1.5px] ring-[#cfdcf2]" style={at(500, spot.box, 330, spot.h)} />
            <div className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(597, spot.pill, 126, 29), background: spot.color, fontSize: 16.5 }}>
              {release.title}
            </div>
            <Art src={spot.art} x={spot.ix} y={spot.iy} w={spot.iw} h={76} />
            <Lines text={release.text} x={604} y={spot.ty} w={224} size={spot.size} leading={spot.leading} className={BODY} />
          </div>
        )
      })}
    </>
  )
}

const LENDER_SPOTS = {
  sidbi: { src: ASSETS.dprSidbi, cx: 919 },
  psb: { src: ASSETS.dprPsb, cx: 1055 },
  nsic: { src: null, cx: 1186 },
} as const

const SCHEME_SPOTS = {
  pmegp: { src: ASSETS.dprPmegp, cx: 897 },
  msecdp: { src: ASSETS.dprMsecdp, cx: 1002 },
  mudra: { src: ASSETS.dprMudra, cx: 1108 },
  cgtmse: { src: ASSETS.dprCgtmse, cx: 1202 },
} as const

export function DprFundingPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(853, 612, 394, 285)} />
      <Pill x={860} y={594} w={376} h={39}>
        <Coins size={32} weight="fill" />
        <span style={{ fontSize: 19.5 }}>{DPR.fundingTitle}</span>
      </Pill>
      {[979, 1121].map((x) => (
        <span key={x} className="bg-[#c9d8ee]" style={at(x, 650, 1.5, 86)} />
      ))}
      <span className="bg-[#c9d8ee]" style={at(866, 753, 368, 1.5)} />
      {[949, 1055, 1159].map((x) => (
        <span key={x} className="bg-[#c9d8ee]" style={at(x, 770, 1.5, 85)} />
      ))}
      {DPR_LENDERS.map((lender) => {
        const spot = LENDER_SPOTS[lender.id]
        return (
          <div key={lender.id}>
            {spot.src ? (
              <>
                <Art src={spot.src} x={spot.cx - 28} y={652} w={56} h={48} />
                <Lines text={lender.name} x={spot.cx - 70} y={lender.id === "sidbi" ? 708 : 700} w={140} size={lender.id === "sidbi" ? 18 : 15} leading={20} className={`text-center ${STRONG}`} />
              </>
            ) : (
              <Lines text={lender.name} x={spot.cx - 60} y={676} w={120} size={30} leading={36} className="text-center font-extrabold text-[#0f55b8] italic" />
            )}
          </div>
        )
      })}
      {DPR_SCHEMES.map((scheme) => {
        const spot = SCHEME_SPOTS[scheme.id]
        return (
          <div key={scheme.id}>
            <Art src={spot.src} x={spot.cx - 30} y={772} w={60} h={52} />
            <Lines text={scheme.name} x={spot.cx - 52} y={831} w={104} size={15} leading={20} className={`text-center ${STRONG}`} />
          </div>
        )
      })}
    </>
  )
}

export function DprOutcomesPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f4fbf2] ring-[1.5px] ring-[#c4e5ba]" style={at(1259, 612, 404, 281)} />
      <Pill x={1265} y={595} w={252} h={40} className="bg-[linear-gradient(180deg,#2f8a1c,#135c0c)]">
        <Target size={36} weight="bold" />
        {DPR.outcomesTitle}
      </Pill>
      {DPR_OUTCOMES.map((text, i) => {
        const y = [663, 709, 755, 802, 848][i]
        return (
          <div key={text}>
            <Check x={1286} y={y} size={29} />
            <Lines text={text} x={1311} y={y - 11} w={345} size={13.8} leading={22} className="font-semibold text-[#10192f]" />
          </div>
        )
      })}
    </>
  )
}
