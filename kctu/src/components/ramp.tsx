/** RAMP slide panels. Positions are in the 1672×941 pixel space of slide-17-reference.jpg. */
import { Art, at, Lines, Pill } from "@/components/refSlide"
import { ASSETS } from "@/content/registry"
import {
  RAMP,
  RAMP_ALLOCATIONS,
  RAMP_INTERVENTIONS,
  RAMP_LEVELS,
  RAMP_NOTES,
  RAMP_OUTCOMES,
  RAMP_READY_EXAMPLE,
  RAMP_STEPS,
  RAMP_TARGET_ROWS,
} from "@/content/facts"
import { CheckCircle, Coins, Info, Prohibit, Target } from "@/lib/icons"

const STEP_TONE = {
  blue: { card: "#eef6fe", ring: "#b9d8f6", badge: "#0a4aa6", title: "#0b2f73" },
  purple: { card: "#f6effd", ring: "#dcc8f2", badge: "#5a1f9e", title: "#4a1686" },
  green: { card: "#eff9ec", ring: "#c6e6bd", badge: "#2c8a14", title: "#14561a" },
  orange: { card: "#fff4ea", ring: "#f8d6b4", badge: "#f47a12", title: "#0b2f73" },
  violet: { card: "#f4effc", ring: "#d8ccf0", badge: "#4b23a0", title: "#0b2f73" },
  leaf: { card: "#eff9ee", ring: "#c3e4bf", badge: "#2c8a14", title: "#14561a" },
} as const

const CARD_X = [13, 294, 560, 851, 1117, 1394]
const CARD_W = [268, 260, 280, 254, 265, 266]
const BADGE_X = [43, 321, 575, 871, 1145, 1406]
const TITLE_X = [98, 376, 638, 925, 1204, 1475]

