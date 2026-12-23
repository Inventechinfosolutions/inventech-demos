import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import {
  GOV_CHAIN,
  GOV_HIGHLIGHTS,
  GOV_OM,
  GOV_ROLES,
  GOV_STAKEHOLDERS,
  GOVERNANCE,
} from "@/content/facts"
import { DeckHeader } from "@/components/SlideChrome"
import {
  DownLink,
  EcosystemPanel,
  GovChainCard,
  HighlightItem,
  HighlightsBar,
  OmAgencyCard,
  RoleItem,
  SideLink,
  StakeholderItem,
  UpLink,
} from "@/components/governance"
import { ease } from "@/components/ecosystem"
import { Buildings, UsersThree } from "@/lib/icons"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function EcosystemSlide({ beat }: { beat: number }) {
  const showCenter = beat >= 1
  const showSides = beat >= 2
  const showHighlights = beat >= 3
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
        <h1 className="max-w-[1200px] text-[36px] leading-none font-extrabold tracking-tight">
          <span className="text-[#143a72]">{GOVERNANCE.titleLeft} </span>
          <span className="text-[#8d1d2c]">{GOVERNANCE.titleRight}</span>
        </h1>
        <p className="mt-1.5 max-w-[1180px] text-[16px] leading-snug font-medium text-[#3d5674]">
          {GOVERNANCE.subtitle}
        </p>
        <span className="mt-1.5 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 mt-3.5 flex min-h-0 flex-1 items-stretch gap-1 px-5">
        <div className="w-[312px] shrink-0">
          <EcosystemPanel
            title={GOVERNANCE.governmentUsers}
            subtitle={GOVERNANCE.governmentUsersSub}
            tone="purple"
            icon={<Buildings weight="fill" className="size-5" />}
            show={showSides}
          >
            {GOV_ROLES.map((role, index) => (
              <RoleItem
                key={role.id}
                id={role.id}
                title={role.title}
                body={role.body}
                show={showSides}
                delay={0.06 + index * 0.05}
              />
            ))}
          </EcosystemPanel>
        </div>

        <div className="flex w-9 shrink-0 items-center justify-center">
          <SideLink show={showSides} delay={0.18} />
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-center justify-between gap-1 py-0.5">
          {GOV_CHAIN.map((item, index) => (
            <div key={item.id} className="flex w-full flex-col items-center gap-1.5">
              <GovChainCard
                title={item.title}
                subtitle={item.subtitle}
                tone={item.tone}
                mark={item.mark}
                show={showCenter}
                delay={index * 0.1}
              />
              <DownLink show={showCenter} delay={0.08 + index * 0.1} />
            </div>
          ))}

          <motion.img
            src={asset(ASSETS.governanceLaptop)}
            alt="Karnataka MSME Portal unified digital platform"
            initial={false}
            animate={{ opacity: showCenter ? 1 : 0, y: showCenter ? 0 : 14, scale: showCenter ? 1 : 0.96 }}
            transition={{ duration: capture ? 0 : 0.45, delay: showCenter && !capture ? 0.22 : 0, ease }}
            className="h-[236px] w-auto object-contain"
          />

          <UpLink show={showCenter} delay={0.32} />
          <OmAgencyCard title={GOV_OM.title} body={GOV_OM.body} show={showCenter} delay={0.36} />
        </div>

        <div className="flex w-9 shrink-0 items-center justify-center">
          <SideLink show={showSides} delay={0.18} />
        </div>

        <div className="w-[338px] shrink-0">
          <EcosystemPanel
            title={GOVERNANCE.stakeholders}
            tone="green"
            icon={<UsersThree weight="fill" className="size-5" />}
            show={showSides}
            delay={0.04}
          >
            {GOV_STAKEHOLDERS.map((item, index) => (
              <StakeholderItem
                key={item.id}
                id={item.id}
                title={item.title}
                body={item.body}
                show={showSides}
                delay={0.08 + index * 0.04}
              />
            ))}
          </EcosystemPanel>
        </div>
      </div>

      <div className="relative z-10 px-5 pt-2.5 pb-3">
        <HighlightsBar show={showHighlights}>
          {GOV_HIGHLIGHTS.map((item, index) => (
            <HighlightItem
              key={item.id}
              id={item.id}
              text={item.text}
              show={showHighlights}
              delay={0.05 + index * 0.04}
            />
          ))}
        </HighlightsBar>
      </div>
    </div>
  )
}
