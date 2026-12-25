/** The two showcase screens: portal home page and state dashboard. All figures are sample data. */
import { animate, motion } from "motion/react"
import { useEffect, useState, type ReactNode } from "react"
import { ASSETS } from "@/content/registry"
import { MOCKS } from "@/content/mocks"
import { at, RefSlide } from "@/components/refSlide"
import { asset } from "@/lib/asset"
import { ArrowRight, Bank, Bell, CalendarCheck, ChartBar, Coins, Factory, FileText, GraduationCap, Handshake, MagnifyingGlass, Medal, Recycle, Robot, SquaresFour, Storefront, UsersThree, type KctuIcon } from "@/lib/icons"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")
const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 24 }
const t = (duration: number, delay = 0) => ({ duration: capture ? 0 : duration, delay: capture ? 0 : delay, ease: "easeOut" as const })

function Rise({ show, delay = 0, className, children, style }: { show: boolean; delay?: number; className?: string; children: ReactNode; style?: React.CSSProperties }) {
  return (
    <motion.div className={className} style={style} initial={false} animate={{ opacity: show ? 1 : 0, y: show ? 0 : 26, scale: show ? 1 : 0.97 }} transition={t(0.5, show ? delay : 0)}>
      {children}
    </motion.div>
  )
}

/** A number that counts up when it first shows. */
function Count({ to, show }: { to: number; show: boolean }) {
  const [value, setValue] = useState(capture ? to : 0)
  useEffect(() => {
    if (capture || !show) return
    const run = animate(0, to, { duration: 1.2, ease: "easeOut", onUpdate: (n) => setValue(Math.round(n)) })
    return () => run.stop()
  }, [to, show])
  return <>{value.toLocaleString("en-IN")}</>
}

function Screen({ slide, children }: { slide: { titleRight: string; highlight: string; subtitle: string }; children: ReactNode }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={slide.titleRight} subtitle={`${slide.highlight} ${slide.subtitle}`} layout={LAYOUT}>
      <div className="overflow-hidden rounded-[26px] bg-[#eef3fb] shadow-[0_30px_70px_rgba(6,25,70,0.35)] ring-1 ring-[#b8c9e8]" style={at(36, 180, 1600, 748)}>
        {children}
        <span className="absolute right-4 bottom-3 z-10 rounded-full bg-[#d9540a] px-4 py-1 text-[17px] font-extrabold text-white shadow-lg">Illustrative screen – sample data</span>
      </div>
    </RefSlide>
  )
}

function SideMenu() {
  return (
    <div className="absolute inset-y-0 left-0 flex w-[92px] flex-col items-center gap-7 bg-[linear-gradient(180deg,#041a4d,#2a1470)] pt-6 text-white/60">
      {[SquaresFour, Factory, Coins, CalendarCheck, ChartBar, UsersThree, Robot].map((Icon, i) => (
        <span key={i} className={`flex size-[54px] items-center justify-center rounded-2xl ${i === 0 ? "bg-[linear-gradient(135deg,#ff8a3d,#e2500a)] text-white shadow-lg" : ""}`}>
          <Icon size={30} weight="fill" />
        </span>
      ))}
    </div>
  )
}

function Ring({ percent, show, size = 160, stroke = 22, color = "#22b573", track = "#e6ecf7", delay = 0, children }: { percent: number; show: boolean; size?: number; stroke?: number; color?: string; track?: string; delay?: number; children: ReactNode }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} fill="none" className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} />
        <motion.circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} initial={false} animate={{ strokeDashoffset: show ? c * (1 - percent / 100) : c }} transition={t(1.2, delay)} />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center">{children}</span>
    </div>
  )
}

const CARD = "rounded-[22px] bg-white p-5 shadow-[0_10px_26px_rgba(6,25,70,0.10)]"
const GO = "rounded-full bg-[linear-gradient(90deg,#ff8a3d,#e2500a)] px-6 py-2 text-[18px] font-extrabold whitespace-nowrap text-white shadow-[0_8px_18px_rgba(226,80,10,0.35)]"

const TILES: [KctuIcon, string, string, string, string][] = [
  [Coins, "Schemes", "Find what fits you", "#ff8a3d", "#e2500a"],
  [Bank, "Finance", "Apply to banks", "#2f7bff", "#0a3fb0"],
  [Handshake, "SME Connect", "Meet buyers", "#22b573", "#0a7a48"],
  [FileText, "AI DPR", "Build your report", "#8b5cf6", "#4f1d9e"],
  [GraduationCap, "Training", "Join events", "#14b8c6", "#0b6b8f"],
  [Recycle, "Waste Exchange", "Turn waste to value", "#84cc16", "#3f7d0b"],
]

