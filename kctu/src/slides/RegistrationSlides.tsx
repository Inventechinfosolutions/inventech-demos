import { ACCESS, ACCESS_AUTH, ACCESS_CATEGORIES, ACCESS_INTEGRATIONS, REGISTRATION } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, RolePill, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Rise } from "@/components/showcase"
import { ArrowRight, Browser, DeviceMobile, Key, Lock, QrCode, ShieldCheck, UserGear, UsersThree, ArrowSquareOut, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const [MSME, STAKEHOLDER, OFFICER] = ACCESS_CATEGORIES

/** One step of the MSME sign-up. */
function Box({ x, y, w, h, color, icon: Icon, role, title, note, show }: { x: number; y: number; w: number; h: number; color: string; icon: KctuIcon; role: string; title: string; note: string; show: boolean }) {
  return (
    <Rise show={show} className="flex flex-col items-center justify-center gap-2 rounded-[28px] bg-white px-5 text-center shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={{ ...at(x, y, w, h), borderTop: `10px solid ${color}` }}>
      <RolePill role={role} />
      <span className="flex size-[84px] items-center justify-center rounded-full" style={{ background: `${color}14`, color }}>
        <Icon size={52} weight="duotone" />
      </span>
      <p className="m-0 text-[29px] leading-[33px] font-extrabold text-[#0b1f55]">{title}</p>
      <p className="m-0 text-[20px] leading-[26px] font-semibold whitespace-pre-line text-[#4a5a78]">{note}</p>
    </Rise>
  )
}

export function RegMsmeSlide({ beat }: { beat: number }) {
  const t = REGISTRATION.msme
  const [enter, check, send, login] = t.cards
  const migrate = ACCESS_INTEGRATIONS[2].label
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <Box x={60} y={370} w={340} h={320} color="#15700d" icon={Key} role={enter.role} title={enter.title} note={enter.note} show={beat >= 1} />
      <Box x={460} y={370} w={340} h={320} color="#4f1d9e" icon={ShieldCheck} role={check.role} title={check.title} note={"Real-time, over a\ntwo-way API"} show={beat >= 2} />
      <FinanceReveal show={beat >= 2}>
        <ArrowRight size={40} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 410, top: 510 }} />
      </FinanceReveal>

      {/* the fork: registered MSMEs carry on, the rest go to Udyam first */}
      <FinanceReveal show={beat >= 3}>
        <svg className="absolute" style={{ left: 800, top: 244 }} width="90" height="580" fill="none">
          <path d="M0 286 H40 V140 H84" stroke="#15700d" strokeWidth="6" strokeLinejoin="round" />
          <path d="M70 128 86 140 70 152" stroke="#15700d" strokeWidth="6" strokeLinejoin="round" />
        </svg>
        <span className="rounded-full bg-[#15700d] px-5 text-[20px] leading-[32px] font-extrabold text-white" style={{ position: "absolute", left: 890, top: 240 }}>Registered in Udyam</span>
      </FinanceReveal>
      <Box x={890} y={284} w={336} h={300} color="#0a4296" icon={DeviceMobile} role={send.role} title={send.title} note={send.note} show={beat >= 3} />
      <Box x={1276} y={284} w={336} h={300} color="#15700d" icon={Lock} role={login.role} title={login.title} note={login.note} show={beat >= 4} />
      <FinanceReveal show={beat >= 4}>
        <ArrowRight size={36} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 1233, top: 416 }} />
      </FinanceReveal>

      <FinanceReveal show={beat >= 5}>
        <svg className="absolute" style={{ left: 800, top: 530 }} width="90" height="240" fill="none">
          <path d="M40 0 V180 H84" stroke="#d9540a" strokeWidth="6" strokeLinejoin="round" />
          <path d="M70 168 86 180 70 192" stroke="#d9540a" strokeWidth="6" strokeLinejoin="round" />
        </svg>
        <span className="rounded-full bg-[#d9540a] px-5 text-[20px] leading-[32px] font-extrabold text-white" style={{ position: "absolute", left: 890, top: 614 }}>Not registered</span>
        <div className="flex items-center gap-6 rounded-[28px] bg-[#fdf0e7] px-8 ring-[3px] ring-[#d9540a]" style={at(890, 656, 722, 120)}>
          <ArrowSquareOut size={60} weight="duotone" className="shrink-0 text-[#d9540a]" />
          <p className="m-0 text-[27px] leading-[34px] font-extrabold text-[#0b1f55]">{MSME.note.replace(/\.$/, "").replace("If not registered, redirect", "Redirected")}</p>
        </div>
      </FinanceReveal>

      <FinanceReveal show={beat >= 6}>
        <TakeawayRow items={[migrate]} y={836} />
      </FinanceReveal>
    </RefSlide>
  )
}

