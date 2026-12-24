import { ACCESS, ACCESS_AUTH, ACCESS_CATEGORIES, ACCESS_ENABLERS, ACCESS_INTEGRATIONS, ACCESS_OUTCOMES, REGISTRATION } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, SystemCard, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, Browser, DeviceMobile, Key, Lock, QrCode, ShieldCheck, UserGear } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const [MSME, STAKEHOLDER, OFFICER] = ACCESS_CATEGORIES

export function RegMsmeSlide({ beat }: { beat: number }) {
  const t = REGISTRATION.msme
  const points = ACCESS_INTEGRATIONS.map((item) => item.label)
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[Key, ShieldCheck, DeviceMobile, Lock]} beat={beat} y={240} h={325} />
      <FinanceReveal show={beat >= 5}>
        <Banner text={MSME.note.replace(/\.$/, "")} y={586} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 6}>
        <TakeawayRow items={points.slice(0, 2)} y={700} />
        <TakeawayRow items={points.slice(2, 3)} y={779} />
        <TakeawayRow items={points.slice(3)} y={858} />
      </FinanceReveal>
    </RefSlide>
  )
}

/** A compact numbered flow with its heading above and a note below. */
function StepRow({ y, color, category }: { y: number; color: string; category: (typeof ACCESS_CATEGORIES)[number] }) {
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
        <StepRow y={244} color="#4f1d9e" category={STAKEHOLDER} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <StepRow y={578} color="#d9540a" category={OFFICER} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function RegSecuritySlide({ beat }: { beat: number }) {
  const t = REGISTRATION.security
  const icons = [DeviceMobile, ShieldCheck, Key, UserGear]
  const [category, users, password, rbac, sync] = ACCESS_ENABLERS.map((item) => item.label)
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {ACCESS_AUTH.map((item, i) => (
          <SystemCard key={item.id} x={60 + i * 396} y={245} w={364} h={290} tone={i} icon={icons[i]} title={item.label.replace(" (", "\n(").replace("Two-Factor ", "Two-Factor\n")} note="" />
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <TakeawayRow items={[category, rbac]} y={590} />
        <TakeawayRow items={[users, password]} y={690} />
        <TakeawayRow items={[sync]} y={790} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function RegGetsSlide({ beat }: { beat: number }) {
  const t = REGISTRATION.gets
  const outcomes = ACCESS_OUTCOMES.map((item) => item.label)
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <SystemCard x={60} y={245} w={756} h={310} tone={2} icon={Browser} title={ACCESS.portal} note={ACCESS.portalBody} />
        <SystemCard x={856} y={245} w={756} h={310} tone={3} icon={QrCode} title={ACCESS.qr} note={ACCESS.qrBody} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        {[0, 2, 4].map((from, row) => (
          <TakeawayRow key={from} items={outcomes.slice(from, from + 2)} y={605 + row * 94} />
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}
