import { useRef, useState, type CSSProperties } from "react"
import { dashboards, type Panel } from "../content/dashboards"
import { useLanding } from "../engine/context"
import { ease, seek, span, useArrive, useRoomy, useScrollFrame } from "../engine/progress"
import { Btn, Icon, Tabs, hl } from "../ui"

const roleIcons = ["factory", "handshake", "landmark"]
const panelIcons: Record<string, string> = {
  profile: "user-round", schemes: "book-open", enquiries: "messages-square", loan: "wallet", updates: "bell",
  needs: "megaphone", suppliers: "badge-check", links: "handshake", quotes: "file-text", proposals: "graduation-cap",
  apps: "clipboard-list", review: "search", targets: "target", funds: "banknote", content: "send",
}
/** Colour of a status, from its English text. */
const tone = (state: string) => (/requested|awaiting|with dic/i.test(state) ? "wait" : /received|registered|verified/i.test(state) ? "good" : "info")

/** The dashboard fills in one panel per step. Scrolling moves it, forwards and backwards. */
export function RoleDashboard() {
  const { t, motionOn } = useLanding()
  const pinned = useRoomy() && motionOn
  const root = useRef<HTMLElement>(null)
  const [role, setRole] = useState(0)
  const [scrolled, setScrolled] = useState(0)
  const [picked, setPicked] = useState(0)
  useScrollFrame(root, (x) => setScrolled(Math.round(x * 300) / 300), pinned)
  useArrive(root, ".rd-panel", motionOn && !pinned)

  const { name, intro, menu, panels, steps } = dashboards[role]
  const part = 0.94 / steps.length
  const at = pinned ? Math.min(steps.length - 1, Math.floor(scrolled / part)) : picked
  /** How far a panel has filled in. A panel without a step of its own comes with the last one. */
  const filled = (id: string) => {
    const i = steps.findIndex((s) => s.panel === id)
    const start = (i < 0 ? steps.length - 1 : i) * part
    return pinned ? span(scrolled, start - 0.03, start + part * 0.7) : 1
  }
  const go = (i: number) => (pinned && root.current ? seek(root.current, (i + 0.8) * part) : setPicked(i))
  // Three small panels on top, then the wide one and the last small one.
  const small = panels.filter((p) => !p.wide)
  const placed = [...small.slice(0, 3), ...panels.filter((p) => p.wide), ...small.slice(3)]

  return (
    <section ref={root} id="dashboard" className={`rd ${pinned ? "pinned" : ""}`} style={pinned ? { height: "250vh" } : undefined} tabIndex={-1}>
      <div className="rd-stage wrap">
        <header>
          <div>
            <p className="kicker">{t("User dashboards|ಬಳಕೆದಾರರ ಫಲಕಗಳು")}</p>
            <h2>{hl(t("Your enterprise. *Your personalised dashboard.|ನಿಮ್ಮ ಉದ್ಯಮ. *ನಿಮ್ಮದೇ ಫಲಕ."))}</h2>
            <p>{t("Manage applications, view opportunities and track important notifications from one place.|ಅರ್ಜಿ ನಿರ್ವಹಿಸಿ, ಅವಕಾಶ ಹುಡುಕಿ ಮತ್ತು ಮುಖ್ಯ ಮಾಹಿತಿಯನ್ನು ಒಂದೇ ಕಡೆ ಗಮನಿಸಿ.")}</p>
          </div>
          <Tabs glide items={dashboards.map((d) => d.name)} value={role} onChange={(i) => { setRole(i); setPicked(0) }} label="Portal role|ಪೋರ್ಟಲ್ ಪಾತ್ರ" idBase="role" />
        </header>
        <div className="rd-main" role="tabpanel" id="role-panel" aria-labelledby={`role-tab-${role}`} key={role}>
          <div className="rd-guide">
            <ol>
              {steps.map((s, i) => (
                <li key={s.title} className={i === at ? "on" : pinned && i < at ? "done" : ""} style={{ "--k": pinned ? span(scrolled, i * part, (i + 1) * part) : 0 } as CSSProperties}>
                  <button type="button" aria-current={i === at ? "step" : undefined} onClick={() => go(i)}>
                    <i><Icon name={pinned && i < at ? "check" : panelIcons[s.panel]} /></i>
                    <b>{t(s.title)}</b>
                    <span><span>{t(s.text)}</span></span>
                  </button>
                </li>
              ))}
            </ol>
            <Btn a="login" className="btn">{t("View login procedure|ಪ್ರವೇಶ ವಿಧಾನ ನೋಡಿ")}</Btn>
          </div>
          <div className="rd-app">
            <div className="rd-bar">
              <i><Icon name={roleIcons[role]} /></i>
              <p>
                <b>{t(intro)}</b>
                {t(name)}
              </p>
              <ul tabIndex={0} aria-label={t("Dashboard menu|ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮೆನು")}>
                {menu.map((m, i) => <li key={m} className={i ? "" : "on"}>{t(m)}</li>)}
              </ul>
            </div>
            <div className="rd-grid">
              {placed.map((panel) => {
                const k = filled(panel.id)
                const step = steps.findIndex((s) => s.panel === panel.id)
                return (
                  <article key={panel.id} className={`rd-panel ${panel.wide ? "wide" : ""} ${step === at ? "on" : ""} ${k ? "" : "empty"}`} onClick={() => step >= 0 && go(step)}>
                    <h3><i><Icon name={panelIcons[panel.id]} /></i>{t(panel.title)}</h3>
                    <PanelBody panel={panel} k={k} />
                    {step >= 0 && <p className="rd-hint">{t(steps[step].text)}</p>}
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** One panel at `k`, from 0 (empty) to 1 (complete). */
function PanelBody({ panel, k }: { panel: Panel; k: number }) {
  const { t } = useLanding()
  const show = (i: number, n: number) => {
    const o = span(k, (i / n) * 0.7, (i / n) * 0.7 + 0.3)
    return { opacity: o, transform: `translateY(${(1 - ease(o)) * 12}px)` }
  }
  if (panel.kind === "stat")
    return (
      <div className="rd-stat" style={show(0, 1)}>
        <strong><span aria-hidden="true">{Math.round(Number(panel.value) * ease(k))}</span><span className="gone">{panel.value}</span></strong>
        <p>{t(panel.note)}</p>
      </div>
    )
  if (panel.kind === "meter" && panel.rows.length === 1) {
    const [label, value, max, text] = panel.rows[0]
    return (
      <div className="rd-ring" style={show(0, 1)}>
        <svg viewBox="0 0 100 100" role="img" aria-label={`${t(label)}: ${t(text)}`}>
          <circle cx="50" cy="50" r="42" />
          <circle className="fill" cx="50" cy="50" r="42" pathLength={1} style={{ strokeDashoffset: 1 - (value / max) * ease(k) }} />
          <text x="50" y="59">{Math.round((value / max) * 100 * ease(k))}%</text>
        </svg>
        <p>{t(label)}</p>
      </div>
    )
  }
  if (panel.kind === "meter")
    return (
      <div className="rd-bars">
        {panel.rows.map(([label, value, max, text], i) => (
          <div key={label} style={show(i, panel.rows.length)}>
            <span>{t(label)}</span>
            <b>{t(text)}</b>
            <div><i style={{ transform: `scaleX(${(value / max) * ease(span(k, i * 0.25, 0.75 + i * 0.25))})` }} /></div>
          </div>
        ))}
      </div>
    )
  return (
    <ul className="rd-rows">
      {panel.rows.map(([label, state], i) => (
        <li key={label} style={show(i, panel.rows.length)}>
          <span>{t(label)}</span>
          <b className={tone(state)}>{t(state)}</b>
        </li>
      ))}
    </ul>
  )
}
