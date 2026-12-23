# KCTU deck kit

Living inventory. Update this file whenever a slide adds reusable pieces.

## Workflow (every new reference image)

1. Save the source reference under `kctu/public/ref/`.
2. Crop or generate **image assets** first.
3. Add **icons** to `src/lib/icons.ts` and `src/content/registry.ts`.
4. Add **components** to `src/components/` and reuse them on later slides.
5. Then write the slide against those shared pieces.
6. Match the reference image exactly, and use the 1440×810 stage space with balanced gaps and proportions.

## Assets

| File | Use |
|---|---|
| `public/ref/inventech-logo.png` | Footer on light slides |
| `public/ref/inventech-logo-light.png` | Footer on navy slides |
| `public/ref/inventech-mark.png` | Compact Inventech mark |
| `public/ref/kctu-logo.png` | Official KCTU circular mark |
| `public/ref/ka-emblem.svg` | Government of Karnataka emblem |
| `public/ref/ka-emblem.png` | Raster fallback of the Karnataka emblem |
| `public/ref/ka-msme-map.png` | Illustrated Karnataka MSME map |
| `public/ref/vidhana-soudha.png` | Title-slide landmark wash |
| `public/ref/vidhana-header.png` | White-slide header landmark from the assessment reference |
| `public/ref/gopuram-left.png` | Left landmark wash |
| `public/ref/palace-right.png` | Right landmark wash |
| `public/ref/flag-ribbon.png` | Optional raster ribbon crop |
| `public/ref/portal-laptop.png` | Existing Karnataka MSME Portal laptop illustration |
| `public/ref/governance-laptop.png` | Ecosystem slide laptop with yellow Karnataka map and service checklist |
| `public/ref/avatar-dept-admin.png` | Department Admin role avatar |
| `public/ref/avatar-regional-admin.png` | Regional Office Admin role avatar |
| `public/ref/avatar-dic-admin.png` | DIC Admin role avatar |
| `public/ref/slide-01-reference.jpg` | Title slide source image |
| `public/ref/slide-02-reference.jpg` | Current-state assessment source image |
| `public/ref/slide-03-reference.jpg` | Ecosystem and governance source image |
| `public/ref/slide-04-reference.jpg` | Benefits for MSMEs source image |
| `public/ref/benefits-laptop.png` | Benefits slide laptop showing the portal home screen |
| `public/ref/skyline-footer.png` | Benefits slide skyline and wave footer |
| `public/ref/slide-05-reference.jpg` | Content management and microsites source image |
| `public/ref/cms-laptop.png` | CMS dashboard laptop illustration |
| `public/ref/cms-tablet.png` | Karnataka MSME Portal tablet preview |
| `public/ref/slide-06-reference.jpg` | Registration and secure access source image |
| `public/ref/udyam-api-marks.png` | API monitor linked to Udyam Registration marks |
| `public/ref/udyam-card.png` | Udyam registration card with verification check |
| `public/ref/stakeholder-id-card.png` | Partner stakeholder identity card |
| `public/ref/officer-lock-laptop.png` | Government officer login laptop with lock |
| `public/ref/portal-access-laptop.png` | Portal access granted laptop |
| `public/ref/access-dashboard.png` | Authorized dashboard screen |
| `public/ref/digital-qr.png` | Digital QR identity mark |
| `public/ref/slide-07-reference.jpg` | MSME Central Service Hub source image |
| `public/ref/hub-hero.png` | Service hub laptop with Karnataka landscape |
| `public/ref/hub-gov-building.png` | Government Support building illustration |
| `public/ref/hub-industry.png` | Industrial Ecosystem factory illustration |
| `public/ref/hub-learning.png` | Learning and Skilling laptop illustration |
| `public/ref/hub-clipboard.png` | Policies and Regulations checklist illustration |
| `public/ref/hub-cert-marks.png` | ISO, BIS, ZED and FSSAI certification marks |
| `public/ref/hub-download-doc.png` | Business Resources download document |
| `public/ref/slide-08-reference.jpg` | MSME business profile creation source image |
| `public/ref/profile-login-laptop.png` | Udyam-verified MSME login laptop |
| `public/ref/profile-factory.png` | Create MSME business profile factory illustration |
| `public/ref/profile-dashboard.png` | Activated MSME profile dashboard laptop |
| `public/ref/profile-badge-udyam.png` | UDYAM verification badge |
| `public/ref/profile-badge-gst.png` | GST verification badge |
| `public/ref/profile-badge-pan.png` | PAN verification badge |
| `public/ref/profile-badge-cin.png` | CIN verification badge |
| `public/ref/profile-api-link.png` | API monitor linked for MSME validation |
| `public/ref/profile-emblem-udyam.png` | Udyam integration emblem |
| `public/ref/profile-emblem-gst.png` | GSTN integration emblem |
| `public/ref/profile-emblem-pan.png` | Income Tax PAN integration emblem |
| `public/ref/profile-emblem-cin.png` | MCA CIN integration emblem |

