import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { ASSESSMENT, ASSESSMENT_OUTCOMES, ASSESSMENT_STEPS, FOCUS_AREAS } from "@/content/facts"
import { FlowArrow } from "@/components/graphics"
import { DeckHeader } from "@/components/SlideChrome"
import {
  FocusTile,
  OutcomeTile,
  ProcessStepCard,
  SectionPill,
} from "@/components/assessment"
import { ease } from "@/components/ecosystem"
import { ChartLineUp, Target } from "@/lib/icons"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function AssessmentSlide({ beat }: { beat: number }) {
  const showApproach = beat >= 1
  const showBottom = beat >= 2
  const enter = capture ? false : { opacity: 0, y: 10 }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_58%,#f4f8fc_100%)]">
      <DeckHeader />

      <motion.div
        className="relative z-10 px-8 pt-0.5"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.4, ease }}
      >
        <h1 className="max-w-[1120px] text-[38px] leading-none font-extrabold tracking-tight">
          <span className="text-[#143a72]">{ASSESSMENT.titleLeft} </span>
          <span className="text-[#8d1d2c]">{ASSESSMENT.titleRight}</span>
        </h1>
        <p className="mt-2 max-w-[1180px] text-[16px] leading-snug font-medium text-[#3d5674]">
          {ASSESSMENT.subtitle}
        </p>
        <span className="mt-2 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 mt-3 flex min-h-0 flex-1 flex-col px-5 pb-4">
        <motion.div
          className="flex justify-center"
          initial={false}
          animate={{ opacity: showApproach ? 1 : 0, y: showApproach ? 0 : 8 }}
          transition={{ duration: capture ? 0 : 0.35, ease }}
        >
          <SectionPill>{ASSESSMENT.approach}</SectionPill>
        </motion.div>

        <div className="mt-2 flex min-h-0 items-stretch gap-1.5">
          <motion.div
            className="flex w-[292px] shrink-0 items-center justify-center"
            initial={false}
            animate={{ opacity: showApproach ? 1 : 0, x: showApproach ? 0 : -24 }}
            transition={{ duration: capture ? 0 : 0.5, ease }}
          >
            {/* The picture has a label baked in; the box below covers it. */}
            <div className="relative aspect-[1064/856] w-full">
              <img src={asset(ASSETS.portalLaptop)} alt="Existing government websites" className="size-full" />
              <span className="absolute top-[31.4%] left-[20.3%] flex h-[17.8%] w-[63.2%] items-center justify-center bg-[#0647a0] text-center text-[14px] leading-[17px] font-bold text-white">
                Existing Government
                <br />
                Websites
              </span>
            </div>
          </motion.div>

          <div className="flex min-w-0 flex-1 items-center gap-0.5 pt-3">
            {ASSESSMENT_STEPS.map((step, index) => (
              <div key={step.id} className="contents">
                <div className="min-w-0 flex-1">
                  <ProcessStepCard
                    n={step.n}
                    title={step.title}
                    body={step.body}
                    icon={step.icon}
                    tone={step.tone}
                    show={showApproach}
                    delay={0.08 + index * 0.07}
                  />
                </div>
                {index < ASSESSMENT_STEPS.length - 1 ? (
                  <motion.div
                    className="shrink-0"
                    initial={false}
                    animate={{ opacity: showApproach ? 1 : 0 }}
                    transition={{ duration: capture ? 0 : 0.3, delay: showApproach && !capture ? 0.18 + index * 0.07 : 0, ease }}
                  >
                    <FlowArrow className="text-[#1f5f9a] [&_svg]:size-4" />
                  </motion.div>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 grid min-h-0 flex-1 grid-cols-[1.22fr_0.78fr] gap-4">
          <motion.section
            initial={false}
            animate={{ opacity: showBottom ? 1 : 0, y: showBottom ? 0 : 18 }}
            transition={{ duration: capture ? 0 : 0.45, ease }}
            className="relative rounded-[24px] bg-[linear-gradient(180deg,#fffaf4_0%,#fff6ea_100%)] px-2 pt-8 pb-2 shadow-[0_10px_24px_rgba(141,29,44,0.06)] ring-[1.5px] ring-[#e0b56a]"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <SectionPill tone="maroon" className="gap-2 px-4">
                <Target weight="bold" className="size-4" />
                {ASSESSMENT.focus}
              </SectionPill>
            </div>
            <div className="grid h-full grid-cols-3 grid-rows-2 divide-x divide-y divide-[#ecd9b4]">
              {FOCUS_AREAS.map((item, index) => (
                <FocusTile
                  key={item.id}
                  id={item.id}
                  label={item.label}
                  show={showBottom}
                  delay={0.06 + index * 0.04}
                />
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={false}
            animate={{ opacity: showBottom ? 1 : 0, y: showBottom ? 0 : 18 }}
            transition={{ duration: capture ? 0 : 0.45, delay: showBottom && !capture ? 0.08 : 0, ease }}
            className="relative rounded-[24px] bg-[linear-gradient(180deg,#f8f4fc_0%,#f3eef9_100%)] px-2 pt-8 pb-2 shadow-[0_10px_24px_rgba(91,45,142,0.06)] ring-[1.5px] ring-[#c9b3e0]"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <SectionPill tone="purple" className="gap-2 px-4">
                <ChartLineUp weight="bold" className="size-4" />
                {ASSESSMENT.outcomes}
              </SectionPill>
            </div>
            <div className="grid h-full grid-cols-4 items-center divide-x divide-[#ddd0ee]">
              {ASSESSMENT_OUTCOMES.map((item, index) => (
                <OutcomeTile
                  key={item.id}
                  id={item.id}
                  label={item.label}
                  show={showBottom}
                  delay={0.1 + index * 0.05}
                />
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}
