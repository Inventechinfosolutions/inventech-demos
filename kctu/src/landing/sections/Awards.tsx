import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import trophy from "../assets/trophy.webp"
import { awardCategories, awardChecks, awardCriteria, awardSteps } from "../content/linkages"
import { useLanding } from "../engine/context"
import { ease, span, useSteps } from "../engine/progress"
import { Btn, Icon } from "../ui"

const W = 1275
const H = 510
/** Progress at which each of the four steps has finished playing. */
const STOPS = [0.25, 0.5, 0.75, 1]
/** The category the example business applies for. */
const CHOSEN = "manufacturing"
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties

const icons: Record<keyof typeof awardCategories, ReactNode> = {
  innovation: <path d="M16 7a7 7 0 0 0-4 12.7c1 .8 1.5 1.600 1.500 2.800h5c0-1.200.5-2 1.500-2.800A7 7 0 0 0 16 7zM13.500 25.500h5M14.500 28.500h3M13.500 14l2.500 2.500 2.500-2.500M16 16.500v6M16 2v1.500M5 13.500h1.500M25.500 13.500H27M8 5.500l1 1M24 5.500l-1 1" />,
  manufacturing: <path d="M4 28V14l7 5v-5l7 5v-5l4 3 1-12h4l1 23M2.500 28h27M9 23.500h2M15 23.500h2M21 23.500h2" />,
  sustainability: <path d="M7 25C5 13 13 6 27 5c1 14-6 21-17 19M5 28c2-7 7-12 14-15M12 19v-5M11 20h6" />,
  women: <path d="M20.500 15a4.500 4.500 0 1 1-9 0 4.500 4.500 0 0 1 9 0zM7 29c0-5 4-7.500 9-7.500s9 2.500 9 7.500zM16 2l1 2.100 2.300.3-1.700 1.600.4 2.300-2-1.100-2 1.100.4-2.300-1.700-1.600 2.300-.3zM7 6.500l.8 1.700 1.900.3-1.400 1.300.3 1.900-1.600-.9-1.600.9.3-1.900-1.400-1.300 1.900-.3zM25 6.500l.8 1.700 1.900.3-1.400 1.300.3 1.900-1.600-.9-1.600.9.3-1.900-1.400-1.300 1.900-.3z" />,
}

/** Slow gold dust over the right half of the picture. Runs only while `playing`. */
function Dust({ playing }: { playing: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const time = useRef(0)
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d")
    if (!ctx || !playing) return
    const rand = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5) % 1
    const specks = Array.from({ length: 70 }, (_, i) => ({ x: 0.5 + rand(i + 1) * 0.5, y: rand(i + 101), r: 0.7 + rand(i + 201) * 1.7, speed: 0.012 + rand(i + 301) * 0.03, phase: rand(i + 401) * 6 }))
    let last = performance.now()
    let id = requestAnimationFrame(function draw(now) {
      time.current += Math.max(0, Math.min(0.05, (now - last) / 1000))
      last = now
      ctx.clearRect(0, 0, W, H)
      ctx.fillStyle = "#ffd27a"
      for (const s of specks) {
        const y = (((s.y - time.current * s.speed) % 1) + 1) % 1
        const glow = 0.35 + 0.45 * Math.sin(time.current * 1.5 + s.phase)
        if (glow <= 0) continue
        ctx.globalAlpha = glow * Math.min(1, y * 5, (1 - y) * 5)
        ctx.beginPath()
        ctx.arc((s.x + Math.sin(time.current * 0.4 + s.phase) * 0.008) * W, y * H, s.r, 0, 7)
        ctx.fill()
      }
      id = requestAnimationFrame(draw)
    })
    return () => cancelAnimationFrame(id)
  }, [playing])
  return <canvas ref={canvas} width={W} height={H} />
}

const Screen = ({ on, children }: { on: boolean; children: ReactNode }) => (
  <div className={`aw-screen ${on ? "on" : ""}`} aria-hidden={!on}>
    {children}
  </div>
)

