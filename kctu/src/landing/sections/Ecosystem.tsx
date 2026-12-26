import { useRef } from "react"
import { useLanding } from "../engine/context"
import { ease, mix, scalePath, span, useSize, useSteps } from "../engine/progress"
import { Btn, Icon, hl } from "../ui"

// Each partner starts as a question a business owner asks and becomes the service that answers it.
// `from` and `to` are positions in the diagram, in percent.
const nodes: { icon: string; ask: string; name: string; from: [number, number]; to: [number, number] }[] = [
  { icon: "landmark", ask: "Which scheme fits my unit?|ಯಾವ ಯೋಜನೆ ನನಗೆ ಸೂಕ್ತ?", name: "Government schemes|ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು", from: [16, 9], to: [14, 13] },
  { icon: "wallet", ask: "Who will finance a machine?|ಯಂತ್ರಕ್ಕೆ ಸಾಲ ಯಾರು ನೀಡುತ್ತಾರೆ?", name: "Banks|ಬ್ಯಾಂಕ್‌ಗಳು", from: [80, 5], to: [86, 13] },
  { icon: "store", ask: "Where are new buyers?|ಹೊಸ ಖರೀದಿದಾರರು ಎಲ್ಲಿ?", name: "Buyers|ಖರೀದಿದಾರರು", from: [90, 34], to: [86, 38] },
  { icon: "factory", ask: "Who supplies this part?|ಈ ಬಿಡಿಭಾಗ ಯಾರು ಪೂರೈಸುತ್ತಾರೆ?", name: "Suppliers|ಪೂರೈಕೆದಾರರು", from: [84, 74], to: [86, 63] },
  { icon: "users-round", ask: "Who can help with GST?|ಜಿಎಸ್‌ಟಿಗೆ ನೆರವು ಯಾರು?", name: "Business consultants|ಉದ್ಯಮ ಸಲಹೆಗಾರರು", from: [60, 95], to: [86, 88] },
  { icon: "map-pin", ask: "Which office do I visit?|ಯಾವ ಕಚೇರಿಗೆ ಹೋಗಬೇಕು?", name: "District Industries Centres|ಜಿಲ್ಲಾ ಕೈಗಾರಿಕಾ ಕೇಂದ್ರ", from: [9, 40], to: [14, 38] },
  { icon: "graduation-cap", ask: "Where can my team train?|ನನ್ನ ತಂಡಕ್ಕೆ ತರಬೇತಿ ಎಲ್ಲಿ?", name: "Training providers|ತರಬೇತಿ ಸಂಸ್ಥೆಗಳು", from: [12, 78], to: [14, 63] },
  { icon: "building", ask: "Which approvals do I need?|ಯಾವ ಅನುಮೋದನೆ ಬೇಕು?", name: "Government departments|ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳು", from: [36, 94], to: [14, 88] },
  { icon: "sparkles", ask: "How do I write a project report?|ಯೋಜನಾ ವರದಿ ಹೇಗೆ ಬರೆಯುವುದು?", name: "AI tools|ಎಐ ಸಾಧನಗಳು", from: [48, 6], to: [50, 7] },
]

const benefits: [string, string][] = [
  ["Avail Government schemes|ಸರ್ಕಾರಿ ಯೋಜನೆ ಹುಡುಕಿ", "#schemes"],
  ["Access institutional credit|ಸಾಲ ಪಡೆಯಿರಿ", "#finance"],
  ["Establish market linkages|ಹೊಸ ಗ್ರಾಹಕರ ಸಂಪರ್ಕ", "#connect"],
  ["Engage verified service providers|ವೃತ್ತಿಪರ ಸೇವೆ ಹುಡುಕಿ", "#providers"],
  ["Skill development and training|ಹೊಸ ಕೌಶಲ ಬೆಳೆಸಿ", "#ramp"],
  ["Receive personalised notifications|ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಪಡೆಯಿರಿ", "#dashboard"],
]
const cards = ["Recommended schemes|ಶಿಫಾರಸು ಯೋಜನೆಗಳು", "Loan application|ಸಾಲದ ಅರ್ಜಿ", "Buyer enquiries|ಖರೀದಿದಾರರ ವಿಚಾರಣೆ", "Workshops|ಕಾರ್ಯಾಗಾರಗಳು"]
const values = ["4", "1", "3", "2"]
const STOPS = [0.2, 0.45, 0.78, 1]

