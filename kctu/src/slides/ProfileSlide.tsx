import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { PROFILE, PROFILE_CHECKS, PROFILE_DETAILS } from "@/content/facts"
import { DeckHeader } from "@/components/SlideChrome"
import {
  ProfileCapabilityBar,
  ProfileCheckItem,
  ProfileChevron,
  ProfileDecisionCard,
  ProfileIntegrationBar,
  ProfileOutcomeBar,
  ProfileStepCard,
  ProfileValidationRow,
} from "@/components/profile"
import { ease } from "@/components/ecosystem"
import { asset } from "@/lib/asset"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function ProfileSlide({ beat }: { beat: number }) {
  const showSteps = beat >= 1
  const showSupport = beat >= 2
  const showOutcomes = beat >= 3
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
        <h1 className="max-w-[1100px] text-[26px] leading-none font-extrabold tracking-tight whitespace-nowrap">
          <span className="text-[#143a72]">{PROFILE.titleLeft} </span>
          <span className="text-[#8d1d2c]">{PROFILE.titleRight}</span>
        </h1>
        <p className="mt-1 text-[15px] leading-snug font-medium text-[#3d5674]">{PROFILE.subtitle}</p>
        <span className="mt-1 block h-[4px] w-14 rounded-full bg-[#e0b03a]" />
      </motion.div>

      <div className="relative z-10 mt-1.5 flex min-h-0 flex-1 items-stretch gap-1 overflow-hidden px-3">
        <ProfileStepCard
          n={1}
          tone="blue"
          show={showSteps}
          delay={0.02}
          className="flex-[1.02]"
          title={
            <>
              MSME Login
              <span className="block font-bold">(Udyam Verified)</span>
            </>
          }
        >
          <img
            src={asset(ASSETS.profileLoginLaptop, 4)}
            alt="Karnataka MSME Portal login"
            className="mx-auto h-[132px] w-auto object-contain"
          />
          <p className="mt-2 text-center text-[14px] leading-[1.28] font-extrabold text-[#1d3354]">{PROFILE.loginBody}</p>
        </ProfileStepCard>

        <ProfileChevron className={showSteps ? "self-center" : "self-center opacity-0"} />

        <ProfileStepCard
          n={2}
          tone="purple"
          show={showSteps}
          delay={0.07}
          className="flex-[1.12]"
          title={
            <>
              Create
              <span className="block text-[#f2c14a]">MSME Business Profile</span>
            </>
          }
        >
          <img
            src={asset(ASSETS.profileFactory, 2)}
            alt="MSME enterprise profile"
            className="mx-auto h-[62px] w-auto object-contain"
          />
          <p className="mt-1 text-center text-[14px] leading-[1.15] font-extrabold text-[#143a72]">{PROFILE.createLead}</p>
          <ul className="mt-1.5 flex min-h-0 flex-1 flex-col justify-between gap-[3px]">
            {PROFILE_DETAILS.map((item) => (
              <ProfileCheckItem key={item}>{item}</ProfileCheckItem>
            ))}
          </ul>
        </ProfileStepCard>

        <ProfileChevron className={showSteps ? "self-center" : "self-center opacity-0"} />

        <ProfileStepCard
          n={3}
          tone="blue"
          show={showSteps}
          delay={0.12}
          className="flex-[1.22]"
          title={
            <>
              Automated
              <span className="block">Verification of MSME</span>
            </>
          }
        >
          <p className="text-center text-[14px] leading-[1.22] font-extrabold text-[#1d3354]">{PROFILE.verifyLead}</p>
          <div className="mt-1 flex min-h-0 flex-1 flex-col justify-between gap-0.5">
            {PROFILE_CHECKS.map((item) => (
              <ProfileValidationRow key={item.id} mark={item.mark} title={item.title} note={item.note} />
            ))}
          </div>
        </ProfileStepCard>

        <ProfileChevron className={showSteps ? "self-center" : "self-center opacity-0"} />

        <ProfileStepCard
          n={4}
          tone="orange"
          show={showSteps}
          delay={0.17}
          className="flex-[1.08]"
          title={
            <>
              Verification Decision
              <span className="block font-bold">(for MSME Profile)</span>
            </>
          }
        >
          <div className="flex min-h-0 flex-1 flex-col gap-3 pt-2">
            <ProfileDecisionCard ok title={PROFILE.successTitle} body={PROFILE.successBody} />
            <ProfileDecisionCard ok={false} title={PROFILE.failTitle} body={PROFILE.failBody} />
          </div>
        </ProfileStepCard>

        <ProfileChevron className={showSteps ? "self-center" : "self-center opacity-0"} />

        <ProfileStepCard
          n={5}
          tone="green"
          show={showSteps}
          delay={0.22}
          className="flex-[1.55]"
          title={
            <>
              <span className="text-[#f2c14a]">MSME Profile Activated</span>
              <span className="block">& Discoverable</span>
            </>
          }
        >
          <img
            src={asset(ASSETS.profileDashboard, 5)}
            alt="Activated MSME business profile"
            className="mx-auto min-h-0 w-full flex-1 object-contain"
          />
          <p className="mt-1 text-center text-[14px] leading-[1.25] font-extrabold text-[#1d3354]">{PROFILE.activateBody}</p>
        </ProfileStepCard>
      </div>

      <div className="relative z-10 mt-4 flex h-[128px] shrink-0 gap-3 px-3">
        <ProfileIntegrationBar show={showSupport} />
        <ProfileCapabilityBar show={showSupport} />
      </div>

      <div className="relative z-10 px-3 pt-2 pb-2.5">
        <ProfileOutcomeBar show={showOutcomes} />
      </div>
    </div>
  )
}