export function HomeShowcaseSlide({ beat }: { beat: number }) {
  return (
    <Screen slide={MOCKS.mhome}>
      <div className="flex h-[66px] items-center gap-6 bg-white px-8">
        <span className="text-[24px] font-extrabold text-[#06296b]">Karnataka <span className="text-[#e8661a]">MSME</span> Portal</span>
        <div className="ml-6 flex gap-7 text-[18px] font-bold text-[#33456b]">
          {["About", "Policies", "Schemes", "Services", "Events", "Contact"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <span className="ml-auto text-[17px] font-bold text-[#33456b]">A−  A  A+</span>
        <span className="rounded-full bg-[#eef3fb] px-4 py-1 text-[17px] font-extrabold text-[#06296b]">English | ಕನ್ನಡ</span>
        <span className="rounded-full bg-[linear-gradient(90deg,#ff8a3d,#e2500a)] px-6 py-2 text-[18px] font-extrabold text-white">Register with Udyam</span>
      </div>

      <div className="relative h-[388px] overflow-hidden bg-[linear-gradient(115deg,#041a4d_0%,#0a3a94_55%,#5b21b6_100%)]">
        <span className="absolute -top-32 right-[60px] size-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,196,60,0.45),transparent_65%)]" />
        <span className="absolute -bottom-40 left-[300px] size-[420px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.35),transparent_65%)]" />
        <Rise show={beat >= 1} className="absolute top-[34px] left-[52px] w-[830px]">
          <p className="m-0 text-[54px] leading-[62px] font-extrabold text-white">
            Your business can grow
            <br />
            <span className="text-[#ffc43c]">bigger, starting here</span>
          </p>
          <p className="m-0 mt-3 text-[22px] font-semibold text-[#cfe0ff]">Schemes, loans, buyers and training for Karnataka’s MSMEs</p>
          <div className="mt-5 flex h-[66px] w-[760px] items-center gap-3 rounded-full bg-white pr-2 pl-6 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
            <MagnifyingGlass size={28} weight="bold" className="text-[#0a3a94]" />
            <span className="text-[21px] font-semibold text-[#6b7894]">What do you need today?</span>
            <span className="ml-auto flex h-[50px] items-center gap-2 rounded-full bg-[linear-gradient(90deg,#ff8a3d,#e2500a)] px-8 text-[20px] font-extrabold text-white">
              Search <ArrowRight size={22} weight="bold" />
            </span>
          </div>
          <div className="mt-4 flex gap-3">
            {["Machinery loan", "Women-led schemes", "ZED certification"].map((item) => (
              <span key={item} className="rounded-full bg-white/15 px-4 py-1 text-[17px] font-bold text-white ring-1 ring-white/30">{item}</span>
            ))}
          </div>
        </Rise>
        <motion.img
          src={asset(ASSETS.kaMsmeMap)}
          alt=""
          className="absolute top-[4px] right-[190px] h-[376px] w-auto drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]"
          initial={false}
          animate={{ opacity: beat >= 1 ? 1 : 0, scale: beat >= 1 ? 1 : 0.8 }}
          transition={t(0.8, 0.2)}
        />
        {([["New scheme for you", Bell, "top-[50px] right-[36px]"], ["Buyer enquiry received", Storefront, "top-[170px] right-[24px]"], ["Workshop near you", CalendarCheck, "top-[290px] right-[60px]"]] as const).map(([text, Icon, pos], i) => (
          <Rise key={text} show={beat >= 1} delay={0.6 + i * 0.25} className={`absolute flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_14px_30px_rgba(0,0,0,0.35)] ${pos}`}>
            <span className="flex size-[40px] items-center justify-center rounded-full bg-[#fff1e4] text-[#e2500a]">
              <Icon size={24} weight="fill" />
            </span>
            <span className="text-[18px] font-extrabold whitespace-nowrap text-[#0b1f55]">{text}</span>
          </Rise>
        ))}
      </div>

      <div className="absolute top-[424px] right-[40px] left-[40px] grid grid-cols-6 gap-4">
        {TILES.map(([Icon, title, note, from, to], i) => (
          <Rise key={title} show={beat >= 2} delay={i * 0.09} className="flex h-[158px] flex-col items-center justify-center rounded-[22px] text-white shadow-[0_18px_34px_rgba(6,25,70,0.28)] ring-4 ring-white" style={{ background: `linear-gradient(150deg,${from},${to})` }}>
            <Icon size={52} weight="duotone" />
            <span className="mt-2 text-[22px] font-extrabold">{title}</span>
            <span className="text-[16px] font-semibold text-white/90">{note}</span>
          </Rise>
        ))}
      </div>

      <div className="absolute top-[604px] right-[40px] left-[40px] grid grid-cols-3 gap-4">
        {[["15", "MAR", "ZED awareness workshop", "Bengaluru"], ["22", "MAR", "LEAN manufacturing training", "Mysuru"], ["28", "MAR", "Technology adoption seminar", "Hubballi"]].map(([day, month, name, place], i) => (
          <Rise key={name} show={beat >= 3} delay={i * 0.1} className="flex h-[92px] items-center gap-4 rounded-2xl bg-white px-4 shadow-[0_8px_20px_rgba(6,25,70,0.12)]">
            <span className="flex size-[66px] flex-col items-center justify-center rounded-xl bg-[#06296b] text-white">
              <span className="text-[26px] leading-[28px] font-extrabold">{day}</span>
              <span className="text-[14px] font-bold text-[#ffc43c]">{month}</span>
            </span>
            <span className="flex flex-col">
              <span className="text-[19px] font-extrabold text-[#0b1f55]">{name}</span>
              <span className="text-[16px] font-semibold text-[#6b7894]">{place} · Register now</span>
            </span>
          </Rise>
        ))}
      </div>
    </Screen>
  )
}

const KPIS: [KctuIcon, string, number, string, string, string, number[]][] = [
  [Factory, "MSMEs registered", 12400, "+1,150 this quarter", "#2f7bff", "#0a3fb0", [20, 28, 26, 40, 46, 58, 70]],
  [UsersThree, "Stakeholders", 860, "+74 this quarter", "#8b5cf6", "#4f1d9e", [30, 32, 38, 36, 48, 55, 62]],
  [CalendarCheck, "Events conducted", 72, "of 100 planned", "#22b573", "#0a7a48", [10, 22, 30, 41, 50, 62, 72]],
  [Medal, "Participants", 3600, "+420 this quarter", "#ff8a3d", "#d9480a", [18, 24, 35, 33, 52, 60, 76]],
]

const spark = (points: number[], w: number, h: number) => points.map((p, i) => `${i ? "L" : "M"}${(i * w) / (points.length - 1)} ${h - (p / 80) * h}`).join(" ")

export function StateShowcaseSlide({ beat }: { beat: number }) {
  const trend = [18, 24, 22, 34, 39, 37, 48, 55, 58, 66, 71, 78]
  const line = spark(trend, 640, 190)
  const districts: [string, number][] = [["Bengaluru", 92], ["Mysuru", 64], ["Belagavi", 58], ["Tumakuru", 47], ["Hubballi-Dharwad", 41], ["Kalaburagi", 29]]
  const card = "rounded-[20px] bg-white p-5 shadow-[0_10px_26px_rgba(6,25,70,0.10)]"
  const R = 70
  const C = 2 * Math.PI * R
  return (
    <Screen slide={MOCKS.dstate}>
      <SideMenu />

      <div className="absolute inset-y-0 right-0 left-[92px] px-6 pt-4">
        <div className="flex items-center gap-3">
          <span className="text-[27px] font-extrabold text-[#0b1f55]">Karnataka at a glance</span>
          <span className="flex items-center gap-2 rounded-full bg-[#e3f7ec] px-3 py-1 text-[16px] font-extrabold text-[#0a7a48]"><span className="size-[10px] rounded-full bg-[#22b573]" />Live view</span>
          <span className="ml-auto rounded-full bg-white px-5 py-1.5 text-[17px] font-bold text-[#33456b] shadow-sm">All districts ▾</span>
          <span className="rounded-full bg-white px-5 py-1.5 text-[17px] font-bold text-[#33456b] shadow-sm">This quarter ▾</span>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-4">
          {KPIS.map(([Icon, label, value, delta, from, to, points], i) => (
            <Rise key={label} show={beat >= 1} delay={i * 0.12} className="relative h-[154px] overflow-hidden rounded-[22px] p-5 text-white shadow-[0_16px_30px_rgba(6,25,70,0.28)]" style={{ background: `linear-gradient(135deg,${from},${to})` }}>
              <Icon size={118} weight="fill" className="absolute -top-4 -right-4 opacity-15" />
              <p className="m-0 text-[18px] font-bold text-white/85">{label}</p>
              <p className="m-0 text-[52px] leading-[60px] font-extrabold"><Count to={value} show={beat >= 1} /></p>
              <p className="m-0 text-[16px] font-bold text-white/90">▲ {delta}</p>
              <svg className="absolute right-4 bottom-4" width="130" height="46" viewBox="0 -3 130 49" fill="none">
                <motion.path d={spark(points, 130, 46)} stroke="white" strokeWidth="4" strokeLinecap="round" initial={false} animate={{ pathLength: beat >= 1 ? 1 : 0 }} transition={t(1.1, 0.3)} />
              </svg>
            </Rise>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-[1.55fr_1fr] gap-4">
          <Rise show={beat >= 2} className={`h-[250px] ${card}`}>
            <p className="m-0 text-[21px] font-extrabold text-[#0b1f55]">MSME registrations, last 12 months</p>
            <svg className="mt-2" width="100%" height="180" viewBox="0 -8 640 206" preserveAspectRatio="none">
              <defs>
                <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#2f7bff" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#2f7bff" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[40, 90, 140, 190].map((y) => (
                <line key={y} x1="0" x2="640" y1={y} y2={y} stroke="#e6ecf7" />
              ))}
              <motion.path d={`${line} L640 190 L0 190 Z`} fill="url(#trendFill)" initial={false} animate={{ opacity: beat >= 2 ? 1 : 0 }} transition={t(0.8, 0.7)} />
              <motion.path d={line} fill="none" stroke="#0a52d6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: beat >= 2 ? 1 : 0 }} transition={t(1.4)} />
            </svg>
          </Rise>
          <Rise show={beat >= 2} delay={0.15} className={`h-[250px] ${card}`}>
            <p className="m-0 text-[21px] font-extrabold text-[#0b1f55]">RAMP progress</p>
            <div className="mt-3 flex items-center gap-6">
              <div className="relative size-[180px] shrink-0">
                <svg width="180" height="180" viewBox="0 0 180 180" fill="none" className="-rotate-90">
                  <circle cx="90" cy="90" r={R} stroke="#e6ecf7" strokeWidth="24" />
                  <motion.circle cx="90" cy="90" r={R} stroke="#22b573" strokeWidth="24" strokeLinecap="round" strokeDasharray={C} initial={false} animate={{ strokeDashoffset: beat >= 2 ? C * 0.28 : C }} transition={t(1.3, 0.2)} />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[40px] font-extrabold text-[#0b1f55]">72%</span>
              </div>
              <div className="flex flex-col gap-4">
                <p className="m-0 text-[17px] font-bold text-[#6b7894]">Events held<br /><span className="text-[26px] font-extrabold text-[#0a7a48]">72 of 100</span></p>
                <p className="m-0 text-[17px] font-bold text-[#6b7894]">Spent of allocation<br /><span className="text-[26px] font-extrabold text-[#d9480a]">₹25 of ₹50 lakh</span></p>
              </div>
            </div>
          </Rise>
        </div>

        <div className="mt-4 grid grid-cols-[1.55fr_1fr] gap-4">
          <Rise show={beat >= 3} className={`h-[186px] ${card}`}>
            <p className="m-0 text-[21px] font-extrabold text-[#0b1f55]">Top districts by registrations</p>
            <div className="mt-1.5 grid grid-cols-2 gap-x-8 gap-y-1.5">
              {districts.map(([name, percent], i) => (
                <div key={name}>
                  <p className="m-0 text-[16px] font-bold text-[#33456b]">{name}</p>
                  <div className="h-[12px] rounded-full bg-[#e6ecf7]">
                    <motion.div className="h-full rounded-full bg-[linear-gradient(90deg,#2f7bff,#8b5cf6)]" initial={false} animate={{ width: beat >= 3 ? `${percent}%` : "0%" }} transition={t(0.9, i * 0.08)} />
                  </div>
                </div>
              ))}
            </div>
          </Rise>
          <Rise show={beat >= 3} delay={0.15} className={`h-[186px] ${card}`}>
            <p className="m-0 text-[21px] font-extrabold text-[#0b1f55]">Happening now</p>
            {([[Bank, "140 loan requests sent to banks", "#0a52d6"], [Handshake, "215 enquiries to service providers", "#4f1d9e"], [ArrowRight, "Open the Udyam MSME Dashboard", "#d9480a"]] as const).map(([Icon, text, tone]) => (
              <p key={text} className="m-0 mt-2.5 flex items-center gap-3 text-[18px] font-bold text-[#10192f]">
                <span className="flex size-[30px] items-center justify-center rounded-lg text-white" style={{ background: tone }}><Icon size={18} weight="fill" /></span>
                {text}
              </p>
            ))}
          </Rise>
        </div>
      </div>
    </Screen>
  )
}

export function MyBusinessShowcaseSlide({ beat }: { beat: number }) {
  const schemes: [KctuIcon, string, string, string, string][] = [
    [Coins, "CGTMSE", "Collateral-free loan guarantee", "#2f7bff", "#0a3fb0"],
    [Factory, "MSE-CDP", "Cluster development", "#8b5cf6", "#4f1d9e"],
    [Storefront, "PMEGP", "New manufacturing units", "#22b573", "#0a7a48"],
  ]
  const requests: [string, string, number, string][] = [
    ["Loan request", "Sent to 2 banks", 2, "#0a52d6"],
    ["BDSP service request", "Accepted", 3, "#0a7a48"],
    ["Award application", "Under review", 2, "#d9480a"],
  ]
  return (
    <Screen slide={MOCKS.mybiz}>
      <Rise show={beat >= 1} className="absolute inset-x-0 top-0 flex h-[210px] items-center gap-8 bg-[linear-gradient(115deg,#041a4d,#0a3a94_55%,#5b21b6)] px-10 text-white">
        <Ring percent={80} show={beat >= 1} size={164} stroke={18} color="#ffc43c" track="rgba(255,255,255,0.18)" delay={0.3}>
          <span className="text-[40px] leading-[42px] font-extrabold">80%</span>
          <span className="text-[15px] font-bold text-white/80">profile</span>
        </Ring>
        <div>
          <p className="m-0 text-[20px] font-bold text-[#cfe0ff]">Welcome back</p>
          <p className="m-0 text-[40px] leading-[48px] font-extrabold">Sample Engineering Works</p>
          <p className="m-0 mt-1 text-[19px] font-semibold text-[#cfe0ff]">Peenya, Bengaluru · Micro · Manufacturing</p>
          <span className={`mt-3 inline-block ${GO}`}>Complete 2 more steps →</span>
        </div>
        <div className="ml-auto flex gap-4">
          {([[Bell, 3, "new alerts"], [Storefront, 5, "buyer enquiries"], [CalendarCheck, 2, "events joined"]] as const).map(([Icon, n, label]) => (
            <div key={label} className="flex w-[160px] flex-col items-center rounded-[22px] bg-white/12 py-4 ring-1 ring-white/25">
              <Icon size={34} weight="fill" className="text-[#ffc43c]" />
              <span className="text-[38px] leading-[44px] font-extrabold"><Count to={n} show={beat >= 1} /></span>
              <span className="text-[16px] font-bold text-white/85">{label}</span>
            </div>
          ))}
        </div>
      </Rise>

      <p className="absolute top-[228px] left-10 m-0 text-[24px] font-extrabold text-[#0b1f55]">Picked for your business</p>
      <div className="absolute inset-x-10 top-[268px] grid grid-cols-3 gap-5">
        {schemes.map(([Icon, name, note, from, to], i) => (
          <Rise key={name} show={beat >= 1} delay={0.3 + i * 0.12} className="relative h-[140px] overflow-hidden rounded-[22px] px-6 py-5 text-white shadow-[0_16px_30px_rgba(6,25,70,0.25)]" style={{ background: `linear-gradient(135deg,${from},${to})` }}>
            <Icon size={130} weight="fill" className="absolute -right-4 -bottom-5 opacity-15" />
            <p className="m-0 text-[30px] font-extrabold">{name}</p>
            <p className="m-0 text-[18px] font-semibold text-white/90">{note}</p>
            <span className="mt-3 inline-block rounded-full bg-white px-4 py-0.5 text-[16px] font-extrabold" style={{ color: to }}>May be eligible · View</span>
          </Rise>
        ))}
      </div>

      <Rise show={beat >= 2} className={`absolute top-[430px] left-10 h-[264px] w-[940px] ${CARD}`}>
        <p className="m-0 text-[23px] font-extrabold text-[#0b1f55]">Track my requests</p>
        {requests.map(([name, status, step, tone], i) => (
          <div key={name} className="mt-4 flex items-center gap-4">
            <span className="w-[260px] text-[20px] font-bold text-[#10192f]">{name}</span>
            <div className="flex flex-1 gap-2">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-[14px] flex-1 overflow-hidden rounded-full bg-[#e6ecf7]">
                  <motion.div className="h-full rounded-full" style={{ background: tone }} initial={false} animate={{ width: beat >= 2 && n <= step ? "100%" : "0%" }} transition={t(0.5, i * 0.15 + n * 0.2)} />
                </div>
              ))}
            </div>
            <span className="w-[170px] text-right text-[19px] font-extrabold" style={{ color: tone }}>{status}</span>
          </div>
        ))}
      </Rise>
      <Rise show={beat >= 2} delay={0.2} className={`absolute top-[430px] right-10 h-[264px] w-[520px] ${CARD}`}>
        <p className="m-0 text-[23px] font-extrabold text-[#0b1f55]">My events</p>
        {[["15", "MAR", "ZED awareness workshop", "Registered", "#0a7a48"], ["22", "MAR", "LEAN training", "Certificate ready", "#4f1d9e"]].map(([day, month, name, status, tone]) => (
          <div key={name} className="mt-4 flex items-center gap-4 rounded-2xl bg-[#f4f7fc] p-3">
            <span className="flex size-[66px] flex-col items-center justify-center rounded-xl bg-[#06296b] text-white">
              <span className="text-[25px] leading-[27px] font-extrabold">{day}</span>
              <span className="text-[13px] font-bold text-[#ffc43c]">{month}</span>
            </span>
            <span className="flex flex-col">
              <span className="text-[19px] font-extrabold text-[#0b1f55]">{name}</span>
              <span className="text-[17px] font-extrabold" style={{ color: tone }}>{status}</span>
            </span>
          </div>
        ))}
      </Rise>
    </Screen>
  )
}

export function SchemeShowcaseSlide({ beat }: { beat: number }) {
  const schemes: [KctuIcon, string, string, string[], string, string][] = [
    [Coins, "CGTMSE", "Collateral-free loan guarantee", ["No collateral needed", "For eligible MSMEs", "Through member banks"], "#2f7bff", "#0a3fb0"],
    [Factory, "MSE-CDP", "Cluster development support", ["Common facilities", "Technology upgrade", "For MSE clusters"], "#8b5cf6", "#4f1d9e"],
    [Storefront, "PMEGP", "Support for new units", ["New manufacturing units", "Bank-linked support", "Apply online"], "#22b573", "#0a7a48"],
  ]
  return (
    <Screen slide={MOCKS.mscheme}>
      <Rise show={beat >= 1} className="absolute inset-x-0 top-0 h-[232px] bg-[linear-gradient(115deg,#041a4d,#0a3a94_55%,#5b21b6)] px-10 pt-7 text-center">
        <p className="m-0 text-[36px] font-extrabold text-white">Find the scheme that <span className="text-[#ffc43c]">fits your business</span></p>
        <div className="mx-auto mt-4 flex h-[66px] w-[900px] items-center gap-3 rounded-full bg-white pr-2 pl-6 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
          <MagnifyingGlass size={28} weight="bold" className="text-[#0a3a94]" />
          <span className="text-[22px] font-bold text-[#0b1f55]">machinery loan</span>
          <span className={`ml-auto ${GO}`}>Search</span>
        </div>
        <div className="mt-4 flex justify-center gap-3">
          {["Manufacturing", "Micro", "Mysuru", "Women-led", "Loan support"].map((item) => (
            <span key={item} className="rounded-full bg-white/15 px-5 py-1 text-[18px] font-bold text-white ring-1 ring-white/35">{item} ✕</span>
          ))}
        </div>
      </Rise>
      <p className="absolute top-[250px] left-10 m-0 text-[24px] font-extrabold text-[#0b1f55]"><Count to={3} show={beat >= 2} /> schemes match your profile</p>
      <div className="absolute inset-x-10 top-[294px] grid grid-cols-3 gap-6">
        {schemes.map(([Icon, name, note, points, from, to], i) => (
          <Rise key={name} show={beat >= 2} delay={i * 0.15} className="h-[376px] overflow-hidden rounded-[26px] bg-white shadow-[0_18px_36px_rgba(6,25,70,0.18)]">
            <div className="relative flex h-[132px] flex-col justify-center overflow-hidden px-6 text-white" style={{ background: `linear-gradient(135deg,${from},${to})` }}>
              <Icon size={150} weight="fill" className="absolute -right-5 -bottom-8 opacity-20" />
              <p className="m-0 text-[36px] font-extrabold">{name}</p>
              <p className="m-0 text-[18px] font-semibold">{note}</p>
            </div>
            <div className="px-6 pt-4">
              <span className="rounded-full bg-[#e3f7ec] px-4 py-1 text-[17px] font-extrabold text-[#0a7a48]">✓ May be eligible</span>
              {points.map((point) => (
                <p key={point} className="m-0 mt-3 flex items-center gap-3 text-[19px] font-bold text-[#10192f]">
                  <span className="size-[10px] rounded-full" style={{ background: from }} />
                  {point}
                </p>
              ))}
              <div className="mt-5 flex items-center gap-3">
                <span className={GO}>Official site ↗</span>
                <span className="rounded-full bg-[#eef3fb] px-5 py-2 text-[18px] font-extrabold text-[#06296b]">Details</span>
              </div>
            </div>
          </Rise>
        ))}
      </div>
      <p className="absolute bottom-4 left-10 m-0 text-[19px] font-extrabold text-[#d9540a]">Guidance only; approval happens on the scheme’s official portal</p>
    </Screen>
  )
}

export function LoanShowcaseSlide({ beat }: { beat: number }) {
  const steps = ["Loan details", "Business", "Documents", "Choose banks", "Submit"]
  const docs: [string, boolean][] = [["PAN", true], ["Udyam certificate", true], ["Bank statements", true], ["GST returns", false], ["Project report", false]]
  const banks: [string, string, boolean][] = [["SIDBI", ASSETS.financeLogoSidbi, true], ["KSFC", ASSETS.financeLogoKsfc, true], ["NABARD", ASSETS.financeLogoNabard, false]]
  return (
    <Screen slide={MOCKS.mloan}>
      <div className="absolute inset-x-0 top-0 h-[170px] bg-[linear-gradient(115deg,#041a4d,#0a3a94_55%,#5b21b6)]">
        <span className="absolute top-[86px] right-[190px] left-[190px] h-[6px] rounded-full bg-white/20" />
        <motion.span className="absolute top-[86px] left-[190px] h-[6px] rounded-full bg-[#ffc43c]" initial={false} animate={{ width: beat >= 1 ? 610 : 0 }} transition={t(1.2, 0.2)} />
        <div className="absolute inset-x-10 top-[56px] flex">
          {steps.map((step, i) => (
            <Rise key={step} show={beat >= 1} delay={i * 0.12} className="flex flex-1 flex-col items-center">
              <span className={`relative flex size-[64px] items-center justify-center rounded-full text-[24px] font-extrabold ring-4 ${i < 2 ? "bg-[#22b573] text-white ring-white/40" : i === 2 ? "bg-[#ffc43c] text-[#06296b] ring-white" : "bg-[#1b3a80] text-white/70 ring-white/20"}`}>{i < 2 ? "✓" : i + 1}</span>
              <span className="mt-2 text-[19px] font-extrabold text-white">{step}</span>
            </Rise>
          ))}
        </div>
      </div>
      <Rise show={beat >= 1} delay={0.4} className={`absolute top-[194px] left-10 h-[512px] w-[500px] ${CARD}`}>
        <div className="flex items-center gap-4">
          <Ring percent={60} show={beat >= 1} size={104} stroke={14} delay={0.6}>
            <span className="text-[24px] font-extrabold text-[#0b1f55]">3/5</span>
          </Ring>
          <p className="m-0 text-[24px] font-extrabold text-[#0b1f55]">Your documents</p>
        </div>
        {docs.map(([name, done]) => (
          <div key={name} className={`mt-3 flex items-center gap-3 rounded-2xl px-4 py-2.5 text-[20px] font-bold ${done ? "bg-[#e9f8f0] text-[#0b1f55]" : "border-2 border-dashed border-[#9db4dd] text-[#33456b]"}`}>
            <FileText size={28} weight="duotone" className={done ? "text-[#0a7a48]" : "text-[#0a52d6]"} />
            {name}
            <span className={`ml-auto text-[18px] font-extrabold ${done ? "text-[#0a7a48]" : "text-[#0a52d6]"}`}>{done ? "✓ Uploaded" : "↑ Upload"}</span>
          </div>
        ))}
      </Rise>
      <p className="absolute top-[194px] left-[580px] m-0 text-[24px] font-extrabold text-[#0b1f55]">One request, sent to the banks you choose</p>
      <div className="absolute top-[238px] right-10 left-[580px] grid grid-cols-3 gap-5">
        {banks.map(([name, logo, on], i) => (
          <Rise key={name} show={beat >= 2} delay={i * 0.14} className={`relative flex h-[246px] flex-col items-center justify-center rounded-[24px] bg-white shadow-[0_16px_32px_rgba(6,25,70,0.15)] ${on ? "ring-[5px] ring-[#22b573]" : ""}`}>
            {on && <span className="absolute -top-3 -right-3 flex size-[44px] items-center justify-center rounded-full bg-[#22b573] text-[24px] font-extrabold text-white">✓</span>}
            <img src={asset(logo)} alt="" className="h-[86px] w-[200px] object-contain" />
            <span className="mt-3 text-[24px] font-extrabold text-[#0b1f55]">{name}</span>
            <span className={`mt-2 rounded-full px-5 py-1 text-[17px] font-extrabold ${on ? "bg-[#e3f7ec] text-[#0a7a48]" : "bg-[#eef3fb] text-[#06296b]"}`}>{on ? "Selected" : "Select"}</span>
          </Rise>
        ))}
      </div>
      <Rise show={beat >= 2} delay={0.5} className="absolute top-[506px] right-10 left-[580px] flex h-[150px] items-center gap-5 rounded-[24px] bg-[linear-gradient(120deg,#0a3a94,#5b21b6)] px-7 text-white shadow-[0_18px_36px_rgba(6,25,70,0.3)]">
        <Bank size={72} weight="duotone" className="text-[#ffc43c]" />
        <div>
          <p className="m-0 text-[28px] font-extrabold">Ready to send to 2 banks</p>
          <p className="m-0 text-[19px] font-semibold text-[#cfe0ff]">The bank contacts you for further processing</p>
        </div>
        <span className={`ml-auto !text-[22px] ${GO}`}>Submit loan request →</span>
      </Rise>
      <p className="absolute top-[674px] left-[580px] m-0 text-[19px] font-extrabold text-[#d9540a]">The portal does not sanction or disburse loans</p>
    </Screen>
  )
}

function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative flex w-[348px] flex-col overflow-hidden rounded-[52px] border-[11px] border-[#0d1220] bg-white shadow-[0_30px_60px_rgba(0,0,0,0.5)] ${className}`}>
      <span className="absolute top-2 left-1/2 z-10 h-[22px] w-[110px] -translate-x-1/2 rounded-full bg-[#0d1220]" />
      {children}
    </div>
  )
}

