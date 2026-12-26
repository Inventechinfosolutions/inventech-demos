import { useLayoutEffect, useRef, useState, type CSSProperties } from "react"
import { useLanding } from "../engine/context"
import { ease, mix, span, useSteps } from "../engine/progress"
import { Btn, Icon, Sample } from "../ui"

const AMOUNT = 1000000
const steps = ["Prepare application|ವಿನಂತಿ ಸಿದ್ಧಪಡಿಸಿ", "Upload documents|ದಾಖಲೆ ಲಗತ್ತಿಸಿ", "Select banks & consent|ಬ್ಯಾಂಕ್ ಆಯ್ಕೆ ಮತ್ತು ಒಪ್ಪಿಗೆ", "Track status|ಪ್ರತಿಕ್ರಿಯೆ ಗಮನಿಸಿ"]
const documents = ["Enterprise registration|ಉದ್ಯಮ ನೋಂದಣಿ", "Financial statements|ಹಣಕಾಸು ವಿವರ", "GST documents|ಜಿಎಸ್‌ಟಿ ದಾಖಲೆ", "Project report|ಯೋಜನಾ ವರದಿ", "Supporting documents|ಪೂರಕ ದಾಖಲೆ"]
const banks: { name: string; state: string; icon: string; tone: string; about: string }[] = [
  { name: "Bank A|ಬ್ಯಾಂಕ್ A", state: "Application received|ಅರ್ಜಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ", icon: "circle-check", tone: "good", about: "The bank has received the application and all five documents.|ಬ್ಯಾಂಕ್‌ಗೆ ವಿನಂತಿ ಮತ್ತು ಐದೂ ದಾಖಲೆಗಳು ತಲುಪಿವೆ." },
  { name: "Bank B|ಬ್ಯಾಂಕ್ B", state: "Under process|ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ", icon: "clock", tone: "wait", about: "The bank appraises the application and decides independently.|ಬ್ಯಾಂಕ್ ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ ನಿರ್ಧರಿಸುತ್ತದೆ." },
  { name: "Bank C|ಬ್ಯಾಂಕ್ C", state: "Additional documents called for|ಹೆಚ್ಚಿನ ದಾಖಲೆ ಕೋರಲಾಗಿದೆ", icon: "file-text", tone: "ask", about: "Submit the documents called for by the bank to proceed.|ಮುಂದುವರಿಯಲು ಬ್ಯಾಂಕ್ ಕೇಳಿದ ದಾಖಲೆ ಸೇರಿಸಿ." },
]
const STOPS = [0.24, 0.48, 0.66, 1]
type Lines = { into: string; out: string[]; ends: [number, number][]; start: [number, number] }

