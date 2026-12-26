import { useCallback, useRef, useState } from "react"
import owner from "../assets/hero-owner.webp"
import { useLanding } from "../engine/context"
import { CinematicScene } from "../engine/CinematicScene"
import { ease, span } from "../engine/progress"
import { scenes } from "../engine/scenes"
import { Btn, Icon } from "../ui"

const popular: [string, string][] = [
  ["Machinery loan|ಯಂತ್ರ ಸಾಲ", "svc1"],
  ["Women-led schemes|ಮಹಿಳಾ ಯೋಜನೆ", "prog4"],
  ["ZED certification|ಝೆಡ್ ಪ್ರಮಾಣೀಕರಣ", "prog2"],
  ["Buyer linkages|ಖರೀದಿದಾರರು", "svc2"],
]

export function Hero() {
  const { t, run } = useLanding()
  const [query, setQuery] = useState("")
  const intro = useRef<HTMLDivElement>(null)
  const photo = useRef<HTMLDivElement>(null)

  const onProgress = useCallback((p: number) => {
    if (photo.current) photo.current.style.opacity = String(1 - ease(span(p, 0.08, 0.26)))
    const el = intro.current
    if (!el) return
    const out = ease(span(p, 0.04, 0.2))
    el.style.opacity = String(1 - out)
    el.style.transform = `translate3d(0,${-out * 60}px,0)`
    el.inert = out > 0.7
    el.parentElement!.style.setProperty("--intro", String(1 - out))
    const cue = el.nextElementSibling as HTMLElement | null
    if (cue) cue.style.opacity = String(1 - out)
  }, [])

  return (
    <CinematicScene id="top" config={scenes.hero} onProgress={onProgress}>
      <div className="hero-photo" ref={photo}>
        <img src={owner} alt={t("An entrepreneur checks a steel gear in her workshop|ಉದ್ಯಮಿಯೊಬ್ಬರು ತಮ್ಮ ಕಾರ್ಯಾಗಾರದಲ್ಲಿ ಉಕ್ಕಿನ ಗೇರ್ ಪರಿಶೀಲಿಸುತ್ತಿದ್ದಾರೆ")} width={1672} height={941} fetchPriority="high" />
      </div>
      <div className="hero-intro" ref={intro}>
        <p className="gov">{t("Government of Karnataka|ಕರ್ನಾಟಕ ಸರ್ಕಾರ")}</p>
        <h1>
          <span><i>{t("One Portal.|ಒಂದೇ ಪೋರ್ಟಲ್.")}</i></span>
          <span><i>{t("Every Opportunity|ನಿಮ್ಮ ಉದ್ಯಮಕ್ಕೆ")}</i></span>
          <span><i>{t("for Your Enterprise.|ಎಲ್ಲ ಅವಕಾಶಗಳು.")}</i></span>
        </h1>
        <p className="lede">
          {t("Avail Government schemes, access institutional credit, establish market linkages and grow your enterprise through the Karnataka MSME Portal.|ಕರ್ನಾಟಕ ಎಂಎಸ್‌ಎಂಇ ಪೋರ್ಟಲ್ ಮೂಲಕ ಸರ್ಕಾರಿ ಯೋಜನೆ, ಸಾಲ ಮತ್ತು ಖರೀದಿದಾರರನ್ನು ಹುಡುಕಿ ನಿಮ್ಮ ಉದ್ಯಮ ಬೆಳೆಸಿ.")}
        </p>
        <div className="actions">
          <Btn a="access0" className="btn gold">{t("Register with Udyam|ಉದ್ಯಮ್ ಮೂಲಕ ನೋಂದಣಿ")}</Btn>
          <Btn a="all" className="btn ghost">{t("Explore services|ಸೇವೆಗಳನ್ನು ನೋಡಿ")}</Btn>
        </div>
        <form
          className="search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            run(`search:${query}`)
          }}
        >
          <Icon name="search" />
          <input
            aria-label={t("Search services|ಸೇವೆ ಹುಡುಕಿ")}
            autoComplete="off"
            maxLength={100}
            placeholder={t("Which service does your enterprise require?|ಇಂದು ನಿಮ್ಮ ಉದ್ಯಮಕ್ಕೆ ಏನು ಬೇಕು?")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="btn">{t("Search|ಹುಡುಕಿ")}</button>
        </form>
        <div className="popular">
          <span>{t("Most searched:|ಜನಪ್ರಿಯ:")}</span>
          {popular.map(([label, a]) => (
            <Btn key={a} a={a}>{t(label)}</Btn>
          ))}
        </div>
      </div>
      <p className="scroll-cue">{t("Scroll to view the enterprise journey|ನಿಮ್ಮ ಉದ್ಯಮ ಪಯಣ ನೋಡಲು ಸ್ಕ್ರಾಲ್ ಮಾಡಿ")}</p>
    </CinematicScene>
  )
}
