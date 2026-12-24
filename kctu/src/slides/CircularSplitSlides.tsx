import { CIRCULAR_OUTCOMES, CIRCULAR_SPLIT } from "@/content/facts"
import { ASSETS } from "@/content/registry"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, RolePill, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, ChartBar, ChatCircleDots, CheckCircle, ClipboardText, ListChecks, MapPin, Recycle, SealCheck, SignIn, Truck, UploadSimple, UsersThree } from "@/lib/icons"
import { asset } from "@/lib/asset"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 32, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

export function CircularIdeaSlide({ beat }: { beat: number }) {
  const t = CIRCULAR_SPLIT.idea
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <img src={asset(ASSETS.ceHero, 2)} alt="Circular economy linking MSME waste generators and approved recyclers" className="object-contain" style={at(60, 240, 1552, 250)} />
      </FinanceReveal>
      <FlowCards cards={t.cards} icons={[ClipboardText, Recycle, Truck]} beat={beat - 1} y={505} h={400} noteSize={23} gap={70} />
    </RefSlide>
  )
}

export function CircularListingSlide({ beat }: { beat: number }) {
  const t = CIRCULAR_SPLIT.list
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className={`flex flex-col gap-3 px-8 py-6 ${CARD}`} style={{ ...at(60, 248, 900, 650), borderTop: "10px solid #15700d" }}>
          <div className="flex items-center justify-between gap-4">
            <span className="text-[30px] font-extrabold whitespace-nowrap text-[#0b1f55]">{t.formTitle}</span>
            <span className="rounded-full bg-[#fff0e5] px-4 py-1 text-[18px] font-extrabold whitespace-nowrap text-[#b23f00] ring-2 ring-[#d9540a]">{t.sample}</span>
          </div>
          <p className="m-0 flex items-center gap-3 text-[21px] font-bold text-[#15700d]">
            <SignIn size={28} weight="bold" />
            {t.login}
          </p>
          {t.fields.map(([label, value]) => (
            <div key={label} className="flex flex-1 items-center gap-4 rounded-xl px-5 ring-2 ring-[#dbe7f8]">
              <span className="w-[270px] shrink-0 text-[22px] font-extrabold text-[#0b1f55]">{label}</span>
              <span className="text-[22px] font-semibold text-[#4a5a78]">{value}</span>
            </div>
          ))}
          <span className="flex h-[62px] shrink-0 items-center justify-center gap-3 rounded-xl bg-[#15700d] text-[24px] font-extrabold text-white">
            <CheckCircle size={30} weight="fill" />
            {t.publish}
          </span>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <ArrowRight size={60} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 986, top: 544 }} />
        <div className={`flex flex-col items-center ${CARD}`} style={{ ...at(1072, 248, 540, 650), borderTop: "10px solid #0a4296" }}>
          <span className="mt-6 flex">
            <RolePill role="MSME" />
          </span>
          <p className="m-0 mt-4 px-8 text-center text-[30px] leading-[36px] font-extrabold text-[#0b1f55]">{t.statusTitle}</p>
          <div className="mt-6 mb-8 flex w-full flex-1 flex-col gap-4 px-8">
            {t.status.map(([label, value]) => (
              <div key={label} className="flex flex-1 flex-col items-center justify-center rounded-2xl bg-[#f2f6fd]">
                <span className="text-[21px] font-extrabold text-[#4a5a78]">{label}</span>
                <span className="mt-1 text-[44px] leading-[52px] font-extrabold text-[#0a4296]">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </FinanceReveal>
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

export function CircularMonitorSlide({ beat }: { beat: number }) {
  const t = CIRCULAR_SPLIT.monitor
  const icons = [UsersThree, MapPin, Recycle, ChatCircleDots, ChartBar]
  const outcomes = CIRCULAR_OUTCOMES.filter((item) => item.id !== "release").map((item) => item.text.replace(/\n/g, " "))
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {t.tiles.map((label, i) => {
          const Icon = icons[i]
          return (
            <div key={label} className={`flex flex-col items-center justify-center gap-6 px-5 text-center ${CARD}`} style={{ ...at(60 + i * 314, 260, 296, 380), borderTop: "10px solid #4f1d9e" }}>
              <span className="flex size-[128px] items-center justify-center rounded-full bg-[#4f1d9e14] text-[#4f1d9e]">
                <Icon size={76} weight="duotone" />
              </span>
              <p className="m-0 text-[28px] leading-[35px] font-extrabold text-[#0b1f55]">{label}</p>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <p className="m-0 text-center text-[26px] font-extrabold text-[#4a5a78]" style={at(60, 678, 1552, 40)}>
          What this achieves
        </p>
        <TakeawayRow items={outcomes.slice(0, 2)} y={736} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <TakeawayRow items={outcomes.slice(2)} y={828} />
      </FinanceReveal>
    </RefSlide>
  )
}
