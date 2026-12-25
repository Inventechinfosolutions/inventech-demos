import type { ReactNode } from "react"
import { AWARDS_OUTCOMES, AWARDS_SPLIT } from "@/content/facts"
import { Figures, Widget } from "@/components/dashboard"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Rise } from "@/components/showcase"
import { ArrowRight, ChartBar, ChatCircleDots, CheckCircle, ClipboardText, Coins, DownloadSimple, IdentificationCard, ListChecks, Medal, Megaphone, NotePencil, PaperPlaneTilt, PresentationChart, SealCheck, SignIn, SquaresFour, Trophy, UploadSimple, UserPlus, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

export function AwardsSetupSlide({ beat }: { beat: number }) {
  const t = AWARDS_SPLIT.setup
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className={`flex flex-col px-9 py-6 ${CARD}`} style={{ ...at(60, 248, 980, 650), borderTop: "10px solid #4f1d9e" }}>
          <div className="flex items-center gap-4">
            <Trophy size={62} weight="duotone" className="text-[#4f1d9e]" />
            <span className="text-[34px] font-extrabold text-[#0b1f55]">{t.panel}</span>
            <span className="ml-auto">
              <RolePill role="Department" />
            </span>
          </div>
          <ul className="m-0 mt-5 flex flex-1 list-none flex-col gap-3 p-0">
            {t.items.map((item) => (
              <li key={item} className="flex flex-1 items-center gap-4 rounded-xl bg-[#f4f1fc] px-5 text-[27px] font-bold text-[#10192f]">
                <CheckCircle size={32} weight="fill" className="shrink-0 text-[#15800d]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <ArrowRight size={60} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 1062, top: 544 }} />
        <div className={`flex flex-col items-center px-8 text-center ${CARD}`} style={{ ...at(1144, 248, 468, 650), borderTop: "10px solid #d9540a" }}>
          <span className="mt-8 flex size-[150px] items-center justify-center rounded-full bg-[#d9540a14] text-[#d9540a]">
            <Megaphone size={90} weight="duotone" />
          </span>
          <p className="m-0 mt-5 text-[36px] font-extrabold text-[#0b1f55]">{t.invite}</p>
          <p className="m-0 mt-3 text-[25px] leading-[32px] font-semibold text-[#4a5a78]">{t.publish}</p>
          <p className="m-0 mt-auto text-[23px] font-extrabold text-[#4a5a78]">{t.notify}</p>
          <div className="mt-4 mb-9 flex w-full flex-col gap-3">
            {t.channels.map((channel) => (
              <span key={channel} className="rounded-full bg-[#eef5fe] py-2 text-[26px] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]">{channel}</span>
            ))}
          </div>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}

function Step({ x, y, w, h, tone, icon: Icon, text, role }: { x: number; y: number; w: number; h: number; tone: string; icon: KctuIcon; text: readonly string[]; role: string }) {
  return (
    <div className={`flex flex-col items-center justify-center px-5 text-center ${CARD}`} style={{ ...at(x, y, w, h), borderTop: `10px solid ${tone}` }}>
      <RolePill role={role} />
      <span className="mt-2 flex size-[72px] shrink-0 items-center justify-center rounded-full" style={{ background: `${tone}14`, color: tone }}>
        <Icon size={44} weight="duotone" />
      </span>
      <p className="m-0 mt-2 text-[29px] leading-[34px] font-extrabold text-[#0b1f55]">{text[0]}</p>
      <p className="m-0 mt-1 text-[22px] leading-[28px] font-semibold text-[#4a5a78]">{text[1]}</p>
    </div>
  )
}

export function AwardsApplySlide({ beat }: { beat: number }) {
  const t = AWARDS_SPLIT.apply
  const arrow = (left: number, top: number, turn = 0) => <ArrowRight size={46} weight="bold" className="absolute text-[#8aa6d1]" style={{ left, top, transform: `rotate(${turn}deg)` }} />
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <Step x={60} y={248} w={470} h={255} tone="#15700d" icon={SignIn} text={t.existing} role={t.roles.existing} />
        {arrow(548, 352)}
        <Step x={612} y={248} w={470} h={255} tone="#15700d" icon={IdentificationCard} text={t.filled} role={t.roles.filled} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <Step x={60} y={527} w={470} h={255} tone="#0a4296" icon={UserPlus} text={t.fresh} role={t.roles.fresh} />
        {arrow(548, 631)}
        <Step x={612} y={527} w={470} h={255} tone="#0a4296" icon={NotePencil} text={t.profile} role={t.roles.profile} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        {arrow(1102, 396, 30)}
        {arrow(1102, 588, -30)}
        <Step x={1172} y={330} w={440} h={370} tone="#d9540a" icon={UploadSimple} text={t.submit} role={t.roles.submit} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <Banner text={t.note} y={808} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function AwardsJudgeSlide({ beat }: { beat: number }) {
  const t = AWARDS_SPLIT.judge
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[ListChecks, ChartBar, Medal, SealCheck, Trophy]} beat={beat} y={236} h={386} gap={40} noteSize={20} />
      <Rise show={beat >= 6} className={`${CARD}`} style={at(60, 632, 760, 176)}>
        <p className="m-0 flex items-center justify-between px-6 pt-2 text-[21px] font-extrabold text-[#0b1f55]">
          {t.podiumTitle}
          <span className="rounded-full bg-[#d9540a] px-3 py-0.5 text-[15px] text-white">{t.sample}</span>
        </p>
        <div className="flex h-[130px] items-end justify-center gap-3 px-6 pb-3">
          {t.podium.map(([rank, name, score], i) => (
            <div key={rank} className="flex flex-1 flex-col items-center justify-center rounded-t-2xl text-white" style={{ height: [100, 122, 88][i], background: ["#7a89a6", "linear-gradient(180deg,#f4a300,#d9800a)", "#b06a3b"][i] }}>
              <span className="text-[30px] leading-[34px] font-extrabold">{rank}</span>
              <span className="text-[17px] leading-[21px] font-extrabold whitespace-nowrap">{name}</span>
              <span className="text-[15px] font-bold text-white/90">Score {score}</span>
            </div>
          ))}
        </div>
      </Rise>
      <Rise show={beat >= 6} delay={0.25} className="flex items-center gap-6 rounded-[24px] border-[6px] border-double border-[#d9a21b] bg-[#fffaf0] px-8" style={at(844, 632, 768, 176)}>
        <Medal size={104} weight="duotone" className="shrink-0 text-[#d9800a]" />
        <div className="flex-1 text-center">
          <p className="m-0 text-[29px] leading-[34px] font-extrabold text-[#8a5a00]">{t.certificate.title}</p>
          <p className="m-0 text-[17px] font-semibold text-[#4a5a78]">{t.certificate.lead}</p>
          <p className="m-0 text-[27px] leading-[34px] font-extrabold text-[#0b1f55]">{t.certificate.name}</p>
          <p className="m-0 text-[17px] font-bold text-[#4a5a78]">{t.certificate.line}</p>
        </div>
      </Rise>
      <FinanceReveal show={beat >= 6}>
        <Banner text={t.warn} y={824} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

function Bar({ label, share, value }: { label: string; share: number; value: string }) {
  return (
    <div className="mt-1 flex items-center gap-2 text-[14px] font-bold text-[#33456b]">
      <span className="w-[108px]">{label}</span>
      <span className="h-[12px] flex-1 overflow-hidden rounded-full bg-[#e6ecf7]">
        <span className="block h-full rounded-full bg-[linear-gradient(90deg,#2f7bff,#8b5cf6)]" style={{ width: `${share}%` }} />
      </span>
      <span className="w-[26px] text-right font-extrabold text-[#0b1f55]">{value}</span>
    </div>
  )
}

export function AwardsReportSlide({ beat }: { beat: number }) {
  const t = AWARDS_SPLIT.report
  const icons = [SquaresFour, ClipboardText, PresentationChart, PaperPlaneTilt, DownloadSimple, Coins, ChatCircleDots, Megaphone]
  const tones = ["#0a4296", "#4f1d9e", "#d9540a", "#0b6b8f", "#15800d", "#b06a00", "#4f1d9e", "#0a4296"]
  const outcomes = AWARDS_OUTCOMES.map((item) => item.text.replace(/\n/g, " "))
  const visuals: ReactNode[] = [
    <Figures items={[[248, "Applications", "#0a4296"], [4, "Categories", "#15800d"]]} />,
    <div>
      {t.categories.map(([label, value]) => (
        <Bar key={label} label={label} share={(value / 96) * 100} value={String(value)} />
      ))}
    </div>,
    <div className="flex h-[96px] items-end justify-center gap-3">
      {t.districts.map(([label, value]) => (
        <div key={label} className="flex w-[40px] flex-col items-center">
          <span className="w-full rounded-t-md bg-[linear-gradient(180deg,#ff8a3d,#d9540a)]" style={{ height: value * 0.8 }} />
          <span className="text-[13px] font-bold text-[#4a5a78]">{label}</span>
        </div>
      ))}
    </div>,
    <div className="flex flex-col gap-2">
      {t.schedule.map(([name, when]) => (
        <p key={name} className="m-0 flex items-center justify-between rounded-lg bg-[#eef8fb] px-3 py-1.5 text-[15px] font-extrabold text-[#0b1f55]">
          {name}
          <span className="text-[#0b6b8f]">{when}</span>
        </p>
      ))}
    </div>,
    <div className="flex justify-center gap-2">
      {["PDF", "Excel", "CSV", "JSON"].map((item) => (
        <span key={item} className="rounded-lg bg-[#15700d] px-3 py-2 text-[17px] font-extrabold text-white">{item}</span>
      ))}
    </div>,
    <div>
      <p className="m-0 text-center text-[36px] leading-[42px] font-extrabold text-[#b06a00]">72%</p>
      <div className="mt-1 h-[16px] overflow-hidden rounded-full bg-[#f6e7c8]">
        <div className="h-full w-[72%] rounded-full bg-[#d9800a]" />
      </div>
      <p className="m-0 mt-1 text-center text-[14px] font-bold text-[#4a5a78]">₹18 lakh of ₹25 lakh</p>
    </div>,
    <Figures items={[[182, "Responses", "#4f1d9e"], [4, "Question types", "#0a4296"]]} />,
    <Figures items={[[640, "SMS", "#0a4296"], [410, "Email", "#4f1d9e"], [190, "WhatsApp", "#15800d"]]} />,
  ]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <Rise show={beat >= 1} className="overflow-hidden rounded-[28px] bg-[#eef2fa]" style={at(60, 234, 1552, 582)}>
        <div className="flex h-[58px] items-center gap-3 bg-[linear-gradient(115deg,#041a4d,#0a3a94_55%,#5b21b6)] px-7 text-white">
          <span className="mr-3 text-[24px] font-extrabold">{t.board}</span>
          {t.views.map((view, i) => (
            <span key={view} className={`rounded-full px-4 py-1 text-[16px] font-extrabold ${i === 1 ? "bg-white text-[#0a3a94]" : "bg-white/12 ring-1 ring-white/35"}`}>{view}</span>
          ))}
          <span className="ml-auto rounded-full bg-[#d9540a] px-4 py-1 text-[16px] font-extrabold">{t.sample}</span>
        </div>
      </Rise>
      {t.tiles.map(([title, note], i) => (
        <Widget key={title} x={78 + (i % 4) * 382} y={306 + Math.floor(i / 4) * 252} w={370} h={238} show={beat >= 1 + Math.floor(i / 4)} delay={(i % 4) * 0.12} title={title} icon={icons[i]} tone={tones[i]}>
          {visuals[i]}
          <p className="m-0 mt-2 text-center text-[14px] leading-[18px] font-semibold text-[#6b7894]">{note}</p>
        </Widget>
      ))}
      <FinanceReveal show={beat >= 3}>
        <div className="flex flex-col items-center justify-center rounded-[24px] bg-[#eef5fe] ring-2 ring-[#c4dbf5]" style={at(60, 830, 1552, 96)}>
          {[outcomes.slice(0, 2), outcomes.slice(2)].map((row) => (
            <p key={row[0]} className="m-0 text-[23px] leading-[34px] font-bold whitespace-nowrap text-[#0b1f55]">{row.join("  •  ")}</p>
          ))}
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
