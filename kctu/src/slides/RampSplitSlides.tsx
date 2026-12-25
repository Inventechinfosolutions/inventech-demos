import { RAMP_LEVELS, RAMP_OUTCOMES, RAMP_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, ListCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ClipboardText, Database, Factory, Gear, GearSix, ListChecks, MapPin, RocketLaunch, Target, Trophy } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"
const TONES = ["#4f1d9e", "#0a4296", "#15700d", "#d9540a"]

/** Who publishes and who uses, side by side. */
function Roles({ roles, y }: { roles: readonly (readonly string[])[]; y: number }) {
  return (
    <>
      {roles.map(([role, text], i) => (
        <p key={role} className="m-0 flex items-center justify-center gap-4 rounded-full bg-[#eef5fe] text-[25px] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(60 + i * 786, y, 766, 70)}>
          <RolePill role={role} />
          {text}
        </p>
      ))}
    </>
  )
}

export function RampOfferSlide({ beat }: { beat: number }) {
  const t = RAMP_SPLIT.offer
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <ListCards cards={t.cards} icons={[Target, Gear, RocketLaunch, Trophy]} beat={beat} y={236} h={596} arrows={false} />
      <FinanceReveal show={beat >= 5}>
        <Roles roles={t.roles} y={850} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function RampBuildSlide({ beat }: { beat: number }) {
  const t = RAMP_SPLIT.build
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      {RAMP_LEVELS.map((level, i) => {
        const w = 420 + i * 150
        return (
          <FinanceReveal key={level.id} show={beat >= i + 1}>
            <div
              className="flex flex-col items-center justify-center text-center text-white"
              style={{ ...at(60 + (870 - w) / 2, 250 + i * 162, w, 150), background: TONES[i], clipPath: "polygon(36px 0, calc(100% - 36px) 0, 100% 100%, 0 100%)", borderRadius: 6 }}
            >
              <span className="text-[34px] leading-[40px] font-extrabold">{level.title}</span>
              <span className="mt-1 text-[20px] font-bold opacity-90">{level.id === "interventions" ? RAMP_SPLIT.build.examples : level.text}</span>
            </div>
          </FinanceReveal>
        )
      })}
      <FinanceReveal show={beat >= 5}>
        <p className="m-0 text-[28px] font-extrabold text-[#0b1f55]" style={at(980, 250, 632, 40)}>
          {t.define}
        </p>
        {t.points.slice(0, 3).map(([title, note], i) => {
          const Icon = [Database, ListChecks, ClipboardText][i]
          return (
            <div key={title} className={`flex items-center gap-5 px-6 ${CARD}`} style={at(980, 304 + i * 150, 632, 134)}>
              <Icon size={60} weight="duotone" className="shrink-0 text-[#0a4296]" />
              <span>
                <span className="block text-[27px] font-extrabold text-[#0b1f55]">{title}</span>
                <span className="mt-1 block text-[21px] leading-[27px] font-semibold text-[#4a5a78]">{note}</span>
              </span>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 6}>
        <div className="flex items-center gap-5 rounded-[28px] bg-[#eef5fe] px-6 ring-2 ring-[#c4dbf5]" style={at(980, 754, 632, 132)}>
          <RocketLaunch size={60} weight="duotone" className="shrink-0 text-[#d9540a]" />
          <span>
            <span className="block text-[27px] font-extrabold text-[#0b1f55]">{t.points[3][0]}</span>
            <span className="mt-1 block text-[21px] leading-[27px] font-semibold text-[#4a5a78]">{t.points[3][1]}</span>
          </span>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}

export function RampTargetsSlide({ beat }: { beat: number }) {
  const t = RAMP_SPLIT.targets
  const icons = [Factory, GearSix, RocketLaunch]
  const row = "grid grid-cols-[1.2fr_1fr_1fr] items-center text-center"
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className={`flex flex-col overflow-hidden ${CARD}`} style={at(60, 248, 1020, 520)}>
          <div className={`${row} h-[92px] bg-[#0b2a66] text-[25px] font-extrabold text-white`}>
            {t.columns.map((column) => (
              <span key={column}>{column}</span>
            ))}
          </div>
          {t.rows.map(([name, physical, financial], i) => {
            const Icon = icons[i]
            return (
              <div key={name} className={`${row} flex-1 border-b-2 border-[#e3ecf9] last:border-0`}>
                <span className="flex items-center gap-4 pl-8 text-left text-[27px] font-extrabold text-[#0b1f55]">
                  <Icon size={46} weight="duotone" className="shrink-0 text-[#0a4296]" />
                  {name}
                </span>
                <span className="text-[38px] font-extrabold text-[#15700d]">{physical}</span>
                <span className="text-[38px] font-extrabold text-[#d9540a]">{financial}</span>
              </div>
            )
          })}
        </div>
        <p className="m-0 text-center text-[22px] font-bold text-[#4a5a78]" style={at(60, 774, 1020, 32)}>
          {t.share}
        </p>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <div className={`flex flex-col items-center px-8 ${CARD}`} style={at(1112, 248, 500, 558)}>
          <MapPin size={62} weight="duotone" className="mt-5 text-[#4f1d9e]" />
          <span className="mt-1 text-[28px] font-extrabold text-[#0b1f55]">{t.where}</span>
          <div className="mt-3 flex gap-3">
            {t.levels.map((item) => (
              <span key={item} className="rounded-full bg-[#4f1d9e14] px-5 py-2 text-[22px] font-extrabold text-[#4f1d9e]">{item}</span>
            ))}
          </div>
          <span className="mt-8 text-[28px] font-extrabold text-[#0b1f55]">{t.when}</span>
          <div className="mt-3 grid w-full grid-cols-2 gap-3">
            {t.periods.map((item) => (
              <span key={item} className="rounded-full bg-[#eef5fe] py-2 text-center text-[22px] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]">{item}</span>
            ))}
          </div>
          <span className="mt-8 text-center text-[22px] leading-[28px] font-bold text-[#4a5a78]">{t.disbursed}</span>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <Banner text={t.warn} y={826} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

export function RampStepsSlide({ beat }: { beat: number }) {
  const t = RAMP_SPLIT.setup
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[GearSix, Database, ListChecks, Target, MapPin, RocketLaunch]} beat={beat} y={244} h={404} gap={34} noteSize={20} />
      <FinanceReveal show={beat >= 7}>
        <div className="flex flex-col items-center justify-center gap-1 rounded-[24px] bg-[#eef5fe] ring-2 ring-[#c4dbf5]" style={at(60, 662, 1552, 142)}>
          {[0, 2, 4].map((i) => (
            <p key={i} className="m-0 text-[23px] leading-[38px] font-bold whitespace-nowrap text-[#0b1f55]">{RAMP_OUTCOMES.slice(i, i + 2).join("  •  ")}</p>
          ))}
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 8}>
        <Banner text={t.warn} y={820} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

export function RampAllSlide({ beat }: { beat: number }) {
  const t = RAMP_SPLIT.all
  const detailed: readonly string[] = t.detailed
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={{ logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }}>
      {t.groups.map(([head, ...items], g) => (
        <FinanceReveal key={head} show={beat >= g + 1}>
          <div className="flex items-center rounded-[22px] border-l-[12px] border-[#4f1d9e] bg-white shadow-[0_8px_22px_rgba(11,31,85,0.10)]" style={{ position: "absolute", left: 60, top: 236 + g * 120, width: 1552, height: 110 }}>
            <span className="w-[350px] shrink-0 px-6 text-[26px] leading-[32px] font-extrabold text-[#0b1f55]">{head}</span>
            <div className="flex flex-1 flex-wrap items-center gap-3 pr-4">
              {items.map((item) => (
                <span key={item} className={`rounded-full px-5 py-1 text-[23px] leading-[34px] font-extrabold whitespace-nowrap ${detailed.includes(item) ? "bg-[#4f1d9e] text-white" : "bg-[#eef5fe] text-[#0b1f55] ring-2 ring-[#c4dbf5]"}`}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </FinanceReveal>
      ))}
      <FinanceReveal show={beat >= 6}>
        <Roles roles={t.roles} y={844} />
      </FinanceReveal>
    </RefSlide>
  )
}
