/** Deployment, service levels and KPI targets. Targets are the figures stated in the RFP. */
import { motion } from "motion/react"
import { RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Rise, t } from "@/components/showcase"
import { ArrowRight, ArrowsClockwise, Bell, Calculator, ChartLineUp, CheckCircle, ClipboardText, Code, Database, FileText, Gear, MagnifyingGlass, Monitor, RocketLaunch, ShieldCheck, UsersThree, Wrench, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 24 }
const TITLE = "Karnataka MSME Portal –"
const DARK = "bg-[linear-gradient(115deg,#041a4d,#0a3a94_55%,#5b21b6)]"
const CARD = "rounded-[24px] bg-white shadow-[0_16px_34px_rgba(6,25,70,0.16)]"

export function GoLiveSlide({ beat }: { beat: number }) {
  const stages: [KctuIcon, string, string, string, string][] = [
    [Gear, "Build", "Development and unit testing", "Agency", "#2f7bff"],
    [ClipboardText, "Test", "System and integration testing", "Agency", "#8b5cf6"],
    [UsersThree, "Accept", "User acceptance testing", "KCTU / Dept", "#14b8c6"],
    [ShieldCheck, "Secure", "VAPT with zero critical or high issues", "CERT-In auditor", "#ff8a3d"],
    [RocketLaunch, "Go-Live", "Deployed to production", "Agency + KCTU", "#22b573"],
    [Monitor, "Operate", "Monitoring, support and updates", "Agency", "#0a52d6"],
  ]
  return (
    <RefSlide titleLeft={TITLE} titleRight="From Build to Live" subtitle="Each release passes the same gates before it reaches users" layout={LAYOUT}>
      <div className={`rounded-[28px] ${DARK}`} style={at(36, 182, 1600, 560)} />
      <span className="rounded-full bg-white/20" style={at(130, 369, 1412, 8)} />
      <motion.span className="absolute rounded-full bg-[#ffc43c]" style={{ left: 130, top: 369, height: 8 }} initial={false} animate={{ width: beat >= 1 ? 1412 : 0 }} transition={t(1.8)} />
      {stages.map(([Icon, title, note, who, color], i) => {
        const x = 60 + i * 260
        return (
          <Rise key={title} show={beat >= 1} delay={i * 0.25} className="absolute flex flex-col items-center text-center text-white" style={{ left: x, top: 308, width: 252 }}>
            <span className="relative flex size-[130px] items-center justify-center rounded-full ring-[8px] ring-white/85 shadow-[0_18px_34px_rgba(0,0,0,0.4)]" style={{ background: color }}>
              <Icon size={68} weight="duotone" />
            </span>
            <span className="mt-5 text-[34px] font-extrabold">{title}</span>
            <span className="mt-1 h-[62px] px-2 text-[19px] leading-[25px] font-semibold text-[#cfe0ff]">{note}</span>
            <span className="mt-4"><RolePill role={who} /></span>
          </Rise>
        )
      })}
      <Rise show={beat >= 1} delay={1.6} className="absolute flex justify-center gap-5" style={{ left: 60, top: 214, width: 1552 }}>
        {["Release 1", "Release 2"].map((name) => (
          <span key={name} className="rounded-full bg-white/15 px-8 py-1.5 text-[22px] font-extrabold text-white ring-1 ring-white/35">{name} ↻ same six stages</span>
        ))}
      </Rise>
      {([[Database, "Hosted on MeitY-empanelled cloud", "#0a52d6"], [Monitor, "Separate test and live environments", "#4f1d9e"], [ArrowsClockwise, "Backups and disaster recovery", "#0a7a48"]] as const).map(([Icon, text, color], i) => (
        <Rise key={text} show={beat >= 2} delay={i * 0.15} className={`absolute flex items-center gap-4 px-6 ${CARD}`} style={{ left: 60 + i * 524, top: 776, width: 504, height: 118 }}>
          <span className="flex size-[70px] shrink-0 items-center justify-center rounded-2xl text-white" style={{ background: color }}><Icon size={40} weight="duotone" /></span>
          <span className="text-[24px] leading-[30px] font-extrabold text-[#0b1f55]">{text}</span>
        </Rise>
      ))}
    </RefSlide>
  )
}

