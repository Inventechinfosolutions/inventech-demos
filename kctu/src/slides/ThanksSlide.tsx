import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { ORG } from "@/content/facts"
import { FlagRibbon, KaEmblem, KctuMark, LandmarkWash } from "@/components/graphics"
import { ease } from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function ThanksSlide() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_0%,#fffaf2_0%,#f7f1e6_48%,#f3eadb_100%)] px-12">
      <FlagRibbon />
      <LandmarkWash
        src={asset(ASSETS.vidhanaSoudha, 2)}
        alt=""
        fade="left"
        className="top-0 right-0 h-[180px] w-[360px] opacity-80"
      />
      <LandmarkWash
        src={asset(ASSETS.gopuramLeft, 2)}
        alt=""
        fade="right"
        className="bottom-0 left-0 h-[180px] w-[220px] opacity-70"
      />
      <LandmarkWash
        src={asset(ASSETS.palaceRight, 2)}
        alt=""
        fade="left"
        className="right-0 bottom-0 h-[160px] w-[240px] opacity-70"
      />

      <motion.div
        className="relative z-10 flex items-center gap-5"
        initial={capture ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.45, ease }}
      >
        <KctuMark className="h-[92px] w-[92px]" />
        <span className="h-12 w-px bg-[#c9b48a]" />
        <KaEmblem className="h-[92px]" />
      </motion.div>
      <motion.h1
        initial={capture ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: capture ? 0 : 0.08, duration: capture ? 0 : 0.45, ease }}
        className="relative z-10 mt-8 text-[56px] font-extrabold tracking-tight text-maroon"
      >
        Thank You
      </motion.h1>
      <motion.p
        initial={capture ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: capture ? 0 : 0.16, duration: capture ? 0 : 0.4, ease }}
        className="relative z-10 mt-3 text-[20px] font-semibold text-[#1d3d6b]"
      >
        {ORG.portal}
      </motion.p>
      <motion.p
        initial={capture ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: capture ? 0 : 0.24, duration: capture ? 0 : 0.4, ease }}
        className="relative z-10 mt-2 text-[16px] text-[#4d6178]"
      >
        {ORG.name}
      </motion.p>
      <img
        src={asset(ASSETS.inventechLogo)}
        alt={ORG.client}
        className="relative z-10 mt-10 h-9 w-auto"
      />
    </div>
  )
}
