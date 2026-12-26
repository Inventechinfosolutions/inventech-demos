import { useRef, useState, type CSSProperties } from "react"
import { useLanding } from "../engine/context"
import { ease, mix, span, useArrive, useRoomy, useScrollFrame, useSize } from "../engine/progress"
import { Icon, hl } from "../ui"

type Service = { icon: string; name: string; text: string; message?: string }

const incoming: Service[] = [
  { icon: "badge-check", name: "Udyam|ಉದ್ಯಮ್", text: "Enterprise identity|ಉದ್ಯಮದ ಗುರುತು" },
  { icon: "landmark", name: "Government departments|ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳು", text: "Services and approvals|ಸೇವೆ ಮತ್ತು ಅನುಮೋದನೆ" },
  { icon: "wallet", name: "Banks|ಬ್ಯಾಂಕ್‌ಗಳು", text: "Loan application status|ಸಾಲದ ಅರ್ಜಿ ಸ್ಥಿತಿ" },
  { icon: "map-pin", name: "District Industries Centres|ಜಿಲ್ಲಾ ಕೈಗಾರಿಕಾ ಕೇಂದ್ರ", text: "Verification and support|ಪರಿಶೀಲನೆ ಮತ್ತು ನೆರವು" },
  { icon: "handshake", name: "Business partners|ಉದ್ಯಮ ಪಾಲುದಾರರು", text: "Requirements and services|ಬೇಡಿಕೆ ಮತ್ತು ಸೇವೆ" },
]
const outgoing: Service[] = [
  { icon: "smartphone", name: "SMS|ಎಸ್‌ಎಂಎಸ್", text: "OTP and reminders|ಕೋಡ್ ಮತ್ತು ಜ್ಞಾಪನೆ", message: "Enterprise profile verified|ಉದ್ಯಮ ಪ್ರೊಫೈಲ್ ಪರಿಶೀಲಿಸಲಾಗಿದೆ" },
  { icon: "mail", name: "Email|ಇಮೇಲ್", text: "Application updates|ಅರ್ಜಿ ಮಾಹಿತಿ", message: "Loan application received|ಸಾಲದ ಅರ್ಜಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ" },
  { icon: "message-circle-more", name: "WhatsApp|ವಾಟ್ಸಾಪ್", text: "Announcements|ಪ್ರಕಟಣೆಗಳು", message: "Scheme applicable to you|ಸೂಕ್ತ ಯೋಜನೆ ಲಭ್ಯವಿದೆ" },
  { icon: "send", name: "iPGRS|ಐಪಿಜಿಆರ್‌ಎಸ್", text: "Grievance redirection|ದೂರು ಮರುನಿರ್ದೇಶನ" },
  { icon: "chart-no-axes-combined", name: "Reporting services|ವರದಿ ಸೇವೆಗಳು", text: "Dashboards and exports|ಫಲಕ ಮತ್ತು ವರದಿ" },
]
const services = [...incoming, ...outgoing]
const states: [text: string, at: number][] = [
  ["Enterprise identity verified|ಉದ್ಯಮದ ಗುರುತು ಪರಿಶೀಲಿಸಲಾಗಿದೆ", 0.42],
  ["Application status updated|ವಿನಂತಿಯ ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ", 0.53],
  ["Alerts sent|ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ", 0.7],
]
const trust: [icon: string, title: string, text: string][] = [
  ["lock", "Secure login|ಸುರಕ್ಷಿತ ಪ್ರವೇಶ", "OTP for enterprises and partners, departmental login for officers.|ಉದ್ಯಮಗಳಿಗೆ ಒಟಿಪಿ, ಅಧಿಕಾರಿಗಳಿಗೆ ಇಲಾಖೆಯ ಪ್ರವೇಶ."],
  ["users-round", "Role-based permissions|ಪಾತ್ರ ಆಧಾರಿತ ಅನುಮತಿ", "Users can access only the records required for their role.|ಪಾತ್ರಕ್ಕೆ ಬೇಕಾದ ದಾಖಲೆ ಮಾತ್ರ ಕಾಣುತ್ತದೆ."],
  ["shield", "Data protection|ಮಾಹಿತಿ ರಕ್ಷಣೆ", "Enterprise details are shared with third parties only with consent.|ಒಪ್ಪಿಗೆಯ ನಂತರವೇ ಉದ್ಯಮದ ವಿವರ ಹಂಚಿಕೆ."],
  ["clipboard-list", "Activity monitoring|ಚಟುವಟಿಕೆ ಮೇಲ್ವಿಚಾರಣೆ", "Changes and approvals are recorded in an audit trail.|ಬದಲಾವಣೆ ಮತ್ತು ಅನುಮೋದನೆಗಳ ದಾಖಲೆ."],
  ["file-text", "Reports and administration|ವರದಿ ಮತ್ತು ಆಡಳಿತ", "Dashboards for districts, departments and the state.|ಜಿಲ್ಲೆ, ಇಲಾಖೆ ಮತ್ತು ರಾಜ್ಯ ಮಟ್ಟದ ಫಲಕ."],
  ["globe", "Language and access|ಭಾಷೆ ಮತ್ತು ಪ್ರವೇಶ", "English and Kannada, keyboard use, contrast and text size.|ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ, ಕೀಬೋರ್ಡ್, ವ್ಯತಿರಿಕ್ತತೆ ಮತ್ತು ಅಕ್ಷರ ಗಾತ್ರ."],
]

