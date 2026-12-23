import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import {
  CMS,
  CMS_CAPABILITIES,
  CMS_CONTENT_TYPES,
  CMS_LIFECYCLE,
  CMS_MICROSITES,
} from "@/content/facts"
import { FlowArrow } from "@/components/graphics"
import { DeckHeader } from "@/components/SlideChrome"
import { SectionPill } from "@/components/assessment"
import {
  CapabilityItem,
  ContentTypeItem,
  LifecycleStep,
  MicrositeItem,
  RoleAccessBar,
} from "@/components/cms"
import { ease } from "@/components/ecosystem"
import { FileText, GearSix, Monitor } from "@/lib/icons"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function CmsSlide({ beat }: { beat: number }) {
  const showFlow = beat >= 1
  const showLifecycle = beat >= 2
  const showRoles = beat >= 3
  const enter = capture ? false : { opacity: 0, y: 10 }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_70%,#f4f8fc_100%)]">
      <DeckHeader />

      <motion.div
        className="relative z-10 px-7 pt-0.5"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: capture ? 0 : 0.4, ease }}
      >
        <h1 className="text-[36px] leading-none font-extrabold tracking-tight">
          <span className="text-[#143a72]">{CMS.titleLeft} </span>
          <span className="text-[#8d1d2c]">{CMS.titleRight}</span>
        </h1>
        <p className="mt-1.5 max-w-[1240px] text-[15px] leading-snug font-medium text-[#3d5674]">{CMS.subtitle}</p>
        <span className="mt-1.5 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 mt-2 flex min-h-0 flex-1 gap-3 px-4 pb-3">
        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <div className="flex h-[338px] shrink-0 items-stretch gap-2">
            <motion.section
              initial={false}
              animate={{ opacity: showFlow ? 1 : 0, x: showFlow ? 0 : -16 }}
              transition={{ duration: capture ? 0 : 0.42, ease }}
              className="relative flex h-full w-[236px] shrink-0 flex-col rounded-[22px] bg-white px-2 pt-6 pb-2 ring-[1.5px] ring-[#c9daf0]"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <SectionPill className="px-4 py-1 text-[14px]">
                  <FileText weight="fill" className="size-4" />
                  {CMS.contentTypes}
                </SectionPill>
              </div>
              <div className="flex flex-1 flex-col justify-center">
                {CMS_CONTENT_TYPES.map((item, index) => (
                  <ContentTypeItem
                    key={item.id}
                    id={item.id}
                    label={item.label}
                    tone={item.tone}
                    show={showFlow}
                    delay={0.04 + index * 0.03}
                  />
                ))}
              </div>
            </motion.section>

            <motion.div
              className="flex shrink-0 items-center"
              initial={false}
              animate={{ opacity: showFlow ? 1 : 0 }}
              transition={{ duration: capture ? 0 : 0.3, ease }}
            >
              <FlowArrow className="text-[#7eb0e0]" />
            </motion.div>

            <motion.div
              className="flex min-w-0 flex-1 items-center justify-center"
              initial={false}
              animate={{ opacity: showFlow ? 1 : 0, y: showFlow ? 0 : 12 }}
              transition={{ duration: capture ? 0 : 0.46, delay: showFlow && !capture ? 0.06 : 0, ease }}
            >
              <img
                src={asset(ASSETS.cmsLaptop)}
                alt="CMS dashboard for the Karnataka MSME Portal"
                className="h-[318px] w-auto max-w-full object-contain drop-shadow-[0_14px_24px_rgba(20,58,114,0.14)]"
              />
            </motion.div>

            <motion.div
              className="flex shrink-0 items-center"
              initial={false}
              animate={{ opacity: showFlow ? 1 : 0 }}
              transition={{ duration: capture ? 0 : 0.3, ease }}
            >
              <FlowArrow className="text-[#7eb0e0]" />
            </motion.div>

            <motion.section
              initial={false}
              animate={{ opacity: showFlow ? 1 : 0, x: showFlow ? 0 : 16 }}
              transition={{ duration: capture ? 0 : 0.42, ease }}
              className="relative flex h-full w-[248px] shrink-0 flex-col rounded-[22px] bg-[#fbf8fe] px-2 pt-6 pb-2 ring-[1.5px] ring-[#d8c8ea]"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <SectionPill tone="purple" className="px-4 py-1 text-[14px]">
                  <Monitor weight="fill" className="size-4" />
                  {CMS.microsites}
                </SectionPill>
              </div>
              <p className="px-1 text-center text-[13px] leading-tight font-medium text-[#4a6078]">{CMS.micrositesBody}</p>
              <div className="mt-1 flex flex-1 flex-col justify-center">
                {CMS_MICROSITES.map((item, index) => (
                  <MicrositeItem
                    key={item.id}
                    id={item.id}
                    label={item.label}
                    show={showFlow}
                    delay={0.05 + index * 0.035}
                  />
                ))}
              </div>
            </motion.section>
          </div>

          <motion.div
            className="flex min-h-0 flex-1 items-stretch gap-2.5"
            initial={false}
            animate={{ opacity: showLifecycle ? 1 : 0, y: showLifecycle ? 0 : 12 }}
            transition={{ duration: capture ? 0 : 0.4, ease }}
          >
            <img
              src={asset(ASSETS.cmsTablet)}
              alt="Karnataka MSME Portal preview"
              className="h-full w-[248px] shrink-0 object-contain drop-shadow-[0_10px_18px_rgba(20,58,114,0.12)]"
            />
            <div className="relative flex min-w-0 flex-1 flex-col pt-4">
              <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                <SectionPill>{CMS.lifecycle}</SectionPill>
              </div>
              <div className="flex h-full items-stretch gap-1.5 rounded-[22px] bg-white/80 px-2 pt-4 pb-2 ring-1 ring-[#d5e3f0]">
                {CMS_LIFECYCLE.map((step, index) => (
                  <div key={step.id} className="contents">
                    <LifecycleStep
                      id={step.id}
                      n={step.n}
                      title={step.title}
                      body={step.body}
                      tone={step.tone}
                      show={showLifecycle}
                      delay={0.04 + index * 0.04}
                    />
                    {index < CMS_LIFECYCLE.length - 1 ? (
                      <div className="flex shrink-0 items-center">
                        <FlowArrow className="text-[#1f5f9a]" />
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.section
          initial={false}
          animate={{ opacity: showFlow ? 1 : 0, x: showFlow ? 0 : 18 }}
          transition={{ duration: capture ? 0 : 0.45, ease }}
          className="relative flex w-[268px] shrink-0 flex-col rounded-[22px] bg-[#f7fbff] px-3 pt-7 pb-3 ring-[1.5px] ring-[#c9daf0]"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <SectionPill className="px-4 py-1 text-[14px]">
              <GearSix weight="fill" className="size-4" />
              {CMS.capabilities}
            </SectionPill>
          </div>
          <div className="flex flex-1 flex-col justify-between">
            {CMS_CAPABILITIES.map((item, index) => (
              <CapabilityItem
                key={item.id}
                id={item.id}
                title={item.title}
                body={item.body}
                show={showFlow}
                delay={0.05 + index * 0.035}
              />
            ))}
          </div>
        </motion.section>
      </div>

      <div className="relative z-10 px-4 pb-3">
        <RoleAccessBar show={showRoles} />
      </div>
    </div>
  )
}
