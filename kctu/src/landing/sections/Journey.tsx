import { useEffect, useRef, useState, type CSSProperties } from "react"
import { audiences, journeys, type Demo, type Step } from "../content/ramp"
import { useLanding } from "../engine/context"
import { Icon, Sample, Tabs } from "../ui"

const at = (seconds: number) => ({ "--d": `${seconds.toFixed(2)}s` }) as CSSProperties

// A QR-like picture. It holds no data, so a phone cannot read anything from it.
const qr = Array.from({ length: 121 }, (_, i) => [i % 11, Math.floor(i / 11)]).filter(([x, y]) => !((x < 4 && y < 4) || (x > 6 && y < 4) || (x < 4 && y > 6)) && (x * 7 + y * 13 + x * y * 3) % 5 < 2)

function Qr() {
  const { t } = useLanding()
  return (
    <div className="jr-qr">
      <svg viewBox="0 0 120 170" aria-hidden="true">
        <rect x="16" y="2" width="88" height="166" rx="13" className="jr-phone" />
        <path d="M50 9h20" className="jr-line" />
        <g className="a-pop" style={at(0.3)}>
          {[[0, 0], [7, 0], [0, 7]].map(([x, y]) => (
            <g key={`${x}${y}`} transform={`translate(${32.500 + x * 5} ${50 + y * 5})`}>
              <rect x="1" y="1" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" />
              <rect x="6.500" y="6.500" width="7" height="7" />
            </g>
          ))}
          {qr.map(([x, y]) => <rect key={`${x}-${y}`} x={32.500 + x * 5} y={50 + y * 5} width="4.600" height="4.600" />)}
        </g>
        <path className="jr-corner a-in" style={at(0.9)} d="M26 56V44h12M82 44h12v12M94 100v12H82M38 112H26v-12" />
        <rect className="jr-scan" style={at(1.2)} x="26" y="44" width="68" height="3" rx="1.500" />
      </svg>
      <p className="a-in" style={at(0.5)}>
        <b>{t("Your event QR code|ನಿಮ್ಮ ಕಾರ್ಯಕ್ರಮದ ಕ್ಯೂಆರ್ ಕೋಡ್")}</b>
        {t("The organiser scans it at the entrance.|ಆಯೋಜಕರು ಪ್ರವೇಶದಲ್ಲಿ ಸ್ಕ್ಯಾನ್ ಮಾಡುತ್ತಾರೆ.")}
      </p>
    </div>
  )
}

function Stars({ onTouch }: { onTouch: () => void }) {
  const { t } = useLanding()
  const [rating, setRating] = useState(0)
  return (
    <div className="jr-form">
      <div className="jr-stars" role="group" aria-label={t("Example rating|ಮಾದರಿ ರೇಟಿಂಗ್")}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={n <= (rating || 5)}
            aria-label={t(`${n} of 5 stars|5 ರಲ್ಲಿ ${n} ನಕ್ಷತ್ರ`)}
            className={rating ? (n <= rating ? "lit" : "") : "auto"}
            style={at(0.5 + n * 0.22)}
            onClick={() => {
              setRating(n)
              onTouch()
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.500 2.900 6 6.600.9-4.800 4.600 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.9z" /></svg>
          </button>
        ))}
      </div>
      <p className="jr-field wide"><small>{t("Comment|ಅಭಿಪ್ರಾಯ")}</small><b className="a-type" style={at(1.9)}>{t("Clear and useful for our shop floor.|ನಮ್ಮ ಘಟಕಕ್ಕೆ ಸ್ಪಷ್ಟ ಮತ್ತು ಉಪಯುಕ್ತ.")}</b></p>
      <span className="jr-btn a-press" style={at(3)}>{t("Submit|ಸಲ್ಲಿಸಿ")}</span>
    </div>
  )
}