export function PromisesSlide({ beat }: { beat: number }) {
  const cards: [string, string, string, string, string][] = [
    ["99.5%", "uptime", "Available 24 × 7", "#2f7bff", "#0a3fb0"],
    ["≤ 4 sec", "home page load", "Measured at 1 Mbps", "#8b5cf6", "#4f1d9e"],
    ["+20%", "extra traffic", "Above target, without slowing", "#22b573", "#0a7a48"],
    ["Zero", "security breaches", "And zero privacy violations", "#ff8a3d", "#d9480a"],
  ]
  const fixes: [string, number, string][] = [["Critical", 2, "#c4121a"], ["High", 3, "#e2500a"], ["Medium", 4, "#d99a0b"], ["Low", 5, "#0a7a48"]]
  return (
    <RefSlide titleLeft={TITLE} titleRight="Service Levels We Commit To" subtitle="Speed, availability, capacity and safety, from go-live" layout={LAYOUT}>
      {cards.map(([value, label, note, from, to], i) => (
        <Rise key={label} show={beat >= 1} delay={i * 0.15} className="absolute flex flex-col items-center justify-center rounded-[28px] text-white shadow-[0_22px_40px_rgba(6,25,70,0.3)]" style={{ left: 40 + i * 402, top: 190, width: 386, height: 330, background: `linear-gradient(150deg,${from},${to})` }}>
          <span className="text-[82px] leading-[92px] font-extrabold whitespace-nowrap">{value}</span>
          <span className="text-[30px] font-extrabold">{label}</span>
          <span className="mt-4 rounded-full bg-white/20 px-5 py-1 text-[19px] font-bold">{note}</span>
        </Rise>
      ))}
      <Rise show={beat >= 2} className={`absolute ${CARD}`} style={{ left: 40, top: 550, width: 1592, height: 360 }}>
        <p className="m-0 flex items-center gap-3 px-8 pt-5 text-[28px] font-extrabold text-[#0b1f55]">
          <Wrench size={34} weight="fill" className="text-[#0a52d6]" />
          Bugs fixed within (working days)
          <span className="ml-auto text-[20px] font-bold text-[#6b7894]">Target: at least 99% resolved in time</span>
        </p>
        {fixes.map(([name, days, color], i) => (
          <div key={name} className="mt-4 flex items-center gap-6 px-8">
            <span className="w-[140px] text-[24px] font-extrabold" style={{ color }}>{name}</span>
            <div className="h-[44px] flex-1 rounded-full bg-[#eef3fb]">
              <motion.div className="flex h-full items-center justify-end rounded-full pr-5 text-[24px] font-extrabold whitespace-nowrap text-white" style={{ background: color }} initial={false} animate={{ width: beat >= 2 ? `${days * 20}%` : "0%" }} transition={t(0.8, i * 0.15)}>
                {days} days
              </motion.div>
            </div>
          </div>
        ))}
      </Rise>
    </RefSlide>
  )
}

