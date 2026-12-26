import { useRef, useState, type CSSProperties } from "react"
import { useLanding } from "../engine/context"
import { ease, span, useReveal } from "../engine/progress"
import { Btn, Ext, Icon, hl } from "../ui"

const topics: [icon: string, name: string][] = [
  ["monitor", "The portal|ಪೋರ್ಟಲ್"],
  ["graduation-cap", "A workshop|ಕಾರ್ಯಾಗಾರ"],
  ["settings", "A service|ಸೇವೆ"],
]
const steps: [icon: string, text: string][] = [
  ["clipboard-list", "Select “Lodge a grievance”.|“ದೂರು ದಾಖಲಿಸಿ” ಆಯ್ಕೆಮಾಡಿ."],
  ["external", "The official iPGRS platform opens.|ಅಧಿಕೃತ ಐಪಿಜಿಆರ್‌ಎಸ್ ವೇದಿಕೆ ತೆರೆಯುತ್ತದೆ."],
  ["send", "Lodge the grievance there.|ಅಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ."],
  ["file-text", "iPGRS issues a reference number.|ಐಪಿಜಿಆರ್‌ಎಸ್ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ ನೀಡುತ್ತದೆ."],
  ["search", "Track its status on iPGRS.|ಐಪಿಜಿಆರ್‌ಎಸ್‌ನಲ್ಲಿ ಪ್ರಗತಿ ಗಮನಿಸಿ."],
]
const lines = ["What happened|ಏನಾಯಿತು", "When|ಯಾವಾಗ"]

/** Two ways to get help. Each card draws itself as it scrolls through the screen, without holding the page. */
export function Support() {
  const { t } = useLanding()
  const letter = useRef<HTMLElement>(null)
  const path = useRef<HTMLElement>(null)
  const a = useReveal(letter, 100).count / 100
  const b = useReveal(path, 100).count / 100
  const [topic, setTopic] = useState(0)
  const about = t(topics[topic][1])
  // Opens the visitor's own mail app. Nothing is typed into or kept by this page.
  const mail = `mailto:mdkctu@gmail.com?subject=${encodeURIComponent(`Karnataka MSME Portal feedback: ${about}`)}&body=${encodeURIComponent(`${t("About|ವಿಷಯ")}: ${about}\n${lines.map((l) => `${t(l)}: `).join("\n")}\n`)}`
  const rise = ease(span(a, 0.2, 0.52))
  const reached = span(b, 0.2, 0.66) * steps.length

  return (
    <section id="support" className="sup" tabIndex={-1}>
      <div className="wrap">
        <header>
          <p className="kicker">{t("Helpdesk|ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ")}</p>
          <h2>{hl(t("Feedback and *grievance redressal.|ಅಭಿಪ್ರಾಯ ಮತ್ತು *ಕುಂದುಕೊರತೆ ನಿವಾರಣೆ."))}</h2>
          <p>{t("Write to KCTU with a suggestion or an issue. Formal grievances are to be lodged on iPGRS.|ಸಲಹೆ ಅಥವಾ ಸಮಸ್ಯೆಗೆ ಕೆಸಿಟಿಯುಗೆ ಬರೆಯಿರಿ. ಅಧಿಕೃತ ದೂರಿಗೆ ಐಪಿಜಿಆರ್‌ಎಸ್ ಬಳಸಿ.")}</p>
        </header>
        <div className="sup-cards">
          <article className="sup-mail" ref={letter}>
            <div>
              <h3>{t("Share feedback|ಅಭಿಪ್ರಾಯ ಹಂಚಿಕೊಳ್ಳಿ")}</h3>
              <p>{t("Suggestions regarding the portal, a workshop or a service may be sent to KCTU. Specify the service, the issue and the date.|ಪೋರ್ಟಲ್, ಕಾರ್ಯಾಗಾರ ಅಥವಾ ಸೇವೆಯ ಸಲಹೆಗಳು ಕೆಸಿಟಿಯುಗೆ ತಲುಪುತ್ತವೆ. ಸೇವೆ, ಘಟನೆ ಮತ್ತು ದಿನಾಂಕ ತಿಳಿಸಿ.")}</p>
              <div className="sup-topics" role="group" aria-label={t("What is it about?|ಯಾವುದರ ಬಗ್ಗೆ?")}>
                {topics.map(([icon, name], i) => (
                  <button key={name} type="button" aria-pressed={i === topic} onClick={() => setTopic(i)}><Icon name={icon} />{t(name)}</button>
                ))}
              </div>
              <a className="btn" href={mail}><Icon name="mail" />{t("Email KCTU|ಕೆಸಿಟಿಯುಗೆ ಇಮೇಲ್")}</a>
            </div>
            <div className="sup-env" aria-hidden="true">
              <i className="back" />
              <div className="paper" style={{ transform: `translateY(${(1 - rise) * 62}%)` }}>
                <small>{t("To|ಗೆ")}</small>
                <b>KCTU</b>
                <small>{t("About|ವಿಷಯ")}</small>
                <b className="pick" key={topic}>{about}</b>
                {lines.map((l, i) => (
                  <span key={l}>
                    <small>{t(l)}</small>
                    <i style={{ transform: `scaleX(${ease(span(a, 0.42 + i * 0.1, 0.54 + i * 0.1))})` }} />
                  </span>
                ))}
              </div>
              <svg viewBox="0 0 260 150" preserveAspectRatio="none"><path d="M0 14 130 96 260 14V138a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" /><path className="fold" d="M4 146 104 80M256 146 156 80" /></svg>
            </div>
          </article>
          <article className="sup-path" ref={path}>
            <h3>{t("Lodge a grievance|ದೂರು ದಾಖಲಿಸಿ")}</h3>
            <p>{t("Formal grievances are redressed through Karnataka's official iPGRS platform.|ಅಧಿಕೃತ ದೂರುಗಳನ್ನು ಕರ್ನಾಟಕದ ಐಪಿಜಿಆರ್‌ಎಸ್ ವೇದಿಕೆ ನಿರ್ವಹಿಸುತ್ತದೆ.")}</p>
            <ol>
              {steps.map(([icon, text], i) => (
                <li key={text} className={reached > i + 0.5 || b === 1 ? "on" : ""}>
                  <i><Icon name={icon} /></i>
                  <span>{t(text)}</span>
                  {i < steps.length - 1 && <em><i style={{ "--k": span(reached, i + 0.5, i + 1.5) } as CSSProperties} /></em>}
                </li>
              ))}
            </ol>
            <div className="actions">
              <Ext href="https://ipgrs.karnataka.gov.in/" className="btn gold">{t("Open iPGRS Karnataka|ಐಪಿಜಿಆರ್‌ಎಸ್ ತೆರೆಯಿರಿ")}<Icon name="external" /></Ext>
              <Btn a="svc12" className="textlink">{t("Get support|ಸಹಾಯ ಪಡೆಯಿರಿ")}</Btn>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