/** A compact numbered flow with its heading above and a note below. */
function StepRow({ y, color, category }: { y: number; color: string; category: { title: string; subtitle: string; steps: readonly string[]; note: string } }) {
  const gap = 40
  const w = (1552 - gap * (category.steps.length - 1)) / category.steps.length
  return (
    <>
      <p className="m-0 flex items-center justify-center gap-3 text-[32px] font-extrabold" style={{ ...at(60, y, 1552, 46), color }}>
        {category.title}
        <span className="text-[24px] text-[#4a5a78]">{category.subtitle}</span>
      </p>
      {category.steps.map((step, i) => {
        const x = 60 + i * (w + gap)
        return (
          <div key={step}>
            <div className="flex flex-col items-center justify-center gap-3 rounded-[24px] bg-white px-4 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(x, y + 58, w, 160), borderTop: `8px solid ${color}` }}>
              <span className="flex size-[52px] items-center justify-center rounded-full text-[28px] font-extrabold text-white" style={{ background: color }}>{i + 1}</span>
              <p className="m-0 text-[23px] leading-[28px] font-bold text-[#0b1f55]">{step}</p>
            </div>
            {i > 0 && <ArrowRight size={32} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: x - gap / 2 - 16, top: y + 122 }} />}
          </div>
        )
      })}
      <p className="m-0 flex items-center justify-center rounded-[16px] bg-[#eef5fe] px-6 text-center text-[20px] leading-[26px] font-semibold text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(60, y + 232, 1552, 58)}>
        {category.note}
      </p>
    </>
  )
}

export function RegOthersSlide({ beat }: { beat: number }) {
  const t = REGISTRATION.others
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <StepRow y={244} color="#4f1d9e" category={{ ...STAKEHOLDER, title: "First Time", subtitle: "(New partner organisations)" }} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <StepRow y={578} color="#15700d" category={t.returning} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function RegOfficersSlide({ beat }: { beat: number }) {
  const t = REGISTRATION.officers
  const icons = [UserGear, Key, UsersThree]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <StepRow y={244} color="#d9540a" category={OFFICER} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <p className="m-0 flex items-center justify-center text-[32px] font-extrabold text-[#0a4296]" style={at(60, 572, 1552, 46)}>{t.tasksHead}</p>
        {t.tasks.map((task, i) => {
          const Icon = icons[i]
          return (
            <div key={task} className="flex flex-col items-center justify-center gap-4 rounded-[28px] bg-white px-6 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(60 + i * 526, 634, 500, 236), borderTop: "8px solid #0a4296" }}>
              <Icon size={88} weight="duotone" className="text-[#0a4296]" />
              <p className="m-0 text-[25px] leading-[31px] font-extrabold text-[#0b1f55]">{task}</p>
            </div>
          )
        })}
      </FinanceReveal>
    </RefSlide>
  )
}

export function RegSecuritySlide({ beat }: { beat: number }) {
  const t = REGISTRATION.security
  const icons = [DeviceMobile, ShieldCheck, Key, UserGear]
  const wide: [KctuIcon, string, string, string][] = [
    [Browser, ACCESS.portal, ACCESS.portalBody, "#15700d"],
    [QrCode, ACCESS.qr, ACCESS.qrBody, "#d9540a"],
  ]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {ACCESS_AUTH.map((item, i) => {
          const Icon = icons[i]
          return (
            <div key={item.id} className="flex flex-col items-center justify-center gap-3 rounded-[28px] bg-white px-4 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(60 + i * 396, 244, 364, 200), borderTop: "8px solid #4f1d9e" }}>
              <Icon size={76} weight="duotone" className="text-[#4f1d9e]" />
              <p className="m-0 text-[25px] leading-[30px] font-extrabold text-[#0b1f55]">{item.label}</p>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        {wide.map(([Icon, title, body, color], i) => (
          <div key={title} className="flex items-center gap-6 rounded-[28px] bg-white px-7 shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={{ ...at(60 + i * 788, 468, 764, 168), borderLeft: `12px solid ${color}` }}>
            <Icon size={92} weight="duotone" className="shrink-0" style={{ color }} />
            <div>
              <p className="m-0 text-[29px] font-extrabold text-[#0b1f55]">{title}</p>
              <p className="m-0 mt-1 text-[20px] leading-[27px] font-semibold text-[#4a5a78]">{body}</p>
            </div>
          </div>
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <TakeawayRow items={t.takeaways[0]} y={656} />
        <TakeawayRow items={t.takeaways[1]} y={738} />
        <Banner text={t.privacy} y={822} />
      </FinanceReveal>
    </RefSlide>
  )
}
