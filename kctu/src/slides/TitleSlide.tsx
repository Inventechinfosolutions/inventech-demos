import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { ORG, TITLE_LEFT, TITLE_RIGHT, TITLE_VISION } from "@/content/facts"
import { FlagRibbon, KaEmblem, KctuMark, LandmarkWash } from "@/components/graphics"
import {
  ease,
  EcosystemLinks,
  StakeholderPill,
  VisionBar,
  VisionItem,
} from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function TitleSlide({ beat }: { beat: number }) {
  const showEco = beat >= 1
  const showVision = beat >= 2
  const enter = capture ? false : { opacity: 0, y: 10 }
  const enterTitle = capture ? false : { opacity: 0, y: 12 }
  const enterSub = capture ? false : { opacity: 0, y: 8 }

  return (
    <div className="relative h-full overflow-hidden bg-[radial-gradient(circle_at_50%_0%,#fffaf2_0%,#f7f1e6_48%,#f3eadb_100%)]">
      <FlagRibbon className="h-[138px] w-[300px]" />
      <LandmarkWash
        src={asset(ASSETS.vidhanaSoudha, 2)}
        alt=""
        fade="left"
        className="top-0 right-0 h-[228px] w-[456px] opacity-100"
      />
      <LandmarkWash
        src={asset(ASSETS.gopuramLeft, 2)}
        alt=""
        fade="right"
        className="bottom-[128px] left-0 h-[228px] w-[268px] opacity-95"
      />
      <LandmarkWash
        src={asset(ASSETS.palaceRight, 2)}
        alt=""
        fade="left"
        className="right-0 bottom-[132px] h-[204px] w-[292px] opacity-95"
      />

      <motion.div
        className="relative z-10 flex flex-col items-center pt-4"
        initial={false}
        animate={{ y: beat === 0 ? 236 : 0 }}
        transition={{ duration: capture ? 0 : 0.55, ease }}
      >
        <motion.div
          className="flex items-center gap-6"
          initial={enter}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: capture ? 0 : 0.45, ease }}
        >
          <KctuMark className="h-[118px] w-[118px]" />
          <span className="h-16 w-px bg-[#c9b48a]" />
          <KaEmblem className="h-[118px]" />
        </motion.div>

        <motion.h1
          initial={enterTitle}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: capture ? 0 : 0.08, duration: capture ? 0 : 0.45, ease }}
          className="mt-3 text-[56px] leading-none font-extrabold tracking-tight text-maroon"
        >
          KARNATAKA MSME PORTAL
        </motion.h1>

        <motion.div
          initial={enterSub}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: capture ? 0 : 0.16, duration: capture ? 0 : 0.4, ease }}
          className="mt-2 flex items-center gap-4"
        >
          <span className="h-px w-24 bg-[#d4b36a]" />
          <p className="text-[23px] font-semibold text-[#1d3d6b]">{ORG.portalSub}</p>
          <span className="h-px w-24 bg-[#d4b36a]" />
        </motion.div>
      </motion.div>

      <div className="absolute top-[262px] right-8 left-8 z-10 h-[384px]">
        <EcosystemLinks show={showEco} />
        <div className="relative grid h-full grid-cols-[312px_1fr_336px] items-stretch gap-1">
          <div className="flex h-full flex-col items-end justify-between py-1">
            {TITLE_LEFT.map((item, index) => (
              <StakeholderPill
                key={item.id}
                id={item.id}
                label={item.label}
                tone={item.tone}
                side="left"
                show={showEco}
                delay={0.08 + index * 0.07}
              />
            ))}
          </div>

          <motion.div
            className="flex h-full items-center justify-center"
            initial={false}
            animate={{ opacity: showEco ? 1 : 0, scale: showEco ? 1 : 0.92 }}
            transition={{ duration: capture ? 0 : 0.55, ease }}
          >
            <img
              src={asset(ASSETS.kaMsmeMap, 2)}
              alt="Karnataka MSME ecosystem"
              className="h-[376px] w-auto object-contain drop-shadow-[0_16px_28px_rgba(90,60,20,0.12)]"
            />
          </motion.div>

          <div className="flex h-full flex-col items-start justify-between py-1">
            {TITLE_RIGHT.map((item, index) => (
              <StakeholderPill
                key={item.id}
                id={item.id}
                label={item.label}
                sub={"sub" in item ? item.sub : undefined}
                tone={item.tone}
                side="right"
                show={showEco}
                delay={0.1 + index * 0.07}
              />
            ))}
          </div>
        </div>
      </div>

      <VisionBar show={showVision}>
        {TITLE_VISION.map((item, index) => (
          <VisionItem
            key={item.id}
            id={item.id}
            text={item.text}
            tone={item.tone}
            show={showVision}
            delay={0.08 + index * 0.05}
          />
        ))}
      </VisionBar>
    </div>
  )
}