export function RampProcessPanel() {
  return (
    <>
      <div className="rounded-[18px] ring-[1.5px] ring-[#c4dbf5]" style={at(6, 198, 1660, 332)} />
      <Pill x={29} y={170} w={545} h={36}>{RAMP.process}</Pill>

      {RAMP_STEPS.map((step, i) => {
        const tone = STEP_TONE[step.tone]
        return (
          <div key={step.id}>
            <div className="rounded-[14px]" style={{ ...at(CARD_X[i], 216, CARD_W[i], 305), background: tone.card, boxShadow: `inset 0 0 0 1.5px ${tone.ring}` }} />
            <span className="flex items-center justify-center rounded-full font-extrabold text-white" style={{ ...at(BADGE_X[i], 224, 46, 46), background: tone.badge, fontSize: 30 }}>
              {step.n}
            </span>
            <p className="absolute font-extrabold whitespace-pre" style={{ left: TITLE_X[i], top: step.n === 5 ? 232 : 223, fontSize: step.n === 5 ? 18.5 : 17, lineHeight: "25px", color: tone.title }}>
              {step.title}
            </p>
          </div>
        )
      })}

      {/* 1 — configure */}
      <Art src={ASSETS.rampLaptopSetup} x={36} y={286} w={226} h={130} />
      <div className="rounded-[10px] bg-white/80" style={at(35, 429, 228, 78)} />
      <Lines text={RAMP_STEPS[0].text} x={13} y={436} w={268} size={16.5} leading={21} className="text-center font-semibold text-[#10234d]" />

      {/* 2 — intervention master */}
      <Art src={ASSETS.rampClipboard} x={316} y={288} w={84} h={128} />
      {RAMP_INTERVENTIONS.map((name, i) => (
        <p key={name} className="flex items-center rounded-[6px] bg-white pl-2.5 font-bold whitespace-nowrap text-[#10234d]" style={{ ...at(399, 301 + i * 34.5, 144, 30), fontSize: 14 }}>
          {name}
        </p>
      ))}
      <Lines text={RAMP_STEPS[1].text} x={294} y={434} w={260} size={16} leading={22} className="text-center font-semibold text-[#10234d]" />

      {/* 3 — component tree */}
      <svg className="absolute" style={at(560, 216, 280, 305)} viewBox="560 216 280 305" fill="none" stroke="#1d3f8f" strokeWidth="1.8">
        <path d="M704 318V336M639 349V336H770V349M639 375V386M607 398V386H671V398M770 375V386M738 398V386H802V398" />
      </svg>
      <TreeNode x={631} y={289} w={146} h={30} fill="#4a2296" label="Intervention" />
      <TreeNode x={592} y={348} w={95} h={28} fill="#1558c8" label="Component" />
      <TreeNode x={721} y={348} w={97} h={28} fill="#1558c8" label="Component" />
      {[578, 643, 709, 774].map((x, i) => (
        <TreeNode key={x} x={x} y={398} w={56} h={30} fill="#6a45b8" label={`Sub ${(i % 2) + 1}`} />
      ))}
      <Lines text={RAMP_STEPS[2].text} x={560} y={437} w={280} size={16} leading={20.5} className="text-center font-semibold text-[#10234d]" />

      {/* 4 — targets */}
      <div className="rounded-[14px] bg-white" style={at(862, 281, 236, 80)} />
      <div className="rounded-[14px] bg-white" style={at(862, 364, 236, 82)} />
      <Art src={ASSETS.rampPhysical} x={870} y={290} w={64} h={66} />
      <Art src={ASSETS.rampCoins} x={870} y={375} w={68} h={61} />
      <Lines text="Physical Target" x={944} y={292} w={150} size={17} leading={22} className="font-extrabold text-[#0b1f55]" />
      <Lines text={"(e.g., MSMEs, events,\nactivities)"} x={946} y={317} w={150} size={14} leading={18} className="font-semibold text-[#10234d]" />
      <Lines text="Financial Target" x={949} y={375} w={146} size={17} leading={22} className="font-extrabold text-[#0b1f55]" />
      <Lines text={"(e.g., approved budget,\nCentral / State share)"} x={949} y={400} w={148} size={13.5} leading={18} className="font-semibold text-[#10234d]" />

      {/* 5 — allocation */}
      <Art src={ASSETS.rampMap} x={1128} y={278} w={104} h={173} />
      {RAMP_ALLOCATIONS.map((label, i) => (
        <div key={label} className="flex items-center gap-2 border-b border-[#d6cdee] font-bold whitespace-nowrap text-[#10234d]" style={{ ...at(1236, 287 + i * 26.4, 137, 26), fontSize: 13 }}>
          <CheckCircle weight="fill" size={22} className="shrink-0 text-[#1f8a12]" />
          {label}
        </div>
      ))}

      {/* 6 — ready */}
      <Art src={ASSETS.rampLaptopReady} x={1422} y={282} w={206} h={122} />
      <Lines text={RAMP_STEPS[5].text} x={1394} y={415} w={266} size={16} leading={19} className="text-center font-semibold text-[#10234d]" />
      <Lines text={RAMP_READY_EXAMPLE} x={1394} y={492} w={266} size={14} leading={18} className="text-center font-semibold text-[#10234d]" />

      {[281, 547, 838, 1102, 1376].map((x) => (
        <svg key={x} className="absolute" style={at(x, 337, 32, 36)} viewBox="0 0 32 36" fill="#1673e6">
          <path d="M0 11h15V2l17 16-17 16v-9H0z" />
        </svg>
      ))}
    </>
  )
}

function TreeNode({ x, y, w, h, fill, label }: { x: number; y: number; w: number; h: number; fill: string; label: string }) {
  return (
    <span className="flex items-center justify-center rounded-[5px] font-bold whitespace-nowrap text-white" style={{ ...at(x, y, w, h), background: fill, fontSize: 15 }}>
      {label}
    </span>
  )
}

