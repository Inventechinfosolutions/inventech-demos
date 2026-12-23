import { motion } from "motion/react"
import { ACCESS, ACCESS_CATEGORIES } from "@/content/facts"
import { DeckHeader } from "@/components/SlideChrome"
import { SectionPill } from "@/components/assessment"
import {
  AccessOutcomeBar,
  AuthBar,
  CategoryCard,
  CategoryFork,
  DownStem,
  EnablersPanel,
  IntegrationsPanel,
  MergeFork,
  PortalAccessBar,
  QrIdentityCard,
} from "@/components/access"
import { ease } from "@/components/ecosystem"
import { UsersThree } from "@/lib/icons"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function AccessSlide({ beat }: { beat: number }) {
  const showCategories = beat >= 1
  const showSupport = beat >= 2
  const showAccess = beat >= 3
  const enter = capture ? false : { opacity: 0, y: 10 }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_68%,#f4f8fc_100%)]">
      <DeckHeader />

      <motion.div
        className="relative z-10 px-7 pt-0.5"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.4, ease }}
      >
        <h1 className="text-[36px] leading-none font-extrabold tracking-tight">
          <span className="text-[#143a72]">{ACCESS.titleLeft} </span>
          <span className="text-[#8d1d2c]">{ACCESS.titleRight}</span>
        </h1>
        <p className="mt-1 max-w-[1280px] text-[15px] leading-snug font-medium text-[#3d5674]">{ACCESS.subtitle}</p>
        <span className="mt-1.5 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 mt-2.5 flex min-h-0 flex-1 gap-2.5 px-4 pb-1.5">
        <div className="flex w-[300px] shrink-0 flex-col gap-2.5 pt-[16px]">
          <IntegrationsPanel show={showSupport} />
          <EnablersPanel show={showSupport} />
        </div>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <motion.div
            className="relative h-[50px] shrink-0"
            initial={false}
            animate={{ opacity: showCategories ? 1 : 0, y: showCategories ? 0 : 8 }}
            transition={{ duration: capture ? 0 : 0.34, ease }}
          >
            <div className="flex justify-center">
              <SectionPill className="px-5 py-1.5 text-[15px]">
                <UsersThree weight="fill" className="size-4" />
                {ACCESS.category}
              </SectionPill>
            </div>
            <CategoryFork className="top-[20px] h-[30px]" />
          </motion.div>

          <div className="mt-0.5 flex h-[266px] shrink-0 items-stretch gap-2">
            {ACCESS_CATEGORIES.map((card, index) => (
              <CategoryCard
                key={card.id}
                id={card.id}
                title={card.title}
                subtitle={card.subtitle}
                tone={card.tone}
                steps={card.steps}
                note={card.note}
                show={showCategories}
                delay={0.04 + index * 0.05}
              />
            ))}
          </div>

          <motion.div
            className="h-[28px] shrink-0"
            initial={false}
            animate={{ opacity: showSupport ? 1 : 0 }}
            transition={{ duration: capture ? 0 : 0.28, ease }}
          >
            <MergeFork className="h-full" />
          </motion.div>

          <AuthBar show={showSupport} />

          <motion.div
            className="h-[18px] shrink-0"
            initial={false}
            animate={{ opacity: showAccess ? 1 : 0 }}
            transition={{ duration: capture ? 0 : 0.28, ease }}
          >
            <DownStem className="h-full" />
          </motion.div>

          <div className="flex min-h-[100px] flex-1 items-stretch gap-2.5">
            <PortalAccessBar show={showAccess} />
            <QrIdentityCard show={showAccess} />
          </div>
        </div>
      </div>

      <div className="relative z-10 px-4 pb-2">
        <AccessOutcomeBar show={showAccess} />
      </div>
    </div>
  )
}