function Certificate() {
  const { t } = useLanding()
  return (
    <div className="jr-cert a-up">
      <svg viewBox="0 0 300 168" role="img" aria-label={t("Sample certificate|ಮಾದರಿ ಪ್ರಮಾಣಪತ್ರ")}>
        <rect width="300" height="168" rx="6" fill="#fffdf7" />
        <text x="150" y="104" className="jr-mark" transform="rotate(-18 150 92)">SAMPLE</text>
        <rect x="8" y="8" width="284" height="152" rx="3" pathLength="1" className="a-draw" style={at(0.4)} fill="none" stroke="#c08a2e" strokeWidth="2" />
        <text x="150" y="38" className="jr-c1">{t("Certificate of participation|ಭಾಗವಹಿಸುವಿಕೆ ಪ್ರಮಾಣಪತ್ರ")}</text>
        <text x="150" y="74" className="jr-c2 a-in" style={at(1.3)}>{t("Example Participant|ಮಾದರಿ ಭಾಗವಹಿಸುವವರು")}</text>
        <path d="M80 84h140" stroke="#d9c49a" />
        <text x="150" y="104" className="jr-c3 a-in" style={at(1.8)}>{t("LEAN manufacturing training|ಲೀನ್ ಉತ್ಪಾದನಾ ತರಬೇತಿ")}</text>
        <g className="a-pop" style={at(2.300)}>
          <path d="m143 138-5 16 12-5 12 5-5-16" fill="#c08a2e" />
          <circle cx="150" cy="130" r="12" fill="#e9b44c" />
          <path d="m145 130 4 4 7-8" fill="none" stroke="#fff" strokeWidth="2.500" />
        </g>
      </svg>
      <span className="jr-btn a-press" style={at(2.900)}><Icon name="download" />{t("Download|ಡೌನ್‌ಲೋಡ್")}</span>
    </div>
  )
}

function Scene({ demo, onTouch }: { demo: Demo; onTouch: () => void }) {
  const { t } = useLanding()
  switch (demo.kind) {
    case "qr":
      return <Qr />
    case "stars":
      return <Stars onTouch={onTouch} />
    case "certificate":
      return <Certificate />
    case "form":
      return (
        <div className="jr-form">
          {demo.fields.map(([label, value], i) => (
            <p key={label} className="jr-field a-in" style={at(0.15 + i * 0.12)}><small>{t(label)}</small><b className="a-type" style={at(0.6 + i * 0.7)}>{t(value)}</b></p>
          ))}
          <span className="jr-btn a-press" style={at(2.900)}>{t(demo.button)}</span>
        </div>
      )
    case "list":
      return (
        <div className="jr-list">
          <b>{t(demo.title)}</b>
          <ul>
            {demo.items.map((item, i) => (
              <li key={item} className="a-in" style={at(0.15 + i * 0.1)}>
                {t(item)}
                <span className="a-pop" style={at(0.9 + i * 0.5)}><Icon name="circle-check" />{t(demo.mark)}</span>
              </li>
            ))}
          </ul>
          {demo.button && <span className="jr-btn a-press" style={at(2.900)}>{t(demo.button)}</span>}
        </div>
      )
    case "track":
      return (
        <ol className="jr-track">
          {demo.stages.map((stage, i) => (
            <li key={stage}>
              <i className="a-lit" style={at(0.5 + i * 1.2)}><Icon name="circle-check" /></i>
              <b>{t(stage)}</b>
              {i < demo.stages.length - 1 && <em><i className="a-fill" style={at(0.8 + i * 1.2)} /></em>}
            </li>
          ))}
        </ol>
      )
    case "bars":
      return (
        <div className="jr-bars">
          <b>{t(demo.title)}</b>
          {demo.bars.map(([label, percent, value], i) => (
            <p key={label}>
              <span>{t(label)}</span>
              <strong className="a-in" style={at(1.1 + i * 0.5)}>{value}</strong>
              <em><i style={{ width: `${percent}%` }}><i className="a-fill" style={at(0.4 + i * 0.5)} /></i></em>
            </p>
          ))}
        </div>
      )
  }
}

