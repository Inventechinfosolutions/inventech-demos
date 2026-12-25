/** The cover: title and presentation line, the Karnataka map, then the five vision points. */
import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { ORG, TITLE_VISION } from "@/content/facts"
import { FlagRibbon, KaEmblem, KctuMark } from "@/components/graphics"
import { ease, VisionItem } from "@/components/ecosystem"
import { Loop } from "@/components/showcase"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function TitleSlide({ beat }: { beat: number }) {
  const showMap = beat >= 1
  const showVision = beat >= 2
  const enter = (delay: number) => ({
    initial: capture ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: capture ? 0 : delay, duration: capture ? 0 : 0.5, ease },
  })

  return (
    <div className="relative h-full overflow-hidden bg-[linear-gradient(118deg,#03133b_0%,#08286e_52%,#3b1a86_100%)]">
      <Loop to={{ scale: [1, 1.12, 1], opacity: [0.75, 1, 0.75] }} duration={5} className="absolute -top-40 right-[20px] size-[860px] rounded-full bg-[radial-gradient(circle,rgba(255,196,60,0.34),transparent_62%)]" />
      <span className="absolute -bottom-52 left-[260px] size-[620px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22),transparent_65%)]" />
      <FlagRibbon className="h-[138px] w-[300px]" />

      <motion.div {...enter(0)} className="absolute top-[70px] left-[80px] flex items-center gap-5 rounded-full bg-white px-8 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
        <KctuMark className="h-[92px] w-[92px]" />
        <span className="h-14 w-px bg-[#c9b48a]" />
        <KaEmblem className="h-[92px]" />
      </motion.div>

      <motion.div {...enter(0.1)} className="absolute top-[222px] left-[80px] w-[800px]">
        <h1 className="m-0 text-[92px] leading-[100px] font-extrabold tracking-tight text-white">
          KARNATAKA
          <br />
          <span className="text-[#ffc43c]">MSME PORTAL</span>
        </h1>
        <span className="mt-6 block h-[7px] w-28 rounded-full bg-[linear-gradient(90deg,#ff8a3d,#ffc43c)]" />
        <p className="m-0 mt-5 text-[30px] font-semibold text-[#dbe7ff]">{ORG.portalSub}</p>
        <div className="mt-7 inline-block rounded-[18px] bg-white/12 px-7 py-3 ring-1 ring-white/30">
          <p className="m-0 text-[23px] font-extrabold text-white">{ORG.presentation}</p>
          <p className="m-0 mt-1 text-[18px] font-bold text-[#ffc43c]">{ORG.rfpNo}</p>
        </div>
      </motion.div>

      <Loop to={{ y: [0, -14, 0] }} duration={6} className="absolute top-[34px] right-[70px]">
        <motion.img
          src={asset(ASSETS.kaMsmeMap, 2)}
          alt="Karnataka MSME ecosystem"
          className="block h-[580px] w-auto object-contain drop-shadow-[0_34px_60px_rgba(0,0,0,0.55)]"
          initial={false}
          animate={{ opacity: showMap ? 1 : 0, scale: showMap ? 1 : 0.9 }}
          transition={{ duration: capture ? 0 : 0.7, ease }}
        />
      </Loop>

      <motion.div
        initial={false}
        animate={{ opacity: showVision ? 1 : 0, y: showVision ? 0 : 24 }}
        transition={{ duration: capture ? 0 : 0.45, ease }}
        className="absolute right-[40px] bottom-[34px] left-[40px] rounded-[24px] bg-white px-5 pt-7 pb-4 shadow-[0_22px_50px_rgba(0,0,0,0.4)]"
      >
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[linear-gradient(90deg,#ff8a3d,#e2500a)] px-7 py-1 text-[16px] font-extrabold tracking-[0.18em] whitespace-nowrap text-white">OUR VISION</span>
        <div className="grid grid-cols-5 gap-2">
          {TITLE_VISION.map((item, index) => (
            <VisionItem key={item.id} id={item.id} text={item.text} tone={item.tone} show={showVision} delay={0.08 + index * 0.06} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
