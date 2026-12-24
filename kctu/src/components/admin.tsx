/** Administration & operations panels. Positions are in the pixel space of slide-28-reference.jpg. */
import { ASSETS } from "@/content/registry"
import {
  ADMIN,
  ADMIN_AREAS,
  ADMIN_OUTCOMES,
  ADMIN_REQUIREMENTS,
  ADMIN_ROLES,
  ADMIN_STATS,
  ADMIN_STEPS,
  ADMIN_VAPT,
} from "@/content/facts"
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { ChartBar, CheckCircle, ClipboardText, Database, Info, Monitor, ShieldCheck, Target, UsersThree } from "@/lib/icons"

const STRONG = "font-extrabold text-[#0b1f55]"
const BODY = "font-semibold text-[#10192f]"

const TONES = {
  blue: { fill: "#eef6fe", ring: "#bcd7f5", solid: "#0a4296" },
  purple: { fill: "#f6effd", ring: "#d8bff2", solid: "#4f1d9e" },
  orange: { fill: "#fff5e9", ring: "#f8d3a4", solid: "#ec620c" },
  green: { fill: "#eff9ea", ring: "#bfe3b4", solid: "#15700d" },
} as const

/** Largest size up to `max` at which the longest line of bold Noto Sans stays within `width`. */
function fit(text: string, width: number, max: number) {
  const longest = Math.max(...text.split("\n").map((line) => line.length))
  return Math.min(max, width / (longest * 0.55))
}

function Card({ x, y, w, h, tone, r = 14 }: { x: number; y: number; w: number; h: number; tone: keyof typeof TONES; r?: number }) {
  return <div style={{ ...at(x, y, w, h), borderRadius: r, background: TONES[tone].fill, boxShadow: `inset 0 0 0 1.5px ${TONES[tone].ring}` }} />
}

function Check({ x, y, size = 20 }: { x: number; y: number; size?: number }) {
  return <CheckCircle weight="fill" size={size} className="absolute text-[#15800d]" style={{ left: x - size / 2, top: y - size / 2 }} />
}

function Arrow({ x, y, w, h, down = false }: { x: number; y: number; w: number; h: number; down?: boolean }) {
  return (
    <svg className="absolute" style={{ ...at(x, y, w, h), transform: down ? "rotate(90deg)" : undefined }} viewBox="0 0 24 24" fill="#1266d6">
      <path d="M0 8h12V1l12 11-12 11v-7H0z" />
    </svg>
  )
}

const STEP_SPOTS = [
  { x: 6, w: 274, tone: "blue", cx: 47, cy: 186, titleX: 174, art: { src: ASSETS.adminUsers, x: 96, y: 206, w: 98, h: 61 }, textY: 272 },
  { x: 300, w: 268, tone: "purple", cx: 341, cy: 184, titleX: 466, art: { src: ASSETS.adminRoles, x: 308, y: 226, w: 75, h: 74 }, textY: 0 },
  { x: 591, w: 236, tone: "blue", cx: 613, cy: 184, titleX: 725, art: { src: ASSETS.adminModules, x: 650, y: 204, w: 114, h: 68 }, textY: 275 },
  { x: 828, w: 269, tone: "orange", cx: 863, cy: 184, titleX: 988, art: { src: ASSETS.adminReports, x: 894, y: 206, w: 148, h: 64 }, textY: 0 },
  { x: 1112, w: 264, tone: "blue", cx: 1140, cy: 184, titleX: 1262, art: { src: ASSETS.adminSecurity, x: 1204, y: 206, w: 74, h: 66 }, textY: 0 },
  { x: 1398, w: 266, tone: "green", cx: 1423, cy: 184, titleX: 1556, art: { src: ASSETS.adminMaintain, x: 1482, y: 206, w: 114, h: 58 }, textY: 0 },
] as const

const POINT_SPOTS: Record<string, { x: number; ys: number[] }> = {
  roles: { x: 397, ys: [222, 242, 262, 283, 304, 326] },
  reports: { x: 870, ys: [281, 299, 318] },
  security: { x: 1129, ys: [279, 297, 316] },
  maintain: { x: 1415, ys: [271, 288, 305, 322, 339] },
}

