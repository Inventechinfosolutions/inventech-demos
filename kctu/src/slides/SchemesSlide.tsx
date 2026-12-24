import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { SCHEMES, SCHEME_GOV_STEPS, SCHEME_MSME_STEPS } from "@/content/facts"
import { DeckHeader } from "@/components/SlideChrome"
import { SectionPill } from "@/components/assessment"
import {
  SchemeChevron,
  SchemeDownArrow,
  SchemeExamplesPanel,
  SchemeGovCard,
  SchemeHighlightsPanel,
  SchemeMsmeCard,
  SchemeNoteBar,
  SchemeReveal,
} from "@/components/schemes"
import { ease } from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function SchemesSlide({ beat }: { beat: number }) {
  const showGov = beat >= 1
  const showMid = beat >= 2
  const showMsme = beat >= 3
  const showNotes = beat >= 4
  const enter = capture ? false : { opacity: 0, y: 10 }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_68%,#f4f8fc_100%)]">
      <DeckHeader />

      <motion.div
        className="relative z-10 -mt-1 px-7 pt-0"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.4, ease }}
      >
        <h1 className="max-w-[1088px] text-[24px] leading-none font-extrabold tracking-tight whitespace-nowrap">
          <span className="text-[#143a72]">{SCHEMES.titleLeft} </span>
          <span className="text-[#8d1d2c]">{SCHEMES.titleRight}</span>
        </h1>
        <p className="mt-1 text-[15px] leading-snug font-medium text-[#3d5674]">{SCHEMES.subtitle}</p>
        <span className="mt-1 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <SchemeReveal show={showGov} className="relative z-10 mx-3 mt-3 flex h-[148px] shrink-0 flex-col rounded-[16px] bg-[#f4f9ff] px-2.5 pt-5 pb-2 ring-1 ring-[#d3e4f5]">
        <SectionPill className="absolute -top-3 left-3 px-3 py-1 text-[13px]">
          <span className="mr-1.5 inline-flex size-5 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-[#143a72]">A</span>
          {SCHEMES.govTitle} <span className="font-semibold">{SCHEMES.govNote}</span>
        </SectionPill>
        <div className="flex min-h-0 flex-1 items-stretch gap-1.5">
          {SCHEME_GOV_STEPS.map((step, index) => (
            <div key={step.id} className="contents">
              <SchemeGovCard n={index + 1} title={step.title} icon={step.icon} items={step.items} />
              {index < SCHEME_GOV_STEPS.length - 1 ? <SchemeChevron className="self-center" /> : null}
            </div>
          ))}
        </div>
      </SchemeReveal>

      <SchemeDownArrow show={showMid} />

      <SchemeReveal show={showMid} className="relative z-10 mx-3 flex h-[176px] shrink-0 items-stretch gap-2 pt-2">
        <SchemeExamplesPanel />
        <img
          src={asset(ASSETS.schemesLaptop, 1)}
          alt="Government Schemes on the Karnataka MSME Portal"
          className="h-[168px] w-auto shrink-0 self-center object-contain"
        />
        <SchemeHighlightsPanel />
      </SchemeReveal>

      <SchemeReveal show={showMsme} className="relative z-10 mx-3 mt-1.5 flex h-[210px] shrink-0 flex-col rounded-[16px] bg-[#f8f4fc] px-2.5 pt-5 pb-1.5 ring-1 ring-[#e0d4f0]">
        <SectionPill tone="purple" className="absolute -top-3 left-3 px-3 py-1 text-[13px]">
          <span className="mr-1.5 inline-flex size-5 items-center justify-center rounded-full bg-white text-[13px] font-extrabold text-[#5b2d8e]">B</span>
          {SCHEMES.msmeTitle}
        </SectionPill>
        <div className="flex min-h-0 flex-1 items-stretch gap-1">
          {SCHEME_MSME_STEPS.map((step, index) => (
            <div key={step.id} className="contents">
              <SchemeMsmeCard
                n={index + 1}
                title={step.title}
                icon={step.icon}
                tone={step.tone}
                lead={step.lead}
                items={step.items}
                mark={step.mark}
                className={step.grow}
              />
              {index < SCHEME_MSME_STEPS.length - 1 ? <SchemeChevron className="self-center" /> : null}
            </div>
          ))}
        </div>
      </SchemeReveal>

      <div className="relative z-10 mt-1.5">
        <SchemeNoteBar show={showNotes} />
      </div>
    </div>
  )
}
