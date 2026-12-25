import type { ReactNode } from "react"
import { CIRCULAR_OUTCOMES, CIRCULAR_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Loop, Pop, Rise } from "@/components/showcase"
import { ArrowsClockwise, ChartBar, ChatCircleDots, CheckCircle, ClipboardText, DownloadSimple, Envelope, ListChecks, MapPin, Package, Phone, Recycle, Scales, SealCheck, SignIn, Truck, UploadSimple, UsersThree, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

/** One line of a label stored with line breaks. */
const flat = (text: string) => text.replace(/\n/g, " ")

/** The loop the waste travels: an ellipse in slide space. */
const LOOP = { cx: 836, cy: 573, rx: 536, ry: 232 }
const ORBIT = Array.from({ length: 25 }, (_, i) => {
  const angle = Math.PI + (i / 24) * Math.PI * 2
  return { x: LOOP.rx * Math.cos(angle) + LOOP.rx, y: LOOP.ry * Math.sin(angle) }
})

export function CircularIdeaSlide({ beat }: { beat: number }) {
  const t = CIRCULAR_SPLIT.idea
  const nodes = [
    { ...t.cards[0], icon: ClipboardText, tone: "#15700d", x: 90, y: 474 },
    { ...t.cards[1], icon: Recycle, tone: "#0a4296", x: 626, y: 242 },
    { ...t.cards[2], icon: Truck, tone: "#0b6b8f", x: 1162, y: 474 },
    { ...t.back, icon: ArrowsClockwise, tone: "#d9540a", x: 626, y: 706 },
  ]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <Rise show={beat >= 1}>
        <svg className="absolute top-0 left-0" width={1672} height={941} viewBox="0 0 1672 941" fill="none">
          <ellipse cx={LOOP.cx} cy={LOOP.cy} rx={LOOP.rx} ry={LOOP.ry} stroke="#bfe3b8" strokeWidth={26} />
          <ellipse cx={LOOP.cx} cy={LOOP.cy} rx={LOOP.rx} ry={LOOP.ry} stroke="#15800d" strokeWidth={4} strokeDasharray="14 16" />
          {[[457, 409, -23], [1215, 409, 23], [1215, 737, 157], [457, 737, 203]].map(([x, y, turn]) => (
            <path key={`${x}-${y}`} d="M-18 -22 22 0 -18 22Z" fill="#15800d" transform={`translate(${x} ${y}) rotate(${turn})`} />
          ))}
        </svg>
        <div className="flex flex-col items-center justify-center rounded-full bg-[linear-gradient(160deg,#1d9a12,#0b5207)] text-center text-white shadow-[0_18px_40px_rgba(13,84,8,0.35)]" style={at(696, 433, 280, 280)}>
          <Loop to={{ rotate: [0, 360] }} duration={9} ease="linear" className="flex">
            <Recycle size={120} weight="duotone" />
          </Loop>
          <span className="text-[32px] leading-[36px] font-extrabold whitespace-pre-line">{t.centre}</span>
        </div>
        <Loop to={{ x: ORBIT.map((point) => point.x), y: ORBIT.map((point) => point.y) }} duration={8} ease="linear" className="absolute">
          <span className="block size-[34px] rounded-full bg-[#ffc43c] shadow-[0_0_22px_rgba(255,196,60,0.9)]" style={{ marginLeft: LOOP.cx - LOOP.rx - 17, marginTop: LOOP.cy - 17 }} />
        </Loop>
      </Rise>
      {nodes.map((node, i) => (
        <Pop key={node.title} show={beat >= i + 1} delay={0.15} className="flex items-center gap-5 rounded-[28px] bg-white px-6 shadow-[0_16px_36px_rgba(11,31,85,0.16)]" style={{ ...at(node.x, node.y, 420, 198), borderTop: `10px solid ${node.tone}` }}>
          <span className="flex size-[104px] shrink-0 items-center justify-center rounded-full" style={{ background: `${node.tone}14`, color: node.tone }}>
            <node.icon size={62} weight="duotone" />
          </span>
          <div className="flex flex-col items-start gap-1.5">
            <RolePill role={node.role} />
            <p className="m-0 text-[25px] leading-[29px] font-extrabold whitespace-nowrap text-[#0b1f55]">{flat(node.title)}</p>
            <p className="m-0 text-[18px] leading-[23px] font-semibold text-[#4a5a78]">{flat(node.note)}</p>
          </div>
        </Pop>
      ))}
    </RefSlide>
  )
}