export function Awards() {
  const { t, motionOn } = useLanding()
  const root = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [seen, setSeen] = useState(false)
  const [paused, setPaused] = useState(false)
  const { p, step, go, pinned } = useSteps(root, STOPS)
  // The card fills the panel for each step, then shrinks at the end to uncover the trophy.
  const reveal = ease(span(p, 0.82, 0.95))
  const playing = motionOn && visible && !paused && reveal > 0

  useEffect(() => {
    if (!root.current) return
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting)
        if (e.intersectionRatio >= 0.2) setSeen(true)
      },
      { threshold: [0, 0.2] },
    )
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  const [before, gold] = t("Recognising enterprise *excellence.|ನಿಮ್ಮ ಉದ್ಯಮದ *ಸಾಧನೆಯನ್ನು ಸಂಭ್ರಮಿಸಿ.").split("*")
  return (
    <section id="awards" ref={root} style={pinned ? { height: "290vh" } : undefined} className={`awards ${pinned ? "pinned" : ""} ${seen ? "seen" : ""} ${playing ? "" : "still"}`} tabIndex={-1}>
      <div className="aw-stage wrap">
        <div className="aw-copy">
          <p className="aw-tag aw-in">{t("MSME Awards|ಎಂಎಸ್‌ಎಂಇ ಪ್ರಶಸ್ತಿ")} <span>{t("Coming soon|ಶೀಘ್ರದಲ್ಲಿ")}</span></p>
          <h2 className="aw-in" style={delay(0.1)}>{before}<em>{gold}</em></h2>
          <p className="aw-lead aw-in" style={delay(0.2)}>
            {t("Get recognised for your innovation, excellence and contribution to Karnataka's growth.|ನಿಮ್ಮ ನಾವೀನ್ಯತೆ, ಶ್ರೇಷ್ಠತೆ ಮತ್ತು ಕರ್ನಾಟಕದ ಬೆಳವಣಿಗೆಗೆ ನೀಡಿದ ಕೊಡುಗೆಗಾಗಿ ಗೌರವ ಪಡೆಯಿರಿ.")}
          </p>
          <ol className="aw-steps" aria-label={t("How it works|ಇದು ಹೇಗೆ ನಡೆಯುತ್ತದೆ")}>
            {awardSteps.map(({ title, text, icon }, i) => (
              <li key={title} className={i === step ? "on" : i < step ? "done" : ""} style={{ "--k": span(p, i * 0.25 + 0.03, i * 0.25 + 0.25) } as CSSProperties}>
                <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>
                  <i><Icon name={icon} /></i>
                  <span>
                    <b>{t(title)}</b>
                    <small>{t(text)}</small>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="aw-go aw-in" style={delay(0.5)}>
            <Btn a="svc8" className="btn">{t("Explore MSME Awards|ಎಂಎಸ್‌ಎಂಇ ಪ್ರಶಸ್ತಿ ನೋಡಿ")}</Btn>
          </div>
        </div>
        <div className="aw-show" style={{ "--r": reveal } as CSSProperties}>
          <div className={`aw-frame ${reveal > 0 ? "on" : ""}`}>
            <div className="aw-pic" aria-hidden="true">
              <div className="aw-zoom">
                <img src={trophy} alt="" width={1983} height={793} loading="lazy" />
                <img className="aw-shine" src={trophy} alt="" loading="lazy" />
                <div className="aw-beams"><i /><i /></div>
                <Dust playing={playing} />
                <div className="aw-spark" />
              </div>
            </div>
            <i className={`aw-halo ${p > 0.93 ? "on" : ""}`} />
            {motionOn && (
              <button type="button" className="aw-pause" onClick={() => setPaused(!paused)} aria-label={paused ? t("Play movement|ಚಲನೆ ಆರಂಭಿಸಿ") : t("Pause movement|ಚಲನೆ ನಿಲ್ಲಿಸಿ")}>
                <Icon name={paused ? "play" : "pause"} />
              </button>
            )}
          </div>
          <div className="aw-card aw-in" style={delay(0.35)}>
            <p className="aw-head">
              <b><Icon name={awardSteps[step].icon} />{t(awardSteps[step].title)}</b>
              <span>{t(`Step ${step + 1} of 4|ಹಂತ ${step + 1} / 4`)}</span>
            </p>
            <div className="aw-screens">
              <Screen on={step === 0}>
                <h3>{t("Award categories|ಪ್ರಶಸ್ತಿ ವರ್ಗಗಳು")} <small>({t("sample|ಮಾದರಿ")})</small></h3>
                <ul className="aw-cats">
                  {(Object.keys(awardCategories) as (keyof typeof awardCategories)[]).map((k) => (
                    <li key={k} className={k === CHOSEN && p > 0.13 ? "on" : ""}>
                      <svg viewBox="0 0 32 32" aria-hidden="true">{icons[k]}</svg>
                      {t(awardCategories[k])}
                    </li>
                  ))}
                </ul>
              </Screen>
              <Screen on={step === 1}>
                <h3>{t("Your application is verified|ನಿಮ್ಮ ಅರ್ಜಿ ಪರಿಶೀಲನೆ")}</h3>
                <ul className="aw-rows">
                  {awardChecks.map((c, i) => {
                    const done = p > 0.31 + i * 0.05
                    return (
                      <li key={c} className={done ? "on" : ""}>
                        <Icon name="circle-check" />
                        <b>{t(c)}</b>
                        <span>{t(done ? "Verified|ಪರಿಶೀಲಿಸಲಾಗಿದೆ" : "Pending|ಬಾಕಿ")}</span>
                      </li>
                    )
                  })}
                </ul>
              </Screen>
              <Screen on={step === 2}>
                <h3>{t("Evaluation criteria|ಮೌಲ್ಯಮಾಪನದಲ್ಲಿ ಏನು ನೋಡಲಾಗುತ್ತದೆ")}</h3>
                <ul className="aw-rows">
                  {awardCriteria.map((c, i) => {
                    const k = span(p, 0.53 + i * 0.05, 0.62 + i * 0.05)
                    return (
                      <li key={c} className={k === 1 ? "on" : ""} style={{ "--k": k } as CSSProperties}>
                        <Icon name="search" />
                        <b>{t(c)}</b>
                        <span>{t(k === 1 ? "Evaluated|ಪರಿಶೀಲಿಸಲಾಗಿದೆ" : "Under evaluation|ಪರಿಶೀಲನೆಯಲ್ಲಿ")}</span>
                      </li>
                    )
                  })}
                </ul>
              </Screen>
              <Screen on={step === 3 && reveal < 0.4}>
                <div className="aw-win aw-chosen">
                  <i><Icon name="award" /></i>
                  <div>
                    <h3>{t("Selected for recognition|ಗೌರವಕ್ಕೆ ಆಯ್ಕೆ")}</h3>
                    <p>{t(awardCategories[CHOSEN])}</p>
                  </div>
                </div>
              </Screen>
              <Screen on={reveal >= 0.4}>
                <div className="aw-win">
                  <i><Icon name="award" /></i>
                  <div>
                    <small>{t("Award presented to|ಪ್ರಶಸ್ತಿ ಪಡೆದವರು")}</small>
                    <h3>Sai Precision Engineering</h3>
                    <p>{t(awardCategories[CHOSEN])}</p>
                    <small>{t("Example only, not a real winner|ಉದಾಹರಣೆ ಮಾತ್ರ, ನಿಜವಾದ ವಿಜೇತರಲ್ಲ")}</small>
                  </div>
                </div>
              </Screen>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
