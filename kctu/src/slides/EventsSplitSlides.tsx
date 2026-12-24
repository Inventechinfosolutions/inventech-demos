import { EVENTS_SPLIT } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Bell, CalendarCheck, CheckCircle, ListChecks, MapPin, Megaphone, NotePencil, SealCheck, Target, UserPlus } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

export function EventsPlanSlide({ beat }: { beat: number }) {
  const t = EVENTS_SPLIT.plan
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[ListChecks, Target, CalendarCheck]} beat={beat} y={254} h={520} noteSize={25} gap={70} />
      <FinanceReveal show={beat >= 4}>
        <p className="m-0 flex items-center justify-center gap-3 rounded-full bg-[#eef5fe] text-[28px] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]" style={at(360, 812, 952, 76)}>
          <CheckCircle size={34} weight="fill" className="text-[#15800d]" />
          {t.note}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

export function EventsPublishSlide({ beat }: { beat: number }) {
  const t = EVENTS_SPLIT.publish
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.steps} icons={[NotePencil, SealCheck, Megaphone]} beat={beat} y={246} h={536} noteSize={24} gap={70} />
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
          {t.events.map(([name, date, place]) => (
            <div key={name} className="flex flex-1 items-center gap-5 rounded-2xl bg-white px-6 shadow-[0_6px_18px_rgba(11,31,85,0.10)]">
              <CalendarCheck size={60} weight="duotone" className="shrink-0 text-[#0a4296]" />
              <span className="min-w-0 flex-1">
                <span className="block text-[26px] font-extrabold text-[#0b1f55]">{name}</span>
                <span className="mt-2 flex items-center gap-2 text-[21px] font-bold text-[#4a5a78]">
                  {date}
                  <MapPin size={22} weight="fill" className="ml-3" />
                  {place}
                </span>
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
