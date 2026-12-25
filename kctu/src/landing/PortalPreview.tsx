import { icons } from "./icons"
import kctu from "./assets/kctu.jpg"
import { walkthroughCopy, type WalkthroughRole } from "./walkthroughData"

function PreviewIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
      dangerouslySetInnerHTML={{ __html: icons[name] ?? "" }}
    />
  )
}

interface PortalPreviewProps {
  role: WalkthroughRole
  activeStep: number
  t: (s: string) => string
}

/**
 * Renders the right-side animated portal mockup for the active (role, step).
 * Progress animations are driven by CSS variables (--sp, --k1..--k5) written
 * directly onto the parent container by ScrollTrigger so scrolling runs at
 * 60fps with zero per-frame React re-renders.
 */
export function PortalPreview({ role, activeStep, t }: PortalPreviewProps) {
  const step = role.steps[activeStep]

  return (
    <div className="wt-browser" aria-hidden="true">
      {/* Window chrome */}
      <div className="wt-chrome">
        <div className="wt-dots">
          <i />
          <i />
          <i />
        </div>
        <div className="wt-url">
          <PreviewIcon name="badge-check" className="wt-url-icon" />
          <span>{step.url}</span>
        </div>
        <div className="wt-chrome-badge">
          {t(walkthroughCopy.stepLabel)} {step.num} / 03
        </div>
      </div>

      {/* Mini portal header inside preview */}
      <div className="wt-portal-bar">
        <div className="wt-portal-brand">
          <img src={kctu} alt="" />
          <div>
            <strong>{t(walkthroughCopy.portalName)}</strong>
            <span>{t(walkthroughCopy.deptLabel)}</span>
          </div>
        </div>
        <span className="wt-role-chip">
          <PreviewIcon name={role.icon} />
          {t(role.badge)}
        </span>
      </div>

      {/* Animated scene viewport */}
      <div className="wt-viewport">
        <div key={`${role.key}-${activeStep}`} className="wt-scene">
          {role.key === "owner" && activeStep === 0 && <OwnerStep1 t={t} />}
          {role.key === "owner" && activeStep === 1 && <OwnerStep2 t={t} />}
          {role.key === "owner" && activeStep === 2 && <OwnerStep3 t={t} />}

          {role.key === "partner" && activeStep === 0 && <PartnerStep1 t={t} />}
          {role.key === "partner" && activeStep === 1 && <PartnerStep2 t={t} />}
          {role.key === "partner" && activeStep === 2 && <PartnerStep3 t={t} />}

          {role.key === "officer" && activeStep === 0 && <OfficerStep1 t={t} />}
          {role.key === "officer" && activeStep === 1 && <OfficerStep2 t={t} />}
          {role.key === "officer" && activeStep === 2 && <OfficerStep3 t={t} />}
        </div>
      </div>

      {/* Subtle footer caption + live gold scrub bar */}
      <div className="wt-browser-foot">
        <span className="wt-preview-note">{t(walkthroughCopy.previewNote)}</span>
        <span className="wt-step-progress-track">
          <i className="wt-step-progress-fill" />
        </span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Business Owner (MSME) Scenes                                               */
/* -------------------------------------------------------------------------- */

function OwnerStep1({ t }: { t: (s: string) => string }) {
  return (
    <div className="wt-panel-stack">
      <div className="wt-scene-head">
        <div>
          <small className="wt-kicker">{t("Udyam Onboarding|ಉದ್ಯಮ್ ನೋಂದಣಿ")}</small>
          <h4>{t("Verify your business profile|ನಿಮ್ಮ ಉದ್ಯಮ ಪ್ರೊಫೈಲ್ ಪರಿಶೀಲಿಸಿ")}</h4>
        </div>
        <span className="wt-status-pill wt-k5-show">
          <PreviewIcon name="circle-check" />
          {t("Verified|ಪರಿಶೀಲಿಸಲಾಗಿದೆ")}
        </span>
      </div>

      <div className="wt-form-card">
        <div className="wt-field wt-b1">
          <label>{t("Udyam Registration Number|ಉದ್ಯಮ್ ನೋಂದಣಿ ಸಂಖ್ಯೆ")}</label>
          <div className="wt-input wt-input-active">
            <span className="wt-mono wt-type-1">UDYAM-KR-03-0048219</span>
            <span className="wt-inline-tag wt-k3-show">
              <PreviewIcon name="badge-check" />
              {t("Found|ಪತ್ತೆಯಾಗಿದೆ")}
            </span>
          </div>
        </div>

        <div className="wt-field-grid wt-b2">
          <div className="wt-field">
            <label>{t("Enterprise Name|ಉದ್ಯಮದ ಹೆಸರು")}</label>
            <div className="wt-input">
              <span>{t("Sri Lakshmi Precision Works|ಶ್ರೀ ಲಕ್ಷ್ಮೀ ಪ್ರಿಸಿಷನ್ ವರ್ಕ್ಸ್")}</span>
            </div>
          </div>
          <div className="wt-field">
            <label>{t("District · DIC|ಜಿಲ್ಲೆ · ಜಿಲ್ಲಾ ಕೇಂದ್ರ")}</label>
            <div className="wt-input">
              <span>{t("Bengaluru Urban|ಬೆಂಗಳೂರು ನಗರ")}</span>
            </div>
          </div>
        </div>

        <div className="wt-field-grid wt-b3">
          <div className="wt-field">
            <label>{t("Category|ವರ್ಗ")}</label>
            <div className="wt-input">
              <span>{t("Manufacturing · Micro|ಉತ್ಪಾದನೆ · ಸೂಕ್ಷ್ಮ")}</span>
            </div>
          </div>
          <div className="wt-field">
            <label>{t("Mobile OTP|ಮೊಬೈಲ್ ಒಟಿಪಿ")}</label>
            <div className="wt-otp-row">
              {["4", "8", "2", "9", "1", "6"].map((digit, idx) => (
                <span key={idx} className={`wt-otp-box wt-otp-${idx + 1}`}>
                  {digit}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="wt-verify-banner wt-b4">
        <span className="wt-verify-icon">
          <PreviewIcon name="circle-check" />
        </span>
        <div>
          <strong>{t("Udyam & OTP verified|ಉದ್ಯಮ್ ಮತ್ತು ಒಟಿಪಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ")}</strong>
          <span>
            {t(
              "Connected to Bengaluru Urban DIC · Ready to explore schemes.|ಬೆಂಗಳೂರು ನಗರ ಜಿಲ್ಲಾ ಕೇಂದ್ರಕ್ಕೆ ಸಂಪರ್ಕಿತ · ಯೋಜನೆ ನೋಡಲು ಸಿದ್ಧ.",
            )}
          </span>
        </div>
      </div>
    </div>
  )
}

function OwnerStep2({ t }: { t: (s: string) => string }) {
  const filters = [
    { label: "All|ಎಲ್ಲಾ", active: false },
    { label: "Credit|ಸಾಲ", active: true },
    { label: "Quality|ಗುಣಮಟ್ಟ", active: true },
    { label: "Markets|ಮಾರುಕಟ್ಟೆ", active: false },
  ]
  const cards = [
    {
      code: "PMEGP",
      cat: "Start a business|ಉದ್ಯಮ ಆರಂಭ",
      desc: "Microenterprise setup support|ಸೂಕ್ಷ್ಮ ಉದ್ಯಮ ಆರಂಭಕ್ಕೆ ನೆರವು",
      match: false,
      band: "wt-b2",
    },
    {
      code: "CGTMSE",
      cat: "Credit|ಸಾಲ",
      desc: "Credit guarantee for eligible loans|ಅರ್ಹ ಸಾಲಗಳಿಗೆ ಸಾಲ ಖಾತರಿ",
      match: false,
      band: "wt-b3",
    },
    {
      code: "MSME Sustainable (ZED)",
      cat: "Quality|ಗುಣಮಟ್ಟ",
      desc: "Zero Defect Zero Effect certification|ಗುಣಮಟ್ಟ ಮತ್ತು ಪರಿಸರ ಪ್ರಮಾಣೀಕರಣ",
      match: true,
      band: "wt-b4",
    },
  ]

  return (
    <div className="wt-panel-stack">
      <div className="wt-scene-head">
        <div>
          <small className="wt-kicker">{t("Schemes & Market Links|ಯೋಜನೆಗಳು ಮತ್ತು ಮಾರುಕಟ್ಟೆ")}</small>
          <h4>{t("Filtered for your MSME profile|ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಸೂಕ್ತ ಆಯ್ಕೆಗಳು")}</h4>
        </div>
        <span className="wt-count-pill">{t("3 matches|3 ಹೊಂದಾಣಿಕೆ")}</span>
      </div>

      <div className="wt-filter-row wt-b1">
        {filters.map((f) => (
          <span key={f.label} className={`wt-chip ${f.active ? "wt-chip-active" : ""}`}>
            {f.active && <PreviewIcon name="badge-check" />}
            {t(f.label)}
          </span>
        ))}
      </div>

      <div className="wt-card-list">
        {cards.map((c) => (
          <div key={c.code} className={`wt-scheme-card ${c.band} ${c.match ? "wt-scheme-highlight" : ""}`}>
            <div className="wt-scheme-meta">
              <div>
                <div className="wt-scheme-title-row">
                  <strong>{c.code}</strong>
                  {c.match && (
                    <span className="wt-match-badge">
                      {t("Recommended|ಶಿಫಾರಸು")}
                    </span>
                  )}
                </div>
                <p>{t(c.desc)}</p>
              </div>
              <span className="wt-cat-tag">{t(c.cat)}</span>
            </div>
            {c.match && (
              <div className="wt-scheme-actions wt-k5-show">
                <span>{t("MSME Competitive (LEAN) also eligible|LEAN ಸಹ ಲಭ್ಯವಿದೆ")}</span>
                <b>
                  {t("Open guide|ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ")}
                  <PreviewIcon name="chevron-right" />
                </b>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="wt-mini-connect wt-b5">
        <PreviewIcon name="handshake" />
        <div>
          <strong>{t("SME Connect · Buyer enquiry|ಎಸ್‌ಎಂಇ ಸಂಪರ್ಕ · ಖರೀದಿದಾರರ ವಿಚಾರಣೆ")}</strong>
          <span>{t("500 machined parts · Bengaluru cluster|500 ಯಂತ್ರ ಭಾಗಗಳು · ಬೆಂಗಳೂರು")}</span>
        </div>
      </div>
    </div>
  )
}

function OwnerStep3({ t }: { t: (s: string) => string }) {
  const stages = [
    { label: "Submitted|ಸಲ್ಲಿಕೆ", sub: "10 Mar · DPR Draft|10 ಮಾರ್ಚ್ · ವರದಿ", cls: "wt-stage-1" },
    { label: "DIC Review|ಜಿಲ್ಲಾ ಪರಿಶೀಲನೆ", sub: "12 Mar · Verified|12 ಮಾರ್ಚ್ · ಪರಿಶೀಲಿತ", cls: "wt-stage-2" },
    { label: "Approved|ಅನುಮೋದಿತ", sub: "Ready for next step|ಮುಂದಿನ ಹಂತಕ್ಕೆ ಸಿದ್ಧ", cls: "wt-stage-3" },
  ]
  const alerts = [
    {
      channel: "SMS",
      text: "Udyam profile & OTP verified|ಉದ್ಯಮ್ ಮತ್ತು ಒಟಿಪಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
      time: "2m",
      cls: "wt-b2",
    },
    {
      channel: "Email",
      text: "DIC reviewed your project report guide|ನಿಮ್ಮ ಯೋಜನಾ ವರದಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
      time: "1h",
      cls: "wt-b3",
    },
    {
      channel: "WhatsApp",
      text: "ZED awareness workshop · 15 Mar, Bengaluru|ಝೆಡ್ ಕಾರ್ಯಾಗಾರ · 15 ಮಾರ್ಚ್, ಬೆಂಗಳೂರು",
      time: "Now",
      cls: "wt-b4",
    },
  ]

  return (
    <div className="wt-panel-stack">
      <div className="wt-scene-head">
        <div>
          <small className="wt-kicker">{t("Application & Alert Hub|ಅರ್ಜಿ ಮತ್ತು ಸೂಚನೆಗಳು")}</small>
          <h4>{t("Live progress & updates|ಪ್ರಗತಿ ಮತ್ತು ನವೀಕರಣಗಳು")}</h4>
        </div>
        <span className="wt-status-pill wt-k5-show">
          <PreviewIcon name="circle-check" />
          {t("On track|ಸರಿಯಾದ ಹಾದಿ")}
        </span>
      </div>

      <div className="wt-timeline-card wt-b1">
        <div className="wt-timeline-head">
          <strong>{t("ZED Readiness & DPR Request|ಝೆಡ್ ಮತ್ತು ಡಿಪಿಆರ್ ವಿನಂತಿ")}</strong>
          <span className="wt-mono">KCTU-2026-0418</span>
        </div>
        <div className="wt-timeline-track">
          <div className="wt-timeline-line">
            <i className="wt-timeline-fill" />
          </div>
          <div className="wt-timeline-nodes">
            {stages.map((s) => (
              <div key={s.label} className={`wt-tnode ${s.cls}`}>
                <span className="wt-tdot">
                  <PreviewIcon name="badge-check" />
                </span>
                <b>{t(s.label)}</b>
                <small>{t(s.sub)}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="wt-alert-list">
        {alerts.map((a) => (
          <div key={a.channel} className={`wt-alert-item ${a.cls}`}>
            <span className={`wt-channel wt-ch-${a.channel.toLowerCase()}`}>{a.channel}</span>
            <p>{t(a.text)}</p>
            <time>{a.time}</time>
          </div>
        ))}
      </div>

      <div className="wt-kpi-strip wt-b5">
        <div>
          <strong>02</strong>
          <span>{t("Active guides|ಸಕ್ರಿಯ ವಿನಂತಿ")}</span>
        </div>
        <div>
          <strong>01</strong>
          <span>{t("Workshop enrolled|ಕಾರ್ಯಾಗಾರ")}</span>
        </div>
        <div>
          <strong>03</strong>
          <span>{t("Buyer enquiries|ವಿಚಾರಣೆಗಳು")}</span>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Partner Scenes                                                             */
/* -------------------------------------------------------------------------- */

function PartnerStep1({ t }: { t: (s: string) => string }) {
  const types = [
    { label: "Anchor Buyer|ಖರೀದಿದಾರ", active: true },
    { label: "Bank / FI|ಬ್ಯಾಂಕ್", active: false },
    { label: "BDSP|ಸೇವಾ ಪೂರೈಕೆದಾರ", active: false },
    { label: "Recycler|ಮರುಬಳಕೆದಾರ", active: false },
    { label: "IA|ಸಂಸ್ಥೆ", active: false },
  ]

  return (
    <div className="wt-panel-stack">
      <div className="wt-scene-head">
        <div>
          <small className="wt-kicker">{t("Partner Onboarding|ಪಾಲುದಾರ ನೋಂದಣಿ")}</small>
          <h4>{t("Select your organisation role|ಸಂಸ್ಥೆಯ ಪಾತ್ರ ಆಯ್ಕೆಮಾಡಿ")}</h4>
        </div>
        <span className="wt-status-pill wt-k5-show">
          <PreviewIcon name="badge-check" />
          {t("Verified|ಪರಿಶೀಲಿತ")}
        </span>
      </div>

      <div className="wt-filter-row wt-b1">
        {types.map((item) => (
          <span key={item.label} className={`wt-chip ${item.active ? "wt-chip-active" : ""}`}>
            {item.active && <PreviewIcon name="handshake" />}
            {t(item.label)}
          </span>
        ))}
      </div>

      <div className="wt-form-card">
        <div className="wt-field wt-b2">
          <label>{t("Organisation Name|ಸಂಸ್ಥೆಯ ಹೆಸರು")}</label>
          <div className="wt-input wt-input-active">
            <span>{t("Deccan Auto Components Pvt. Ltd.|ಡೆಕ್ಕನ್ ಆಟೋ ಕಾಂಪೊನೆಂಟ್ಸ್")}</span>
          </div>
        </div>
        <div className="wt-field-grid wt-b3">
          <div className="wt-field">
            <label>{t("Industrial Cluster|ಕೈಗಾರಿಕಾ ಪ್ರದೇಶ")}</label>
            <div className="wt-input">
              <span>{t("Peenya, Bengaluru|ಪೀಣ್ಯ, ಬೆಂಗಳೂರು")}</span>
            </div>
          </div>
          <div className="wt-field">
            <label>{t("Contact Verification|ಸಂಪರ್ಕ ಪರಿಶೀಲನೆ")}</label>
            <div className="wt-input">
              <span className="wt-mono">procurement@… · OTP</span>
              <span className="wt-inline-tag wt-k4-show">
                <PreviewIcon name="circle-check" />
                OK
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="wt-verify-banner wt-b4">
        <span className="wt-verify-icon">
          <PreviewIcon name="users-round" />
        </span>
        <div>
          <strong>{t("Partner workspace ready|ಪಾಲುದಾರ ವೇದಿಕೆ ಸಿದ್ಧ")}</strong>
          <span>
            {t(
              "Access SME Connect RFQs and verified MSME supplier directories.|ಎಸ್‌ಎಂಇ ಸಂಪರ್ಕ ಮತ್ತು ಪರಿಶೀಲಿತ ಪೂರೈಕೆದಾರರ ಪಟ್ಟಿ ಲಭ್ಯ.",
            )}
          </span>
        </div>
      </div>
    </div>
  )
}

function PartnerStep2({ t }: { t: (s: string) => string }) {
  return (
    <div className="wt-panel-stack">
      <div className="wt-scene-head">
        <div>
          <small className="wt-kicker">{t("SME Connect Composer|ಅವಕಾಶ ಪ್ರಕಟಣೆ")}</small>
          <h4>{t("Publish a buying requirement|ಖರೀದಿ ಬೇಡಿಕೆ ಪ್ರಕಟಿಸಿ")}</h4>
        </div>
        <span className="wt-status-pill wt-k5-show">
          <PreviewIcon name="circle-check" />
          {t("Published|ಪ್ರಕಟಿತ")}
        </span>
      </div>

      <div className="wt-tab-strip wt-b1">
        <span className="wt-tab-active">{t("Buying RFQ|ಖರೀದಿ ವಿನಂತಿ")}</span>
        <span>{t("BDSP Service|ಸಲಹಾ ಸೇವೆ")}</span>
        <span>{t("RAMP Event|ರ‍್ಯಾಂಪ್ ಕಾರ್ಯಕ್ರಮ")}</span>
      </div>

      <div className="wt-form-card">
        <div className="wt-field wt-b2">
          <label>{t("Requirement Title|ಬೇಡಿಕೆ ಶೀರ್ಷಿಕೆ")}</label>
          <div className="wt-input wt-input-active">
            <span>{t("CNC Machined Aluminium Brackets|ಸಿಎನ್‌ಸಿ ಯಂತ್ರದ ಅಲ್ಯೂಮಿನಿಯಂ ಬ್ರಾಕೆಟ್ಸ್")}</span>
          </div>
        </div>

        <div className="wt-field-grid wt-b3">
          <div className="wt-field">
            <label>{t("Quantity|ಪ್ರಮಾಣ")}</label>
            <div className="wt-input">
              <span className="wt-mono">{t("500 units|500 ಘಟಕಗಳು")}</span>
            </div>
          </div>
          <div className="wt-field">
            <label>{t("Delivery Location|ವಿತರಣಾ ಸ್ಥಳ")}</label>
            <div className="wt-input">
              <span>{t("Bengaluru · 30 Mar|ಬೆಂಗಳೂರು · 30 ಮಾರ್ಚ್")}</span>
            </div>
          </div>
        </div>

        <div className="wt-field wt-b4">
          <label>{t("Preferred Certifications|ಅಪೇಕ್ಷಿತ ಪ್ರಮಾಣೀಕರಣ")}</label>
          <div className="wt-filter-row">
            <span className="wt-chip wt-chip-active">Udyam Verified</span>
            <span className="wt-chip wt-chip-active">ZED / ISO</span>
            <span className="wt-chip">{t("Karnataka MSME|ಕರ್ನಾಟಕ ಉದ್ಯಮ")}</span>
          </div>
        </div>
      </div>

      <div className="wt-publish-bar wt-b5">
        <span>{t("Shared with matching verified MSMEs|ಸಂಬಂಧಿತ ಪರಿಶೀಲಿತ ಉದ್ಯಮಿಗಳಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ")}</span>
        <strong>
          {t("Live on SME Connect|ಸಕ್ರಿಯವಾಗಿದೆ")}
          <PreviewIcon name="badge-check" />
        </strong>
      </div>
    </div>
  )
}

function PartnerStep3({ t }: { t: (s: string) => string }) {
  const quotes = [
    {
      name: "Precision Tools Mysuru|ಪ್ರಿಸಿಷನ್ ಟೂಲ್ಸ್ ಮೈಸೂರು",
      meta: "ZED Bronze · 12 days lead|ಝೆಡ್ · 12 ದಿನಗಳು",
      status: "Shortlisted|ಆಯ್ಕೆಯಾಗಿದೆ",
      active: true,
      cls: "wt-b2",
    },
    {
      name: "Kaveri Engineering Hub|ಕಾವೇರಿ ಎಂಜಿನಿಯರಿಂಗ್ ಹಬ್",
      meta: "Bengaluru · 14 days lead|ಬೆಂಗಳೂರು · 14 ದಿನಗಳು",
      status: "Quote received|ದರಪಟ್ಟಿ ಬಂದಿದೆ",
      active: false,
      cls: "wt-b3",
    },
    {
      name: "Nandi Metal Works|ನಂದಿ ಮೆಟಲ್ ವರ್ಕ್ಸ್",
      meta: "Hubballi · 15 days lead|ಹುಬ್ಬಳ್ಳಿ · 15 ದಿನಗಳು",
      status: "Reviewed|ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
      active: false,
      cls: "wt-b4",
    },
  ]

  return (
    <div className="wt-panel-stack">
      <div className="wt-scene-head">
        <div>
          <small className="wt-kicker">{t("Supplier Responses|ಪೂರೈಕೆದಾರರ ಪ್ರತಿಕ್ರಿಯೆಗಳು")}</small>
          <h4>{t("Compare verified MSME quotes|ಪರಿಶೀಲಿತ ದರಪಟ್ಟಿಗಳನ್ನು ಹೋಲಿಸಿ")}</h4>
        </div>
        <span className="wt-count-pill">{t("3 quotes|3 ದರಪಟ್ಟಿ")}</span>
      </div>

      <div className="wt-card-list">
        {quotes.map((q) => (
          <div key={q.name} className={`wt-scheme-card ${q.cls} ${q.active ? "wt-scheme-highlight" : ""}`}>
            <div className="wt-scheme-meta">
              <div>
                <div className="wt-scheme-title-row">
                  <strong>{t(q.name)}</strong>
                  {q.active && <span className="wt-match-badge">{t("Top match|ಉತ್ತಮ ಆಯ್ಕೆ")}</span>}
                </div>
                <p>{t(q.meta)}</p>
              </div>
              <span className={`wt-cat-tag ${q.active ? "wt-cat-ok" : ""}`}>{t(q.status)}</span>
            </div>
            {q.active && (
              <div className="wt-scheme-actions wt-k5-show">
                <span>{t("Discussion thread opened with supplier|ಪೂರೈಕೆದಾರರೊಂದಿಗೆ ಸಂವಾದ ಆರಂಭ")}</span>
                <b>
                  {t("Message|ಸಂದೇಶ")}
                  <PreviewIcon name="messages-square" />
                </b>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="wt-alert-item wt-b5">
        <span className="wt-channel wt-ch-email">Update</span>
        <p>{t("Response history saved for RFQ #SC-2041|ಆರ್‌ಎಫ್‌ಕ್ಯೂ #SC-2041 ಇತಿಹಾಸ ಉಳಿಸಲಾಗಿದೆ")}</p>
        <time>{t("Now|ಈಗ")}</time>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Government Officer Scenes                                                  */
/* -------------------------------------------------------------------------- */

function OfficerStep1({ t }: { t: (s: string) => string }) {
  const perms = [
    { label: "DIC Verification|ಜಿಲ್ಲಾ ಪರಿಶೀಲನೆ", meta: "Bengaluru Urban|ಬೆಂಗಳೂರು ನಗರ", cls: "wt-b2" },
    { label: "RAMP Oversight|ರ‍್ಯಾಂಪ್ ಮೇಲ್ವಿಚಾರಣೆ", meta: "Workshops & budgets|ಕಾರ್ಯಾಗಾರ ಮತ್ತು ವೆಚ್ಚ", cls: "wt-b3" },
    { label: "Notices & Circulars|ಸೂಚನೆಗಳು", meta: "Department updates|ಇಲಾಖಾ ಪ್ರಕಟಣೆಗಳು", cls: "wt-b4" },
  ]

  return (
    <div className="wt-panel-stack">
      <div className="wt-scene-head">
        <div>
          <small className="wt-kicker">{t("Department Single Sign-On|ಇಲಾಖೆಯ ಏಕ ಪ್ರವೇಶ")}</small>
          <h4>{t("Role-based officer access|ಪಾತ್ರ ಆಧಾರಿತ ಅಧಿಕಾರಿ ಪ್ರವೇಶ")}</h4>
        </div>
        <span className="wt-status-pill wt-k5-show">
          <PreviewIcon name="badge-check" />
          {t("SSO Active|ಸಕ್ರಿಯ")}
        </span>
      </div>

      <div className="wt-sso-card wt-b1">
        <span className="wt-sso-avatar">
          <PreviewIcon name="landmark" />
        </span>
        <div>
          <strong>{t("District Industries Centre Officer|ಜಿಲ್ಲಾ ಕೈಗಾರಿಕಾ ಕೇಂದ್ರದ ಅಧಿಕಾರಿ")}</strong>
          <span>{t("Department of Industries & Commerce · Karnataka|ಕೈಗಾರಿಕೆ ಮತ್ತು ವಾಣಿಜ್ಯ ಇಲಾಖೆ · ಕರ್ನಾಟಕ")}</span>
        </div>
      </div>

      <div className="wt-perm-list">
        {perms.map((p) => (
          <div key={p.label} className={`wt-perm-row ${p.cls}`}>
            <span className="wt-perm-check">
              <PreviewIcon name="circle-check" />
            </span>
            <div>
              <strong>{t(p.label)}</strong>
              <small>{t(p.meta)}</small>
            </div>
            <span className="wt-cat-tag">{t("Enabled|ಲಭ್ಯ")}</span>
          </div>
        ))}
      </div>

      <div className="wt-verify-banner wt-b5">
        <span className="wt-verify-icon">
          <PreviewIcon name="badge-check" />
        </span>
        <div>
          <strong>{t("Connected to 31-district hierarchy|31 ಜಿಲ್ಲೆಗಳ ವ್ಯವಸ್ಥೆಗೆ ಸಂಪರ್ಕಿತ")}</strong>
          <span>{t("Audit-ready session scoped to your assigned role.|ನಿಮ್ಮ ಪಾತ್ರಕ್ಕೆ ನಿಗದಿತ ದಾಖಲೆಗಳು ಮಾತ್ರ ಲಭ್ಯ.")}</span>
        </div>
      </div>
    </div>
  )
}

function OfficerStep2({ t }: { t: (s: string) => string }) {
  const checks = [
    { text: "Implementing agency credentials verified|ಸಂಸ್ಥೆಯ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಲಾಗಿದೆ", cls: "wt-b2" },
    { text: "Budget estimate matches RAMP norms|ಅಂದಾಜು ವೆಚ್ಚ ರ‍್ಯಾಂಪ್ ನಿಯಮಕ್ಕೆ ಸರಿ", cls: "wt-b3" },
    { text: "District venue & training calendar confirmed|ಸ್ಥಳ ಮತ್ತು ವೇಳಾಪಟ್ಟಿ ದೃಢೀಕರಣ", cls: "wt-b4" },
  ]

  return (
    <div className="wt-panel-stack">
      <div className="wt-scene-head">
        <div>
          <small className="wt-kicker">{t("Proposal Review Queue|ಪ್ರಸ್ತಾವನೆ ಪರಿಶೀಲನೆ")}</small>
          <h4>{t("Approve & publish programmes|ಕಾರ್ಯಕ್ರಮ ಅನುಮೋದಿಸಿ ಮತ್ತು ಪ್ರಕಟಿಸಿ")}</h4>
        </div>
        <span className="wt-status-pill wt-k5-show">
          <PreviewIcon name="circle-check" />
          {t("Approved|ಅನುಮೋದಿತ")}
        </span>
      </div>

      <div className="wt-proposal-card wt-b1">
        <div className="wt-scheme-meta">
          <div>
            <strong>{t("ZED Awareness Workshop · Bengaluru|ಝೆಡ್ ಅರಿವು ಕಾರ್ಯಾಗಾರ · ಬೆಂಗಳೂರು")}</strong>
            <p>{t("Scheduled: 15 Mar · Target: 60 MSME units|ದಿನಾಂಕ: 15 ಮಾರ್ಚ್ · ಗುರಿ: 60 ಘಟಕಗಳು")}</p>
          </div>
          <span className="wt-cat-tag wt-cat-amber">{t("RAMP|ರ‍್ಯಾಂಪ್")}</span>
        </div>
      </div>

      <div className="wt-check-list">
        {checks.map((c) => (
          <div key={c.text} className={`wt-check-item ${c.cls}`}>
            <span className="wt-perm-check">
              <PreviewIcon name="circle-check" />
            </span>
            <span>{t(c.text)}</span>
          </div>
        ))}
      </div>

      <div className="wt-queue-mini wt-b4">
        <div>
          <span>{t("LEAN Training · Mysuru|ಲೀನ್ ತರಬೇತಿ · ಮೈಸೂರು")}</span>
          <b>{t("22 Mar|22 ಮಾರ್ಚ್")}</b>
        </div>
        <div>
          <span>{t("Technology Seminar · Hubballi|ತಂತ್ರಜ್ಞಾನ ಸಂಕಿರಣ · ಹುಬ್ಬಳ್ಳಿ")}</span>
          <b>{t("28 Mar|28 ಮಾರ್ಚ್")}</b>
        </div>
      </div>

      <div className="wt-publish-bar wt-b5">
        <span>{t("Approval recorded in audit trail|ಅನುಮೋದನೆ ದಾಖಲಿಸಲಾಗಿದೆ")}</span>
        <strong>
          {t("Notice issued|ಸೂಚನೆ ಪ್ರಕಟಿತ")}
          <PreviewIcon name="badge-check" />
        </strong>
      </div>
    </div>
  )
}

function OfficerStep3({ t }: { t: (s: string) => string }) {
  const districts = [
    { name: "Bengaluru Urban|ಬೆಂಗಳೂರು ನಗರ", pct: 0.92, label: "92%", cls: "wt-bar-1" },
    { name: "Mysuru|ಮೈಸೂರು", pct: 0.78, label: "78%", cls: "wt-bar-2" },
    { name: "Dharwad / Hubballi|ಧಾರವಾಡ / ಹುಬ್ಬಳ್ಳಿ", pct: 0.68, label: "68%", cls: "wt-bar-3" },
  ]

  return (
    <div className="wt-panel-stack">
      <div className="wt-scene-head">
        <div>
          <small className="wt-kicker">{t("RAMP Monitoring Dashboard|ರ‍್ಯಾಂಪ್ ಮೇಲ್ವಿಚಾರಣೆ")}</small>
          <h4>{t("District targets & outcomes|ಜಿಲ್ಲಾ ಗುರಿ ಮತ್ತು ಫಲಿತಾಂಶಗಳು")}</h4>
        </div>
        <span className="wt-count-pill">{t("31 Districts|31 ಜಿಲ್ಲೆಗಳು")}</span>
      </div>

      <div className="wt-kpi-strip wt-b1">
        <div>
          <strong>31</strong>
          <span>{t("DICs covered|ಜಿಲ್ಲಾ ಕೇಂದ್ರ")}</span>
        </div>
        <div>
          <strong>18</strong>
          <span>{t("Workshops held|ಕಾರ್ಯಾಗಾರಗಳು")}</span>
        </div>
        <div>
          <strong>92%</strong>
          <span>{t("Attendance|ಹಾಜರಾತಿ")}</span>
        </div>
      </div>

      <div className="wt-chart-card">
        <div className="wt-chart-head">
          <strong>{t("Target completion by district|ಜಿಲ್ಲಾವಾರು ಗುರಿ ಸಾಧನೆ")}</strong>
          <span>{t("Sample view|ಮಾದರಿ ನೋಟ")}</span>
        </div>
        {districts.map((d) => (
          <div key={d.name} className="wt-bar-row">
            <div className="wt-bar-label">
              <span>{t(d.name)}</span>
              <strong className="wt-mono">{d.label}</strong>
            </div>
            <div className="wt-bar-track">
              <i
                className={`wt-bar-fill ${d.cls}`}
                style={{ ["--target" as string]: d.pct }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="wt-alert-item wt-b5">
        <span className="wt-channel wt-ch-pdf">CSV / PDF</span>
        <p>{t("RAMP district summary ready to download|ರ‍್ಯಾಂಪ್ ಜಿಲ್ಲಾ ವರದಿ ಡೌನ್‌ಲೋಡ್‌ಗೆ ಸಿದ್ಧ")}</p>
        <time>{t("Ready|ಸಿದ್ಧ")}</time>
      </div>
    </div>
  )
}