/** When each service arrives, its line draws and its dot travels, as parts of the scroll. */
const inStart = (i: number) => -0.05 + i * 0.065
const dotStart = (i: number) => (i ? 0.41 + i * 0.022 : 0.33)
const outStart = (i: number) => 0.54 + i * 0.045
const trustStart = (i: number) => 0.8 + i * 0.026

/** Point at `k` along the curve that joins a card to the portal. */
const bend = (a: number, b: number, k: number) => {
  const m = (a + b) / 2
  return [a, m, m, b].reduce((sum, v, i) => sum + v * [1, 3, 3, 1][i] * (1 - k) ** (3 - i) * k ** i, 0)
}
const rise = (a: number, b: number, k: number) => mix(a, b, 3 * k * k - 2 * k ** 3)

/** Services flow into the portal and messages flow out. Scrolling moves it, forwards and backwards. */
export function Connected() {
  const { t, motionOn } = useLanding()
  const pinned = useRoomy() && motionOn
  const root = useRef<HTMLElement>(null)
  const map = useRef<HTMLDivElement>(null)
  const [w, h] = useSize(map)
  const [scrolled, setScrolled] = useState(0)
  const [pick, setPick] = useState(-1)
  useScrollFrame(root, (x) => setScrolled(Math.round(x * 400) / 400), pinned)
  const p = pinned ? scrolled : 1

  useArrive(root, ".cx-item", motionOn && !pinned)

  const line = (i: number) => {
    const out = i > 4
    const row = i % 5
    const card = [(out ? 0.735 : 0.265) * w, ((row + 0.5) / 5) * h]
    const core = [(out ? 0.64 : 0.36) * w, h / 2 + (row - 2) * h * 0.09]
    return out ? [core, card] : [card, core]
  }
  const card = (s: Service, i: number) => {
    const k = i < 5 ? span(p, inStart(i), inStart(i) + 0.06) : span(p, outStart(i - 5) + 0.035, outStart(i - 5) + 0.085)
    return (
      <li key={s.name} className="cx-item">
        <button
          type="button"
          className={pick === i ? "on" : ""}
          style={{ opacity: k, transform: `translateX(${(1 - ease(k)) * (i < 5 ? -40 : 40)}px)` }}
          onPointerEnter={(e) => e.pointerType === "mouse" && setPick(i)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setPick(-1)}
          onFocus={() => setPick(i)}
          onBlur={() => setPick(-1)}
          onClick={() => setPick(i)}
        >
          <i><Icon name={s.icon} /></i>
          <span>
            <b>{t(s.name)}</b>
            <small>{t(s.text)}</small>
          </span>
          {s.message && <em style={{ scale: String(ease(span(p, outStart(i - 5) + 0.08, outStart(i - 5) + 0.12))) }}><Icon name="check" />{t(s.message)}</em>}
        </button>
      </li>
    )
  }
  const safe = span(p, 0.76, 0.92)

  return (
    <section ref={root} id="platform" className={`cx ${pinned ? "pinned" : ""}`} style={pinned ? { height: "250vh" } : undefined} tabIndex={-1}>
      <div className="cx-stage wrap">
        <header>
          <p className="kicker">{t("Platform integration|ವೇದಿಕೆ ಸಂಯೋಜನೆ")}</p>
          <h2>{hl(t("Integrated services. *Secure access.|ಸಂಯೋಜಿತ ಸೇವೆಗಳು. *ಸುರಕ್ಷಿತ ಪ್ರವೇಶ."))}</h2>
          <p>{t("These integrations are proposed and are not connected in this preview.|ಈ ಸಂಪರ್ಕಗಳು ಯೋಜಿತವಾಗಿವೆ. ಈ ಮಾದರಿಯಲ್ಲಿ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.")}</p>
        </header>
        <div className={`cx-map ${pick >= 0 ? "picked" : ""}`} ref={map}>
          <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
            {services.map((s, i) => {
              const [[ax, ay], [bx, by]] = line(i)
              const drawn = i < 5 ? span(p, inStart(i) + 0.03, inStart(i) + 0.1) : span(p, outStart(i - 5), outStart(i - 5) + 0.05)
              const k = i < 5 ? span(p, dotStart(i), dotStart(i) + 0.08) : drawn
              const m = (ax + bx) / 2
              return (
                <g key={s.name} className={pick === i ? "on" : ""}>
                  <path d={`M${ax} ${ay}C${m} ${ay} ${m} ${by} ${bx} ${by}`} pathLength={1} style={{ strokeDashoffset: 1 - drawn, opacity: drawn ? 1 : 0 }} />
                  <path className="gold" d={`M${ax} ${ay}C${m} ${ay} ${m} ${by} ${bx} ${by}`} pathLength={1} style={{ strokeDashoffset: 1 - k, opacity: k ? 1 : 0 }} />
                  {k > 0 && k < 1 && <circle cx={bend(ax, bx, k)} cy={rise(ay, by, k)} r={8} />}
                </g>
              )
            })}
          </svg>
          <ul>{incoming.map((s, i) => card(s, i))}</ul>
          <div className="cx-core cx-item" style={{ "--safe": safe } as CSSProperties}>
            <svg className="cx-shield" viewBox="0 0 80 80" aria-hidden="true">
              <circle cx="40" cy="40" r="36" />
              <circle className="ring" cx="40" cy="40" r="36" pathLength={1} style={{ strokeDashoffset: 1 - safe }} />
              <path className="body" d="M40 18 58 25v14c0 12-8 19-18 23-10-4-18-11-18-23V25z" />
              <path className="tick" d="m31 40 7 7 12-13" pathLength={1} style={{ strokeDashoffset: 1 - span(p, 0.88, 0.95) }} />
            </svg>
            <h3>{t("Karnataka MSME Portal|ಕರ್ನಾಟಕ ಎಂಎಸ್‌ಎಂಇ ಪೋರ್ಟಲ್")}</h3>
            {pick >= 0 ? (
              <p className="cx-about" key={pick}>
                <Icon name={services[pick].icon} />
                <b>{t(services[pick].name)}</b>
                {t(services[pick].text)}
                <small>{t(pick < 5 ? "Shares with the portal|ಪೋರ್ಟಲ್‌ನೊಂದಿಗೆ ಹಂಚಿಕೆ" : "Receives from the portal|ಪೋರ್ಟಲ್‌ನಿಂದ ಸ್ವೀಕಾರ")}</small>
              </p>
            ) : (
              <ol>
                {states.map(([text, at]) => (
                  <li key={text} className={p >= at ? "on" : ""}>
                    <i><Icon name="check" /></i>
                    {t(text)}
                  </li>
                ))}
              </ol>
            )}
          </div>
          <ul>{outgoing.map((s, i) => card(s, i + 5))}</ul>
        </div>
        <ul className="cx-trust">
          {trust.map(([icon, title, text], i) => (
            <li key={title} className={`cx-item ${p >= trustStart(i) ? "on" : ""}`}>
              <i>{icon === "lock" ? <svg viewBox="0 0 24 24" aria-hidden="true"><path className="hoop" d="M8 11V7a4 4 0 0 1 8 0v4" /><path d="M5 11h14v10H5zM12 15v2" /></svg> : <Icon name={icon} />}</i>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