/** One request on the left becomes a folder, and the folder goes to three banks. Scroll moves it through the four steps. */
export function Finance() {
  const { t } = useLanding()
  const root = useRef<HTMLElement>(null)
  const flow = useRef<HTMLDivElement>(null)
  const { p: scrolled, step: reached, go, pinned } = useSteps(root, STOPS)
  // Where the section is not pinned it opens finished, and the step buttons replay it.
  const [touched, setTouched] = useState(false)
  const p = pinned || touched ? scrolled : 1
  const step = pinned || touched ? reached : steps.length - 1
  const [docs, setDocs] = useState<boolean | null>(null)
  const [bank, setBank] = useState(-1)
  const [lines, setLines] = useState<Lines | null>(null)

  const amount = Math.round((AMOUNT * ease(span(p, 0.02, 0.17))) / 50000) * 50000
  const attached = documents.filter((_, i) => p >= 0.27 + i * 0.035).length
  const consent = p >= 0.55
  const docsOpen = docs ?? (pinned && p > 0.24 && p < 0.5)
  const travel = (i: number) => ease(span(p, 0.67 + i * 0.05, 0.82 + i * 0.05))
  const show = (from: number) => ({ "--k": ease(span(p, from, from + 0.07)) }) as CSSProperties

  // The lines join real boxes, so they are measured and follow a card that opens.
  useLayoutEffect(() => {
    const el = flow.current
    if (!el) return
    const measure = () => {
      const o = el.getBoundingClientRect()
      const at = (q: string) => el.querySelector(q)!.getBoundingClientRect()
      const card = at(".fn-card")
      const folder = at(".fn-folder")
      const x1 = card.right - o.left
      const y = folder.top - o.top + folder.height * 0.52
      const x2 = folder.left - o.left + folder.width * 0.06
      const x3 = folder.left - o.left + folder.width * 0.9
      const ends = [...el.querySelectorAll(".fn-bank > button")].map((b): [number, number] => {
        const r = b.getBoundingClientRect()
        return [r.left - o.left, r.top - o.top + r.height / 2]
      })
      setLines({
        into: `M${x1} ${y}H${x2}`,
        out: ends.map(([x, to], i) => {
          const from = y + (i - 1) * 12
          return `M${x3} ${from}C${mix(x3, x, 0.55)} ${from} ${mix(x3, x, 0.4)} ${to} ${x} ${to}`
        }),
        ends,
        start: [x2, y],
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    el.querySelectorAll(".fn-card, .fn-bank, .fn-folder").forEach((x) => ro.observe(x))
    return () => ro.disconnect()
  }, [pinned])

  const [title, gold] = t("One loan application. *Multiple banks.|ಒಂದೇ ಸಾಲದ ಅರ್ಜಿ. *ಹಲವು ಬ್ಯಾಂಕ್‌ಗಳು.").split("*")
  return (
    <section ref={root} id="finance" className={`fn ${pinned ? "pinned" : ""} ${p >= 0.97 ? "all" : ""}`} style={pinned ? { height: "270vh" } : undefined} tabIndex={-1}>
      <div className="fn-stage">
        <Waves p={p} />
        <div className="wrap">
          <header>
            <p>{t("MSME Credit Facilitation|ಎಂಎಸ್‌ಎಂಇ ಹಣಕಾಸು")}</p>
            <h2>{title}<em>{gold}</em></h2>
            <p>{t("Select the banks to receive your application and track the status with each in one place.|ನಿಮ್ಮ ವಿನಂತಿ ಯಾವ ಬ್ಯಾಂಕ್‌ಗಳಿಗೆ ಹೋಗಬೇಕೆಂದು ಆಯ್ಕೆಮಾಡಿ, ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ಒಂದೇ ಕಡೆ ಗಮನಿಸಿ.")}</p>
          </header>
          <div className="fn-flow" ref={flow}>
            <article className="fn-card">
              <div className="fn-top">
                <Icon name="file-text" />
                <h3>{t("Loan application|ಸಾಲದ ಅರ್ಜಿ")}</h3>
                <Sample>{t("Sample application|ಮಾದರಿ ವಿನಂತಿ")}</Sample>
              </div>
              <p className="fn-sum"><b>₹{amount.toLocaleString("en-IN")}</b><span style={show(0.1)}>{t("Equipment finance|ಯಂತ್ರೋಪಕರಣ ಸಾಲ")}</span></p>
              <p className="fn-who" style={show(0.15)}><b>Sai Precision Engineering</b>{t("Purchase of CNC machinery|ಸಿಎನ್‌ಸಿ ಯಂತ್ರ ಖರೀದಿ")}</p>
              <div className="fn-checks">
                <button type="button" className={attached ? "on" : ""} aria-expanded={docsOpen} aria-controls="fn-docs" onClick={() => setDocs(!docsOpen)}>
                  <Icon name="circle-check" />
                  {t(`${attached} documents attached|${attached} ದಾಖಲೆ ಲಗತ್ತಿಸಲಾಗಿದೆ`)}
                  <Icon name="chevron-right" />
                </button>
                <div className={`fn-more ${docsOpen ? "open" : ""}`} id="fn-docs" inert={!docsOpen}>
                  <ul>{documents.map((d, i) => <li key={d} className={i < attached ? "on" : ""}><Icon name="check" />{t(d)}</li>)}</ul>
                </div>
                <p className={consent ? "on" : ""}><Icon name="circle-check" />{t(consent ? "Consent given for 3 banks|3 ಬ್ಯಾಂಕ್‌ಗಳಿಗೆ ಒಪ್ಪಿಗೆ ನೀಡಲಾಗಿದೆ" : "Consent not given yet|ಇನ್ನೂ ಒಪ್ಪಿಗೆ ನೀಡಿಲ್ಲ")}</p>
              </div>
            </article>
            <Folder p={p} />
            <ul className="fn-banks">
              {banks.map((b, i) => {
                const chosen = p >= 0.52 + i * 0.035
                const arrived = travel(i) >= 1
                return (
                  <li key={b.name} className={`fn-bank ${chosen ? "chosen" : ""} ${arrived ? "arrived" : ""} ${b.tone}`}>
                    <button type="button" aria-expanded={bank === i} aria-controls={`fn-bank-${i}`} onClick={() => setBank(bank === i ? -1 : i)}>
                      <i><Icon name="landmark" /></i>
                      <span>
                        <b>{t(b.name)}</b>
                        <small key={String(arrived)}>{arrived && <Icon name={b.icon} />}{t(arrived ? b.state : chosen ? "Selected|ಆಯ್ಕೆಯಾಗಿದೆ" : "Participating bank|ಭಾಗವಹಿಸುವ ಬ್ಯಾಂಕ್")}</small>
                      </span>
                      <Icon name="chevron-right" />
                    </button>
                    <div className={`fn-more ${bank === i ? "open" : ""}`} id={`fn-bank-${i}`} inert={bank !== i}>
                      <div><p>{t(arrived ? b.about : "No information is shared until you select the bank and give consent.|ಬ್ಯಾಂಕ್ ಆಯ್ಕೆ ಮಾಡಿ ಒಪ್ಪಿಗೆ ನೀಡುವವರೆಗೆ ಏನೂ ಹಂಚಿಕೆಯಾಗುವುದಿಲ್ಲ.")}</p></div>
                    </div>
                  </li>
                )
              })}
            </ul>
            {lines && (
              <svg className="fn-lines" aria-hidden="true">
                <path d={lines.into} pathLength={1} style={{ strokeDashoffset: 1 - ease(span(p, 0.24, 0.32)) }} />
                <path d={lines.into} pathLength={1} className="pulse" />
                <circle cx={lines.start[0]} cy={lines.start[1]} r="6" className="spark" style={{ opacity: span(p, 0.3, 0.33) }} />
                {lines.out.map((d, i) => {
                  const k = travel(i)
                  return (
                    <g key={i}>
                      <path d={d} className="rail" style={{ opacity: span(p, 0.52 + i * 0.035, 0.57 + i * 0.035) }} />
                      <path d={d} pathLength={1} style={{ strokeDashoffset: 1 - k }} />
                      <path d={d} pathLength={1} className="pulse" style={{ animationDelay: `${0.5 + i * 0.3}s` }} />
                      <circle cx={lines.ends[i][0]} cy={lines.ends[i][1]} r="7" className="end" style={{ scale: ease(span(p, 0.5 + i * 0.035, 0.56 + i * 0.035)) }} />
                      <g className="parcel" style={{ offsetPath: `path("${d}")`, offsetDistance: `${k * 100}%`, opacity: k > 0 && k < 1 ? 1 : 0 }}>
                        <rect x="-15" y="-19" width="30" height="38" rx="4" />
                        <path d="M-8 -9H8M-8 -1H8M-8 7H3" />
                      </g>
                    </g>
                  )
                })}
              </svg>
            )}
          </div>
          <ol className="fn-steps">
            {steps.map((name, i) => (
              <li key={name} className={i === step ? "on" : i < step ? "done" : ""}>
                <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => { setTouched(true); setDocs(null); go(i) }}><i>{i + 1}</i>{t(name)}</button>
              </li>
            ))}
          </ol>
          <div className="fn-act">
            <Btn a="svc1" className="btn">{t("Explore finance options|ಹಣಕಾಸು ಆಯ್ಕೆಗಳು")}<Icon name="arrow" /></Btn>
            <Btn a="#project-report"><Icon name="file-text" /><span>{t("Prepare a project report|ಯೋಜನಾ ವರದಿ ಸಿದ್ಧಪಡಿಸಿ")}</span></Btn>
          </div>
        </div>
      </div>
    </section>
  )
}

/** The folder fills with papers during "Attach documents"; the coin rolls in with the amount. */
function Folder({ p }: { p: number }) {
  const drop = (i: number) => ease(span(p, 0.27 + i * 0.06, 0.37 + i * 0.06))
  const coin = ease(span(p, 0.06, 0.22))
  const sheet = (i: number, x: number, turn: number) => {
    const k = drop(i)
    return { transform: `translate(${x}px, ${(1 - k) * -96}px) rotate(${turn * k}deg)`, opacity: Math.min(1, k * 3) }
  }
  const send = ease(span(p, 0.66, 0.72)) * (1 - ease(span(p, 0.86, 0.94)))
  return (
    <svg className="fn-folder" viewBox="0 0 280 290" aria-hidden="true" style={{ "--send": send } as CSSProperties}>
      <defs>
        <linearGradient id="fn-back" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2a5fe6" /><stop offset="1" stopColor="#08257c" /></linearGradient>
        <linearGradient id="fn-front" x1="0" y1="0" x2=".7" y2="1"><stop stopColor="#4b86ff" /><stop offset=".45" stopColor="#1b52dd" /><stop offset="1" stopColor="#0a2f9e" /></linearGradient>
        <linearGradient id="fn-sheet" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#ccd9f3" /></linearGradient>
        <linearGradient id="fn-gold" x1=".1" y1="0" x2=".9" y2="1"><stop stopColor="#ffe9a3" /><stop offset=".45" stopColor="#f6bd3a" /><stop offset="1" stopColor="#b97a10" /></linearGradient>
        <linearGradient id="fn-face" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e9a82a" /><stop offset=".5" stopColor="#ffd566" /><stop offset="1" stopColor="#d8921a" /></linearGradient>
        <radialGradient id="fn-glow"><stop stopColor="#2f73ff" stopOpacity=".95" /><stop offset="1" stopColor="#1546c9" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="136" cy="258" rx="136" ry="28" fill="url(#fn-glow)" />
      <g className="fn-body">
        <path d="M40 88q0-13 13-13h50q8 0 13 7l8 11h118q15 0 13 15l-13 126q-1 13-14 13H54q-14 0-14-14z" fill="url(#fn-back)" />
        <path d="M40 101V88q0-13 13-13h50q8 0 13 7l8 11h118q15 0 13 15" fill="none" stroke="#6f9dff" strokeWidth="1.5" />
        <g className="fn-sheet" style={sheet(0, -14, -7)}><path d="M82 32h100q6 0 6 6v170H76V38q0-6 6-6z" fill="#b9caee" /></g>
        <g className="fn-sheet" style={sheet(1, 22, 12)}><path d="M82 34h100q6 0 6 6v170H76V40q0-6 6-6z" fill="#d7e2f8" /></g>
        <g className="fn-sheet" style={sheet(2, 4, 6)}>
          <path d="M80 22h88l26 26v160H74V28q0-6 6-6z" fill="url(#fn-sheet)" />
          <path d="M168 22v20q0 6 6 6h20z" fill="#a9bde6" />
          <path d="M94 54h58M94 72h80M94 90h80M94 108h50" stroke="#3b74e6" strokeWidth="6.5" strokeLinecap="round" />
        </g>
        <path d="M12 134q-2-15 13-15h66q8 0 13 6l9 10h112q15 0 13 15l-13 98q-2 15-17 15H40q-14 0-16-14z" fill="url(#fn-front)" />
        <path d="M13 139l-1-5q-2-15 13-15h66q8 0 13 6l9 10h112q15 0 13 15l-1 5" fill="none" stroke="#a3c3ff" strokeWidth="2" strokeLinecap="round" />
        <g className="fn-coin" style={{ transform: `translate(${(1 - coin) * 120}px, 0) rotate(${(1 - coin) * 300}deg)`, opacity: Math.min(1, coin * 4) }}>
          <circle cx="164" cy="216" r="49" fill="#9a620a" />
          <circle cx="160" cy="214" r="49" fill="url(#fn-gold)" />
          <circle cx="160" cy="214" r="38" fill="url(#fn-face)" stroke="#a86c0e" strokeWidth="2" />
          <path d="M143 194h35M143 207h35M147 194c30 0 30 25 2 25l25 23" fill="none" stroke="#8a5607" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" transform="translate(1 2)" />
          <path d="M143 194h35M143 207h35M147 194c30 0 30 25 2 25l25 23" fill="none" stroke="#fff0bd" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  )
}

/** Fine lines in two corners. They spread a little as the section moves. */
function Waves({ p }: { p: number }) {
  const lines = Array.from({ length: 13 }, (_, i) => `M${-20 + i * 5} ${300 - i * 9}C${70 + i * 9} ${210 - i * (5 + p * 5)} ${120 + i * 12} ${130 - i * (2 + p * 4)} ${250 + i * 14} ${-20 - i * 3}`)
  return (
    <>
      {["a", "b"].map((side) => (
        <svg key={side} className={`fn-wave ${side}`} viewBox="0 0 400 300" aria-hidden="true">{lines.map((d, i) => <path key={i} d={d} />)}</svg>
      ))}
    </>
  )
}
