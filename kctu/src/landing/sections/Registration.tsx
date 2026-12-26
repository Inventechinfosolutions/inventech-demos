import { useRef, type CSSProperties } from "react"
import { useLanding } from "../engine/context"
import { ease, span, useSteps } from "../engine/progress"
import { Btn, Ext, Icon, Meter, PortalWindow, hl } from "../ui"

const steps: [string, string][] = [
  ["Enter your Udyam Registration Number|ಉದ್ಯಮ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ", "Identify your enterprise using your existing Udyam registration.|ಈಗಿರುವ ಉದ್ಯಮ್ ನೋಂದಣಿಯಿಂದ ನಿಮ್ಮ ಉದ್ಯಮವನ್ನು ಗುರುತಿಸಿ."],
  ["Verify your identity|ಗುರುತು ಪರಿಶೀಲಿಸಿ", "Complete OTP verification using your registered mobile number.|ನೋಂದಾಯಿತ ಮೊಬೈಲ್‌ಗೆ ಬರುವ ಒಟಿಪಿಯಿಂದ ಪರಿಶೀಲಿಸಿ."],
  ["Complete your enterprise profile|ಉದ್ಯಮ ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ", "Confirm your enterprise details and provide additional information.|ಉದ್ಯಮದ ವಿವರ ದೃಢಪಡಿಸಿ ಮತ್ತು ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ನೀಡಿ."],
  ["View personalised services|ನಿಮಗೆ ತಕ್ಕ ಅವಕಾಶ ಹುಡುಕಿ", "View applicable schemes, credit facilities, buyers and workshops.|ಸೂಕ್ತ ಯೋಜನೆ, ಹಣಕಾಸು ಸೇವೆ, ಖರೀದಿದಾರರು ಮತ್ತು ಕಾರ್ಯಾಗಾರ ನೋಡಿ."],
]
const fields: [string, string][] = [
  ["Name of enterprise|ಉದ್ಯಮದ ಹೆಸರು", "Sai Precision Engineering"],
  ["District|ಜಿಲ್ಲೆ", "Mysuru|ಮೈಸೂರು"],
  ["Enterprise type|ಉದ್ಯಮದ ಪ್ರಕಾರ", "Micro Enterprise|ಸೂಕ್ಷ್ಮ ಉದ್ಯಮ"],
  ["Sector|ಕ್ಷೇತ್ರ", "Manufacturing|ಉತ್ಪಾದನೆ"],
  ["Employees|ಉದ್ಯೋಗಿಗಳು", "15"],
]
const matches: [string, string, string][] = [
  ["Schemes to review|ಪರಿಶೀಲಿಸಬೇಕಾದ ಯೋಜನೆ", "4", "landmark"],
  ["Equipment finance|ಯಂತ್ರೋಪಕರಣ ಸಾಲ", "1", "wallet"],
  ["Buyer enquiries|ಖರೀದಿದಾರರ ವಿಚಾರಣೆ", "3", "handshake"],
  ["Workshops in your district|ಹತ್ತಿರದ ಕಾರ್ಯಾಗಾರ", "2", "graduation-cap"],
]
const SAMPLE = "UDYAM-KR-00-0000000"
const STOPS = [0.38, 0.55, 0.88, 1]