const LEVEL_SHAPES = [
  { y: 594, h: 58, top: 164, bottom: 122, fill: "#eadcfa", icon: ASSETS.rampLevelProgramme, ix: 158, tx: 205, tw: 210, color: "#3d1680" },
  { y: 655, h: 55, top: 120, bottom: 85, fill: "#d8eafd", icon: ASSETS.rampLevelInterventions, ix: 143, tx: 219, tw: 200, color: "#0b2f73" },
  { y: 713, h: 53, top: 83, bottom: 53, fill: "#fdf1c4", icon: ASSETS.rampLevelComponents, ix: 121, tx: 212, tw: 240, color: "#0b1f55" },
  { y: 769, h: 57, top: 51, bottom: 18, fill: "#dcf1d2", icon: ASSETS.rampLevelSub, ix: 99, tx: 191, tw: 300, color: "#0b1f55" },
]

/** `top` and `bottom` are the left edge of each pyramid tier; the pyramid is centred on x = 275. */
export function RampStructurePanel() {
  return (
    <>
      <div className="rounded-[18px] bg-white/70 ring-[1.5px] ring-[#c4dbf5]" style={at(6, 558, 528, 274)} />
      <Pill x={60} y={543} w={388} h={38}>{RAMP.structure}</Pill>
      <svg className="absolute" style={at(0, 590, 550, 240)} viewBox="0 590 550 240">
        {LEVEL_SHAPES.map((s) => (
          <path key={s.y} d={`M${s.top} ${s.y}H${550 - s.top}L${550 - s.bottom} ${s.y + s.h}H${s.bottom}Z`} fill={s.fill} />
        ))}
      </svg>
      {RAMP_LEVELS.map((level, i) => {
        const s = LEVEL_SHAPES[i]
        return (
          <div key={level.id}>
            <Art src={s.icon} x={s.ix} y={s.y + 7} w={i > 1 ? 60 : 48} h={45} />
            <div className="absolute text-center whitespace-nowrap" style={{ left: s.tx, top: s.y + 6, width: s.tw, color: s.color }}>
              <p className="font-extrabold" style={{ fontSize: 17.5, lineHeight: "22px" }}>{level.title}</p>
              <p className="font-semibold" style={{ fontSize: 15, lineHeight: "20px" }}>{level.text}</p>
            </div>
          </div>
        )
      })}
    </>
  )
}

const ROW_ICONS = { zed: ASSETS.rampRowZed, lean: ASSETS.rampRowLean, tech: ASSETS.rampRowTech } as const

export function RampTargetsPanel() {
  return (
    <>
      <div className="rounded-[18px] bg-white ring-[1.5px] ring-[#c4dbf5]" style={at(543, 558, 605, 274)} />
      <Pill x={585} y={543} w={377} h={38}>{RAMP.targets}</Pill>

      <div className="rounded-tl-[10px] bg-[#cfe2fa]" style={at(557, 595, 224, 54)} />
      <div className="bg-[linear-gradient(180deg,#2f9a1c,#177208)]" style={at(784, 595, 173, 54)} />
      <div className="rounded-tr-[10px] bg-[linear-gradient(180deg,#fb8a1f,#e96a04)]" style={at(959, 595, 175, 54)} />
      <Lines text="Intervention" x={607} y={609} w={160} size={17} leading={22} className="font-extrabold text-[#0b1f55]" />
      <Target weight="bold" size={38} className="absolute text-white" style={{ left: 791, top: 602 }} />
      <Lines text={"Physical Target\n(Output)"} x={830} y={601} w={122} size={15.5} leading={20} className="text-center font-extrabold text-white" />
      <Coins weight="fill" size={38} className="absolute text-white" style={{ left: 966, top: 603 }} />
      <Lines text={"Financial Target\n(Budget)"} x={1006} y={601} w={125} size={15.5} leading={20} className="text-center font-extrabold text-white" />

      {RAMP_TARGET_ROWS.map((row, i) => {
        const y = 651 + i * 39
        return (
          <div key={row.id}>
            <div className="border-b border-[#c9d8ee]" style={at(557, y, 577, 39)} />
            <Art src={ROW_ICONS[row.id]} x={573} y={y + 2} w={46} h={35} />
            <Lines text={row.name} x={626} y={y + 9} w={160} size={15} leading={22} className="font-extrabold text-[#0b1f55]" />
            <Lines text={row.physical} x={784} y={y + 8} w={173} size={17} leading={23} className="text-center font-extrabold text-[#0b1f55]" />
            <Lines text={row.financial} x={959} y={y + 8} w={175} size={17} leading={23} className="text-center font-extrabold text-[#0b1f55]" />
          </div>
        )
      })}
      <div className="border-x border-[#c9d8ee]" style={at(783, 649, 176, 119)} />

      <div className="rounded-full bg-[#e3f0fd]" style={at(572, 782, 550, 40)} />
      <Info size={34} weight="bold" className="absolute text-[#0b4a9e]" style={{ left: 598, top: 785 }} />
      <Lines text={RAMP.disclaimer} x={640} y={791} w={470} size={14.5} leading={22} className="text-center font-semibold text-[#10234d] italic" />
    </>
  )
}

