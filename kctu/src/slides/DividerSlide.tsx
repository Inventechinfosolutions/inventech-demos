import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { DIVIDER_STORIES, DIVIDERS, ORG, type DividerId } from "@/content/facts"
import { ease } from "@/components/ecosystem"
import { FlagRibbon, KaEmblem, KctuMark, LandmarkWash } from "@/components/graphics"
import { asset } from "@/lib/asset"
import { PresenterNotes } from "@/components/presenterNotes"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

/** Marks the start of a topic. */
export function DividerSlide({ id }: { id: DividerId }) {
  const topic = DIVIDERS[id]
  const story = DIVIDER_STORIES[id]
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_0%,#fffaf2_0%,#f7f1e6_48%,#f3eadb_100%)] px-12 text-center">
      <FlagRibbon />
      <LandmarkWash src={asset(ASSETS.vidhanaSoudha, 2)} alt="" fade="left" className="top-0 right-0 h-[180px] w-[360px] opacity-80" />
      <div className="absolute top-10 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4">
        <KctuMark className="h-[64px] w-[64px]" />
        <span className="h-9 w-px bg-[#c9b48a]" />
        <KaEmblem className="h-[64px]" />
      </div>
      <motion.div
        className="relative z-10 flex flex-col items-center"
        initial={capture ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.45, ease }}
      >
        <p className="text-[24px] font-semibold text-[#1d3d6b]">{ORG.portal}</p>
        <h1 className="mt-4 text-[68px] leading-tight font-extrabold tracking-tight text-maroon">{topic.title}</h1>
        <span className="mt-6 block h-[6px] w-24 rounded-full bg-[#e0b03a]" />
        <p className="mt-7 text-[30px] font-semibold text-[#1d3d6b]">{topic.line}</p>
        {story && (
          <div className="mt-12 rounded-[24px] bg-white px-14 py-6 shadow-[0_18px_40px_rgba(79,29,158,0.16)] ring-2 ring-[#d5c8f4]">
            <span className="rounded-full bg-[#4f1d9e] px-4 py-1 text-[15px] font-extrabold text-white">Illustrative story</span>
            <p className="m-0 mt-4 text-[26px] font-semibold text-[#1d3d6b]">{story.business}</p>
            <p className="m-0 mt-2 text-[38px] font-extrabold text-[#4f1d9e]">{story.question}</p>
          </div>
        )}
      </motion.div>
      <PresenterNotes id={id} />
    </div>
  )
}
