/** Event execution slide panels. Positions are in the 1672×941 pixel space of slide-20-reference.jpg. */
import { ASSETS } from "@/content/registry"
import { EXECUTION, EXECUTION_ATTENDANCE, EXECUTION_OUTCOMES, EXECUTION_RATINGS, EXECUTION_ROLES, EXECUTION_STEPS } from "@/content/facts"
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { CheckCircle, Target, UsersThree } from "@/lib/icons"

const BLUE = { fill: "#eef6fe", ring: "#c2dcf6", badge: "#0a4296" }
const PURPLE = { fill: "#f6effd", ring: "#ddc6f3", badge: "#4f1d9e" }

const CARDS = [
  { x: 10, w: 253, cx: 65, cy: 218, titleX: 169, textX: 130, textY: 442, size: 17, leading: 24.6, tone: BLUE, art: { src: ASSETS.execConduct, x: 38, y: 276, w: 184, h: 152 } },
  { x: 277, w: 309, cx: 346, cy: 222, titleX: 456, textX: 0, textY: 0, size: 0, leading: 0, tone: PURPLE, art: { src: ASSETS.execPhone, x: 292, y: 268, w: 122, h: 188 } },
  { x: 600, w: 258, cx: 650, cy: 221, titleX: 756, textX: 735, textY: 444, size: 17, leading: 25, tone: BLUE, art: { src: ASSETS.execRecords, x: 618, y: 288, w: 204, h: 140 } },
  { x: 868, w: 243, cx: 906, cy: 219, titleX: 1018, textX: 992, textY: 441, size: 16.8, leading: 24.6, tone: { fill: "#fff6ea", ring: "#f7dcb4", badge: "#f47a12" }, art: { src: ASSETS.execCertificate, x: 896, y: 284, w: 194, h: 152 } },
  { x: 1125, w: 230, cx: 1175, cy: 219, titleX: 1275, textX: 1242, textY: 441, size: 16.6, leading: 24.6, tone: PURPLE, art: { src: ASSETS.execFeedback, x: 1144, y: 262, w: 188, h: 172 } },
  { x: 1368, w: 294, cx: 1417, cy: 222, titleX: 1551, textX: 1521, textY: 413, size: 16.6, leading: 23.2, tone: { fill: "#eef9ea", ring: "#c4e5ba", badge: "#1c7c10" }, art: { src: ASSETS.execProfile, x: 1388, y: 266, w: 262, h: 142 } },
]

const ARROWS = [253, 588, 848, 1107, 1348]

/** Steps `from`..`to` (zero-based, inclusive) with the arrows leading into them. */
export function ExecutionSteps({ from, to }: { from: number; to: number }) {
  return (
    <>
      {EXECUTION_STEPS.slice(from, to + 1).map((step, i) => {
        const index = from + i
        const card = CARDS[index]
        return (
          <div key={step.id}>
            <div className="rounded-[18px]" style={{ ...at(card.x, 183, card.w, 377), background: card.tone.fill, boxShadow: `inset 0 0 0 1.5px ${card.tone.ring}` }} />
            <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(card.cx - 26, card.cy - 26, 52, 52), background: card.tone.badge, fontSize: 30 }}>
              {index + 1}
            </span>
            <Lines text={step.title} x={card.titleX - 130} y={192} w={260} size={21} leading={26} className="text-center font-extrabold text-[#0b1f55]" />
            <Art {...card.art} />
            {step.text ? (
              <Lines text={step.text} x={card.textX - 150} y={card.textY} w={300} size={card.size} leading={card.leading} className="text-center font-semibold text-[#10192f]" />
            ) : (
              <AttendanceOptions />
            )}
            {index > 0 && (
              <svg className="absolute" style={at(ARROWS[index - 1], 337, 34, 32)} viewBox="0 0 34 32" fill="#1266d6">
                <path d="M0 9h17V0l17 16-17 16v-9H0z" />
              </svg>
            )}
          </div>
        )
      })}
    </>
  )
}

function AttendanceOptions() {
  return (
    <>
      {EXECUTION_ATTENDANCE.map((item, row) => (
        <div key={item}>
          <CheckCircle weight="fill" size={29} className="absolute text-[#1f8a12]" style={{ left: 419, top: [290, 333, 387][row] }} />
          <Lines text={item} x={456} y={[293, 326, 380][row]} w={128} size={15.3} leading={23.5} className="font-semibold text-[#10192f]" />
        </div>
      ))}
    </>
  )
}

function Column({ x, w, title, fill }: { x: number; w: number; title: string; fill: string }) {
  return (
    <>
      <div className="rounded-[10px] bg-white ring-[1.5px] ring-[#d3e2f5]" style={at(x, 645, w, 264)} />
      <div className="flex items-center justify-center rounded-t-[10px] font-extrabold text-[#0b1f55]" style={{ ...at(x, 645, w, 36), background: fill, fontSize: 17 }}>
        {title}
      </div>
    </>
  )
}

