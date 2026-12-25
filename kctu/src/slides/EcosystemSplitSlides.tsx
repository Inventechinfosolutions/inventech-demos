import { ECO_SPLIT, GOV_CHAIN, GOV_OM } from "@/content/facts"
import { motion } from "motion/react"
import { FinanceReveal } from "@/components/finance"
import { Loop, Pop, Rise } from "@/components/showcase"
import { FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, Binoculars, Buildings, CheckCircle, Crown, Desktop, Gear, Link, MapPin, Monitor, UsersThree, Bank, Browser, ChatCircleDots, Factory, GraduationCap, Handshake, IdentificationCard, Lightbulb, Recycle, Bell, ChartBar, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const PILL = "flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]"
const BOX = "rounded-[26px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.12)]"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")
const PARTNER_ICONS = [Factory, UsersThree, Bank, Buildings, Recycle, Handshake, GraduationCap, Lightbulb]
const SYSTEM_ICONS = [IdentificationCard, Browser, ChatCircleDots, ChartBar, Bank, Buildings, Link, Bell]
const CHAIN_ICONS = [Buildings, Crown, MapPin]

/** One participant or system on the dark map. */
function Node({ x, y, w, h = 68, icon: Icon, tone, label, show, delay }: { x: number; y: number; w: number; h?: number; icon: KctuIcon; tone: string; label: string; show: boolean; delay: number }) {
  return (
    <Pop show={show} delay={delay} className="flex items-center gap-3 rounded-full bg-white pr-4 pl-2 shadow-[0_10px_24px_rgba(0,0,0,0.35)]" style={at(x, y, w, h)}>
      <span className="flex size-[54px] shrink-0 items-center justify-center rounded-full text-white" style={{ background: tone }}>
        <Icon size={32} weight="fill" />
      </span>
      <span className="text-[19px] leading-[22px] font-extrabold text-[#0b1f55]">{label}</span>
    </Pop>
  )
}

/** A glowing link drawn on the map, in map coordinates. */
function Spoke({ d, color }: { d: string; color: string }) {
  return (
    <svg className="pointer-events-none absolute inset-0" width="1600" height="690" viewBox="0 0 1600 690" fill="none">
      {/* the dashes travel along the link, to read as data moving */}
      <motion.path d={d} stroke={color} strokeWidth="5" strokeLinecap="round" strokeDasharray="3 13" animate={capture ? undefined : { strokeDashoffset: [0, -32] }} transition={{ duration: 1.1, ease: "linear", repeat: Infinity }} />
    </svg>
  )
}

export function EcosystemMapSlide({ beat }: { beat: number }) {
  const t = ECO_SPLIT.map
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <div className="overflow-hidden rounded-[30px] bg-[linear-gradient(118deg,#03133b,#08286e_55%,#3b1a86)] shadow-[0_24px_60px_rgba(6,25,70,0.35)]" style={at(36, 236, 1600, 690)}>
        <span className="absolute size-[760px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.28),transparent_62%)]" style={{ left: 420, top: -30 }} />
        {[440, 600].map((size) => (
          <Loop key={size} to={{ rotate: size === 440 ? [0, 360] : [360, 0] }} duration={size === 440 ? 18 : 28} ease="linear" className="absolute rounded-full border border-white/15" style={{ left: 800 - size / 2, top: 350 - size / 2, width: size, height: size }}>
            <span className="absolute -top-[7px] left-1/2 size-[14px] rounded-full bg-[#ffc43c] shadow-[0_0_18px_#ffc43c]" />
          </Loop>
        ))}

        <FinanceReveal show={beat >= 1}>
          {[0, 1.2].map((delay) => (
            <Loop key={delay} to={{ scale: [1, 1.45], opacity: [0.7, 0] }} duration={2.4} delay={delay} ease="easeOut" className="rounded-full border-[4px] border-[#ff9a4d] opacity-0" style={at(650, 200, 300, 300)} />
          ))}
          <Pop show={beat >= 1} className="flex flex-col items-center justify-center rounded-full bg-[linear-gradient(160deg,#ff9a4d,#e2500a)] text-center text-white ring-[12px] ring-white/20 shadow-[0_0_80px_rgba(255,154,77,0.6)]" style={at(650, 200, 300, 300)}>
            <Desktop size={66} weight="duotone" />
            <p className="m-0 mt-2 text-[34px] leading-[38px] font-extrabold whitespace-pre-line">{t.portal.title}</p>
            <p className="m-0 mt-2 text-[19px] font-bold text-[#fff1c2]">{t.portal.note}</p>
          </Pop>
        </FinanceReveal>

        <FinanceReveal show={beat >= 2}>
          <span className="text-center text-[24px] font-extrabold text-[#ffc43c]" style={at(400, 14, 800, 32)}>{t.government.title}</span>
          {t.government.chain.map((name, i) => (
            <Node key={name} x={[322, 660, 998][i]} y={54} w={280} icon={CHAIN_ICONS[i]} tone="#4f1d9e" label={name} show={beat >= 2} delay={i * 0.18} />
          ))}
          <ArrowRight size={34} weight="bold" className="absolute text-white/70" style={{ left: 614, top: 71 }} />
          <ArrowRight size={34} weight="bold" className="absolute text-white/70" style={{ left: 952, top: 71 }} />
          <Spoke d="M800 130 V190" color="#c4a8ff" />
          <span className="text-[19px] font-bold text-[#c9d8ff]" style={at(818, 146, 300, 28)}>{t.government.link}</span>
        </FinanceReveal>

        <FinanceReveal show={beat >= 3}>
          <Spoke d="M650 350 C540 350 470 252 350 252" color="#6ee7a0" />
          <Pop show={beat >= 3} className="flex flex-col items-center justify-center rounded-full bg-[linear-gradient(160deg,#2fc27e,#0a7a48)] text-white ring-[8px] ring-white/20" style={at(150, 150, 204, 204)}>
            <UsersThree size={74} weight="fill" />
            <p className="m-0 text-[32px] font-extrabold">{t.msme.title}</p>
          </Pop>
          {t.msme.lines.map((line, i) => (
            <Pop key={line} show={beat >= 3} delay={0.2 + i * 0.14} className="flex items-center justify-center rounded-full bg-white/12 text-[22px] font-extrabold text-white ring-1 ring-white/30" style={at(120, 366 + i * 52, 264, 44)}>
              {line}
            </Pop>
          ))}
        </FinanceReveal>

        <FinanceReveal show={beat >= 4}>
          <Spoke d="M960 350 H1052 M1052 224 V476 M1052 224 H1070 M1052 308 H1070 M1052 392 H1070 M1052 476 H1070" color="#ffb27a" />
          <span className="text-center text-[24px] font-extrabold text-[#ffc43c]" style={at(1070, 150, 500, 32)}>{t.partners.title}</span>
          {t.partners.names.map((name, i) => (
            <Node key={name} x={1070 + (i % 2) * 254} y={190 + Math.floor(i / 2) * 84} w={244} icon={PARTNER_ICONS[i]} tone="#d9540a" label={name} show={beat >= 4} delay={i * 0.09} />
          ))}
        </FinanceReveal>

        <FinanceReveal show={beat >= 5}>
          <Spoke d="M800 508 V522" color="#67e8f9" />
          <span className="flex flex-col items-center justify-center gap-1 text-center text-[21px] leading-[25px] font-extrabold text-[#8ff0ff]" style={at(24, 526, 190, 118)}>
            <Link size={30} weight="bold" />
            {t.connected.title}
          </span>
          {t.connected.links.map((name, i) => (
            <Node key={name} x={228 + (i % 4) * 290} y={526 + Math.floor(i / 4) * 62} w={278} h={56} icon={SYSTEM_ICONS[i]} tone="#0b6b8f" label={name} show={beat >= 5} delay={i * 0.1} />
          ))}
          <span className="flex items-center text-center text-[17px] leading-[24px] font-bold text-[#c9d8ff]" style={at(1390, 526, 196, 118)}>{t.connected.guide}</span>
        </FinanceReveal>

        <FinanceReveal show={beat >= 6}>
          <p className="m-0 flex items-center justify-center gap-3 rounded-full bg-white/12 text-[21px] font-extrabold text-white ring-1 ring-white/30" style={at(420, 650, 760, 34)}>
            <Gear size={26} weight="fill" className="text-[#ffc43c]" />
            {t.builder}
          </p>
        </FinanceReveal>
      </div>
    </RefSlide>
  )
}