export function Ecosystem() {
  const { t } = useLanding()
  const root = useRef<HTMLElement>(null)
  const map = useRef<HTMLDivElement>(null)
  const box = useSize(map)
  const { p: raw, pinned } = useSteps(root, STOPS)
  const p = pinned ? raw : 1
  const hub = ease(span(p, 0.16, 0.42))

  return (
    <section ref={root} id="story" className={`eco ${pinned ? "pinned" : ""}`} style={pinned ? { height: "290vh" } : undefined} tabIndex={-1}>
      <div className="eco-stage wrap">
        <div className="eco-copy">
          <p className="kicker">{t("Unified digital ecosystem|ಏಕೀಕೃತ ಡಿಜಿಟಲ್ ವ್ಯವಸ್ಥೆ")}</p>
          <h2>{hl(t("All MSME services on *one unified platform.|ಎಲ್ಲಾ ಎಂಎಸ್‌ಎಂಇ ಸೇವೆಗಳು *ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ."))}</h2>
          <p>{t("Access Government services, financial assistance, market opportunities and expert guidance through one unified platform.|ಸರ್ಕಾರಿ ಸೇವೆ, ಹಣಕಾಸು ನೆರವು, ಉದ್ಯಮ ಅವಕಾಶ ಮತ್ತು ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನವನ್ನು ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ ಪಡೆಯಿರಿ.")}</p>
          <ol className="benefits">
            {benefits.map(([label, a], i) => (
              <li key={a} className={p > 0.45 + i * 0.06 ? "on" : ""}>
                <Btn a={a}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {t(label)}
                </Btn>
              </li>
            ))}
          </ol>
          <Btn a="about" className="btn">{t("Discover the portal|ಪೋರ್ಟಲ್ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ")}</Btn>
        </div>

        <div ref={map} className="eco-map" style={{ transform: pinned ? `perspective(1400px) rotateX(${(1 - ease(span(p, 0.2, 0.8))) * 14}deg)` : undefined }}>
          <svg aria-hidden="true">
            {nodes.map((n, i) => {
              const k = ease(span(p, 0.2, 0.75))
              const x = mix(n.from[0], n.to[0], k)
              const y = mix(n.from[1], n.to[1], k)
              const edge = x < 40 ? 30 : x > 60 ? 70 : 50
              const top = x >= 40 && x <= 60 ? 25 : mix(50, y, 0.45)
              const d = edge === 50 ? `M${x} ${y}L50 32` : `M${x} ${y}C${mix(x, edge, 0.6)} ${y} ${mix(x, edge, 0.5)} ${top} ${edge} ${top}`
              return <path key={n.name} d={scalePath(d, box)} pathLength={1} style={{ strokeDashoffset: 1 - ease(span(p, 0.42 + i * 0.03, 0.55 + i * 0.03)) }} />
            })}
          </svg>
          <div className="eco-hub" style={{ opacity: hub, transform: `translate(-50%,-50%) scale(${0.86 + hub * 0.14})` }}>
            <div className="window-bar">
              <i /><i /><i />
              <span>{t("Karnataka MSME Portal|ಕರ್ನಾಟಕ ಎಂಎಸ್‌ಎಂಇ ಪೋರ್ಟಲ್")}</span>
            </div>
            <b>Sai Precision Engineering</b>
            <small>{t("Micro enterprise, Mysuru|ಸೂಕ್ಷ್ಮ ಉದ್ಯಮ, ಮೈಸೂರು")}</small>
            <dl>
              {cards.map((c, i) => (
                <div key={c} style={{ opacity: 0.25 + 0.75 * span(p, 0.7 + i * 0.05, 0.8 + i * 0.05) }}>
                  <dt>{t(c)}</dt>
                  <dd>{values[i]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul>
            {nodes.map((n, i) => {
              const k = ease(span(p, 0.2, 0.75))
              const linked = p > 0.5 + i * 0.03
              return (
                <li
                  key={n.name}
                  className={linked ? "linked" : ""}
                  style={{ left: `${mix(n.from[0], n.to[0], k)}%`, top: `${mix(n.from[1], n.to[1], k)}%`, opacity: pinned ? 0.15 + 0.85 * span(p, i * 0.012, 0.06 + i * 0.012) : 1 }}
                >
                  <Icon name={n.icon} />
                  <span className="ask">{t(n.ask)}</span>
                  <b>{t(n.name)}</b>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