export function ExecutionScreensPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f8fbff] ring-[1.5px] ring-[#c4dbf5]" style={at(10, 612, 695, 306)} />
      <Pill x={32} y={587} w={350} h={43}>{EXECUTION.screensTitle}</Pill>

      <Column x={28} w={188} title={EXECUTION.qrTitle} fill="#d6e8fc" />
      <Art src={ASSETS.execQr} x={58} y={692} w={126} h={152} />
      <div className="rounded-[12px] bg-[#dcf2d5]" style={at(47, 844, 150, 56)} />
      <CheckCircle weight="fill" size={36} className="absolute text-[#1f8a12]" style={{ left: 57, top: 850 }} />
      <Lines text={EXECUTION.qrMarked} x={92} y={846} w={104} size={15} leading={24} className="text-center font-extrabold text-[#0b1f55]" />

      <Column x={228} w={256} title={EXECUTION.certificateTitle} fill="#e8ddf9" />
      <Art src={ASSETS.execSample} x={234} y={704} w={242} h={204} />

      <Column x={493} w={197} title={EXECUTION.feedbackTitle} fill="#d6e8fc" />
      <Lines text={EXECUTION.feedbackQuestion} x={493} y={708} w={197} size={14} leading={22} className="text-center font-extrabold text-[#0b1f55]" />
      {EXECUTION_RATINGS.map((rating, i) => {
        const y = [756, 792, 828, 863][i]
        return (
          <div key={rating}>
            <span className="rounded-full border-[2.5px]" style={{ ...at(521, y - 11, 23, 23), borderColor: i === 0 ? "#1f8a12" : "#1d3f8f" }} />
            {i === 0 && <span className="rounded-full bg-[#1f8a12]" style={at(526.5, y - 5.5, 12, 12)} />}
            <Lines text={rating} x={556} y={y - 11} w={120} size={15.5} leading={22} className="font-semibold text-[#10192f]" />
          </div>
        )
      })}
    </>
  )
}

const ROLE_STYLE = {
  ia: { fill: "#f4f9ff", icon: ASSETS.execRoleIa, y: 636, h: 55, iy: 640, ny: 641, ty: 637 },
  msme: { fill: "#f3ecfc", icon: ASSETS.execRoleMsme, y: 693, h: 57, iy: 699, ny: 698, ty: 699 },
  portal: { fill: "#fff6e8", icon: ASSETS.execRolePortal, y: 755, h: 74, iy: 765, ny: 763, ty: 757 },
  dic: { fill: "#eeedfb", icon: ASSETS.execRoleDic, y: 834, h: 70, iy: 841, ny: 842, ty: 842 },
} as const

export function ExecutionRolesPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-white ring-[1.5px] ring-[#cfe3cb]" style={at(722, 609, 492, 307)} />
      <Pill x={726} y={586} w={314} h={46} className="bg-[linear-gradient(180deg,#2f8a1c,#135c0c)]">
        <UsersThree size={40} weight="fill" />
        {EXECUTION.rolesTitle}
      </Pill>
      {EXECUTION_ROLES.map((role) => {
        const style = ROLE_STYLE[role.id]
        return (
          <div key={role.id}>
            <div className="rounded-[8px]" style={{ ...at(728, style.y, 481, style.h), background: style.fill }} />
            <Art src={style.icon} x={737} y={style.iy} w={56} h={46} />
            <Lines text={role.name} x={814} y={style.ny} w={160} size={15.9} leading={22.5} className="font-extrabold text-[#0b1f55]" />
            <span className="bg-[#9db2d6]" style={at(977, style.y + 9, 1.5, style.h - 18)} />
            <Lines text={role.text} x={991} y={style.ty} w={220} size={16.2} leading={22} className="font-semibold text-[#10192f]" />
          </div>
        )
      })}
    </>
  )
}

const OUTCOME_ROWS = [
  { check: 671, text: 648 },
  { check: 721, text: 709 },
  { check: 763, text: 751 },
  { check: 803, text: 791 },
  { check: 860, text: 836 },
]

export function ExecutionOutcomesPanel() {
  return (
    <>
      <div className="rounded-[16px] bg-[#f4fbf2] ring-[1.5px] ring-[#c4e5ba]" style={at(1235, 612, 427, 306)} />
      <Pill x={1242} y={585} w={319} h={47}>
        <Target size={40} weight="bold" />
        {EXECUTION.outcomesTitle}
      </Pill>
      {EXECUTION_OUTCOMES.map((text, i) => (
        <div key={text}>
          <CheckCircle weight="fill" size={36} className="absolute text-[#1f8a12]" style={{ left: 1255, top: OUTCOME_ROWS[i].check - 18 }} />
          <Lines text={text} x={1304} y={OUTCOME_ROWS[i].text} w={355} size={16.6} leading={23} className="font-semibold text-[#10192f]" />
        </div>
      ))}
    </>
  )
}