/** Steps `from`..`to` (zero-based, inclusive) with the arrows leading into them. */
export function AdminSteps({ from, to }: { from: number; to: number }) {
  return (
    <>
      {ADMIN_STEPS.slice(from, to + 1).map((step, i) => {
        const index = from + i
        const spot = STEP_SPOTS[index]
        const points = POINT_SPOTS[step.id]
        return (
          <div key={step.id}>
            <Card x={spot.x} y={156} w={spot.w} h={198} tone={spot.tone} />
            <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(spot.cx - 23, spot.cy - 23, 46, 46), background: TONES[spot.tone].solid, fontSize: 28 }}>
              {index + 1}
            </span>
            <Lines text={step.title} x={spot.titleX - 110} y={158} w={220} size={fit(step.title, spot.w - 76, 17)} leading={22} className={`text-center ${STRONG}`} />
            <Art {...spot.art} />
            {step.text && <Lines text={step.text} x={spot.x} y={spot.textY} w={spot.w} size={fit(step.text, spot.w - 20, 13.6)} leading={17.5} className={`text-center ${BODY}`} />}
            {points &&
              step.points.map((point, n) => (
                <div key={point}>
                  <Check x={points.x} y={points.ys[n]} size={17} />
                  <Lines text={point} x={points.x + 16} y={points.ys[n] - 9} w={240} size={fit(point, spot.x + spot.w - points.x - 24, 13.2)} leading={17} className={BODY} />
                </div>
              ))}
            {index > 0 && <Arrow x={[278, 568, 820, 1095, 1377][index - 1]} y={244} w={26} h={28} />}
          </div>
        )
      })}
    </>
  )
}

const ROLE_SPOTS = {
  super: { art: ASSETS.adminSuper, x: 53, y: 419, w: 218, h: 50, tone: "purple", iconX: 62, iconY: 424, textX: 185 },
  department: { art: ASSETS.adminDepartment, x: 38, y: 490, w: 241, h: 50, tone: "blue", iconX: 56, iconY: 495, textX: 185 },
  dic: { art: ASSETS.adminDic, x: 38, y: 560, w: 241, h: 49, tone: "green", iconX: 58, iconY: 564, textX: 180 },
  site: { art: ASSETS.adminSite, x: 38, y: 630, w: 241, h: 50, tone: "blue", iconX: 58, iconY: 634, textX: 188 },
} as const

export function AdminHierarchy() {
  return (
    <>
      <Card x={5} y={390} w={300} h={445} tone="blue" />
      <Pill x={7} y={373} w={289} h={33}>
        <UsersThree size={28} weight="fill" />
        <span style={{ fontSize: 17 }}>{ADMIN.hierarchyTitle}</span>
      </Pill>
      {ADMIN_ROLES.map((role) => {
        if (role.id === "msme" || role.id === "viewer") return null
        const spot = ROLE_SPOTS[role.id]
        return (
          <div key={role.id}>
            <Card x={spot.x} y={spot.y} w={spot.w} h={spot.h} tone={spot.tone} r={9} />
            <Art src={spot.art} x={spot.iconX} y={spot.iconY} w={48} h={40} />
            <Lines text={role.title} x={spot.textX - 80} y={spot.y + 5} w={160} size={15} leading={20} className={`text-center ${STRONG}`} />
            <Lines text={role.note} x={spot.textX - 80} y={spot.y + 25} w={160} size={13.6} leading={19} className={`text-center ${BODY}`} />
          </div>
        )
      })}
      {[470, 540, 610].map((y) => (
        <Arrow key={y} x={157} y={y} w={18} h={20} down />
      ))}
      <svg className="absolute" style={at(60, 680, 200, 42)} viewBox="60 680 200 42" fill="none" stroke="#1266d6" strokeWidth="2.4">
        <path d="M166 680v18M91 712v-14h145v14" />
        <path d="M84 709l7 11 7-11zM229 709l7 11 7-11z" fill="#1266d6" stroke="none" />
      </svg>

      <Card x={18} y={722} w={144} h={106} tone="purple" r={9} />
      <Art src={ASSETS.adminMsme} x={68} y={729} w={46} h={36} />
      <Lines text={ADMIN_ROLES[4].title} x={18} y={767} w={144} size={14.4} leading={18} className={`text-center ${STRONG}`} />
      <Card x={172} y={722} w={126} h={106} tone="purple" r={9} />
      <Art src={ASSETS.adminViewer} x={209} y={731} w={54} h={34} />
      <Lines text={ADMIN_ROLES[5].title} x={172} y={766} w={126} size={15} leading={21} className={`text-center ${STRONG}`} />
      <Lines text={ADMIN_ROLES[5].note} x={172} y={788} w={126} size={13.4} leading={20} className={`text-center ${BODY}`} />
    </>
  )
}