export function EcosystemGovSlide({ beat }: { beat: number }) {
  const t = ECO_SPLIT.government
  const chain = [...GOV_CHAIN.map((item) => ({ title: item.title, note: item.subtitle })), { title: GOV_OM.title, note: t.agency }]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {chain.map((item, i) => (
          <div key={item.title} className={`flex flex-col items-center justify-center text-center ${BOX} ${i === 2 ? "border-[3px] border-dashed border-[#8aa6d1]" : "border-t-[10px] border-[#4f1d9e]"}`} style={at(60 + i * 529, 244, 494, 124)}>
            <p className="m-0 text-[25px] font-extrabold whitespace-nowrap text-[#0b1f55]">{item.title}</p>
            <p className="m-0 mt-1 text-[21px] font-bold text-[#4a5a78]">{item.note}</p>
          </div>
        ))}
        <ArrowRight size={32} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 555, top: 290 }} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <FlowCards cards={t.roles} icons={[Crown, Buildings, MapPin, Monitor, Binoculars]} beat={5} y={396} h={380} gap={24} noteSize={22} arrows={false} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        {t.highlights.map((text, i) => (
          <span key={text} className={`text-[22px] ${PILL}`} style={at(60 + (i % 2) * 786, 800 + Math.floor(i / 2) * 64, 766, 54)}>
            <CheckCircle size={26} weight="fill" className="text-[#15800d]" />
            {text}
          </span>
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}


/** One "Gives" or "Gets" line under a participant. */
function Exchange({ label, text, color }: { label: string; text: string; color: string }) {
  return (
    <p className="m-0 flex items-center gap-3">
      <span className="w-[66px] shrink-0 rounded-full text-center text-[15px] leading-[24px] font-extrabold text-white" style={{ background: color }}>{label}</span>
      <span className="text-[19px] leading-[24px] font-bold whitespace-nowrap text-[#10192f]">{text}</span>
    </p>
  )
}

const GROUP_TONES = ["#0a4296", "#d9540a", "#4f1d9e"]
const GROUP_ICONS = [Bank, Handshake, Lightbulb]

export function EcosystemPeopleSlide({ beat }: { beat: number }) {
  const t = ECO_SPLIT.people
  const [, gives, gets] = t.heads
  const [msme] = t.rows
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <Rise show={beat >= 1} className="flex items-center gap-7 rounded-[26px] bg-[#e9f6e7] px-7 ring-[4px] ring-[#15700d]" style={at(60, 244, 1552, 104)}>
        <Pop show={beat >= 1} delay={0.15} className="flex size-[76px] shrink-0 items-center justify-center rounded-full bg-[#15700d] text-white">
          <UsersThree size={46} weight="fill" />
        </Pop>
        <span className="text-[38px] font-extrabold text-[#0b1f55]">{msme[0]}</span>
        <span className="ml-auto flex items-center gap-3 text-[23px] font-extrabold text-[#10192f]">
          <span className="rounded-full bg-[#0a4296] px-4 text-[18px] leading-[30px] text-white">Give</span>
          {msme[1]}
        </span>
        <span className="flex items-center gap-3 text-[23px] font-extrabold text-[#10192f]">
          <span className="rounded-full bg-[#15700d] px-4 text-[18px] leading-[30px] text-white">Get</span>
          {msme[2]}
        </span>
      </Rise>

      {t.groups.map((group, g) => {
        const x = 60 + g * 526
        const tone = GROUP_TONES[g]
        const Head = GROUP_ICONS[g]
        const show = beat >= g + 2
        return (
          <Rise key={group.title} show={show} className="flex flex-col overflow-hidden rounded-[26px] bg-white shadow-[0_16px_36px_rgba(11,31,85,0.14)]" style={at(x, 376, 500, 462)}>
            <p className="m-0 flex h-[66px] shrink-0 items-center justify-center gap-3 text-[27px] font-extrabold text-white" style={{ background: tone }}>
              <Head size={36} weight="fill" />
              {group.title}
            </p>
            <div className="flex flex-1 flex-col justify-evenly px-5">
              {group.members.map((row, i) => {
                const [who, give, get] = t.rows[row]
                const Icon = PARTNER_ICONS[row - 1]
                return (
                  <div key={who} className="flex flex-col gap-1.5">
                    <p className="m-0 flex items-center gap-3">
                      <Pop show={show} delay={0.2 + i * 0.12} className="flex size-[44px] shrink-0 items-center justify-center rounded-full text-white" style={{ background: tone }}>
                        <Icon size={26} weight="fill" />
                      </Pop>
                      <span className="text-[22px] font-extrabold whitespace-nowrap" style={{ color: tone }}>{who}</span>
                    </p>
                    <Exchange label={gives} text={give} color="#0a4296" />
                    <Exchange label={gets} text={get} color="#15700d" />
                  </div>
                )
              })}
            </div>
          </Rise>
        )
      })}
      <FinanceReveal show={beat >= 5}>
        {t.highlights.map((text, i) => (
          <span key={text} className={`text-[22px] ${PILL}`} style={at(60 + i * 786, 860, 766, 54)}>
            <CheckCircle size={26} weight="fill" className="text-[#15800d]" />
            {text}
          </span>
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}