export function RampOutcomesPanel() {
  return (
    <>
      <div className="rounded-[18px] bg-white/80 ring-[1.5px] ring-[#c4dbf5]" style={at(1161, 558, 500, 274)} />
      <Pill x={1176} y={543} w={280 + 200} h={40}>
        {RAMP.outcomesTitle}
      </Pill>
      <span className="rounded-full bg-white" style={at(1175, 536, 56, 56)} />
      <Art src={ASSETS.rampOutcomes} x={1176} y={537} w={56} h={54} />
      {RAMP_OUTCOMES.map((text, i) => (
        <div key={text} className="flex items-center rounded-[9px] bg-[#eaf6e8] font-semibold whitespace-nowrap text-[#10234d]" style={{ ...at(1178, 598 + i * 35.6, 470, 33), fontSize: 14.8 }}>
          <CheckCircle weight="fill" size={30} className="ml-4 shrink-0 text-[#1f8a12]" />
          <span className="ml-[18px]">{text}</span>
        </div>
      ))}
    </>
  )
}

export function RampNotesBar() {
  return (
    <>
      <div className="rounded-[20px] bg-[#f8f6fe] ring-[1.5px] ring-[#d9d0f2]" style={at(6, 846, 1660, 90)} />
      <div className="flex items-center rounded-full bg-[linear-gradient(180deg,#5b24a8,#3c1079)] pl-4 font-extrabold whitespace-nowrap text-white" style={{ ...at(14, 862, 308, 58), fontSize: 20 }}>
        <Info size={42} weight="bold" className="mr-3 shrink-0" />
        {RAMP.notesTitle}
      </div>
      {[343, 717, 1187].map((x) => (
        <span key={x} className="bg-[#9db2d6]" style={at(x, 860, 1.5, 62)} />
      ))}
      <CheckCircle weight="fill" size={46} className="absolute text-[#1f8a12]" style={{ left: 370, top: 868 }} />
      <Lines text={RAMP_NOTES.covers} x={428} y={869} w={280} size={15} leading={22} className="font-semibold text-[#10234d]" />
      <Prohibit weight="bold" size={44} className="absolute text-[#d3141c]" style={{ left: 739, top: 868 }} />
      <Lines text={RAMP_NOTES.excludes} x={798} y={868} w={380} size={15.5} leading={23} className="font-semibold text-[#10234d]" />
      <CheckCircle weight="fill" size={46} className="absolute text-[#1f8a12]" style={{ left: 1211, top: 866 }} />
      <Lines text={RAMP_NOTES.separate} x={1272} y={867} w={380} size={16} leading={23} className="font-semibold text-[#10234d]" />
    </>
  )
}