export function GrowthSlide({ beat }: { beat: number }) {
  const bars: [string, number][] = [["Q1", 2.5], ["Q2", 2.5], ["Q3", 3], ["Q4", 3], ["Q5", 3.5], ["Q6", 3.5], ["Q7", 4], ["Q8", 4]]
  const tiles: [KctuIcon, string, string, string][] = [
    [FileText, "20 → 30 lakh", "page views a month, year 1 → year 2", "#0a52d6"],
    [ChartLineUp, "≤ 30%", "bounce rate, from quarter 3", "#4f1d9e"],
    [ClipboardText, "10+", "new blogs or articles a month", "#0a7a48"],
    [MagnifyingGlass, "Top 3", "Google rank for at least 20 keywords; first page for 33%", "#d9480a"],
  ]
  return (
    <RefSlide titleLeft={TITLE} titleRight="Growth Targets" subtitle="Visitors, engagement and search visibility, tracked from go-live" layout={LAYOUT}>
      <div className={`rounded-[28px] ${DARK} shadow-[0_22px_44px_rgba(6,25,70,0.3)]`} style={at(40, 188, 960, 722)} />
      <p className="m-0 text-[30px] font-extrabold text-white" style={at(80, 214, 880, 44)}>Unique visitors a month <span className="text-[#ffc43c]">(lakh)</span></p>
      {bars.map(([quarter, value], i) => {
        const height = value * 135
        return (
          <div key={quarter} className="absolute flex flex-col items-center justify-end" style={{ left: 86 + i * 110, top: 270, width: 90, height: 620 }}>
            <Rise show={beat >= 1} delay={0.3 + i * 0.1}><span className="text-[30px] font-extrabold text-white">{value}</span></Rise>
            <motion.div className="mt-2 w-full rounded-t-[16px] bg-[linear-gradient(180deg,#ffc43c,#ff8a3d)]" initial={false} animate={{ height: beat >= 1 ? height : 0 }} transition={t(0.8, i * 0.1)} />
            <span className="mt-3 text-[22px] font-extrabold text-[#cfe0ff]">{quarter}</span>
          </div>
        )
      })}
      {tiles.map(([Icon, value, note, color], i) => (
        <Rise key={value} show={beat >= 2} delay={i * 0.15} className={`absolute flex items-center gap-6 border-l-[12px] px-7 ${CARD}`} style={{ left: 1030, top: 188 + i * 184, width: 602, height: 168, borderColor: color }}>
          <span className="flex size-[84px] shrink-0 items-center justify-center rounded-2xl text-white" style={{ background: color }}><Icon size={48} weight="duotone" /></span>
          <div>
            <p className="m-0 text-[42px] leading-[50px] font-extrabold" style={{ color }}>{value}</p>
            <p className="m-0 text-[20px] leading-[26px] font-bold text-[#33456b]">{note}</p>
          </div>
        </Rise>
      ))}
    </RefSlide>
  )
}

export function MeetSlide({ beat }: { beat: number }) {
  const loop: [KctuIcon, string, string, string, number, number][] = [
    [Monitor, "Monitor", "Speed checked every 10 minutes, uptime reported weekly", "#0a52d6", 596, 190],
    [Bell, "Alert", "Integrated alerts reach the support team", "#d9480a", 1072, 372],
    [Wrench, "Fix", "Service desk resolves by severity", "#4f1d9e", 894, 690],
    [FileText, "Report", "Monthly and quarterly performance reports", "#0a7a48", 298, 690],
    [UsersThree, "Review", "KCTU reviews and agrees the actions", "#0b6b8f", 120, 372],
  ]
  return (
    <RefSlide titleLeft={TITLE} titleRight="How We Meet the Targets" subtitle="One loop that runs through operations and maintenance" layout={LAYOUT}>
      <svg className="absolute" style={{ left: 0, top: 0 }} width="1672" height="941" fill="none">
        <motion.ellipse cx="836" cy="540" rx="520" ry="290" stroke="#9db4dd" strokeWidth="8" strokeDasharray="18 16" initial={false} animate={{ opacity: beat >= 1 ? 1 : 0 }} transition={t(0.8)} />
      </svg>
      <Rise show={beat >= 1} className={`absolute flex flex-col items-center justify-center rounded-full text-white shadow-[0_24px_50px_rgba(6,25,70,0.35)] ${DARK}`} style={{ left: 691, top: 395, width: 290, height: 290 }}>
        <ArrowsClockwise size={80} weight="bold" className="text-[#ffc43c]" />
        <span className="mt-2 text-center text-[30px] leading-[36px] font-extrabold">Agency<br />and KCTU</span>
      </Rise>
      {loop.map(([Icon, title, note, color, x, y], i) => (
        <Rise key={title} show={beat >= 1} delay={0.3 + i * 0.25} className={`absolute flex items-center gap-4 px-5 ${CARD}`} style={{ left: x, top: y, width: 480, height: 138, borderTop: `10px solid ${color}` }}>
          <span className="flex size-[78px] shrink-0 items-center justify-center rounded-full text-white" style={{ background: color }}><Icon size={44} weight="duotone" /></span>
          <div>
            <p className="m-0 text-[29px] font-extrabold text-[#0b1f55]">{title}</p>
            <p className="m-0 text-[18px] leading-[23px] font-bold text-[#4a5a78]">{note}</p>
          </div>
        </Rise>
      ))}
      <Rise show={beat >= 2} className="absolute flex items-center justify-center gap-4" style={{ left: 40, top: 856, width: 1592, height: 62 }}>
        <span className="text-[22px] font-extrabold text-[#8d1d2c]">Our methods:</span>
        {["Caching for faster pages", "Added server capacity under load", "Tested backups", "Regular security patching"].map((item) => (
          <span key={item} className="flex items-center gap-2 rounded-full bg-[#eef5fe] px-5 py-2 text-[20px] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]">
            <ArrowRight size={20} weight="bold" className="text-[#0a52d6]" />
            {item}
          </span>
        ))}
      </Rise>
    </RefSlide>
  )
}

