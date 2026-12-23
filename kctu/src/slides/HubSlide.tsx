import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { HUB, HUB_SERVICES } from "@/content/facts"
import { DeckHeader } from "@/components/SlideChrome"
import { SectionPill } from "@/components/assessment"
import { HowItWorksBar, HubServiceCard } from "@/components/hub"
import { ease } from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function HubSlide({ beat }: { beat: number }) {
  const showHub = beat >= 1
  const showCards = beat >= 2
  const showFlow = beat >= 3
  const enter = capture ? false : { opacity: 0, y: 10 }
  const left = HUB_SERVICES.filter((item) => item.side === "left")
  const right = HUB_SERVICES.filter((item) => item.side === "right")

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_68%,#f4f8fc_100%)]">
      <DeckHeader />

      <motion.div
        className="relative z-10 -mt-1 px-7 pt-0"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.4, ease }}
      >
        <h1 className="text-[36px] leading-none font-extrabold tracking-tight">
          <span className="text-[#143a72]">{HUB.titleLeft} </span>
          <span className="text-[#8d1d2c]">{HUB.titleRight}</span>
        </h1>
        <p className="mt-1 max-w-[1280px] text-[15px] leading-snug font-medium text-[#3d5674]">{HUB.subtitle}</p>
        <span className="mt-1 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 mt-1.5 flex min-h-0 flex-1 gap-2 px-3 pb-1">
        <div className="flex w-[468px] shrink-0 flex-col gap-2.5 pt-3.5">
          {left.map((card, index) => (
            <HubServiceCard
              key={card.id}
              n={card.n}
              title={card.title}
              tone={card.tone}
              icon={card.icon}
              image={card.image}
              bullets={card.bullets}
              show={showCards}
              delay={0.04 + index * 0.05}
              from="left"
            />
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-center">
          <motion.img
            src={asset(ASSETS.hubHero, 2)}
            alt="MSME Central Service Hub"
            className="min-h-0 w-full flex-1 object-contain object-top"
            initial={false}
            animate={{ opacity: showHub ? 1 : 0, y: showHub ? 0 : 12, scale: showHub ? 1 : 0.98 }}
            transition={{ duration: capture ? 0 : 0.42, ease }}
          />
          <motion.div
            className="mt-1 mb-1 shrink-0"
            initial={false}
            animate={{ opacity: showHub ? 1 : 0, y: showHub ? 0 : 8 }}
            transition={{ duration: capture ? 0 : 0.32, delay: showHub && !capture ? 0.08 : 0, ease }}
          >
            <SectionPill className="px-8 py-2 text-[18px]">{HUB.access}</SectionPill>
          </motion.div>
        </div>

        <div className="flex w-[468px] shrink-0 flex-col gap-2.5 pt-3.5">
          {right.map((card, index) => (
            <HubServiceCard
              key={card.id}
              n={card.n}
              title={card.title}
              tone={card.tone}
              icon={card.icon}
              image={card.image}
              bullets={card.bullets}
              show={showCards}
              delay={0.04 + index * 0.05}
              from="right"
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 px-3 pb-3">
        <HowItWorksBar show={showFlow} />
      </div>
    </div>
  )
}