export function MobileShowcaseSlide({ beat }: { beat: number }) {
  const bubble = "m-0 max-w-[86%] rounded-[20px] px-4 py-2.5 text-[17px] leading-[23px] font-bold"
  return (
    <Screen slide={MOCKS.mmobile}>
      <div className="absolute inset-0 bg-[linear-gradient(115deg,#041a4d,#0a3a94_55%,#5b21b6)]">
        <span className="absolute -top-40 right-[80px] size-[620px] rounded-full bg-[radial-gradient(circle,rgba(255,196,60,0.35),transparent_65%)]" />
      </div>
      <Rise show={beat >= 1} className="absolute top-[120px] left-[52px] w-[560px] text-white">
        <p className="m-0 text-[52px] leading-[60px] font-extrabold">Your whole portal,<br /><span className="text-[#ffc43c]">in your pocket</span></p>
        {([[SquaresFour, "Works on any phone"], [Robot, "Ask in English or Kannada"], [Bell, "Alerts by SMS, email and WhatsApp"]] as const).map(([Icon, text]) => (
          <p key={text} className="m-0 mt-6 flex items-center gap-4 text-[23px] font-bold">
            <span className="flex size-[52px] items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30"><Icon size={30} weight="fill" className="text-[#ffc43c]" /></span>
            {text}
          </p>
        ))}
      </Rise>
      <Rise show={beat >= 1} delay={0.2} className="absolute top-[34px] left-[660px] -rotate-3">
        <Phone className="h-[660px]">
          <div className="bg-[linear-gradient(135deg,#0a52d6,#5b21b6)] px-5 pt-10 pb-5 text-white">
            <p className="m-0 text-[17px] font-bold text-white/85">ನಮಸ್ಕಾರ</p>
            <p className="m-0 text-[25px] font-extrabold">What do you need?</p>
            <span className="mt-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[17px] font-bold text-[#6b7894]"><MagnifyingGlass size={20} weight="bold" />Search</span>
          </div>
          <div className="grid grid-cols-2 gap-3 p-4">
            {TILES.map(([Icon, title, , from, to]) => (
              <div key={title} className="flex h-[104px] flex-col items-center justify-center rounded-[20px] text-white" style={{ background: `linear-gradient(150deg,${from},${to})` }}>
                <Icon size={36} weight="duotone" />
                <span className="mt-1 text-[16px] font-extrabold">{title}</span>
              </div>
            ))}
          </div>
        </Phone>
      </Rise>
      <Rise show={beat >= 2} className="absolute top-[34px] left-[1110px] rotate-3">
        <Phone className="h-[660px]">
          <div className="flex items-center gap-3 bg-[linear-gradient(135deg,#5b21b6,#0a52d6)] px-5 pt-10 pb-4 text-white">
            <span className="flex size-[48px] items-center justify-center rounded-full bg-white text-[#5b21b6]"><Robot size={30} weight="fill" /></span>
            <span className="text-[21px] font-extrabold">MSME Assistant<span className="block text-[15px] font-bold text-white/80">● Here to help, 24/7</span></span>
          </div>
          <div className="flex flex-col gap-3 bg-[#f4f7fc] p-4">
            {[
              ["me", "I want to buy new machinery. Any schemes?"],
              ["bot", "Happy to help. Your sector, district and investment?"],
              ["me", "Manufacturing, Bengaluru, ₹20 lakh"],
              ["bot", "You can check PMEGP, MSE-CDP and CGTMSE."],
            ].map(([who, text], i) => (
              <Rise key={text} show={beat >= 2} delay={0.3 + i * 0.35} className={who === "me" ? "flex justify-end" : "flex"}>
                <p className={`${bubble} ${who === "me" ? "bg-[linear-gradient(90deg,#ff8a3d,#e2500a)] text-white" : "bg-white text-[#10192f] shadow"}`}>{text}</p>
              </Rise>
            ))}
            <Rise show={beat >= 2} delay={1.8} className="flex gap-2">
              {["View schemes", "Official links"].map((item) => (
                <span key={item} className="rounded-full border-2 border-[#0a52d6] px-4 py-1 text-[16px] font-extrabold text-[#0a52d6]">{item}</span>
              ))}
            </Rise>
          </div>
        </Phone>
      </Rise>
    </Screen>
  )
}

