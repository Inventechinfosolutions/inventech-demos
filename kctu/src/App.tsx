import { AlertsSlide } from "@/slides/AlertsSlide"
import { ChannelsSlide } from "@/slides/ChannelsSlide"
import { LibrarySlide } from "@/slides/LibrarySlide"
import { RecordsSlide } from "@/slides/RecordsSlide"
import { DividerSlide } from "@/slides/DividerSlide"
import { ReleasesSlide, SupportSlide } from "@/slides/PlanSplitSlides"
import { AiAskSlide } from "@/slides/AiAskSlide"
import { AiExampleSlide } from "@/slides/AiExampleSlide"
import { AiGuideSlide } from "@/slides/AiGuideSlide"
import { AiExpectSlide } from "@/slides/AiExpectSlide"
import { UdyamSlide } from "@/slides/UdyamSlide"
import { TwoWaySlide } from "@/slides/TwoWaySlide"
import { PlatformsSlide } from "@/slides/PlatformsSlide"
import { GainsSlide } from "@/slides/GainsSlide"
import { ReleaseTag } from "@/components/ReleaseTag"
import { SlideIndex } from "@/components/SlideIndex"
import { useCallback, useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { SLIDES, type SlideId } from "@/content/facts"
import { TitleSlide } from "@/slides/TitleSlide"
import { AssessmentSlide } from "@/slides/AssessmentSlide"
import { EcosystemGovSlide, EcosystemMapSlide, EcosystemPeopleSlide } from "@/slides/EcosystemSplitSlides"
import { DistrictShowcaseSlide, HomeShowcaseSlide, LoanShowcaseSlide, MobileShowcaseSlide, MyBusinessShowcaseSlide, SchemeShowcaseSlide, StateShowcaseSlide } from "@/slides/ShowcaseSlides"
import { AiDeliverySlide, GoLiveSlide, GrowthSlide, MeetSlide, PromisesSlide } from "@/slides/DeliverySlides"
import { ApproachSlide, LeadingSlide, NeedsSlide } from "@/slides/AssessmentSplitSlides"
import { EcosystemSlide } from "@/slides/EcosystemSlide"
import { BenefitsSlide } from "@/slides/BenefitsSlide"
import { CmsSlide } from "@/slides/CmsSlide"
import { AccessSlide } from "@/slides/AccessSlide"
import { ProfileSlide } from "@/slides/ProfileSlide"
import { HubSlide } from "@/slides/HubSlide"
import { SchemesSlide } from "@/slides/SchemesSlide"
import { FinanceSlide } from "@/slides/FinanceSlide"
import { BdspSlide } from "@/slides/BdspSlide"
import { ConnectSlide } from "@/slides/ConnectSlide"
import { DirectoriesSlide } from "@/slides/DirectoriesSlide"
import { CircularIdeaSlide, CircularListingSlide, CircularMonitorSlide, CircularRecyclerSlide } from "@/slides/CircularSplitSlides"
import { CircularSlide } from "@/slides/CircularSlide"
import { AwardsApplySlide, AwardsJudgeSlide, AwardsReportSlide, AwardsSetupSlide } from "@/slides/AwardsSplitSlides"
import { AwardsSlide } from "@/slides/AwardsSlide"
import { BrandCycleSlide, BrandToolsSlide, BrandWhySlide } from "@/slides/BrandSplitSlides"
import { BrandSlide } from "@/slides/BrandSlide"
import { RampAllSlide, RampBuildSlide, RampOfferSlide, RampStepsSlide, RampTargetsSlide } from "@/slides/RampSplitSlides"
import { RampSlide } from "@/slides/RampSlide"
import { ProposalOrderSlide, ProposalSubmitSlide, ProposalVerifySlide } from "@/slides/ProposalSplitSlides"
import { ProposalSlide } from "@/slides/ProposalSlide"
import { EventsJoinSlide, EventsPlanSlide, EventsPublishSlide } from "@/slides/EventsSplitSlides"
import { EventsSlide } from "@/slides/EventsSlide"
import { ExecutionAfterSlide, ExecutionAttendSlide, ExecutionRecordsSlide } from "@/slides/ExecutionSplitSlides"
import { ExecutionSlide } from "@/slides/ExecutionSlide"
import { FundReleaseSlide, FundSpendSlide, FundViewSlide } from "@/slides/TrackerSplitSlides"
import { TrackerSlide } from "@/slides/TrackerSlide"
import { FormAdaptSlide, FormBuildSlide, FormCollectSlide } from "@/slides/FormsSplitSlides"
import { FormsSlide } from "@/slides/FormsSlide"
import { FeedbackGiveSlide, FeedbackLearnSlide, GrievanceRaiseSlide } from "@/slides/GrievanceSplitSlides"
import { GrievanceSlide } from "@/slides/GrievanceSlide"
import { DprFlowSlide, DprReleasesSlide, DprStandardsSlide } from "@/slides/DprSplitSlides"
import { DprSlide } from "@/slides/DprSlide"
import { AssistantSlide } from "@/slides/AssistantSlide"
import { IntegrationsSlide } from "@/slides/IntegrationsSlide"
import { NotificationsSlide } from "@/slides/NotificationsSlide"
import { AdminSlide } from "@/slides/AdminSlide"
import { InsightsSlide } from "@/slides/InsightsSlide"
import { OperationsSlide } from "@/slides/OperationsSlide"
import { RolesSlide } from "@/slides/RolesSlide"
import { SecuritySlide } from "@/slides/SecuritySlide"
import { TimelineSlide } from "@/slides/TimelineSlide"
import { ProductShowSlide, ProductsSlide } from "@/slides/ProductsSlide"
import { RegOfficersSlide, RegMsmeSlide, RegOthersSlide, RegSecuritySlide } from "@/slides/RegistrationSlides"
import { SchemeListSlide, SchemeMatchSlide, SchemePublishSlide, SchemeSearchSlide } from "@/slides/SchemeSplitSlides"
import { DirectoryAdminSlide, DirectoryIntroSlide, DirectoryJoinSlide, DirectoryPairsSlide, DirectorySearchSlide } from "@/slides/DirectorySplitSlides"
import { BenefitGetsSlide, JourneySlide } from "@/slides/BenefitSplitSlides"
import { CmsContentSlide, CmsFlowSlide, CmsToolsSlide, CmsWriteSlide } from "@/slides/CmsSplitSlides"
import { ProfileCreateSlide, ProfileManageSlide, ProfileVerifySlide } from "@/slides/ProfileSplitSlides"
import { HubFirstSlide, HubGrowSlide, HubSecondSlide, HubUseSlide } from "@/slides/HubSplitSlides"
import { FinanceAfterSlide, FinanceApplySlide, FinanceCreditSlide, FinanceFindSlide } from "@/slides/FinanceSplitSlides"
import { BdspJoinSlide, BdspRankSlide, BdspUseSlide } from "@/slides/BdspSplitSlides"
import { ConnectFlowSlide, ConnectResultsSlide, ConnectRulesSlide, ConnectWhoSlide } from "@/slides/ConnectSplitSlides"
import { ThanksSlide } from "@/slides/ThanksSlide"

const STAGE_W = 1440
const STAGE_H = 810
const ease = [0.22, 1, 0.36, 1] as const
const capture = new URLSearchParams(window.location.search).has("capture")

function beatsFor(id: SlideId) {
  return SLIDES.find((item) => item.id === id)?.beats ?? 1
}

function syncUrl(id: SlideId, beat: number) {
  const params = new URLSearchParams()
  params.set("slide", id)
  if (beatsFor(id) > 1) params.set("beat", String(beat))
  if (capture) params.set("capture", "1")
  const next = `?${params.toString()}`
  if (`${window.location.search}` !== next) {
    window.history.replaceState(null, "", next)
  }
}

function initialSlide(): SlideId {
  const raw = new URLSearchParams(window.location.search).get("slide") as SlideId | null
  if (raw && SLIDES.some((item) => item.id === raw)) return raw
  return "title"
}

function initialBeat(slide: SlideId) {
  const total = beatsFor(slide)
  const raw = new URLSearchParams(window.location.search).get("beat")
  const n = raw == null ? 0 : Number(raw)
  return Number.isFinite(n) ? Math.min(Math.max(Math.trunc(n), 0), Math.max(total - 1, 0)) : 0
}

export default function App() {
  const [slide, setSlide] = useState<SlideId>(initialSlide)
  const [beat, setBeat] = useState(() => initialBeat(initialSlide()))
  const [scale, setScale] = useState(1)
  const index = SLIDES.findIndex((item) => item.id === slide)
  const totalBeats = beatsFor(slide)

  const goTo = useCallback((id: SlideId, nextBeat = 0) => {
    setSlide(id)
    const max = Math.max(beatsFor(id) - 1, 0)
    setBeat(Math.min(Math.max(nextBeat, 0), max))
  }, [])

  const next = useCallback(() => {
    if (beat < totalBeats - 1) {
      setBeat(beat + 1)
      return
    }
    if (index < SLIDES.length - 1) goTo(SLIDES[index + 1].id, 0)
  }, [beat, goTo, index, totalBeats])

  const prev = useCallback(() => {
    if (beat > 0) {
      setBeat(beat - 1)
      return
    }
    if (index > 0) {
      const previous = SLIDES[index - 1]
      goTo(previous.id, Math.max(previous.beats - 1, 0))
    }
  }, [beat, goTo, index])

  useEffect(() => {
    syncUrl(slide, beat)
  }, [slide, beat])

  /** Room kept under the stage for the slide index; none when capturing screenshots. */
  const [indexH, setIndexH] = useState(0)

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / STAGE_W, (window.innerHeight - indexH) / STAGE_H))
    fit()
    window.addEventListener("resize", fit)
    return () => window.removeEventListener("resize", fit)
  }, [indexH])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault()
        next()
      }
      if (e.key === "ArrowLeft" || e.key === "Backspace") {
        e.preventDefault()
        prev()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [next, prev])

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#2a1614]">
      <div
        className="absolute left-1/2 shrink-0 origin-center overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
        style={{
          top: `calc(50% - ${indexH / 2}px)`,
          width: STAGE_W,
          height: STAGE_H,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
        onClick={next}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            className="h-full w-full"
            initial={capture ? false : { opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -28 }}
            transition={{ duration: capture ? 0 : 0.38, ease }}
          >
            {slide === "thanks" ? (
              <ThanksSlide />
            ) : slide === "roles" ? (
              <RolesSlide beat={beat} />
            ) : slide === "insights" ? (
              <InsightsSlide beat={beat} />
            ) : slide === "security" ? (
              <SecuritySlide beat={beat} />
            ) : slide === "timeline" ? (
              <TimelineSlide beat={beat} />
            ) : slide === "operations" ? (
              <OperationsSlide beat={beat} />
            ) : slide === "admin" ? (
              <AdminSlide beat={beat} />
            ) : slide === "alerts" ? (
              <AlertsSlide beat={beat} />
            ) : slide === "channels" ? (
              <ChannelsSlide beat={beat} />
            ) : slide === "library" ? (
              <LibrarySlide beat={beat} />
            ) : slide === "records" ? (
              <RecordsSlide beat={beat} />
            ) : slide === "notifications" ? (
              <NotificationsSlide beat={beat} />
            ) : slide === "releases" ? (
              <ReleasesSlide beat={beat} />
            ) : slide === "support" ? (
              <SupportSlide beat={beat} />
            ) : slide === "udyam" ? (
              <UdyamSlide beat={beat} />
            ) : slide === "twoway" ? (
              <TwoWaySlide beat={beat} />
            ) : slide === "platforms" ? (
              <PlatformsSlide beat={beat} />
            ) : slide === "gains" ? (
              <GainsSlide beat={beat} />
            ) : slide === "integrations" ? (
              <IntegrationsSlide beat={beat} />
            ) : slide === "topic-about" || slide === "topic-registration" || slide === "topic-services" || slide === "topic-linkages" || slide === "topic-ramp" || slide === "topic-tools" || slide === "topic-plan" || slide === "topic-appendix" || slide === "topic-benefits" || slide === "topic-cms" || slide === "topic-profile" || slide === "topic-schemes" || slide === "topic-finance" || slide === "topic-connect" || slide === "topic-directories" || slide === "topic-circular" || slide === "topic-awards" || slide === "topic-brand" || slide === "topic-events" || slide === "topic-funds" || slide === "topic-grievance" || slide === "topic-dpr" || slide === "topic-assistant" || slide === "topic-integrations" || slide === "topic-notifications" || slide === "topic-admin" || slide === "topic-security" ? (
              <DividerSlide id={slide} />
            ) : slide === "aiask" ? (
              <AiAskSlide beat={beat} />
            ) : slide === "aiexample" ? (
              <AiExampleSlide beat={beat} />
            ) : slide === "aiguide" ? (
              <AiGuideSlide beat={beat} />
            ) : slide === "aiexpect" ? (
              <AiExpectSlide beat={beat} />
            ) : slide === "assistant" ? (
              <AssistantSlide beat={beat} />
            ) : slide === "dprwhen" ? (
              <DprReleasesSlide beat={beat} />
            ) : slide === "dprflow" ? (
              <DprFlowSlide beat={beat} />
            ) : slide === "dprfit" ? (
              <DprStandardsSlide beat={beat} />
            ) : slide === "dpr" ? (
              <DprSlide beat={beat} />
            ) : slide === "fbgive" ? (
              <FeedbackGiveSlide beat={beat} />
            ) : slide === "fbraise" ? (
              <GrievanceRaiseSlide beat={beat} />
            ) : slide === "fblearn" ? (
              <FeedbackLearnSlide beat={beat} />
            ) : slide === "grievance" ? (
              <GrievanceSlide beat={beat} />
            ) : slide === "formbuild" ? (
              <FormBuildSlide beat={beat} />
            ) : slide === "formadapt" ? (
              <FormAdaptSlide beat={beat} />
            ) : slide === "formcollect" ? (
              <FormCollectSlide beat={beat} />
            ) : slide === "forms" ? (
              <FormsSlide beat={beat} />
            ) : slide === "fundrelease" ? (
              <FundReleaseSlide beat={beat} />
            ) : slide === "fundspend" ? (
              <FundSpendSlide beat={beat} />
            ) : slide === "fundview" ? (
              <FundViewSlide beat={beat} />
            ) : slide === "tracker" ? (
              <TrackerSlide beat={beat} />
            ) : slide === "exattend" ? (
              <ExecutionAttendSlide beat={beat} />
            ) : slide === "exafter" ? (
              <ExecutionAfterSlide beat={beat} />
            ) : slide === "exrecords" ? (
              <ExecutionRecordsSlide beat={beat} />
            ) : slide === "execution" ? (
              <ExecutionSlide beat={beat} />
            ) : slide === "evplan" ? (
              <EventsPlanSlide beat={beat} />
            ) : slide === "evpublish" ? (
              <EventsPublishSlide beat={beat} />
            ) : slide === "evjoin" ? (
              <EventsJoinSlide beat={beat} />
            ) : slide === "events" ? (
              <EventsSlide beat={beat} />
            ) : slide === "propsubmit" ? (
              <ProposalSubmitSlide beat={beat} />
            ) : slide === "propverify" ? (
              <ProposalVerifySlide beat={beat} />
            ) : slide === "proporder" ? (
              <ProposalOrderSlide beat={beat} />
            ) : slide === "proposal" ? (
              <ProposalSlide beat={beat} />
            ) : slide === "rampall" ? (
              <RampAllSlide beat={beat} />
            ) : slide === "rampoffer" ? (
              <RampOfferSlide beat={beat} />
            ) : slide === "rampbuild" ? (
              <RampBuildSlide beat={beat} />
            ) : slide === "ramptargets" ? (
              <RampTargetsSlide beat={beat} />
            ) : slide === "rampsteps" ? (
              <RampStepsSlide beat={beat} />
            ) : slide === "ramp" ? (
              <RampSlide beat={beat} />
            ) : slide === "productshow" ? (
              <ProductShowSlide beat={beat} />
            ) : slide === "products" ? (
              <ProductsSlide beat={beat} />
            ) : slide === "regmsme" ? (
              <RegMsmeSlide beat={beat} />
            ) : slide === "regothers" ? (
              <RegOthersSlide beat={beat} />
            ) : slide === "regsecurity" ? (
              <RegSecuritySlide beat={beat} />
            ) : slide === "regofficers" ? (
              <RegOfficersSlide beat={beat} />
            ) : slide === "schemepublish" ? (
              <SchemePublishSlide beat={beat} />
            ) : slide === "schemesearch" ? (
              <SchemeSearchSlide beat={beat} />
            ) : slide === "schemematch" ? (
              <SchemeMatchSlide beat={beat} />
            ) : slide === "schemelist" ? (
              <SchemeListSlide beat={beat} />
            ) : slide === "dirintro" ? (
              <DirectoryIntroSlide beat={beat} />
            ) : slide === "dirpairs" ? (
              <DirectoryPairsSlide beat={beat} />
            ) : slide === "dirjoin" ? (
              <DirectoryJoinSlide beat={beat} />
            ) : slide === "dirsearch" ? (
              <DirectorySearchSlide beat={beat} />
            ) : slide === "diradmin" ? (
              <DirectoryAdminSlide beat={beat} />
            ) : slide === "bengets" ? (
              <BenefitGetsSlide beat={beat} />
            ) : slide === "journey" ? (
              <JourneySlide beat={beat} />
            ) : slide === "cmswrite" ? (
              <CmsWriteSlide beat={beat} />
            ) : slide === "cmsflow" ? (
              <CmsFlowSlide beat={beat} />
            ) : slide === "cmscontent" ? (
              <CmsContentSlide beat={beat} />
            ) : slide === "cmstools" ? (
              <CmsToolsSlide beat={beat} />
            ) : slide === "profcreate" ? (
              <ProfileCreateSlide beat={beat} />
            ) : slide === "profverify" ? (
              <ProfileVerifySlide beat={beat} />
            ) : slide === "profmanage" ? (
              <ProfileManageSlide beat={beat} />
            ) : slide === "hubfirst" ? (
              <HubFirstSlide beat={beat} />
            ) : slide === "hubsecond" ? (
              <HubSecondSlide beat={beat} />
            ) : slide === "hubgrow" ? (
              <HubGrowSlide beat={beat} />
            ) : slide === "hubuse" ? (
              <HubUseSlide beat={beat} />
            ) : slide === "fincredit" ? (
              <FinanceCreditSlide beat={beat} />
            ) : slide === "finfind" ? (
              <FinanceFindSlide beat={beat} />
            ) : slide === "finapply" ? (
              <FinanceApplySlide beat={beat} />
            ) : slide === "finafter" ? (
              <FinanceAfterSlide beat={beat} />
            ) : slide === "bdspjoin" ? (
              <BdspJoinSlide beat={beat} />
            ) : slide === "bdspuse" ? (
              <BdspUseSlide beat={beat} />
            ) : slide === "bdsprank" ? (
              <BdspRankSlide beat={beat} />
            ) : slide === "conwho" ? (
              <ConnectWhoSlide beat={beat} />
            ) : slide === "conflow" ? (
              <ConnectFlowSlide beat={beat} />
            ) : slide === "conresults" ? (
              <ConnectResultsSlide beat={beat} />
            ) : slide === "conrules" ? (
              <ConnectRulesSlide beat={beat} />
            ) : slide === "bkwhy" ? (
              <BrandWhySlide beat={beat} />
            ) : slide === "bkcycle" ? (
              <BrandCycleSlide beat={beat} />
            ) : slide === "bktools" ? (
              <BrandToolsSlide beat={beat} />
            ) : slide === "brand" ? (
              <BrandSlide beat={beat} />
            ) : slide === "awsetup" ? (
              <AwardsSetupSlide beat={beat} />
            ) : slide === "awapply" ? (
              <AwardsApplySlide beat={beat} />
            ) : slide === "awjudge" ? (
              <AwardsJudgeSlide beat={beat} />
            ) : slide === "awreport" ? (
              <AwardsReportSlide beat={beat} />
            ) : slide === "awards" ? (
              <AwardsSlide beat={beat} />
            ) : slide === "ceidea" ? (
              <CircularIdeaSlide beat={beat} />
            ) : slide === "celist" ? (
              <CircularListingSlide beat={beat} />
            ) : slide === "cerecycler" ? (
              <CircularRecyclerSlide beat={beat} />
            ) : slide === "cemonitor" ? (
              <CircularMonitorSlide beat={beat} />
            ) : slide === "circular" ? (
              <CircularSlide beat={beat} />
            ) : slide === "directories" ? (
              <DirectoriesSlide beat={beat} />
            ) : slide === "connect" ? (
              <ConnectSlide beat={beat} />
            ) : slide === "bdsp" ? (
              <BdspSlide beat={beat} />
            ) : slide === "finance" ? (
              <FinanceSlide beat={beat} />
            ) : slide === "schemes" ? (
              <SchemesSlide beat={beat} />
            ) : slide === "hub" ? (
              <HubSlide beat={beat} />
            ) : slide === "profile" ? (
              <ProfileSlide beat={beat} />
            ) : slide === "access" ? (
              <AccessSlide beat={beat} />
            ) : slide === "cms" ? (
              <CmsSlide beat={beat} />
            ) : slide === "benefits" ? (
              <BenefitsSlide beat={beat} />
            ) : slide === "ecomap" ? (
              <EcosystemMapSlide beat={beat} />
            ) : slide === "ecogov" ? (
              <EcosystemGovSlide beat={beat} />
            ) : slide === "ecopeople" ? (
              <EcosystemPeopleSlide beat={beat} />
            ) : slide === "ecosystem" ? (
              <EcosystemSlide beat={beat} />
            ) : slide === "asneeds" ? (
              <NeedsSlide beat={beat} />
            ) : slide === "asapproach" ? (
              <ApproachSlide beat={beat} />
            ) : slide === "asleading" ? (
              <LeadingSlide beat={beat} />
            ) : slide === "mhome" ? (
              <HomeShowcaseSlide beat={beat} />
            ) : slide === "mybiz" ? (
              <MyBusinessShowcaseSlide beat={beat} />
            ) : slide === "mscheme" ? (
              <SchemeShowcaseSlide beat={beat} />
            ) : slide === "mloan" ? (
              <LoanShowcaseSlide beat={beat} />
            ) : slide === "mmobile" ? (
              <MobileShowcaseSlide beat={beat} />
            ) : slide === "dstate" ? (
              <StateShowcaseSlide beat={beat} />
            ) : slide === "ddistrict" ? (
              <DistrictShowcaseSlide beat={beat} />
            ) : slide === "aidelivery" ? (
              <AiDeliverySlide beat={beat} />
            ) : slide === "golive" ? (
              <GoLiveSlide beat={beat} />
            ) : slide === "promises" ? (
              <PromisesSlide beat={beat} />
            ) : slide === "growth" ? (
              <GrowthSlide beat={beat} />
            ) : slide === "meet" ? (
              <MeetSlide beat={beat} />
            ) : slide === "assessment" ? (
              <AssessmentSlide beat={beat} />
            ) : (
              <TitleSlide beat={beat} />
            )}
          </motion.div>
        </AnimatePresence>
        <ReleaseTag slide={slide} />
      </div>
      {!capture && <SlideIndex current={slide} onHeight={setIndexH} onSelect={goTo} />}
    </div>
  )
}
