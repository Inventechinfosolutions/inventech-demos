import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { DIRECTORIES, DIRECTORY_PANELS } from "@/content/facts"
import { DeckHeader } from "@/components/SlideChrome"
import {
  DirectoryCapabilityBar,
  DirectoryCurveArrow,
  DirectoryFilterBar,
  DirectoryNotesBar,
  DirectoryOutcomeBar,
  DirectoryPanel,
  DirectoryProcessRow,
} from "@/components/directories"
import { FinanceReveal } from "@/components/finance"
import { ease } from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const ASSET_VERSION = 3

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function DirectoriesSlide({ beat }: { beat: number }) {
  const showDirs = beat >= 1
  const showMid = beat >= 2
  const showNotes = beat >= 3
  const showOutcome = beat >= 4
  const enter = capture ? false : { opacity: 0, y: 10 }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_70%,#f4f8fc_100%)]">
      <DeckHeader />

      <motion.div
        className="relative z-10 -mt-1 px-7 pt-0"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.4, ease }}
      >
        <h1 className="max-w-[1100px] text-[21px] leading-none font-extrabold tracking-tight whitespace-nowrap">
          <span className="text-[#143a72]">{DIRECTORIES.titleLeft} </span>
          <span className="text-[#8d1d2c]">{DIRECTORIES.titleRight}</span>
        </h1>
        <p className="mt-1 max-w-[1120px] text-[13.5px] leading-snug font-medium text-[#3d5674]">{DIRECTORIES.subtitle}</p>
        <span className="mt-1 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-3 pb-0">
        <FinanceReveal show={showDirs} className="relative mt-1 min-h-0 flex-1">
          <div className="grid h-full grid-cols-[1.08fr_0.92fr_1.08fr] gap-2">
            <div className="flex min-h-0 flex-col gap-1.5">
              <div className="min-h-0 flex-[1.35]">
                <DirectoryPanel panel={DIRECTORY_PANELS[0]} />
              </div>
              <FinanceReveal show={showMid} className="h-[108px] shrink-0">
                <DirectoryCapabilityBar />
              </FinanceReveal>
            </div>
            <div className="relative flex min-h-0 flex-col">
              <div className="h-[168px] shrink-0">
                <DirectoryPanel panel={DIRECTORY_PANELS[1]} />
              </div>
              <div className="relative min-h-0 flex-1">
                <img
                  src={asset(ASSETS.dirHero, ASSET_VERSION)}
                  alt="Business directories on the Karnataka MSME Portal"
                  className="absolute top-0 left-1/2 z-10 h-full max-h-[248px] w-auto -translate-x-1/2 object-contain"
                />
              </div>
            </div>
            <div className="flex min-h-0 flex-col gap-1.5">
              <div className="min-h-0 flex-[1.35]">
                <DirectoryPanel panel={DIRECTORY_PANELS[2]} />
              </div>
              <FinanceReveal show={showMid} className="h-[108px] shrink-0">
                <DirectoryFilterBar />
              </FinanceReveal>
            </div>
          </div>
          <div className="pointer-events-none absolute top-[64%] left-[28.2%] z-20 -translate-y-1/2">
            <DirectoryCurveArrow side="left" />
          </div>
          <div className="pointer-events-none absolute top-[64%] right-[24.6%] z-20 -translate-y-1/2">
            <DirectoryCurveArrow side="right" />
          </div>
        </FinanceReveal>

        <FinanceReveal show={showMid} className="shrink-0">
          <DirectoryProcessRow />
        </FinanceReveal>

        <FinanceReveal show={showNotes} className="shrink-0">
          <DirectoryNotesBar />
        </FinanceReveal>

        <DirectoryOutcomeBar show={showOutcome} />
      </div>
    </div>
  )
}
