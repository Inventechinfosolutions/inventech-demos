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
| `public/ref/slide-09-reference.jpg` | Government schemes configuration and discovery source image |
| `public/ref/schemes-laptop.png` | Government Schemes portal laptop |
| `public/ref/schemes-logo-pmegp.png` | PMEGP scheme mark |
| `public/ref/schemes-logo-cgtmse.png` | CGTMSE scheme mark |
| `public/ref/schemes-logo-vishwakarma.png` | PM Vishwakarma scheme mark |
| `public/ref/schemes-logo-odop.png` | ODOP scheme mark |
| `public/ref/schemes-logo-sfurti.png` | SFURTI scheme mark |
| `public/ref/schemes-logo-msecdp.png` | MSE-CDP scheme mark |
| `public/ref/slide-10-reference.jpg` | Access to finance and credit facilitation source image |
| `public/ref/finance-hero.png` | Finance portal laptop with Karnataka factory scene |
| `public/ref/finance-logo-sidbi.png` | SIDBI partner mark |
| `public/ref/finance-logo-nabard.png` | NABARD partner mark |
| `public/ref/finance-logo-ksfc.png` | KSFC partner mark |
| `public/ref/finance-gauge.png` | Credit score gauge |
| `public/ref/finance-logo-cibil.png` | CIBIL bureau mark |
| `public/ref/finance-logo-crif.png` | CRIF bureau mark |
| `public/ref/finance-logo-equifax.png` | Equifax bureau mark |
| `public/ref/finance-logo-experian.png` | Experian bureau mark |
| `public/ref/finance-icon-coins.png` | Working capital coin stack |
| `public/ref/finance-icon-gear.png` | Term loan gear mark |
| `public/ref/finance-icon-equip.png` | Equipment finance excavator mark |
| `public/ref/finance-icon-discover-bank.png` | Explore financial institutions bank mark |
| `public/ref/finance-icon-discover-coins.png` | Explore financial products coin stack |
| `public/ref/finance-icon-partner-bank.png` | Other partner banks mark |
| `public/ref/finance-icon-login.png` | MSME login laptop mark |
| `public/ref/finance-icon-apply.png` | Guided loan application checklist |
| `public/ref/finance-icon-upload.png` | Supporting document upload mark |
| `public/ref/finance-icon-bank.png` | Partner bank selection mark |
| `public/ref/finance-icon-pdf.png` | Loan request PDF mark |
| `public/ref/finance-icon-email.png` | Bank email envelope mark |
| `public/ref/finance-icon-phone.png` | Bank contact phone mark |
| `public/ref/slide-11-reference.jpg` | BDSP empanelment and service marketplace source image |
| `public/ref/bdsp-hero.png` | BDSP Marketplace laptop with Karnataka factory scene |
| `public/ref/bdsp-rank.png` | BDSP ranking trophy and podium |
| `public/ref/bdsp-icon-apply.png` | BDSP online application laptop mark |
| `public/ref/bdsp-icon-creds.png` | BDSP credentials upload mark |
| `public/ref/bdsp-icon-verify.png` | Department verification search mark |
| `public/ref/bdsp-icon-approved.png` | Empanelment approved mark |
| `public/ref/bdsp-icon-rejected.png` | Empanelment rejected mark |
| `public/ref/bdsp-icon-profile.png` | Active BDSP profile badge |
| `public/ref/bdsp-icon-search.png` | Search for BDSPs laptop mark |
| `public/ref/bdsp-icon-compare.png` | Compare service providers checklist |
| `public/ref/bdsp-icon-request.png` | Request a service document mark |
| `public/ref/bdsp-icon-feedback.png` | Service delivery rating mark |
| `public/ref/bdsp-icon-gst.png` | GST and taxation calculator mark |
| `public/ref/bdsp-icon-compliance.png` | Compliance and regulatory document mark |
| `public/ref/bdsp-icon-planning.png` | Business planning gears mark |
| `public/ref/bdsp-icon-market.png` | Market strategy growth chart mark |
| `public/ref/bdsp-icon-quality.png` | Quality standards medal mark |
| `public/ref/bdsp-icon-other.png` | Other specialised business services mark |
| `public/ref/slide-12-reference.jpg` | SME Connect business requirements and collaboration source image |
| `public/ref/connect-hero.png` | SME Connect laptop with Karnataka factory scene |
| `public/ref/connect-factory-demand.png` | Business Demand factory illustration |
| `public/ref/connect-factory-capability.png` | Business Capabilities factory illustration |
| `public/ref/connect-icon-buyers.png` | Buyers, OEMs and anchor units mark |
| `public/ref/connect-icon-gov.png` | Government departments and PSUs mark |
| `public/ref/connect-icon-academic.png` | Academic institutions and R&D mark |
| `public/ref/connect-icon-industry.png` | Industry associations and large enterprises mark |
| `public/ref/connect-icon-msme.png` | MSME manufacturing and services mark |
| `public/ref/connect-icon-supplier.png` | Component and product supplier gear mark |
| `public/ref/connect-icon-tech.png` | Technology and solution provider cube mark |
| `public/ref/connect-icon-rd.png` | R&D and innovation flask mark |
| `public/ref/connect-icon-other.png` | Other verified business entities mark |
| `public/ref/connect-icon-verified.png` | Verified business users mark |
| `public/ref/connect-icon-publish.png` | Publish business requirement mark |
| `public/ref/connect-icon-match.png` | Automated matchmaking gear mark |
| `public/ref/connect-icon-identify.png` | Identify relevant matches target mark |
| `public/ref/connect-icon-notify.png` | Notifications and responses bell mark |
| `public/ref/connect-icon-collab.png` | Collaboration and tracking handshake mark |
| `public/ref/connect-icon-oem.png` | OEM component supplier scenario mark |
| `public/ref/connect-icon-buyer.png` | MSME seeks a buyer scenario mark |
| `public/ref/connect-icon-problem.png` | Technical problem statement scenario mark |
| `public/ref/connect-icon-collab-rd.png` | Academic and R&D collaboration scenario mark |
| `public/ref/connect-icon-link.png` | Targeted business collaboration link mark |
| `public/ref/connect-icon-growth.png` | New business and market opportunity chart mark |
| `public/ref/connect-icon-gear.png` | MSME capability utilisation gear mark |
| `public/ref/connect-icon-academia.png` | Industry–academia linkage mark |
| `public/ref/connect-icon-handshake.png` | Self-reliant MSME ecosystem handshake mark |
| `public/ref/connect-icon-release.png` | Planned under Release 2 calendar mark |
| `public/ref/slide-13-reference.jpg` | Business directories for anchor, ancillary and exporters source image |
| `public/ref/dir-hero.png` | Business Directories laptop with Anchor, Ancillary and Exporter tiles |
| `public/ref/dir-factory-anchor.png` | Anchor Unit Directory factory illustration |
| `public/ref/dir-factory-ancillary.png` | Ancillary MSME Directory factory, gear and pipe illustration |
| `public/ref/dir-export.png` | Exporters Digital Directory globe, ship and crane illustration |
| `public/ref/dir-icon-search.png` | Advanced search and filters mark |
| `public/ref/dir-icon-grid.png` | Grid and list views mark |
| `public/ref/dir-icon-download.png` | Download directory mark |
| `public/ref/dir-icon-report.png` | Directory reports mark |
| `public/ref/dir-icon-building.png` | Business name filter mark |
| `public/ref/dir-icon-layers.png` | Sector and industry filter mark |
| `public/ref/dir-icon-pin.png` | District and location filter mark |
| `public/ref/dir-icon-gear.png` | Capability and product filter mark |
| `public/ref/dir-icon-medal.png` | Certification filter mark |
| `public/ref/dir-icon-globe.png` | Export country filter mark |
| `public/ref/dir-icon-profile.png` | Business profile registration mark |
| `public/ref/dir-icon-db.png` | Directory data management mark |
| `public/ref/dir-icon-find.png` | Search and filter process mark |
| `public/ref/dir-icon-discover.png` | Discover business opportunities mark |
| `public/ref/dir-icon-handshake.png` | Connect and explore opportunities mark |
| `public/ref/dir-icon-out-factory.png` | Industry–MSME linkage outcome mark |
| `public/ref/dir-icon-out-globe.png` | Export market access outcome mark |
| `public/ref/dir-icon-out-people.png` | Business partnership outcome mark |
| `public/ref/dir-icon-out-chart.png` | Karnataka MSME visibility outcome mark |
| `public/ref/dir-icon-out-calendar.png` | Part of Release 2 calendar mark |
| `public/ref/slide-14-reference.jpg` | Circular economy recycler and MSME discovery source image |
| `public/ref/ce-hero.png` | Circular economy waste, cycle and recycler landscape |
| `public/ref/ce-icon-list.png` | List waste process mark |
| `public/ref/ce-icon-id.png` | Register recycler process mark |
| `public/ref/ce-icon-shield.png` | Verification and approval process mark |
| `public/ref/ce-icon-search.png` | Discover waste process mark |
| `public/ref/ce-icon-chat.png` | Connect and coordinate process mark |
| `public/ref/ce-icon-clear.png` | Clearance and update process mark |
| `public/ref/ce-icon-waste.png` | MSME waste listing checklist mark |
| `public/ref/ce-icon-docs.png` | Recycler registration documents mark |
| `public/ref/ce-icon-dash.png` | Department monitoring dashboard mark |
| `public/ref/ce-icon-reuse.png` | Reuse and resource recovery outcome mark |
| `public/ref/ce-icon-factory.png` | Industrial waste reduction outcome mark |
| `public/ref/ce-icon-hand.png` | Circular economy for MSMEs outcome mark |
| `public/ref/ce-icon-chart.png` | Green manufacturing outcome mark |
| `public/ref/ce-icon-release.png` | Planned under Release 2 calendar mark |
| `public/ref/ce-icon-head-waste.png` | MSME waste listing header factory mark |
| `public/ref/ce-icon-head-docs.png` | Recycler registration header recycle mark |
| `public/ref/ce-icon-head-dash.png` | Department monitoring header dashboard mark |
| `public/ref/ce-icon-target.png` | Key Outcomes target mark |
| `public/ref/ce-icon-gear.png` | End-to-end process flow gear mark |
| `public/ref/slide-15-reference.jpg` | MSME Awards application, evaluation and recognition source image |
| `public/ref/aw-hero.png` | MSME Awards trophy, portal laptop, podium and certificate scene |
| `public/ref/aw-icon-dept.png` | Department actor building mark |
| `public/ref/aw-icon-clip.png` | Configure award programme clipboard mark |
| `public/ref/aw-icon-mega.png` | Invite MSMEs megaphone mark |
| `public/ref/aw-icon-scrut.png` | Application scrutiny search mark |
| `public/ref/aw-icon-msme.png` | MSME applicant factory mark |
| `public/ref/aw-icon-upload.png` | Submit application upload mark |
| `public/ref/aw-icon-score.png` | Automated scoring and ranking mark |
| `public/ref/aw-icon-recog.png` | Award recognition certificate mark |
| `public/ref/aw-icon-gear.png` | Key capabilities gear mark |
| `public/ref/aw-icon-trophy.png` | Multiple award categories mark |
| `public/ref/aw-icon-forms.png` | Configurable application forms mark |
| `public/ref/aw-icon-reuse.png` | Reuse common information mark |
| `public/ref/aw-icon-calendar.png` | Application timeline management mark |
| `public/ref/aw-icon-chart.png` | Automated scoring capability mark |
| `public/ref/aw-icon-coins.png` | Category-wise budget tracking mark |
| `public/ref/aw-icon-dash.png` | Dashboards capability mark |
| `public/ref/aw-icon-chat.png` | Feedback and surveys mark |
| `public/ref/aw-icon-report.png` | Dynamic reports mark |
| `public/ref/aw-icon-export.png` | Exports capability mark |
| `public/ref/aw-icon-info.png` | Important note information mark |
| `public/ref/aw-icon-check.png` | Important note confirmation mark |
| `public/ref/aw-icon-release.png` | Planned under Release 2 calendar mark |
| `public/ref/aw-icon-target.png` | The Outcome target mark |
| `public/ref/aw-icon-medal.png` | High-performing MSME recognition mark |
| `public/ref/aw-icon-ochart.png` | Innovation and competitiveness mark |
| `public/ref/aw-icon-leaf.png` | Sustainability outcome mark |
| `public/ref/aw-icon-people.png` | Karnataka MSME visibility mark |
| `public/ref/slide-16-reference.jpg` | Brand Karnataka promotion and marketing source image |
| `public/ref/bk-hero.png` | Brand Karnataka collage and Brand Karnataka Hub laptop |
| `public/ref/bk-badge-vis.png` | Build Visibility megaphone badge |
| `public/ref/bk-badge-opp.png` | Create Opportunities network badge |
| `public/ref/bk-badge-exc.png` | Recognize Excellence trophy badge |
| `public/ref/bk-badge-global.png` | Go Global globe badge |
| `public/ref/bk-icon-gear.png` | End-to-end promotion process gear mark |
| `public/ref/bk-icon-otarget.png` | The Outcome target mark |
| `public/ref/bk-icon-target.png` | Define promotion strategy target mark |
| `public/ref/bk-icon-layers.png` | Create promotional content layers mark |
| `public/ref/bk-icon-review.png` | Review and approve content mark |
| `public/ref/bk-icon-publish.png` | Publish and promote laptop mark |
| `public/ref/bk-icon-engage.png` | Engage MSME ecosystem people mark |
| `public/ref/bk-icon-measure.png` | Measure performance chart mark |
| `public/ref/bk-icon-campaign.png` | Digital campaign support megaphone mark |
| `public/ref/bk-icon-browser.png` | Microsites and landing pages mark |
| `public/ref/bk-icon-social.png` | Social media integration marks |
| `public/ref/bk-icon-repo.png` | Shared content repository mark |
| `public/ref/bk-icon-contest.png` | MSME competitions and contests mark |
| `public/ref/bk-icon-ugc.png` | User-generated content moderation mark |
| `public/ref/bk-icon-plan.png` | Monthly promotional collateral planning mark |
| `public/ref/bk-icon-seo.png` | SEO and portal visibility mark |
| `public/ref/bk-icon-ochart.png` | Greater visibility outcome chart mark |
| `public/ref/bk-icon-world.png` | National and global markets globe mark |
| `public/ref/bk-icon-rocket.png` | Showcase innovation rocket mark |
| `public/ref/bk-icon-hands.png` | Stronger brand identity handshake mark |
| `public/ref/bk-icon-release.png` | Planned under Release 2 calendar mark |
| `public/ref/slide-17-reference.jpg` | RAMP programme setup source image |
| `public/ref/ramp-laptop-setup.png` | RAMP setup laptop |
| `public/ref/ramp-clipboard.png` | Intervention master clipboard |
| `public/ref/ramp-physical.png` | Physical target mark |
| `public/ref/ramp-coins.png` | Financial target coins |
| `public/ref/ramp-map.png` | Karnataka district map |
| `public/ref/ramp-laptop-ready.png` | Framework ready laptop |
| `public/ref/ramp-level-programme.png` | Pyramid programme mark |
| `public/ref/ramp-level-interventions.png` | Pyramid interventions gear |
| `public/ref/ramp-level-components.png` | Pyramid components layers |
| `public/ref/ramp-level-sub.png` | Pyramid subcomponents tree |
| `public/ref/ramp-row-zed.png` | ZED awareness row mark |
| `public/ref/ramp-row-lean.png` | LEAN workshops row mark |
| `public/ref/ramp-row-tech.png` | Technology support row mark |
| `public/ref/ramp-outcomes.png` | Key Outcomes target mark |
| `public/ref/slide-18-reference.jpg` | IA proposal, DIC verification and work order source image |
| `public/ref/proposal-login.png` | IA login laptop |
| `public/ref/proposal-proposal.png` | Submit proposal document |
| `public/ref/proposal-verify.png` | DIC verification clipboard |
| `public/ref/proposal-workorder.png` | Work order with stamp |
| `public/ref/proposal-upload.png` | Upload work order laptop |
| `public/ref/proposal-calendar.png` | Implementation calendar |
| `public/ref/proposal-role-ia.png` | Implementation Agency role mark |
| `public/ref/proposal-role-dic.png` | DIC Officials role mark |
| `public/ref/proposal-role-dept.png` | Prescribed Authority role mark |
| `public/ref/proposal-target.png` | Outcome target |
| `public/ref/slide-19-reference.jpg` | Events, workshops and training source image |
| `public/ref/events-create.png` | IA creates event laptop |
| `public/ref/events-details.png` | Event details clipboard |
| `public/ref/events-approval.png` | Department approval clipboard |
| `public/ref/events-publish.png` | Publish event window |
| `public/ref/events-register.png` | MSME register laptop |
| `public/ref/events-confirmed.png` | Registration confirmed card |
| `public/ref/events-portal.png` | Portal laptop with upcoming events |
| `public/ref/events-cap-calendar.png` | Event calendar capability |
| `public/ref/events-cap-target.png` | Event targets capability |
| `public/ref/events-cap-collateral.png` | Marketing collateral capability |
| `public/ref/events-cap-recommend.png` | Recommendations capability |
| `public/ref/events-cap-bell.png` | Notifications capability |
| `public/ref/events-cap-types.png` | Multiple event types capability |
| `public/ref/slide-20-reference.jpg` | Event execution source image |
| `public/ref/exec-conduct.png` | Conduct event audience |
| `public/ref/exec-phone.png` | QR attendance phone |
| `public/ref/exec-records.png` | Participation records laptop |
| `public/ref/exec-certificate.png` | Certificate with seal |
| `public/ref/exec-feedback.png` | Feedback clipboard |
| `public/ref/exec-profile.png` | Profile and reports laptop |
| `public/ref/exec-qr.png` | QR attendance screen |
| `public/ref/exec-sample.png` | RAMP certificate sample |
| `public/ref/exec-role-ia.png` | Implementation Agency role mark |
| `public/ref/exec-role-msme.png` | MSME participant role mark |
| `public/ref/exec-role-portal.png` | Portal role mark |
| `public/ref/exec-role-dic.png` | DIC role mark |
| `public/ref/slide-21-reference.jpg` | Physical and financial tracker source image |
| `public/ref/tracker-targets.png` | Targets and budget coins |
| `public/ref/tracker-funds.png` | District fund allocation tree |
| `public/ref/tracker-progress.png` | Physical progress clipboard and chart |
| `public/ref/tracker-invoice.png` | Invoice upload |
| `public/ref/tracker-dashboard.png` | RAMP dashboard laptop |
| `public/ref/slide-22-reference.jpg` | Dynamic forms, applications and surveys source image |
| `public/ref/forms-create.png` | Dynamic forms create artwork |
| `public/ref/forms-conditions.png` | Dynamic forms conditions artwork |
| `public/ref/forms-publish.png` | Dynamic forms publish artwork |
| `public/ref/forms-submit.png` | Dynamic forms submit artwork |
| `public/ref/forms-analyse.png` | Dynamic forms analyse artwork |
| `public/ref/forms-builder.png` | Dynamic forms builder artwork |
| `public/ref/forms-field-text.png` | Dynamic forms field text artwork |
| `public/ref/forms-field-dropdown.png` | Dynamic forms field dropdown artwork |
| `public/ref/forms-field-date.png` | Dynamic forms field date artwork |
| `public/ref/forms-field-number.png` | Dynamic forms field number artwork |
| `public/ref/forms-field-upload.png` | Dynamic forms field upload artwork |
| `public/ref/forms-field-checkbox.png` | Dynamic forms field checkbox artwork |
| `public/ref/forms-cap-fields.png` | Dynamic forms cap fields artwork |
| `public/ref/forms-cap-logic.png` | Dynamic forms cap logic artwork |
| `public/ref/forms-cap-sections.png` | Dynamic forms cap sections artwork |
| `public/ref/forms-cap-loop.png` | Dynamic forms cap loop artwork |
| `public/ref/forms-cap-bulk.png` | Dynamic forms cap bulk artwork |
| `public/ref/forms-cap-feedback.png` | Dynamic forms cap feedback artwork |
| `public/ref/forms-cap-analytics.png` | Dynamic forms cap analytics artwork |
| `public/ref/forms-benefit-quick.png` | Dynamic forms benefit quick artwork |
| `public/ref/forms-benefit-flexible.png` | Dynamic forms benefit flexible artwork |
| `public/ref/forms-benefit-data.png` | Dynamic forms benefit data artwork |
| `public/ref/slide-23-reference.jpg` | Feedback and grievance redressal source image |
| `public/ref/griev-portal.png` | Feedback and grievance portal artwork |
| `public/ref/griev-chat.png` | Feedback and grievance chat artwork |
| `public/ref/griev-horn.png` | Feedback and grievance horn artwork |
| `public/ref/griev-cursor.png` | Feedback and grievance cursor artwork |
| `public/ref/griev-submit.png` | Feedback and grievance submit artwork |
| `public/ref/griev-collect.png` | Feedback and grievance collect artwork |
| `public/ref/griev-analysis.png` | Feedback and grievance analysis artwork |
| `public/ref/griev-ipgrs.png` | Feedback and grievance ipgrs artwork |
| `public/ref/griev-register.png` | Feedback and grievance register artwork |
| `public/ref/griev-resolution.png` | Feedback and grievance resolution artwork |
| `public/ref/griev-review-feedback.png` | Feedback and grievance review feedback artwork |
| `public/ref/griev-review-report.png` | Feedback and grievance review report artwork |
| `public/ref/griev-review-insights.png` | Feedback and grievance review insights artwork |
| `public/ref/griev-review-trends.png` | Feedback and grievance review trends artwork |
| `public/ref/griev-benefit-access.png` | Feedback and grievance benefit access artwork |
| `public/ref/griev-benefit-system.png` | Feedback and grievance benefit system artwork |
| `public/ref/griev-benefit-improve.png` | Feedback and grievance benefit improve artwork |
| `public/ref/slide-24-reference.jpg` | AI-based DPR preparation and export source image |
| `public/ref/dpr-portal.png` | DPR portal artwork |
| `public/ref/dpr-cursor.png` | DPR cursor artwork |
| `public/ref/dpr-field-sector.png` | DPR field sector artwork |
| `public/ref/dpr-field-type.png` | DPR field type artwork |
| `public/ref/dpr-field-amount.png` | DPR field amount artwork |
| `public/ref/dpr-field-location.png` | DPR field location artwork |
| `public/ref/dpr-field-loan.png` | DPR field loan artwork |
| `public/ref/dpr-field-details.png` | DPR field details artwork |
| `public/ref/dpr-template.png` | DPR template artwork |
| `public/ref/dpr-chip.png` | DPR chip artwork |
| `public/ref/dpr-part-project.png` | DPR part project artwork |
| `public/ref/dpr-part-finance.png` | DPR part finance artwork |
| `public/ref/dpr-part-swot.png` | DPR part swot artwork |
| `public/ref/dpr-part-funding.png` | DPR part funding artwork |
| `public/ref/dpr-draft.png` | DPR draft artwork |
| `public/ref/dpr-final.png` | DPR final artwork |
| `public/ref/dpr-pdf.png` | DPR pdf artwork |
| `public/ref/dpr-word.png` | DPR word artwork |
| `public/ref/dpr-factory.png` | DPR factory artwork |
| `public/ref/dpr-project.png` | DPR project artwork |
| `public/ref/dpr-investment.png` | DPR investment artwork |
| `public/ref/dpr-requirement.png` | DPR requirement artwork |
| `public/ref/dpr-samples.png` | DPR samples artwork |
| `public/ref/dpr-ai.png` | DPR ai artwork |
| `public/ref/dpr-sidbi.png` | DPR sidbi artwork |
| `public/ref/dpr-psb.png` | DPR psb artwork |
| `public/ref/dpr-pmegp.png` | DPR pmegp artwork |
| `public/ref/dpr-msecdp.png` | DPR msecdp artwork |
| `public/ref/dpr-mudra.png` | DPR mudra artwork |
| `public/ref/dpr-cgtmse.png` | DPR cgtmse artwork |
| `public/ref/slide-25-reference.jpg` | AI virtual assistant and multilingual support source image |
| `public/ref/bot-portal.png` | Virtual assistant portal artwork |
| `public/ref/bot-whatsapp.png` | Virtual assistant whatsapp artwork |
| `public/ref/bot-english.png` | Virtual assistant english artwork |
| `public/ref/bot-kannada.png` | Virtual assistant kannada artwork |
| `public/ref/bot-globe.png` | Virtual assistant globe artwork |
| `public/ref/bot-ask.png` | Virtual assistant ask artwork |
| `public/ref/bot-chip.png` | Virtual assistant chip artwork |
| `public/ref/bot-part-scheme.png` | Virtual assistant part scheme artwork |
| `public/ref/bot-part-faq.png` | Virtual assistant part faq artwork |
| `public/ref/bot-part-link.png` | Virtual assistant part link artwork |
| `public/ref/bot-part-media.png` | Virtual assistant part media artwork |
| `public/ref/bot-clipboard.png` | Virtual assistant clipboard artwork |
| `public/ref/bot-conversation.png` | Virtual assistant conversation artwork |
| `public/ref/bot-store.png` | Virtual assistant store artwork |
| `public/ref/bot-assistant.png` | Virtual assistant assistant artwork |
| `public/ref/bot-pmegp.png` | Virtual assistant pmegp artwork |
| `public/ref/bot-msecdp.png` | Virtual assistant msecdp artwork |
| `public/ref/bot-cgtmse.png` | Virtual assistant cgtmse artwork |
| `public/ref/bot-cap-always.png` | Virtual assistant cap always artwork |
| `public/ref/bot-cap-chat.png` | Virtual assistant cap chat artwork |
| `public/ref/bot-cap-language.png` | Virtual assistant cap language artwork |
| `public/ref/bot-cap-context.png` | Virtual assistant cap context artwork |
| `public/ref/bot-cap-guidance.png` | Virtual assistant cap guidance artwork |
| `public/ref/bot-cap-steps.png` | Virtual assistant cap steps artwork |
| `public/ref/bot-cap-media.png` | Virtual assistant cap media artwork |
| `public/ref/bot-cap-feedback.png` | Virtual assistant cap feedback artwork |
| `public/ref/bot-cap-secure.png` | Virtual assistant cap secure artwork |
| `public/ref/slide-26-reference.jpg` | Central and State government integrations source image |
| `public/ref/integ-access.png` | Government integrations access artwork |
| `public/ref/integ-udyam.png` | Government integrations udyam artwork |
| `public/ref/integ-database.png` | Government integrations database artwork |
| `public/ref/integ-portal.png` | Government integrations portal artwork |
| `public/ref/integ-platforms.png` | Government integrations platforms artwork |
| `public/ref/integ-unified.png` | Government integrations unified artwork |
| `public/ref/integ-list-udyam.png` | Government integrations list udyam artwork |
| `public/ref/integ-list-portal.png` | Government integrations list portal artwork |
| `public/ref/integ-list-central.png` | Government integrations list central artwork |
| `public/ref/integ-list-karnataka.png` | Government integrations list karnataka artwork |
| `public/ref/integ-list-micro.png` | Government integrations list micro artwork |
| `public/ref/integ-goi.png` | Government integrations goi artwork |
| `public/ref/integ-hub.png` | Government integrations hub artwork |
| `public/ref/integ-link-central.png` | Government integrations link central artwork |
| `public/ref/integ-link-karnataka.png` | Government integrations link karnataka artwork |
| `public/ref/integ-link-micro.png` | Government integrations link micro artwork |
| `public/ref/integ-link-dashboard.png` | Government integrations link dashboard artwork |
| `public/ref/slide-28-reference.jpg` | Administration and platform operations source image |
| `public/ref/admin-users.png` | Administration users artwork |
| `public/ref/admin-roles.png` | Administration roles artwork |
| `public/ref/admin-modules.png` | Administration modules artwork |
| `public/ref/admin-reports.png` | Administration reports artwork |
| `public/ref/admin-security.png` | Administration security artwork |
| `public/ref/admin-maintain.png` | Administration maintain artwork |
| `public/ref/admin-super.png` | Administration super artwork |
| `public/ref/admin-department.png` | Administration department artwork |
| `public/ref/admin-dic.png` | Administration dic artwork |
| `public/ref/admin-site.png` | Administration site artwork |
| `public/ref/admin-msme.png` | Administration msme artwork |
| `public/ref/admin-viewer.png` | Administration viewer artwork |
| `public/ref/admin-access.png` | Administration access artwork |
| `public/ref/admin-audit.png` | Administration audit artwork |
| `public/ref/admin-analytics.png` | Administration analytics artwork |
| `public/ref/admin-platform.png` | Administration platform artwork |
| `public/ref/admin-laptop.png` | Administration laptop artwork |
| `public/ref/admin-stat-msmes.png` | Administration stat msmes artwork |
| `public/ref/admin-stat-events.png` | Administration stat events artwork |
| `public/ref/admin-stat-reports.png` | Administration stat reports artwork |
| `public/ref/admin-stat-cycles.png` | Administration stat cycles artwork |
| `public/ref/admin-vapt-one.png` | Administration vapt one artwork |
| `public/ref/admin-vapt-two.png` | Administration vapt two artwork |
| `public/ref/admin-vapt-quarterly.png` | Administration vapt quarterly artwork |
| `public/ref/admin-vapt-remediation.png` | Administration vapt remediation artwork |
| `public/ref/admin-vapt-report.png` | Administration vapt report artwork |
| `public/ref/admin-access-outcome.png` | Administration access outcome artwork |
| `public/ref/admin-visibility.png` | Administration visibility artwork |
| `public/ref/admin-proactive.png` | Administration proactive artwork |
| `public/ref/admin-availability.png` | Administration availability artwork |
| `public/ref/admin-continuous.png` | Administration continuous artwork |
| `public/ref/slide-27-reference.jpg` | Notifications, communication and collateral source image |
| `public/ref/notify-event.png` | Notifications event artwork |
| `public/ref/notify-portal.png` | Notifications portal artwork |
| `public/ref/notify-sms.png` | Notifications sms artwork |
| `public/ref/notify-whatsapp.png` | Notifications whatsapp artwork |
| `public/ref/notify-email.png` | Notifications email artwork |
| `public/ref/notify-receive.png` | Notifications receive artwork |
| `public/ref/notify-folder.png` | Notifications folder artwork |
| `public/ref/notify-records.png` | Notifications records artwork |
| `public/ref/notify-announcement.png` | Notifications announcement artwork |
| `public/ref/notify-message.png` | Notifications message artwork |
| `public/ref/notify-events-gear.png` | Notifications events gear artwork |
| `public/ref/notify-orders.png` | Notifications orders artwork |
| `public/ref/notify-tenders.png` | Notifications tenders artwork |
| `public/ref/notify-minutes.png` | Notifications minutes artwork |
| `public/ref/notify-documents.png` | Notifications documents artwork |
| `public/ref/notify-photos.png` | Notifications photos artwork |
| `public/ref/notify-videos.png` | Notifications videos artwork |
| `public/ref/notify-version.png` | Notifications version artwork |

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

