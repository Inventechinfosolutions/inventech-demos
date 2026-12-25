import { Fragment } from "react"
import { motion } from "motion/react"
import { BENEFITS, BENEFIT_GETS, BENEFIT_SPLIT, BENEFIT_VALUES } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, FlowCards, TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Pop, Rise } from "@/components/showcase"
import { Bank, Bell, Briefcase, Buildings, Coins, GraduationCap, Handshake, IdentificationCard, MagnifyingGlass, Megaphone, NotePencil, ArrowSquareOut, Robot, Scales, Factory } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const GET_ICONS = [Coins, Scales, Buildings, Bank, Handshake, Briefcase, GraduationCap, Megaphone, Robot]

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

/** The nine benefits as three arcs round the MSME. `at` is [x, y]; `tip` is where the spoke meets the card. */
const WHEEL = [
  { label: "Money", tone: "#0a4296", head: [636, 372, 400], items: [{ i: 0, at: [336, 250], tip: [576, 362] }, { i: 3, at: [856, 250], tip: [1096, 362] }] },
  { label: "Grow your business", tone: "#15700d", head: [1132, 374, 480], items: [{ i: 4, at: [1132, 418], tip: [1132, 474] }, { i: 7, at: [1132, 560], tip: [1132, 616] }, { i: 5, at: [1132, 702], tip: [1132, 758] }] },
  { label: "Help and support", tone: "#4f1d9e", head: [60, 376, 480], items: [{ i: 1, at: [60, 420], tip: [540, 473] }, { i: 2, at: [60, 532], tip: [540, 585] }, { i: 6, at: [60, 644], tip: [540, 697] }, { i: 8, at: [60, 756], tip: [540, 809] }] },
]

export function BenefitGetsSlide({ beat }: { beat: number }) {
  const t = BENEFIT_SPLIT.gets
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <svg className="pointer-events-none absolute" style={{ left: 0, top: 0 }} width="1672" height="941" fill="none">
        {WHEEL.map((group, g) =>
          group.items.map(({ i, tip }) => (
            <motion.path key={i} d={`M836 584 L${tip[0]} ${tip[1]}`} stroke={group.tone} strokeWidth="4" strokeLinecap="round" strokeDasharray="3 12" initial={false} animate={capture ? { opacity: beat >= g + 2 ? 0.7 : 0 } : { opacity: beat >= g + 2 ? 0.7 : 0, strokeDashoffset: [0, -30] }} transition={{ opacity: { duration: capture ? 0 : 0.5 }, strokeDashoffset: { duration: 1.1, ease: "linear", repeat: Infinity } }} />
          )),
        )}
      </svg>

      <Pop show={beat >= 1} className="flex flex-col items-center justify-center rounded-full bg-[linear-gradient(160deg,#ff9a4d,#e2500a)] text-white ring-[14px] ring-[#ffe8d6] shadow-[0_20px_50px_rgba(226,80,10,0.4)]" style={at(696, 444, 280, 280)}>
        <Factory size={100} weight="duotone" />
        <p className="m-0 mt-1 text-[36px] leading-[40px] font-extrabold">Your MSME</p>
      </Pop>

      {WHEEL.map((group, g) => {
        const show = beat >= g + 2
        return (
          <Fragment key={group.label}>
            <Rise show={show} className="flex items-center justify-center" style={at(group.head[0], group.head[1], group.head[2], 36)}>
              <span className="rounded-full px-6 text-[20px] leading-[34px] font-extrabold whitespace-nowrap text-white" style={{ background: group.tone }}>{group.label}</span>
            </Rise>
            {group.items.map(({ i, at: [x, y] }, k) => {
              const item = BENEFIT_GETS[i]
              const Icon = GET_ICONS[i]
              return (
                <Rise key={item.id} show={show} delay={0.1 + k * 0.12} className="flex items-center gap-4 rounded-full bg-white pr-6 pl-3 shadow-[0_12px_28px_rgba(11,31,85,0.14)]" style={{ ...at(x, y, 480, 106), border: `3px solid ${group.tone}` }}>
                  <Pop show={show} delay={0.25 + k * 0.12} className="flex size-[82px] shrink-0 items-center justify-center rounded-full text-white" style={{ background: group.tone }}>
                    <Icon size={50} weight="duotone" />
                  </Pop>
                  <span>
                    <span className="block text-[22px] leading-[26px] font-extrabold text-[#0b1f55]">{item.title}</span>
                    <span className="mt-1 block text-[18px] leading-[22px] font-semibold text-[#4a5a78]">{item.body}</span>
                  </span>
                </Rise>
              )
            })}
          </Fragment>
        )
      })}

      <FinanceReveal show={beat >= 5}>
        <p className="m-0 flex items-center justify-center gap-3 rounded-full bg-[linear-gradient(180deg,#1d7a14,#0d5408)] text-[22px] font-extrabold whitespace-nowrap text-white" style={at(576, 866, 1036, 60)}>
          <Bell size={32} weight="fill" />
          {`${BENEFITS.stayInformed}: ${BENEFITS.stayInformedBody.replace("Get updates", "get updates")}`}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}

export function JourneySlide({ beat }: { beat: number }) {
  const t = BENEFIT_SPLIT.journey
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[IdentificationCard, NotePencil, MagnifyingGlass, ArrowSquareOut, Bell, GraduationCap]} beat={beat} y={244} h={404} gap={44} noteSize={20} />
      <FinanceReveal show={beat >= 7}>
        <Banner warn text={t.banner} y={666} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 8}>
        <TakeawayRow items={BENEFIT_VALUES.map((item) => item.label)} y={778} />
        <p className="m-0 flex items-center justify-center text-[30px] font-extrabold text-[#0b1f55]" style={at(60, 866, 1552, 52)}>
          {BENEFITS.valueFooter.replace(/\.$/, "")}
        </p>
      </FinanceReveal>
    </RefSlide>
  )
}