## Icons

Phosphor icons are re-exported from `src/lib/icons.ts`. Add a named export before using a new icon.

Title-slide icons: `Buildings`, `MapPin`, `Factory`, `Bank`, `UsersThree`, `Handshake`, `Laptop`, `Stack`, `ChartLineUp`, `Target`.

Assessment-slide icons: `Desktop`, `Gear`, `ChartBar`, `MagnifyingGlass`, `ClipboardText`, `Lightbulb`, `ShareNetwork`, `Translate`, `Link`, `ShieldCheck`, `FileMagnifyingGlass`.

Ecosystem-slide icons: `ArrowDown`, `ArrowUp`, `ArrowsLeftRight`, `Binoculars`, `Users`, `UsersThree`, `Desktop`, `Factory`, `GearSix`, `Handshake`, `Bank`, `Truck`, `Recycle`, `UserGear`, `Laptop`, `ShieldCheck`.

Benefits-slide icons: `Lightning`, `Scales`, `MapPin`, `Bank`, `Handshake`, `GearSix`, `GraduationCap`, `Megaphone`, `Robot`, `Bell`, `Globe`, `MagnifyingGlass`, `Browser`, `CheckCircle`, `Buildings`, `ChartLineUp`, `Lightbulb`.

CMS-slide icons: `FileText`, `Megaphone`, `Gavel`, `CalendarBlank`, `ImageSquare`, `Video`, `FilePdf`, `Plant`, `Factory`, `Trophy`, `Handshake`, `Translate`, `Stack`, `ChartBar`, `Devices`, `NotePencil`, `Tag`, `ListChecks`, `ArrowsClockwise`, `Gear`, `MagnifyingGlass`, `ShieldCheck`, `Laptop`, `UserGear`, `UsersThree`, `GearSix`, `Monitor`.

Access-slide icons: `CheckCircle`, `Gear`, `Database`, `Lock`, `List`, `ArrowsClockwise`, `Factory`, `Handshake`, `Buildings`, `Info`, `DeviceMobile`, `Shield`, `Key`, `UsersThree`, `Lightning`, `TreeStructure`, `ChartBar`, `QrCode`, `ArrowDown`.

Hub-slide icons: `Bank`, `BookOpen`, `Factory`, `Medal`, `GraduationCap`, `Folder`, `Gear`, `MagnifyingGlass`, `Monitor`, `DownloadSimple`, `Link`.

Profile-slide icons: `Check`, `Envelope`, `Bell`, `SlidersHorizontal`, `ArrowsClockwise`, `MagnifyingGlass`, `Star`, `ToggleRight`, `IdentificationCard`, `Handshake`, `ChartLineUp`, `ShareNetwork`, `Target`.

## Components