Schemes-slide icons: `NotePencil`, `GearSix`, `Megaphone`, `MagnifyingGlass`, `Funnel`, `ClipboardText`, `Bell`, `Check`, `Info`, `Monitor`, `Link`.

Finance-slide icons: `Bank`, `CheckCircle`, `Target`, `CalendarBlank`, `XCircle`. Discover, partner, and loan-process marks are cropped illustrations in `public/ref/`.

BDSP-slide icons: `Bank`, `Storefront`, `ChartBar`, `CheckCircle`, `UsersThree`, `Handshake`, `GearSix`, `ChartLineUp`, `CalendarBlank`. Empanelment, marketplace, service, and ranking marks are cropped illustrations in `public/ref/`.

SME Connect-slide icons: `GearSix`, `CheckCircle`. Demand, capability, process, scenario, and outcome marks are cropped illustrations in `public/ref/`.

Business Directories-slide icons: `Factory`, `GearSix`, `Globe`, `Info`, `CheckCircle`. Directory illustrations, capability, filter, process, and outcome marks are cropped illustrations in `public/ref/`.

Circular Economy-slide icons: `GearSix`, `CheckCircle`. Landscape, process, listing, dashboard, and outcome marks are cropped illustrations in `public/ref/`.

MSME Awards-slide icons: process, capability, note, and outcome marks are cropped illustrations in `public/ref/`.