/** The four steps for each audience, played as a short example. It never sends anything. */
export function Journey() {
  const { t, motionOn } = useLanding()
  const [who, setWho] = useState(0)
  const [step, setStep] = useState(0)
  // "auto" moves on by itself, "manual" stays on the chosen step, "done" has reached the end.
  const [mode, setMode] = useState<"auto" | "manual" | "done">("auto")
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  // Counts restarts, so choosing the same step again plays it again.
  const [run, setRun] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const steps: Step[] = journeys[who]
  const now = steps[step]
  const last = steps.length - 1
  const auto = motionOn && mode === "auto"

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    if (root.current) io.observe(root.current)
    return () => io.disconnect()
  }, [])

  const play = (i: number, next: typeof mode) => {
    setStep(i)
    setMode(next)
    setPaused(false)
    setRun((n) => n + 1)
  }
  const finish = () => (step < last ? play(step + 1, "auto") : setMode("done"))
  const running = auto && !paused

  return (
    <div className={`ws-how jr ${visible && !paused ? "" : "still"}`} ref={root}>
      <div className="jr-head">
        <h3>{t("How it works|ಇದು ಹೇಗೆ ನಡೆಯುತ್ತದೆ")}</h3>
        <Tabs glide items={audiences} value={who} onChange={(i) => { setWho(i); play(0, "auto") }} label="RAMP audience|ರ‍್ಯಾಂಪ್ ಬಳಕೆದಾರರು" idBase="ws" />
        <div className="jr-ctl">
          <button type="button" disabled={!step} onClick={() => play(step - 1, "manual")} aria-label={t("Previous step|ಹಿಂದಿನ ಹಂತ")}><Icon name="chevron-left" /></button>
          {motionOn && (
            <button type="button" className="jr-play" onClick={() => (mode === "done" ? play(0, "auto") : mode === "manual" ? play(step, "auto") : setPaused(!paused))}>
              <Icon name={mode === "done" ? "replay" : running ? "pause" : "play"} />
              {t(mode === "done" ? "Replay|ಮತ್ತೆ ನೋಡಿ" : running ? "Pause|ನಿಲ್ಲಿಸಿ" : "Play|ಆರಂಭಿಸಿ")}
            </button>
          )}
          <button type="button" disabled={step === last} onClick={() => play(step + 1, "manual")} aria-label={t("Next step|ಮುಂದಿನ ಹಂತ")}><Icon name="chevron-right" /></button>
        </div>
      </div>
      <div role="tabpanel" id="ws-panel" aria-labelledby={`ws-tab-${who}`}>
        <ol className="jr-steps" key={who}>
          {steps.map((s, i) => {
            const past = i < step || mode === "done"
            return (
              <li key={s.title} className={`${past ? "past" : ""} ${i === step ? "now" : ""}`}>
                <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => play(i, "manual")}>
                  <i><Icon name={past ? "check" : s.icon} /></i>
                  <b>{t(s.title)}</b>
                </button>
                {i < last && <em key={i === step ? run : "x"} className={i < step ? "full" : i === step && auto ? "run" : ""} />}
              </li>
            )
          })}
        </ol>
        <div className="jr-demo">
          <div className="jr-copy" key={`${who}${step}`}>
            <small>{t(`Step ${step + 1} of 4|ಹಂತ ${step + 1} / 4`)}</small>
            <h4>{t(now.title)}</h4>
            <p>{t(now.text)}</p>
            <Sample>{t("Preview with sample data|ಮಾದರಿ ಮಾಹಿತಿಯ ಮುನ್ನೋಟ")}</Sample>
          </div>
          <div className={`jr-stage k-${now.demo.kind}`} key={`${who}-${step}-${run}`}>
            <Scene demo={now.demo} onTouch={() => setMode("manual")} />
            <p className="jr-done a-pop" style={at(3.5)}><Icon name="circle-check" />{t(now.done)}</p>
          </div>
          {auto && <i className="jr-clock" key={`c${who}-${step}-${run}`} onAnimationEnd={finish} />}
        </div>
      </div>
    </div>
  )
}