export function DistrictShowcaseSlide({ beat }: { beat: number }) {
  const kpis: [KctuIcon, string, number, string, string][] = [
    [Factory, "MSMEs in district", 1240, "#2f7bff", "#0a3fb0"],
    [Bell, "Waiting for action", 18, "#ff8a3d", "#d9480a"],
    [CalendarCheck, "Events this quarter", 9, "#22b573", "#0a7a48"],
  ]
  const actions: [KctuIcon, string, number, string, string][] = [
    [FileText, "RAMP proposals to verify", 6, "Verify", "#0a52d6"],
    [Coins, "Expenditure to submit", 3, "Submit", "#d9480a"],
    [UsersThree, "Attendance to review", 5, "Review", "#4f1d9e"],
    [ChartBar, "Event reports to upload", 4, "Upload", "#0a7a48"],
  ]
  const targets: [string, string, number, string][] = [["ZED awareness", "60 of 80", 75, "#22b573"], ["LEAN workshops", "30 of 60", 50, "#2f7bff"], ["Incubation support", "4 of 15", 27, "#ff8a3d"]]
  return (
    <Screen slide={MOCKS.ddistrict}>
      <SideMenu />
      <div className="absolute inset-y-0 right-0 left-[92px] px-6 pt-4">
        <div className="flex items-center gap-3">
          <span className="text-[27px] font-extrabold text-[#0b1f55]">Good morning, DIC Mysuru</span>
          <span className="ml-auto rounded-full bg-white px-5 py-1.5 text-[17px] font-bold text-[#33456b] shadow-sm">This quarter ▾</span>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-4">
          {kpis.map(([Icon, label, value, from, to], i) => (
            <Rise key={label} show={beat >= 1} delay={i * 0.12} className="relative h-[140px] overflow-hidden rounded-[22px] p-5 text-white shadow-[0_16px_30px_rgba(6,25,70,0.28)]" style={{ background: `linear-gradient(135deg,${from},${to})` }}>
              <Icon size={118} weight="fill" className="absolute -top-3 -right-4 opacity-15" />
              <p className="m-0 text-[18px] font-bold text-white/85">{label}</p>
              <p className="m-0 text-[56px] leading-[68px] font-extrabold"><Count to={value} show={beat >= 1} /></p>
            </Rise>
          ))}
          <Rise show={beat >= 1} delay={0.36} className="h-[140px] rounded-[22px] bg-[linear-gradient(135deg,#8b5cf6,#4f1d9e)] p-5 text-white shadow-[0_16px_30px_rgba(6,25,70,0.28)]">
            <p className="m-0 text-[18px] font-bold text-white/85">Spent of released</p>
            <p className="m-0 text-[40px] leading-[52px] font-extrabold">₹5 of ₹8 lakh</p>
            <div className="h-[12px] rounded-full bg-white/25">
              <motion.div className="h-full rounded-full bg-[#ffc43c]" initial={false} animate={{ width: beat >= 1 ? "62%" : "0%" }} transition={t(1, 0.5)} />
            </div>
          </Rise>
        </div>
        <Rise show={beat >= 2} className={`mt-5 h-[478px] w-[800px] ${CARD}`}>
          <p className="m-0 text-[23px] font-extrabold text-[#0b1f55]">Needs your action today</p>
          {actions.map(([Icon, name, n, verb, tone], i) => (
            <Rise key={name} show={beat >= 2} delay={0.2 + i * 0.14} className="mt-4 flex h-[82px] items-center gap-4 rounded-2xl border-l-[10px] bg-[#f4f7fc] px-5" style={{ borderColor: tone }}>
              <span className="flex size-[52px] items-center justify-center rounded-xl text-white" style={{ background: tone }}><Icon size={30} weight="fill" /></span>
              <span className="text-[21px] font-extrabold text-[#0b1f55]">{name}</span>
              <span className="ml-auto text-[34px] font-extrabold" style={{ color: tone }}>{n}</span>
              <span className="w-[120px] rounded-full py-1.5 text-center text-[18px] font-extrabold text-white" style={{ background: tone }}>{verb}</span>
            </Rise>
          ))}
        </Rise>
      </div>
      <Rise show={beat >= 2} delay={0.3} className={`absolute top-[230px] right-6 h-[478px] w-[656px] ${CARD}`}>
        <p className="m-0 text-[23px] font-extrabold text-[#0b1f55]">District targets</p>
        <div className="mt-6 grid grid-cols-3 gap-4">
          {targets.map(([name, value, percent, color], i) => (
            <div key={name} className="flex flex-col items-center text-center">
              <Ring percent={percent} show={beat >= 2} size={178} stroke={22} color={color} delay={0.4 + i * 0.2}>
                <span className="text-[36px] font-extrabold text-[#0b1f55]">{percent}%</span>
              </Ring>
              <span className="mt-3 text-[19px] font-extrabold text-[#0b1f55]">{name}</span>
              <span className="text-[18px] font-bold text-[#6b7894]">{value}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-4 rounded-2xl bg-[#fff1e4] px-5 py-4">
          <Bell size={34} weight="fill" className="text-[#d9480a]" />
          <span className="text-[20px] font-extrabold text-[#8a3208]">Incubation support is behind target</span>
          <span className={`ml-auto ${GO}`}>Plan an event</span>
        </div>
      </Rise>
    </Screen>
  )
}
