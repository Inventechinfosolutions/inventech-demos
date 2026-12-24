import { BENEFITS, BENEFIT_GETS, BENEFIT_SPLIT, BENEFIT_VALUES } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Bank, Bell, Briefcase, Buildings, Coins, FileText, GraduationCap, Handshake, IdentificationCard, MagnifyingGlass, Megaphone, NotePencil, ArrowSquareOut, Robot, Scales, Globe, ListChecks } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const GET_ICONS = [Coins, Scales, Buildings, Bank, Handshake, Briefcase, GraduationCap, Megaphone, Robot]
const TONES = ["#0a4296", "#4f1d9e", "#15700d"]

export function BenefitGetsSlide({ beat }: { beat: number }) {
  const t = BENEFIT_SPLIT.gets
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {BENEFIT_GETS.map((item, i) => {
          const Icon = GET_ICONS[i]
          const tone = TONES[i % 3]
          return (
            <div key={item.id} className="flex items-center gap-5 rounded-[28px] bg-white px-6 shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(60 + (i % 3) * 526, 244 + Math.floor(i / 3) * 186, 500, 166), borderTop: `8px solid ${tone}` }}>
              <span className="flex size-[96px] shrink-0 items-center justify-center rounded-full" style={{ background: `${tone}14`, color: tone }}>
                <Icon size={56} weight="duotone" />
              </span>
              <div>
                <p className="m-0 text-[25px] leading-[29px] font-extrabold text-[#0b1f55]">{item.title}</p>
                <p className="m-0 mt-1 text-[20px] leading-[25px] font-semibold text-[#4a5a78]">{item.body}</p>
              </div>
            </div>
          )
        })}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <Banner text={`${BENEFITS.stayInformed}: ${BENEFITS.stayInformedBody.replace("Get updates", "get updates")}`} y={814} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function BenefitVisitSlide({ beat }: { beat: number }) {
  const t = BENEFIT_SPLIT.visit
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[Globe, ListChecks, MagnifyingGlass, FileText, ArrowSquareOut]} beat={beat} y={244} h={400} />
      <FinanceReveal show={beat >= 6}>
        <TakeawayRow items={BENEFIT_VALUES.map((item) => item.label)} y={690} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 7}>
        <Banner text={BENEFITS.valueFooter.replace(/\.$/, "")} y={800} />
      </FinanceReveal>
    </RefSlide>
  )
}

export function JourneySlide({ beat }: { beat: number }) {
  const t = BENEFIT_SPLIT.journey
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[IdentificationCard, NotePencil, MagnifyingGlass, ArrowSquareOut, Bell, GraduationCap]} beat={beat} y={255} h={450} gap={44} noteSize={20} />
      <FinanceReveal show={beat >= 7}>
        <Banner warn text={t.banner} y={760} />
      </FinanceReveal>
    </RefSlide>
  )
}
