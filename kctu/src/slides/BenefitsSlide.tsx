import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import {
  BENEFIT_GETS,
  BENEFIT_JOURNEY,
  BENEFITS,
} from "@/content/facts"
import { FlowArrow } from "@/components/graphics"
import { DeckHeader } from "@/components/SlideChrome"
import { SectionPill } from "@/components/assessment"
import {
  BenefitCard,
  EmpowerPanel,
  JourneyStep,
  StayInformedBar,
  ValuePanel,
} from "@/components/benefits"
import { ease } from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function BenefitsSlide({ beat }: { beat: number }) {
  const showHero = beat >= 1
  const showGets = beat >= 2
  const showJourney = beat >= 3
  const enter = capture ? false : { opacity: 0, y: 10 }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_62%,#f3f8fc_100%)]">
      <DeckHeader />

      <motion.div
        className="relative z-10 px-8 pt-0.5"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.4, ease }}
      >
        <h1 className="max-w-[1180px] text-[38px] leading-none font-extrabold tracking-tight">
          <span className="text-[#143a72]">{BENEFITS.titleLeft} </span>
          <span className="text-[#2f7a3a]">{BENEFITS.titleRight}</span>
        </h1>
        <p className="mt-1.5 max-w-[1100px] text-[16px] leading-snug font-medium text-[#3d5674]">{BENEFITS.subtitle}</p>
        <span className="mt-1.5 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 mt-2 flex min-h-0 flex-1 flex-col px-5 pb-[62px]">
        <div className="flex min-h-0 flex-1 gap-2.5">
          <EmpowerPanel text={BENEFITS.empower} show={showHero} />

          <motion.div
            className="flex min-w-0 flex-1 items-center justify-center"
            initial={false}
            animate={{ opacity: showHero ? 1 : 0, y: showHero ? 0 : 16, scale: showHero ? 1 : 0.96 }}
            transition={{ duration: capture ? 0 : 0.48, delay: showHero && !capture ? 0.08 : 0, ease }}
          >
            <img
              src={asset(ASSETS.benefitsLaptop)}
              alt="Karnataka MSME Portal home screen"
              className="h-[352px] w-auto max-w-full object-contain drop-shadow-[0_16px_28px_rgba(20,58,114,0.16)]"
            />
          </motion.div>

          <motion.section
            initial={false}
            animate={{ opacity: showGets ? 1 : 0, x: showGets ? 0 : 22 }}
            transition={{ duration: capture ? 0 : 0.45, ease }}
            className="relative flex w-[572px] shrink-0 flex-col rounded-[24px] bg-[#f7fbff] px-3 pt-7 pb-2.5 ring-[1.5px] ring-[#c9daf0]"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <SectionPill>{BENEFITS.canGet}</SectionPill>
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-3 gap-2">
              {BENEFIT_GETS.map((item, index) => (
                <BenefitCard
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  body={item.body}
                  tone={item.tone}
                  show={showGets}
                  delay={0.04 + index * 0.035}
                />
              ))}
            </div>
            <div className="mt-2">
              <StayInformedBar label={BENEFITS.stayInformed} body={BENEFITS.stayInformedBody} show={showGets} />
            </div>
          </motion.section>
        </div>

        <motion.div
          className="relative mt-2.5 flex h-[182px] shrink-0 items-stretch gap-3"
          initial={false}
          animate={{ opacity: showJourney ? 1 : 0, y: showJourney ? 0 : 10 }}
          transition={{ duration: capture ? 0 : 0.38, ease }}
        >
          <div className="relative flex min-w-0 flex-1 flex-col pt-4">
            <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <SectionPill>{BENEFITS.journey}</SectionPill>
            </div>
            <div className="flex h-full items-stretch gap-1.5 rounded-[22px] bg-white/70 px-2 pt-4 pb-2 ring-1 ring-[#d5e3f0]">
              {BENEFIT_JOURNEY.map((step, index) => (
                <div key={step.id} className="contents">
                  <JourneyStep
                    id={step.id}
                    n={step.n}
                    title={step.title}
                    body={step.body}
                    tone={step.tone}
                    show={showJourney}
                    delay={0.05 + index * 0.05}
                  />
                  {index < BENEFIT_JOURNEY.length - 1 ? (
                    <motion.div
                      className="flex shrink-0 items-center"
                      initial={false}
                      animate={{ opacity: showJourney ? 1 : 0 }}
                      transition={{ duration: capture ? 0 : 0.28, delay: showJourney && !capture ? 0.12 + index * 0.05 : 0, ease }}
                    >
                      <FlowArrow className="text-[#1f5f9a]" />
                    </motion.div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <ValuePanel title={BENEFITS.value} footer={BENEFITS.valueFooter} show={showJourney} />
        </motion.div>
      </div>

      <svg
        aria-hidden
        viewBox="0 0 220 280"
        className="pointer-events-none absolute top-[250px] left-0 z-0 h-[280px] w-[220px]"
      >
        <path d="M0 40 C70 70, 40 170, 0 230 Z" fill="#1f6fbf" opacity="0.18" />
        <path d="M0 70 C48 96, 28 168, 0 210 Z" fill="#f0c43a" opacity="0.55" />
      </svg>
      <img
        src={asset(ASSETS.skylineFooter)}
        alt=""
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-0 h-[62px] w-full object-cover object-bottom"
      />
    </div>
  )
}