const FIELD_ICONS = [Recycle, Scales, Package, MapPin, ArrowsClockwise, Phone]

export function CircularListingSlide({ beat }: { beat: number }) {
  const t = CIRCULAR_SPLIT.list
  const [cleared, pending, date] = t.status
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <Rise show={beat >= 1} className={`flex flex-col overflow-hidden ${CARD}`} style={at(60, 240, 660, 680)}>
        <div className="flex h-[108px] shrink-0 flex-col justify-center gap-1 bg-[linear-gradient(115deg,#0b5207,#15800d_60%,#22b573)] px-7 text-white">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[28px] font-extrabold whitespace-nowrap">{t.formTitle}</span>
            <span className="rounded-full bg-[#d9540a] px-3 py-0.5 text-[16px] font-extrabold whitespace-nowrap">{t.sample}</span>
          </div>
          <p className="m-0 flex items-center gap-2 text-[19px] font-bold text-[#d9f5d2]">
            <SignIn size={22} weight="bold" />
            {t.login}
          </p>
        </div>
        <div className="flex flex-1 flex-col gap-2.5 px-6 py-4">
          {t.fields.map(([label, value], i) => {
            const Icon = FIELD_ICONS[i]
            return (
              <div key={label} className="flex flex-1 items-center gap-4 rounded-2xl bg-[#f4f7fc] px-4">
                <span className="flex size-[50px] shrink-0 items-center justify-center rounded-xl bg-[#15700d14] text-[#15700d]">
                  <Icon size={30} weight="duotone" />
                </span>
                <div>
                  <p className="m-0 text-[16px] leading-[20px] font-extrabold text-[#6b7894]">{label}</p>
                  <p className="m-0 text-[21px] leading-[26px] font-extrabold text-[#0b1f55]">{value}</p>
                </div>
              </div>
            )
          })}
          <span className="flex h-[64px] shrink-0 items-center justify-center gap-3 rounded-2xl bg-[linear-gradient(90deg,#ff8a3d,#e2500a)] text-[24px] font-extrabold text-white shadow-[0_10px_22px_rgba(226,80,10,0.35)]">
            <CheckCircle size={30} weight="fill" />
            {t.publish}
          </span>
        </div>
      </Rise>
      <Rise show={beat >= 2} className={`flex flex-col items-center px-6 ${CARD}`} style={{ ...at(742, 240, 420, 680), borderTop: "10px solid #0a4296" }}>
        <span className="mt-4">
          <RolePill role="MSME" />
        </span>
        <p className="m-0 mt-3 text-center text-[26px] leading-[32px] font-extrabold text-[#0b1f55]">{t.statusTitle}</p>
        <div className="relative mt-5 flex size-[250px] items-center justify-center">
          <svg width={250} height={250} viewBox="0 0 250 250" fill="none" className="absolute -rotate-90">
            <circle cx={125} cy={125} r={106} stroke="#ffe3cf" strokeWidth={28} />
            <circle cx={125} cy={125} r={106} stroke="#15800d" strokeWidth={28} strokeLinecap="round" pathLength={100} strokeDasharray="60 100" />
          </svg>
          <span className="text-center text-[52px] leading-[54px] font-extrabold text-[#0b1f55]">
            60%<span className="block text-[20px] font-bold text-[#4a5a78]">cleared</span>
          </span>
        </div>
        <div className="mt-6 flex w-full gap-3">
          {[[cleared, "#15800d"], [pending, "#d9540a"]].map(([[label, value], tone]) => (
            <div key={label as string} className="flex flex-1 flex-col items-center rounded-2xl bg-[#f4f7fc] py-3">
              <span className="text-[34px] leading-[40px] font-extrabold" style={{ color: tone as string }}>{value}</span>
              <span className="text-[16px] font-extrabold text-[#4a5a78]">{label}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex w-full flex-col items-center rounded-2xl bg-[#f4f7fc] py-3">
          <span className="text-[16px] font-extrabold text-[#4a5a78]">{date[0]}</span>
          <span className="text-[28px] font-extrabold text-[#0a4296]">{date[1]}</span>
        </div>
      </Rise>
      <Rise show={beat >= 3} className={`flex flex-col items-center px-6 ${CARD}`} style={{ ...at(1184, 240, 428, 680), borderTop: "10px solid #0b6b8f" }}>
        <span className="mt-4">
          <RolePill role="Recycler" />
        </span>
        <p className="m-0 mt-3 text-[26px] font-extrabold text-[#0b1f55]">{t.preview.title}</p>
        <div className="mt-4 flex gap-2">
          {t.preview.filters.map((item) => (
            <span key={item} className="rounded-full bg-[#0b6b8f14] px-3 py-1 text-[17px] font-extrabold whitespace-nowrap text-[#0b6b8f]">{item} ▾</span>
          ))}
        </div>
        <div className="relative mt-5 w-full overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,#0b6b8f,#0a3a94)] px-6 py-5 text-white shadow-[0_16px_30px_rgba(6,25,70,0.28)]">
          <Recycle size={150} weight="fill" className="absolute -right-6 -bottom-8 opacity-15" />
          <p className="m-0 text-[30px] font-extrabold">{t.preview.name}</p>
          <p className="m-0 mt-2 flex items-center gap-2 text-[20px] font-semibold">
            <MapPin size={22} weight="fill" />
            {t.preview.place}
          </p>
          <p className="m-0 mt-3 inline-block rounded-full bg-white px-4 py-1 text-[20px] font-extrabold text-[#0b6b8f]">{t.preview.qty}</p>
        </div>
        <p className="m-0 mt-8 text-[20px] font-extrabold text-[#4a5a78]">{t.preview.contact}</p>
        <div className="mt-3 flex w-full flex-col gap-3">
          {t.preview.ways.map((way, i) => {
            const Icon = [ChatCircleDots, Phone, Envelope][i]
            return (
              <span key={way} className="flex h-[62px] items-center justify-center gap-3 rounded-2xl text-[22px] font-extrabold text-white" style={{ background: ["#0a4296", "#15800d", "#4f1d9e"][i] }}>
                <Icon size={30} weight="fill" />
                {way}
              </span>
            )
          })}
        </div>
      </Rise>
    </RefSlide>
  )
}

export function CircularRecyclerSlide({ beat }: { beat: number }) {
  const t = CIRCULAR_SPLIT.recycler
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[ClipboardText, SealCheck, UploadSimple, ListChecks, ChatCircleDots]} beat={beat} y={248} h={535} gap={40} noteSize={21} />
      <FinanceReveal show={beat >= 6}>
        <Banner text={t.warn} y={808} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

function Widget({ x, y, w, h, show, delay, title, icon: Icon, tone, children }: { x: number; y: number; w: number; h: number; show: boolean; delay: number; title: string; icon: KctuIcon; tone: string; children: ReactNode }) {
  return (
    <Rise show={show} delay={delay} className="flex flex-col rounded-[22px] bg-white px-5 py-3 shadow-[0_10px_24px_rgba(11,31,85,0.12)]" style={at(x, y, w, h)}>
      <p className="m-0 flex items-center gap-3 text-[20px] font-extrabold text-[#0b1f55]">
        <span className="flex size-[38px] shrink-0 items-center justify-center rounded-xl text-white" style={{ background: tone }}>
          <Icon size={23} weight="fill" />
        </span>
        {title}
      </p>
      <div className="flex min-h-0 flex-1 flex-col justify-center">{children}</div>
    </Rise>
  )
}

function Figures({ items }: { items: readonly (readonly [number, string, string])[] }) {
  return (
    <div className="flex justify-around">
      {items.map(([value, label, tone]) => (
        <div key={label} className="text-center">
          <p className="m-0 text-[54px] leading-[60px] font-extrabold" style={{ color: tone }}>{value}</p>
          <p className="m-0 text-[17px] font-bold text-[#4a5a78]">{label}</p>
        </div>
      ))}
    </div>
  )
}

export function CircularMonitorSlide({ beat }: { beat: number }) {
  const t = CIRCULAR_SPLIT.monitor
  const [registrations, listings, quantities, engagement, analytics] = t.tiles
  const outcomes = CIRCULAR_OUTCOMES.filter((item) => item.id !== "release").map((item) => item.text.replace(/\n/g, " "))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <Rise show={beat >= 1} className="overflow-hidden rounded-[28px] bg-[#eef2fa]" style={at(60, 236, 1552, 574)}>
        <div className="flex h-[60px] items-center gap-4 bg-[linear-gradient(115deg,#041a4d,#0a3a94_55%,#5b21b6)] px-7 text-white">
          <span className="text-[24px] font-extrabold">{t.board}</span>
          <RolePill role="Department" />
          <span className="ml-auto rounded-full bg-[#d9540a] px-4 py-1 text-[16px] font-extrabold">{t.sample}</span>
        </div>
      </Rise>
      <Widget x={80} y={312} w={494} h={240} show={beat >= 1} delay={0.15} title={registrations} icon={UsersThree} tone="#4f1d9e">
        <Figures items={[[48, "Registered", "#4f1d9e"], [36, "Approved", "#15800d"], [12, "Awaiting", "#d9540a"]]} />
      </Widget>
      <Widget x={589} y={312} w={494} h={240} show={beat >= 1} delay={0.3} title={listings} icon={MapPin} tone="#0a4296">
        {t.districts.map(([name, count]) => (
          <div key={name} className="mt-1.5 flex items-center gap-3 text-[17px] font-bold text-[#33456b]">
            <span className="w-[100px]">{name}</span>
            <span className="h-[14px] flex-1 overflow-hidden rounded-full bg-[#e6ecf7]">
              <span className="block h-full rounded-full bg-[linear-gradient(90deg,#2f7bff,#8b5cf6)]" style={{ width: `${(count / 62) * 100}%` }} />
            </span>
            <span className="w-[30px] text-right font-extrabold text-[#0b1f55]">{count}</span>
          </div>
        ))}
      </Widget>
      <Widget x={1098} y={312} w={494} h={240} show={beat >= 1} delay={0.45} title={quantities} icon={Recycle} tone="#15800d">
        <Figures items={[[68, "Tonnes cleared", "#15800d"], [32, "Tonnes pending", "#d9540a"]]} />
        <div className="mt-2 h-[20px] overflow-hidden rounded-full bg-[#ffe3cf]">
          <div className="h-full w-[68%] rounded-full bg-[#15800d]" />
        </div>
      </Widget>
      <Widget x={80} y={566} w={620} h={228} show={beat >= 2} delay={0} title={engagement} icon={ChatCircleDots} tone="#0b6b8f">
        <Figures items={[[214, "MSMEs contacted", "#0b6b8f"], [29, "Active this month", "#0a4296"], [86, "Pickups arranged", "#15800d"]]} />
      </Widget>
      <Widget x={715} y={566} w={877} h={228} show={beat >= 2} delay={0.2} title={analytics} icon={ChartBar} tone="#d9540a">
        <div className="flex items-end gap-5">
          {t.months.map(([month, value]) => (
            <div key={month} className="flex flex-1 flex-col items-center">
              <span className="text-[15px] font-extrabold text-[#0b1f55]">{value} t</span>
              <span className="w-full rounded-t-lg bg-[linear-gradient(180deg,#ff8a3d,#d9540a)]" style={{ height: value * 6 }} />
              <span className="text-[15px] font-bold text-[#4a5a78]">{month}</span>
            </div>
          ))}
          <span className="mb-5 flex items-center gap-2 rounded-xl bg-[#15700d] px-4 py-2 text-[17px] font-extrabold whitespace-nowrap text-white">
            <DownloadSimple size={20} weight="bold" />
            Report
          </span>
        </div>
      </Widget>
      <FinanceReveal show={beat >= 3}>
        <div className="flex flex-col items-center justify-center rounded-[24px] bg-[#eef8ec] ring-2 ring-[#bfe3b8]" style={at(60, 824, 1552, 100)}>
          {[outcomes.slice(0, 2), outcomes.slice(2)].map((row) => (
            <p key={row[0]} className="m-0 text-[24px] leading-[36px] font-bold whitespace-nowrap text-[#0d5408]">{row.join("  •  ")}</p>
          ))}
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