Brand Karnataka-slide icons: pillar badges, process, capability, and outcome marks are cropped illustrations in `public/ref/`.

RAMP-slide icons: `CheckCircle`, `Coins`, `Info`, `Prohibit`, `Target`. Laptop, map, pyramid and table marks are cropped illustrations in `public/ref/`.

Proposal-slide icons: `CheckCircle`, `XCircle`, `Info`, `Target`. Step, role and outcome illustrations are cropped in `public/ref/`.

Events-slide icons: `CalendarBlank`, `GearSix`, `UsersThree`. Step, portal and capability illustrations are cropped in `public/ref/`.

Execution-slide icons: `CheckCircle`, `Target`, `UsersThree`. Step, screen and role illustrations are cropped in `public/ref/`.

Tracker-slide icons: `ChartBar`, `CheckCircle`, `Coins`, `Info`, `User`. Step and dashboard illustrations are cropped in `public/ref/`.

Forms-slide icons: `CheckCircle`, `FileText`, `GearSix`, `GraduationCap`, `Info`, `Target`, `UploadSimple`. Step, field, builder, capability and benefit marks are cropped in `public/ref/`.

Grievance-slide icons: `ChartBar`, `ChatCircleDots`, `CheckCircle`, `Info`, `Megaphone`, `ThumbsUp`. Step, choice, review and benefit marks are cropped in `public/ref/`.