| Component | File |
|---|---|
| `KctuMark` | `src/components/graphics.tsx` |
| `KaEmblem` | `src/components/graphics.tsx` |
| `FlagRibbon` | `src/components/graphics.tsx` |
| `LandmarkWash` | `src/components/graphics.tsx` |
| `PhotoFrame` | `src/components/graphics.tsx` |
| `IconStamp` | `src/components/graphics.tsx` |
| `FlowArrow` | `src/components/graphics.tsx` |
| `Chip` | `src/components/graphics.tsx` |
| `StakeholderPill` | `src/components/ecosystem.tsx` |
| `VisionItem` | `src/components/ecosystem.tsx` |
| `VisionBar` | `src/components/ecosystem.tsx` |
| `EcosystemLinks` | `src/components/ecosystem.tsx` |
| `SectionPill` | `src/components/assessment.tsx` |
| `ProcessStepCard` | `src/components/assessment.tsx` |
| `FocusTile` | `src/components/assessment.tsx` |
| `OutcomeTile` | `src/components/assessment.tsx` |
| `SlideStage` / `SlideHeader` / `SlideFooter` / `DeckHeader` | `src/components/SlideChrome.tsx` |
| `GovChainCard` | `src/components/governance.tsx` |
| `DownLink` / `UpLink` / `SideLink` | `src/components/governance.tsx` |
| `EcosystemPanel` | `src/components/governance.tsx` |
| `RoleItem` | `src/components/governance.tsx` |
| `StakeholderItem` | `src/components/governance.tsx` |
| `OmAgencyCard` | `src/components/governance.tsx` |
| `HighlightItem` / `HighlightsBar` | `src/components/governance.tsx` |
| `GrowthChart` / `EmpowerPanel` | `src/components/benefits.tsx` |
| `BenefitCard` / `StayInformedBar` | `src/components/benefits.tsx` |
| `JourneyStep` / `ValuePanel` | `src/components/benefits.tsx` |
| `ContentTypeItem` / `MicrositeItem` | `src/components/cms.tsx` |
| `CapabilityItem` / `LifecycleStep` | `src/components/cms.tsx` |
| `RoleAccessBar` | `src/components/cms.tsx` |
| `IntegrationCheck` / `EnablerItem` | `src/components/access.tsx` |
| `CategoryCard` / `AuthBar` | `src/components/access.tsx` |
| `PortalAccessBar` / `QrIdentityCard` | `src/components/access.tsx` |
| `AccessOutcomeBar` | `src/components/access.tsx` |
| `IntegrationsPanel` / `EnablersPanel` | `src/components/access.tsx` |
| `CategoryFork` / `MergeFork` / `DownStem` | `src/components/access.tsx` |
| `HubServiceCard` / `HowItWorksBar` | `src/components/hub.tsx` |
| `ProfileStepCard` / `ProfileCheckItem` / `ProfileValidationRow` | `src/components/profile.tsx` |
| `ProfileDecisionCard` / `ProfileChevron` / `ProfileCompletenessRing` | `src/components/profile.tsx` |
| `ProfileIntegrationBar` / `ProfileCapabilityBar` / `ProfileOutcomeBar` | `src/components/profile.tsx` |

## Slides

| Id | Beats | File |
|---|---|---|
| `title` | 3 — title, ecosystem, vision | `src/slides/TitleSlide.tsx` |
| `assessment` | 3 — title, approach, focus and outcomes | `src/slides/AssessmentSlide.tsx` |
| `ecosystem` | 4 — title, governance chain, side panels, highlights | `src/slides/EcosystemSlide.tsx` |
| `benefits` | 4 — title, portal hero, benefits, journey and value | `src/slides/BenefitsSlide.tsx` |
| `cms` | 4 — title, CMS flow and capabilities, lifecycle, roles | `src/slides/CmsSlide.tsx` |
| `access` | 4 — title, user categories, integrations and security, portal access | `src/slides/AccessSlide.tsx` |
| `profile` | 4 — title, profile steps, integrations and capabilities, outcomes | `src/slides/ProfileSlide.tsx` |
| `hub` | 4 — title, centre hub, service cards, how it works | `src/slides/HubSlide.tsx` |
| `thanks` | 1 | `src/slides/ThanksSlide.tsx` |