export function Registration() {
  const { t } = useLanding()
  const root = useRef<HTMLElement>(null)
  const { p, step, go, pinned } = useSteps(root, STOPS)
  const screen = p < 0.17 ? 0 : p < 0.4 ? 1 : p < 0.56 ? 2 : p < 0.9 ? 3 : 4
  const typed = SAMPLE.slice(0, Math.round(span(p, 0.19, 0.33) * SAMPLE.length))
  const digits = Math.round(span(p, 0.42, 0.52) * 6)
  const filled = span(p, 0.58, 0.75) * fields.length
  const verified = p > 0.8

  return (
    <section ref={root} id="register" className={`demo ${pinned ? "pinned" : ""}`} style={pinned ? { height: "330vh" } : undefined} tabIndex={-1}>
      <div className="demo-stage wrap">
        <div className="demo-copy">
          <p className="kicker">{t("Registration|ನೋಂದಣಿ")}</p>
          <h2>{hl(t("Enterprise registration *starts here.|ಉದ್ಯಮ ನೋಂದಣಿ *ಇಲ್ಲಿಂದ ಆರಂಭ."))}</h2>
          <ol className="steps">
            {steps.map(([title, text], i) => (
              <li key={title} className={i === step ? "on" : i < step ? "done" : ""}>
                <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <b>{t(title)}</b>
                  <small>{t(text)}</small>
                </button>
              </li>
            ))}
          </ol>
          <div className="actions">
            <Btn a="access0" className="btn">{t("Register with Udyam|ಉದ್ಯಮ್ ಮೂಲಕ ನೋಂದಣಿ")}</Btn>
            <Btn a="svc10" className="textlink">{t("View registration guide|ನೋಂದಣಿ ಮಾರ್ಗದರ್ಶಿ")}</Btn>
          </div>
          <p className="aside">
            {t("No Udyam Registration Number yet?|ಉದ್ಯಮ್ ಸಂಖ್ಯೆ ಇಲ್ಲವೇ?")}{" "}
            <Ext href="https://udyamregistration.gov.in/" className="">{t("Apply on the official Udyam Registration portal first.|ಮೊದಲು ಅಧಿಕೃತ ಉದ್ಯಮ್ ತಾಣದಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.")}</Ext>
          </p>
        </div>

        <PortalWindow path={["Welcome|ಸ್ವಾಗತ", "Register|ನೋಂದಣಿ", "Verify|ಪರಿಶೀಲನೆ", "Profile|ಪ್ರೊಫೈಲ್", "Dashboard|ಫಲಕ"][screen]}>
          <div className="screens" aria-live="off">
            <div className={`screen center ${screen === 0 ? "on" : ""}`} aria-hidden={screen !== 0}>
              <h3>{t("Welcome|ಸ್ವಾಗತ")}</h3>
              <p>{t("Log in or register your enterprise to begin.|ಆರಂಭಿಸಲು ಪ್ರವೇಶಿಸಿ ಅಥವಾ ನೋಂದಾಯಿಸಿ.")}</p>
              <span className={`mock-btn ${p > 0.09 ? "press" : ""}`}>{t("Register with Udyam|ಉದ್ಯಮ್ ಮೂಲಕ ನೋಂದಣಿ")}</span>
            </div>
            <div className={`screen center ${screen === 1 ? "on" : ""}`} aria-hidden={screen !== 1}>
              <h3>{t("Udyam Registration Number|ಉದ್ಯಮ್ ನೋಂದಣಿ ಸಂಖ್ಯೆ")}</h3>
              <div className="mock-input">
                {typed}
                <i />
              </div>
              <small>{t("Fictional number for this preview|ಈ ಮಾದರಿಗಾಗಿ ಕಾಲ್ಪನಿಕ ಸಂಖ್ಯೆ")}</small>
              <span className={`mock-btn ${p > 0.35 ? "press" : ""}`}>{t("Continue|ಮುಂದುವರಿಸಿ")}</span>
            </div>
            <div className={`screen center ${screen === 2 ? "on" : ""}`} aria-hidden={screen !== 2}>
              <Icon name="smartphone" />
              <h3>{t("Enter the six-digit OTP|ಆರು ಅಂಕಿಯ ಕೋಡ್ ನಮೂದಿಸಿ")}</h3>
              <div className="otp">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className={i < digits ? "on" : ""}>{i < digits ? "•" : ""}</span>
                ))}
              </div>
              <small>{t("Sample code. No message is sent.|ಮಾದರಿ ಕೋಡ್. ಯಾವುದೇ ಸಂದೇಶ ಕಳುಹಿಸುವುದಿಲ್ಲ.")}</small>
            </div>
            <div className={`screen ${screen === 3 ? "on" : ""}`} aria-hidden={screen !== 3}>
              <h3>{t("Your enterprise|ನಿಮ್ಮ ಉದ್ಯಮ")}</h3>
              <dl className="facts">
                {fields.map(([k, v], i) => (
                  <div key={k} style={{ "--k": ease(filled - i) } as CSSProperties}>
                    <dt>{t(k)}</dt>
                    <dd>{t(v)}</dd>
                  </div>
                ))}
              </dl>
              <p className={`verified ${verified ? "on" : ""}`}>
                <Icon name="badge-check" />
                {t("Profile verified|ಪ್ರೊಫೈಲ್ ಪರಿಶೀಲಿಸಲಾಗಿದೆ")}
              </p>
            </div>
            <div className={`screen ${screen === 4 ? "on" : ""}`} aria-hidden={screen !== 4}>
              <h3>Sai Precision Engineering</h3>
              <Meter label="Profile completion|ಪ್ರೊಫೈಲ್ ಪೂರ್ಣತೆ" value={80} max={100} text="80%" grow={span(p, 0.9, 0.98)} />
              <ul className="match-list">
                {matches.map(([label, n, icon], i) => (
                  <li key={label} style={{ "--k": ease(span(p, 0.9 + i * 0.015, 0.95 + i * 0.015)) } as CSSProperties}>
                    <Icon name={icon} />
                    <span>{t(label)}</span>
                    <b>{n}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </PortalWindow>
      </div>
    </section>
  )
}