DPR-slide icons: `CalendarBlank`, `CheckCircle`, `Coins`, `Factory`, `Info`, `Target`. Step, field, example, release and funding marks are cropped in `public/ref/`.

Assistant-slide icons: `ArrowSquareOut`, `ChatCircleDots`, `CheckCircle`, `GearSix`, `Info`, `Star`, `Target`. Step, chat, scheme and capability marks are cropped in `public/ref/`.

Integrations-slide icons: `CheckCircle`, `GearSix`, `Info`, `Link`, `Target`. Step, list and platform marks are cropped in `public/ref/`.

Notifications-slide icons: `Bell`, `CheckCircle`, `GearSix`, `Info`, `Megaphone`. Step, channel and collateral marks are cropped in `public/ref/`.

Administration-slide icons: `ChartBar`, `CheckCircle`, `ClipboardText`, `Database`, `Info`, `Monitor`, `ShieldCheck`, `Target`, `UsersThree`. Larger marks are cropped in `public/ref/`.

Visual flow slides (`roles`, `insights`, `security`, `operations`) use Phosphor icons only, including `Crown`.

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
| `Rise`, `Count`, `t` | `src/components/showcase.tsx` |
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
| `SchemeGovCard` / `SchemeMsmeCard` / `SchemeExamplesPanel` | `src/components/schemes.tsx` |
| `SchemeHighlightsPanel` / `SchemeNoteBar` / `SchemeChevron` | `src/components/schemes.tsx` |
| `FinanceDiscoverCard` / `FinancePartnersPanel` / `FinanceCreditPanel` | `src/components/finance.tsx` |
| `FinanceProductsPanel` / `FinanceStepRow` / `FinancePointsBar` | `src/components/finance.tsx` |
| `BdspEmpanelPanel` / `BdspServicesPanel` / `BdspMarketPanel` / `BdspOutcomeBar` | `src/components/bdsp.tsx` |
| `ConnectDemandPanel` / `ConnectCapabilityPanel` / `ConnectMatchBar` / `ConnectHowRow` / `ConnectLowerRow` / `ConnectOutcomeBar` | `src/components/connect.tsx` |
| `DirectoryPanel` / `DirectoryCapabilityBar` / `DirectoryFilterBar` / `DirectoryProcessRow` / `DirectoryNotesBar` / `DirectoryOutcomeBar` / `DirectoryCurveArrow` | `src/components/directories.tsx` |
| `CircularProcessRow` / `CircularDetailCard` / `CircularOutcomeBar` | `src/components/circular.tsx` |
| `AwardsFlowRow` / `AwardsCapabilityBar` / `AwardsNoteBar` / `AwardsOutcomeBar` | `src/components/awards.tsx` |
| `BrandPillarStack` / `BrandProcessRow` / `BrandCapabilityBar` / `BrandOutcomeBar` | `src/components/brand.tsx` |
| `RampProcessPanel` / `RampStructurePanel` / `RampTargetsPanel` / `RampOutcomesPanel` / `RampNotesBar` | `src/components/ramp.tsx` |
| `RefSlide` / `Art` / `Lines` / `Pill` (layout in reference-image pixels) | `src/components/refSlide.tsx` |
| `ProposalSteps` / `ProposalRolesPanel` / `ProposalPointsPanel` / `ProposalOutcomePanel` | `src/components/proposal.tsx` |
| `EventsSteps` / `EventsCapabilities` / `EventsRolesPanel` / `EventsReleaseBar` | `src/components/events.tsx` |
| `ExecutionSteps` / `ExecutionScreensPanel` / `ExecutionRolesPanel` / `ExecutionOutcomesPanel` | `src/components/execution.tsx` |
| `TrackerSteps` / `TrackerMonitorPanel` / `TrackerExamplePanel` / `TrackerNotesPanel` | `src/components/tracker.tsx` |
| `FormsSteps` / `FormsBuilderPanel` / `FormsExamplePanel` / `FormsCapabilitiesPanel` / `FormsBenefitsPanel` | `src/components/forms.tsx` |
| `GrievanceEntry` / `GrievanceFeedbackFlow` / `GrievanceRedressalFlow` / `GrievanceReviewPanel` / `GrievanceScopePanel` / `GrievanceBenefitsPanel` | `src/components/grievance.tsx` |
| `DprSteps` / `DprExamplePanel` / `DprReleasePanel` / `DprFundingPanel` / `DprOutcomesPanel` | `src/components/dpr.tsx` |
| `AssistantSteps` / `AssistantChatPanel` / `AssistantResponsePanel` / `AssistantCapabilitiesPanel` / `AssistantRfpPanel` | `src/components/assistant.tsx` |
| `IntegrationSteps` / `IntegrationListPanel` / `IntegrationOverviewPanel` / `IntegrationOutcomesPanel` / `IntegrationRfpPanel` | `src/components/integrations.tsx` |
| `NotifySteps` / `NotifyExamplePanel` / `NotifyFlowPanel` / `NotifyCollateralPanel` / `NotifyCapabilitiesPanel` / `NotifyRfpPanel` | `src/components/notifications.tsx` |
| `AdminSteps` / `AdminHierarchy` / `AdminConsole` / `AdminDashboard` / `AdminVaptTimeline` / `AdminRequirements` / `AdminOutcomes` | `src/components/admin.tsx` |
| `SlideIndex` — numbered jump bar under the stage (hidden in capture mode) | `src/components/SlideIndex.tsx` |
| `SystemCard` / `TwoWayLink` — integration diagram pieces | `src/components/flow.tsx` |
| `ChatBubble` / `SchemeCard` — presenter-size chat and scheme result | `src/components/chat.tsx` |
| `RefSlide` `highlight` — large sub-heading band with a key figure | `src/components/refSlide.tsx` |
| `ReleaseTag` — release label at the top of a slide, listed in `RELEASE_TAGS` | `src/components/ReleaseTag.tsx` |
| `FlowCards` / `TakeawayRow` / `Banner` — large low-text flow pieces | `src/components/flow.tsx` |

