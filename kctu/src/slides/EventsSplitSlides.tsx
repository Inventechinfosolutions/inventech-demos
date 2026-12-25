import { Fragment } from "react"
import { EVENTS_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, Bell, CalendarCheck, CaretDown, CheckCircle, ListChecks, MapPin, Megaphone, NotePencil, SealCheck, Target, UserPlus } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

function Chain({ items }: { items: readonly string[] }) {
  return (
    <div className="flex items-center gap-4">
      {items.map((item, i) => (
        <Fragment key={item}>
          {i > 0 && <ArrowRight size={30} weight="bold" className="text-[#8aa6d1]" />}
          <span className="flex items-center gap-3 rounded-full bg-white px-6 py-2 text-[24px] font-extrabold whitespace-nowrap text-[#0b1f55] shadow-[0_4px_12px_rgba(11,31,85,0.10)]">
            <CheckCircle size={28} weight="fill" className="text-[#15800d]" />
            {item}
          </span>
        </Fragment>
      ))}
    </div>
  )
}

export function EventsPlanSlide({ beat }: { beat: number }) {
  const t = EVENTS_SPLIT.plan
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[ListChecks, Target, CalendarCheck]} beat={beat} y={246} h={462} noteSize={23} gap={70} />
      <FinanceReveal show={beat >= 4}>
        <div className="flex flex-col items-center justify-center gap-4 rounded-[24px] bg-[#eef5fe] ring-2 ring-[#c4dbf5]" style={at(60, 732, 1552, 166)}>
          <p className="m-0 flex items-center gap-4 text-[28px] font-extrabold text-[#0b1f55]">
            <RolePill role="Officials" />
            {t.trainingTitle}
          </p>
          <Chain items={t.training} />
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}

export function EventsPublishSlide({ beat }: { beat: number }) {
  const t = EVENTS_SPLIT.publish
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className="flex items-center justify-center gap-6 rounded-[20px] bg-[#eef5fe] ring-2 ring-[#c4dbf5]" style={at(60, 240, 1552, 76)}>
          <span className="text-[26px] font-extrabold text-[#4f1d9e]">{t.beforeTitle}</span>
          <Chain items={t.before} />
        </div>
      </FinanceReveal>
      <FlowCards cards={t.steps} icons={[NotePencil, SealCheck, Megaphone]} beat={beat} y={336} h={450} noteSize={24} gap={70} />
      <FinanceReveal show={beat >= 4}>
        <Banner text={t.warn} y={808} warn />
      </FinanceReveal>
    </RefSlide>
  )
}

export function EventsJoinSlide({ beat }: { beat: number }) {
  const t = EVENTS_SPLIT.join
  const icons = [UserPlus, Bell, SealCheck]
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className="flex flex-col gap-4 rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] p-6 shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={at(60, 250, 800, 640)}>
          <div className="flex items-center justify-between">
            <span className="text-[34px] font-extrabold text-[#0b1f55]">{t.listTitle}</span>
            <span className="rounded-full bg-[#fff0e5] px-4 py-1 text-[19px] font-extrabold text-[#b23f00] ring-2 ring-[#d9540a]">{t.sample}</span>
          </div>
          <div className="flex gap-3">
            {t.filters.map((filter) => (
              <span key={filter} className="flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[20px] font-extrabold text-[#0a4296] ring-2 ring-[#c4dbf5]">
                {filter}
                <CaretDown size={18} weight="bold" />
              </span>
            ))}
          </div>
          {t.events.map(({ name, day, month, place, mode, seats }) => (
            <div key={name} className="flex flex-1 items-center gap-5 rounded-2xl bg-white px-5 shadow-[0_6px_18px_rgba(11,31,85,0.10)]">
              <span className="flex size-[96px] shrink-0 flex-col items-center justify-center rounded-2xl bg-[#0a4296] text-white">
                <span className="text-[38px] leading-[40px] font-extrabold">{day}</span>
                <span className="text-[19px] font-extrabold tracking-wider">{month}</span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[25px] font-extrabold text-[#0b1f55]">{name}</span>
                <span className="mt-2 flex items-center gap-2 text-[20px] font-bold text-[#4a5a78]">
                  <MapPin size={20} weight="fill" />
                  {place}
                  <span className={`ml-2 rounded-full px-3 text-[17px] leading-[26px] font-extrabold ${mode === "Online" ? "bg-[#f0eafd] text-[#4f1d9e]" : "bg-[#eef5fe] text-[#0a4296]"}`}>{mode}</span>
                </span>
                <span className="mt-1 block text-[19px] font-extrabold text-[#15700d]">{seats}</span>
              </span>
              <span className="rounded-xl bg-[#15700d] px-6 py-3 text-[22px] font-extrabold text-white">{t.register}</span>
            </div>
          ))}
        </div>
      </FinanceReveal>
      {t.points.map(([title, note], i) => {
        const Icon = icons[i]
        return (
          <FinanceReveal key={title} show={beat >= i + 2}>
            <div className={`flex items-center gap-6 px-8 ${CARD}`} style={{ ...at(900, 250 + i * 219, 712, 202), borderLeft: "10px solid #15700d" }}>
              <Icon size={76} weight="duotone" className="shrink-0 text-[#15700d]" />
              <span>
                <span className="flex items-center gap-4">
                  <span className="text-[31px] font-extrabold text-[#0b1f55]">{title}</span>
                  <RolePill role={i === 0 ? "MSME" : "Portal"} />
                </span>
                <span className="mt-2 block text-[23px] leading-[30px] font-semibold text-[#4a5a78]">{note}</span>
              </span>
            </div>
          </FinanceReveal>
        )
      })}
    </RefSlide>
  )
}