const AREA_SPOTS = {
  access: { tone: "blue", box: [318, 392, 358, 137], pill: [320, 374, 355, 34], fill: "linear-gradient(180deg,#0b4ea8,#06317a)", Icon: UsersThree, art: [ASSETS.adminAccess, 324, 420, 108, 72], bulletX: 449, ys: [423, 441, 459, 490, 508], width: 214 },
  audit: { tone: "orange", box: [318, 556, 358, 146], pill: [326, 538, 318, 34], fill: "linear-gradient(180deg,#f8741c,#d94f06)", Icon: ShieldCheck, art: [ASSETS.adminAudit, 345, 610, 68, 72], bulletX: 431, ys: [586, 618, 636, 667, 684], width: 226 },
  analytics: { tone: "purple", box: [930, 392, 374, 126], pill: [930, 373, 374, 35], fill: "linear-gradient(180deg,#6227ae,#40107e)", Icon: ChartBar, art: [ASSETS.adminAnalytics, 948, 424, 106, 84], bulletX: 1075, ys: [425, 445, 465, 484, 503], width: 214 },
  platform: { tone: "green", box: [932, 556, 372, 138], pill: [976, 538, 328, 34], fill: "linear-gradient(180deg,#1d7a14,#0d5408)", Icon: Database, art: [ASSETS.adminPlatform, 970, 590, 90, 80], bulletX: 1085, ys: [583, 613, 643, 660, 676], width: 214 },
} as const

export function AdminConsole() {
  return (
    <>
      {/* Connectors from each area to the console; drawn first so the panels sit on top. */}
      <svg className="absolute" style={at(630, 388, 350, 260)} viewBox="630 388 350 260" fill="none" strokeWidth="3" strokeLinecap="round">
        <path d="M672 391C710 391 706 436 740 440" stroke="#1266d6" />
        <path d="M934 390C896 394 904 436 868 440" stroke="#6a2fc0" />
        <path d="M660 556C690 548 668 520 650 514M676 600C672 576 684 560 646 548" stroke="#f2a01c" />
        <path d="M978 556C940 556 952 590 930 600" stroke="#2f8a1c" />
      </svg>
      {ADMIN_AREAS.map((area) => {
        const spot = AREA_SPOTS[area.id]
        const [px, py, pw, ph] = spot.pill
        const [src, ax, ay, aw, ah] = spot.art
        return (
          <div key={area.id}>
            <Card x={spot.box[0]} y={spot.box[1]} w={spot.box[2]} h={spot.box[3]} tone={spot.tone} />
            <div className="flex items-center justify-center gap-3 rounded-full font-extrabold whitespace-nowrap text-white" style={{ ...at(px, py, pw, ph), background: spot.fill, fontSize: 17.5 }}>
              <spot.Icon size={28} weight="fill" />
              {area.title}
            </div>
            <Art src={src} x={ax} y={ay} w={aw} h={ah} />
            {area.points.map((point, i) => (
              <div key={point}>
                <span style={{ ...at(spot.bulletX - 5, spot.ys[i] - 5, 10, 10), background: TONES[spot.tone].solid }} />
                <Lines text={point} x={spot.bulletX + 14} y={spot.ys[i] - 8} w={spot.width} size={fit(point, spot.width - 10, 12.2)} leading={15} className={BODY} />
              </div>
            ))}
          </div>
        )
      })}
      <Art src={ASSETS.adminLaptop} x={645} y={438} w={316} h={230} />
    </>
  )
}

const STAT_SPOTS = [
  { x: 324, w: 116, tone: "blue", art: ASSETS.adminStatMsmes, iconX: 364 },
  { x: 447, w: 96, tone: "green", art: ASSETS.adminStatEvents, iconX: 478 },
  { x: 549, w: 96, tone: "purple", art: ASSETS.adminStatReports, iconX: 580 },
  { x: 651, w: 119, tone: "orange", art: ASSETS.adminStatCycles, iconX: 688 },
] as const

export function AdminDashboard() {
  return (
    <>
      <Card x={319} y={725} w={456} h={111} tone="blue" r={10} />
      <Pill x={320} y={713} w={455} h={24}>
        <Monitor size={20} weight="bold" />
        <span style={{ fontSize: 13.6 }}>{ADMIN.dashboardTitle}</span>
      </Pill>
      {ADMIN_STATS.map((stat, i) => {
        const spot = STAT_SPOTS[i]
        return (
          <div key={stat.id}>
            <Card x={spot.x} y={741} w={spot.w} h={90} tone={spot.tone} r={8} />
            <Art src={spot.art} x={spot.iconX} y={745} w={40} h={30} />
            <Lines text={stat.value} x={spot.x} y={773} w={spot.w} size={19.5} leading={24} className={`text-center font-extrabold ${stat.id === "cycles" ? "text-[#d9540a]" : "text-[#0b1f55]"}`} />
            <Lines text={stat.label} x={spot.x - 10} y={stat.id === "cycles" ? 795 : 802} w={spot.w + 20} size={fit(stat.label, spot.w - 2, stat.id === "cycles" ? 10.4 : 11.6)} leading={stat.id === "cycles" ? 12 : 14} className={`text-center ${BODY}`} />
          </div>
        )
      })}
    </>
  )
}