export function AiDeliverySlide({ beat }: { beat: number }) {
  const stages: [KctuIcon, string, string, string, string, string, string][] = [
    [ClipboardText, "Plan", "Our in-house AI tools", "Break requirements into tasks and a schedule", "Project manager", "#2f7bff", "#0a3fb0"],
    [Calculator, "Estimate", "Our in-house AI tools", "Size the effort for each module", "Technical lead", "#8b5cf6", "#4f1d9e"],
    [Code, "Build", "Claude and Cursor", "Help developers write and review code", "Developers and technical lead", "#ff8a3d", "#d9480a"],
    [FileText, "Document", "Our in-house AI tools", "Draft design documents and manuals", "Team reviewer", "#22b573", "#0a7a48"],
  ]
  return (
    <RefSlide titleLeft={TITLE} titleRight="How AI Speeds Up Our Delivery" subtitle="AI tools at each stage of the work, with a named person checking" layout={LAYOUT}>
      {stages.map(([Icon, title, tool, help, checker, from, to], i) => {
        const x = 40 + i * 406
        return (
          <Rise key={title} show={beat >= i + 1} className={`absolute flex flex-col items-center overflow-hidden text-center ${CARD}`} style={{ left: x, top: 190, width: 374, height: 596 }}>
            <div className="relative flex h-[240px] w-full flex-col items-center justify-center overflow-hidden text-white" style={{ background: `linear-gradient(150deg,${from},${to})` }}>
              <Icon size={210} weight="fill" className="absolute -right-10 -bottom-12 opacity-15" />
              <span className="flex size-[112px] items-center justify-center rounded-full bg-white/20 ring-4 ring-white/40">
                <Icon size={66} weight="duotone" />
              </span>
              <span className="mt-4 text-[40px] font-extrabold">{title}</span>
            </div>
            <span className="mt-7 rounded-full px-5 py-1.5 text-[22px] font-extrabold whitespace-nowrap text-white" style={{ background: to }}>{tool}</span>
            <p className="m-0 mt-7 h-[100px] px-7 text-[26px] leading-[34px] font-extrabold text-[#0b1f55]">{help}</p>
            <div className="mt-auto w-full border-t-2 border-dashed border-[#c4d6f0] bg-[#f4f7fc] py-4">
              <p className="m-0 text-[17px] font-bold text-[#6b7894]">Checked by</p>
              <p className="m-0 flex items-center justify-center gap-2 text-[22px] font-extrabold text-[#0b1f55]">
                <CheckCircle size={26} weight="fill" style={{ color: to }} />
                {checker}
              </p>
            </div>
          </Rise>
        )
      })}
      {[0, 1, 2].map((i) => (
        <Rise key={i} show={beat >= i + 2} className="absolute z-10 flex size-[56px] items-center justify-center rounded-full bg-white text-[#0a52d6] shadow-[0_8px_18px_rgba(6,25,70,0.3)]" style={{ left: 402 + i * 406, top: 282 }}>
          <ArrowRight size={30} weight="bold" />
        </Rise>
      ))}
      <Rise show={beat >= 5} className={`absolute flex items-center justify-center gap-5 rounded-[24px] text-[32px] font-extrabold text-white shadow-[0_18px_36px_rgba(6,25,70,0.3)] ${DARK}`} style={{ left: 40, top: 812, width: 1592, height: 96 }}>
        <UsersThree size={50} weight="fill" className="text-[#ffc43c]" />
        AI assists; our people review and approve every output
      </Rise>
    </RefSlide>
  )
}