## Slides

| Id | Beats | File |
|---|---|---|
| `title` | 3 — cover title and RFP line, map, vision | `src/slides/TitleSlide.tsx` |
| `asneeds` | 7 — five needs and what the portal does, first-look warning | `src/slides/AssessmentSplitSlides.tsx` |
| `asapproach` | 8 — five steps with roles, focus areas, outcomes | `src/slides/AssessmentSplitSlides.tsx` |
| `asleading` | 5 — three practices from other states, first-look warning | `src/slides/AssessmentSplitSlides.tsx` |
| `mhome` | animated showcase screen, illustrative data | `src/slides/ShowcaseSlides.tsx` |
| `mybiz` | animated showcase screen, illustrative data | `src/slides/ShowcaseSlides.tsx` |
| `mscheme` | animated showcase screen, illustrative data | `src/slides/ShowcaseSlides.tsx` |
| `mloan` | animated showcase screen, illustrative data | `src/slides/ShowcaseSlides.tsx` |
| `mmobile` | animated showcase screen, illustrative data | `src/slides/ShowcaseSlides.tsx` |
| `dstate` | animated showcase screen, illustrative data | `src/slides/ShowcaseSlides.tsx` |
| `ddistrict` | animated showcase screen, illustrative data | `src/slides/ShowcaseSlides.tsx` |
| `aidelivery` | 6 — AI tools by delivery stage, with the checker | `src/slides/DeliverySlides.tsx` |
| `golive` | deployment and service levels | `src/slides/DeliverySlides.tsx` |
| `promises` | deployment and service levels | `src/slides/DeliverySlides.tsx` |
| `growth` | deployment and service levels | `src/slides/DeliverySlides.tsx` |
| `meet` | deployment and service levels | `src/slides/DeliverySlides.tsx` |
| `assessment` | 3 — appendix: title, approach, focus and outcomes | `src/slides/AssessmentSlide.tsx` |
| `ecomap` | 7 — full ecosystem map | `src/slides/EcosystemSplitSlides.tsx` |
| `ecogov` | 4 — government chain and five access levels | `src/slides/EcosystemSplitSlides.tsx` |
| `ecopeople` | 4 — what each stakeholder gives and gets | `src/slides/EcosystemSplitSlides.tsx` |
| `ecosystem` | 4 — title, governance chain, side panels, highlights | `src/slides/EcosystemSlide.tsx` |
| `benefits` | 4 — title, portal hero, benefits, journey and value | `src/slides/BenefitsSlide.tsx` |
| `cms` | 4 — title, CMS flow and capabilities, lifecycle, roles | `src/slides/CmsSlide.tsx` |
| `access` | 4 — title, user categories, integrations and security, portal access | `src/slides/AccessSlide.tsx` |
| `profile` | 4 — title, profile steps, integrations and capabilities, outcomes | `src/slides/ProfileSlide.tsx` |
| `hub` | 4 — title, centre hub, service cards, how it works | `src/slides/HubSlide.tsx` |
| `schemes` | 5 — title, government scheme management, examples and highlights, MSME discovery, important note | `src/slides/SchemesSlide.tsx` |
| `finance` | 5 — title, discover finance options, portal and products, loan application process, important points | `src/slides/FinanceSlide.tsx` |
| `bdsp` | 5 — title, empanelment process, marketplace hero and services, MSME service marketplace, key outcomes | `src/slides/BdspSlide.tsx` |
| `connect` | 5 — title, demand hero and capabilities, matchmaking and process, scenarios and features, key outcomes | `src/slides/ConnectSlide.tsx` |
| `directories` | 5 — title, directory panels and laptop, capabilities, filters and process, important notes, outcome | `src/slides/DirectoriesSlide.tsx` |
| `circular` | 5 — title, circular economy landscape, process flow, listing cards, key outcomes | `src/slides/CircularSlide.tsx` |
| `awards` | 5 — title, department flow and awards scene, MSME flow, key capabilities, note and outcome | `src/slides/AwardsSlide.tsx` |
| `brand` | 5 — title, hero and pillars, promotion process, key capabilities, outcome | `src/slides/BrandSlide.tsx` |
| `ramp` | 5 — title, setup process, structure and targets, key outcomes, important notes | `src/slides/RampSlide.tsx` |
| `proposal` | 5 — title, IA steps, DIC verification, work order to implementation, roles, points and outcome | `src/slides/ProposalSlide.tsx` |
| `events` | 5 — title, create to approval, publish to confirmation, portal and capabilities, roles and release | `src/slides/EventsSlide.tsx` |
| `execution` | 5 — title, conduct to records, certificates to profile, screens, roles and outcomes | `src/slides/ExecutionSlide.tsx` |
| `tracker` | 5 — title, targets to progress, expenditure to reports, dashboard and monitoring, example and notes | `src/slides/TrackerSlide.tsx` |
| `forms` | 5 — title, create to conditions, publish to analyse, builder and example, capabilities and benefits | `src/slides/FormsSlide.tsx` |
| `grievance` | 5 — title, portal choice, feedback flow, grievance flow, review, scope and benefits | `src/slides/GrievanceSlide.tsx` |
| `dpr` | 5 — title, open to template, preparation to download, example and release plan, funding and outcomes | `src/slides/DprSlide.tsx` |
| `assistant` | 5 — title, open to question, response to follow-up, chat and sample response, capabilities, RFP note and outcome | `src/slides/AssistantSlide.tsx` |
| `integrations` | 5 — title, access to validation, portal to unified experience, list and overview, outcomes and RFP note | `src/slides/IntegrationsSlide.tsx` |
| `notifications` | 5 — title, event to channel, receipt to records, example and flows, capabilities and RFP note | `src/slides/NotificationsSlide.tsx` |
| `admin` | 5 — title, user to module steps, monitoring steps, hierarchy and console, dashboard with requirements and outcomes | `src/slides/AdminSlide.tsx` |
| `udyam` | 5 — title, one sign-in step per click (sample login screens) | `src/slides/UdyamSlide.tsx` |
| `twoway` | 4 — title, Udyam, portal link, commitment | `src/slides/TwoWaySlide.tsx` |
| `platforms` | 6 — title, one platform per click, services row and note | `src/slides/PlatformsSlide.tsx` |
| `gains` | 6 — title, one before/after row per click | `src/slides/GainsSlide.tsx` |
| `releases` | 4 — what each release contains | `src/slides/PlanSplitSlides.tsx` |
| `support` | 6 — training, helpdesk and handover | `src/slides/PlanSplitSlides.tsx` |
| `aiask` | 4 — title, one step per click (sample screens) | `src/slides/AiAskSlide.tsx` |
| `aiexample` | 8 — title, one message per click, one scheme per click | `src/slides/AiExampleSlide.tsx` |
| `aiguide` | 5 — title, one stage per click, note (sample chat screens) | `src/slides/AiGuideSlide.tsx` |
| `aiexpect` | 4 — title, capabilities, limits, release and outcome | `src/slides/AiExpectSlide.tsx` |
| `topic-*` | 1 — topic divider; titles in `DIVIDERS`; eye button opens presenter notes from `src/content/notes.ts` (`?notes=1` opens them on load) | `src/slides/DividerSlide.tsx`, `src/components/presenterNotes.tsx` |
| `alerts` | 4 — title, one stage per click | `src/slides/AlertsSlide.tsx` |
| `channels` | 4 — title, channel screens, sample message, bulk note | `src/slides/ChannelsSlide.tsx` |
| `library` | 3 — sample library screen, then files | `src/slides/LibrarySlide.tsx` |
| `records` | 6 — title, one step per click, sample communities | `src/slides/RecordsSlide.tsx` |
| `roles` | 9 — four administrators, three user types (access levels) | `src/slides/RolesSlide.tsx` |
| `insights` | 7 — title, one step per click, figures (sample report screen) | `src/slides/InsightsSlide.tsx` |
| `security` | 8 — title, one test stage per click, commitment (VAPT spelled out) | `src/slides/SecuritySlide.tsx` |
| `operations` | 7 — title, one activity per click, takeaways (99.5% uptime target) | `src/slides/OperationsSlide.tsx` |
| `regmsme` | 7 — MSME sign-up with a registered / not registered fork | `src/slides/RegistrationSlides.tsx` |
| `regothers` | 3 — partners, first time and returning | `src/slides/RegistrationSlides.tsx` |
| `regofficers` | 3 — officer login and user tasks | `src/slides/RegistrationSlides.tsx` |
| `regsecurity` | 4 — sign-in safeguards, what users get, privacy | `src/slides/RegistrationSlides.tsx` |
| `schemepublish` | 4 — schemes split, publishing | `src/slides/SchemeSplitSlides.tsx` |
| `schemesearch` | 4 — schemes split, search and filters | `src/slides/SchemeSplitSlides.tsx` |
| `schemematch` | 5 — schemes split, match to application | `src/slides/SchemeSplitSlides.tsx` |
| `schemelist` | 6 — 16 schemes in four groups, MSME action and state-scheme note | `src/slides/SchemeSplitSlides.tsx` |
| `dirintro` | 5 — directories: overview | `src/slides/DirectorySplitSlides.tsx` |
| `dirpairs` | 5 — directories: buyers & suppliers | `src/slides/DirectorySplitSlides.tsx` |
| `dirjoin` | 7 — directories: getting listed as exporter | `src/slides/DirectorySplitSlides.tsx` |
| `dirsearch` | 4 — directories: search (illustrative screen) | `src/slides/DirectorySplitSlides.tsx` |
| `diradmin` | 5 — directories: admin & reports | `src/slides/DirectorySplitSlides.tsx` |
| `ceidea` | 5 — animated waste loop with four roles | `src/slides/CircularSplitSlides.tsx` |
| `celist` | 4 — listing screen, status ring and the recycler’s view | `src/slides/CircularSplitSlides.tsx` |
| `cerecycler` | 7 — circular economy: recycler journey | `src/slides/CircularSplitSlides.tsx` |
| `cemonitor` | 4 — Department dashboard (sample data) and outcomes | `src/slides/CircularSplitSlides.tsx` |
| `awsetup` | 3 — awards: setting up | `src/slides/AwardsSplitSlides.tsx` |
| `awapply` | 5 — awards: applying, with role labels | `src/slides/AwardsSplitSlides.tsx` |
| `awjudge` | 7 — awards: choosing winners, sample podium and certificate | `src/slides/AwardsSplitSlides.tsx` |
| `awreport` | 4 — awards: sample dashboard and outcomes | `src/slides/AwardsSplitSlides.tsx` |
| `bkwhy` | 4 — Brand Karnataka: animated Made in Karnataka badge, pillars and microsite | `src/slides/BrandSplitSlides.tsx` |
| `bkcycle` | 8 — Brand Karnataka: promotion cycle | `src/slides/BrandSplitSlides.tsx` |
| `bktools` | 5 — Brand Karnataka: tools and outcomes | `src/slides/BrandSplitSlides.tsx` |
| `rampall` | 7 — all 17 RFP interventions in five groups, with roles | `src/slides/RampSplitSlides.tsx` |
| `rampoffer` | 6 — RAMP: four interventions and roles | `src/slides/RampSplitSlides.tsx` |
| `rampbuild` | 7 — RAMP: programme structure | `src/slides/RampSplitSlides.tsx` |
| `ramptargets` | 4 — RAMP: targets (illustrative figures) | `src/slides/RampSplitSlides.tsx` |
| `rampsteps` | 9 — RAMP: setup steps and outcomes | `src/slides/RampSplitSlides.tsx` |
| `propsubmit` | 5 — proposals: submitting (sample proposal form) | `src/slides/ProposalSplitSlides.tsx` |
| `propverify` | 5 — proposals: DIC verification (rework path marked as a suggestion) | `src/slides/ProposalSplitSlides.tsx` |
| `proporder` | 6 — proposals: work order to implementation (sample status bar) | `src/slides/ProposalSplitSlides.tsx` |
| `evplan` | 5 — events: planning the calendar (state/district/taluk, officials' training row) | `src/slides/EventsSplitSlides.tsx` |
| `evpublish` | 5 — events: publishing (proposal → work order → event strip) | `src/slides/EventsSplitSlides.tsx` |
| `evjoin` | 5 — events: registering (illustrative screen with filters, mode, seats) | `src/slides/EventsSplitSlides.tsx` |
| `exattend` | 6 — event execution: attendance (sample attendance screen) | `src/slides/ExecutionSplitSlides.tsx` |
| `exafter` | 4 — event execution: certificates and feedback (filled sample certificate) | `src/slides/ExecutionSplitSlides.tsx` |
| `exrecords` | 5 — event execution: records and reports (sample event report) | `src/slides/ExecutionSplitSlides.tsx` |
| `fundrelease` | 6 — RAMP funds: request to district (follows one sample budget) | `src/slides/TrackerSplitSlides.tsx` |
| `fundspend` | 6 — RAMP funds: spending and approval (same sample, with notifications) | `src/slides/TrackerSplitSlides.tsx` |
| `fundview` | 4 — RAMP funds: at a glance (illustrative figures) (table by intervention and sample certificate) | `src/slides/TrackerSplitSlides.tsx` |
| `formbuild` | 4 — dynamic forms: building (illustrative, named fields and rules) | `src/slides/FormsSplitSlides.tsx` |
| `formadapt` | 4 — dynamic forms: conditional example (prefill and repeat) | `src/slides/FormsSplitSlides.tsx` |
| `formcollect` | 5 — dynamic forms: publish and analyse (sample results screen) | `src/slides/FormsSplitSlides.tsx` |
| `fbgive` | 4 — feedback: giving (sample feedback form) | `src/slides/GrievanceSplitSlides.tsx` |
| `fbraise` | 5 — grievance: through iPGRS (sample handover screens) | `src/slides/GrievanceSplitSlides.tsx` |
| `fblearn` | 3 — feedback: what the Department learns (sample report) | `src/slides/GrievanceSplitSlides.tsx` |
| `dprwhen` | 3 — AI DPR: releases (sample library and input screens) | `src/slides/DprSplitSlides.tsx` |
| `dprflow` | 7 — AI DPR: from details to report (sample report) | `src/slides/DprSplitSlides.tsx` |
| `dprfit` | 4 — AI DPR: standards and outcomes (lenders and schemes) | `src/slides/DprSplitSlides.tsx` |
| `bengets` | 3 — benefits grid | `src/slides/BenefitSplitSlides.tsx` |
| `journey` | 8 — end-to-end MSME journey | `src/slides/BenefitSplitSlides.tsx` |
| `cmswrite` | 6 — content writing and Kannada translation flow, migration and training | `src/slides/CmsSplitSlides.tsx` |
| `cmsflow` | 7 — content management split, publishing | `src/slides/CmsSplitSlides.tsx` |
| `cmscontent` | 3 — content management split, types and microsites | `src/slides/CmsSplitSlides.tsx` |
| `cmstools` | 4 — nine editor tools in three groups | `src/slides/CmsSplitSlides.tsx` |
| `profcreate` | 6 — four-step flow, then Udyam-filled and MSME-added fields | `src/slides/ProfileSplitSlides.tsx` |
| `profverify` | 4 — business profile split, checks and activation | `src/slides/ProfileSplitSlides.tsx` |
| `profmanage` | 5 — keep complete, get discovered, build trust, then outcomes | `src/slides/ProfileSplitSlides.tsx` |
| `hubfirst` | 4 — service hub, publisher and MSME action per card: state policies, regulations, documents | `src/slides/HubSplitSlides.tsx` |
| `hubsecond` | 4 — service hub, publisher and MSME action per card: district centres, organisations, Single Window and investment | `src/slides/HubSplitSlides.tsx` |
| `hubgrow` | 5 — service hub, publisher and MSME action per card: industry, startups, quality, learning | `src/slides/HubSplitSlides.tsx` |
| `hubuse` | 6 — service hub, four steps with an illustrative example | `src/slides/HubSplitSlides.tsx` |
| `finfind` | 4 — bank adds products, MSME picks finance and sees lenders | `src/slides/FinanceSplitSlides.tsx` |
| `fincredit` | 4 — MSME checks its credit report on a bureau website | `src/slides/FinanceSplitSlides.tsx` |
| `finapply` | 6 — finance split, loan application | `src/slides/FinanceSplitSlides.tsx` |
| `finafter` | 6 — finance split, after submission and updates to the MSME | `src/slides/FinanceSplitSlides.tsx` |
| `bdspjoin` | 7 — BDSP split, empanelment | `src/slides/BdspSplitSlides.tsx` |
| `bdspuse` | 7 — BDSP split, services and five steps including the provider’s | `src/slides/BdspSplitSlides.tsx` |
| `bdsprank` | 4 — BDSP split, ranking and outcomes | `src/slides/BdspSplitSlides.tsx` |
| `conwho` | 4 — SME Connect split, who needs and offers | `src/slides/ConnectSplitSlides.tsx` |
| `conflow` | 8 — SME Connect split, six steps and what a need contains | `src/slides/ConnectSplitSlides.tsx` |
| `conresults` | 4 — SME Connect split, examples, 19 sectors and outcomes | `src/slides/ConnectSplitSlides.tsx` |
| `conrules` | 4 — SME Connect split, what users, portal and Department do | `src/slides/ConnectSplitSlides.tsx` |
| `products` | 6 — identify, onboard, apply and approve, criteria, note | `src/slides/ProductsSlide.tsx` |
| `productshow` | 4 — sample storefront with QR codes and who does what | `src/slides/ProductsSlide.tsx` |
| `timeline` | 9 — title, one milestone per click, O&M band | `src/slides/TimelineSlide.tsx` |
| `thanks` | 1 | `src/slides/ThanksSlide.tsx` |
| `Pop`, `Loop` | Spring-in and repeating motion; still in capture mode | `src/components/showcase.tsx` |
| `StoryStrip` | Follows one illustrative business across a topic (Government Schemes, Access to Finance, SME Connect) | `src/components/story.tsx` |