const VAPT_SPOTS = [
  { x: 787, w: 91, tone: "purple", art: ASSETS.adminVaptOne },
  { x: 891, w: 91, tone: "purple", art: ASSETS.adminVaptTwo },
  { x: 995, w: 92, tone: "green", art: ASSETS.adminVaptQuarterly },
  { x: 1099, w: 92, tone: "blue", art: ASSETS.adminVaptRemediation },
  { x: 1203, w: 92, tone: "blue", art: ASSETS.adminVaptReport },
] as const

export function AdminVaptTimeline() {
  return (
    <>
      <Card x={783} y={725} w={517} h={109} tone="blue" r={10} />
      <Pill x={784} y={713} w={516} h={24}>
        <ShieldCheck size={20} weight="fill" />
        <span style={{ fontSize: 14 }}>{ADMIN.vaptTitle}</span>
      </Pill>
      {ADMIN_VAPT.map((item, i) => {
        const spot = VAPT_SPOTS[i]
        const long = item.id === "report"
        return (
          <div key={item.id}>
            <Card x={spot.x} y={739} w={spot.w} h={91} tone={spot.tone} r={8} />
            <Art src={spot.art} x={spot.x + spot.w / 2 - 15} y={741} w={30} h={27} />
            <Lines text={item.title} x={spot.x - 10} y={long ? 767 : 770} w={spot.w + 20} size={fit(item.title, spot.w - 5, 11.4)} leading={long ? 15 : 14} className={`text-center ${STRONG}`} />
            {item.note && <Lines text={item.note} x={spot.x - 10} y={item.id === "quarterly" ? 813 : 800} w={spot.w + 20} size={10.6} leading={14} className={`text-center ${BODY}`} />}
            {i > 0 && <Arrow x={spot.x - 13} y={776} w={13} h={16} />}
          </div>
        )
      })}
    </>
  )
}

export function AdminRequirements() {
  return (
    <>
      <Card x={1312} y={390} w={352} h={446} tone="blue" />
      <Pill x={1314} y={372} w={347} h={36}>
        <ClipboardText size={28} weight="fill" />
        <span style={{ fontSize: 19 }}>{ADMIN.requirementsTitle}</span>
      </Pill>
      {ADMIN_REQUIREMENTS.map((row) => (
        <div key={row.label}>
          <Check x={1334} y={row.y} size={23} />
          <Lines text={row.label} x={1355} y={row.y - 12} w={row.valueX - 1355} size={fit(row.label, row.valueX - 1367, 12.6)} leading={17} className={STRONG} />
          <Lines text={":"} x={row.valueX} y={row.y - 12} w={8} size={12.6} leading={17} className={STRONG} />
          <Lines text={row.value} x={row.valueX + 11} y={row.y - 12} w={1656 - row.valueX} size={fit(row.value, 1660 - row.valueX, 12.4)} leading={17} className={BODY} />
        </div>
      ))}
    </>
  )
}

const OUTCOME_SPOTS = [
  { art: ASSETS.adminAccessOutcome, x: 336, w: 60, textX: 412 },
  { art: ASSETS.adminVisibility, x: 582, w: 44, textX: 640 },
  { art: ASSETS.adminProactive, x: 846, w: 38, textX: 905 },
  { art: ASSETS.adminAvailability, x: 1118, w: 46, textX: 1178 },
  { art: ASSETS.adminContinuous, x: 1369, w: 43, textX: 1434 },
] as const

export function AdminOutcomes() {
  return (
    <>
      <div className="rounded-[14px] bg-[#f7fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(12, 844, 1652, 62)} />
      <Pill x={13} y={854} w={301} h={42} className="bg-[linear-gradient(180deg,#1d7a14,#0d5408)]">
        <Target size={38} weight="bold" />
        <span style={{ fontSize: 22 }}>{ADMIN.outcomesTitle}</span>
      </Pill>
      {ADMIN_OUTCOMES.map((outcome, i) => {
        const spot = OUTCOME_SPOTS[i]
        return (
          <div key={outcome.id}>
            <Art src={spot.art} x={spot.x} y={855} w={spot.w} h={42} />
            <Lines text={outcome.text} x={spot.textX} y={856} w={250} size={fit(outcome.text, 1658 - spot.textX, 14.6)} leading={20} className={STRONG} />
            {i > 0 && <span className="bg-[#c4dbf5]" style={at(spot.x - 24, 854, 1.5, 44)} />}
          </div>
        )
      })}
      <div className="rounded-full bg-[#eef5fe] ring-[1.5px] ring-[#c4dbf5]" style={at(14, 909, 1648, 29)} />
      <Info size={24} weight="fill" className="absolute text-[#0a4296]" style={{ left: 30, top: 911 }} />
      <p className="absolute m-0 whitespace-nowrap font-semibold text-[#10192f]" style={{ left: 62, top: 913, fontSize: 13.8, lineHeight: "21px" }}>
        <strong className="font-extrabold text-[#0b1f55]">{ADMIN.importantLabel}</strong> {ADMIN.important}
      </p>
    </>
  )
}
