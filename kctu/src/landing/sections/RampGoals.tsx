import { useRef, useState } from "react"
import advice from "../assets/advice.webp"
import team from "../assets/ramp-team.webp"
import { interventions } from "../content/ramp"
import { useLanding } from "../engine/context"
import { useReveal } from "../engine/progress"
import { reel } from "../engine/scrub"
import { Btn, Icon } from "../ui"
import { ProgrammeIcon } from "./ProgrammeIcon"

/** One picture for each group in `interventions`, with the part to keep in view. */
const pictures: [src: string, focus: string][] = [
  [team, "36% 30%"],
  [reel("circuits", "webp"), "40% 50%"],
  [reel("handshake", "webp"), "72% 40%"],
  [advice, "38% 40%"],
  [reel("sewing", "webp"), "42% 50%"],
]
const first = interventions.map((_, i) => interventions.slice(0, i).reduce((n, [, items]) => n + items.length, 0))

/** RAMP in one screen: five pictures ask what to improve, and the chosen one opens to show its programmes. The pictures rise with the scroll, then the first one opens. */
export function RampGoals() {
  const { t } = useLanding()
  const strip = useRef<HTMLDivElement>(null)
  const { count, take, taken } = useReveal(strip, 100)
  const [chosen, setChosen] = useState(0)
  const open = taken || count >= 48 ? chosen : -1
  return (
    <section id="ramp" className="rg" tabIndex={-1}>
      <div className="wrap">
        <header>
          <div>
            <p className="rx-tag">{t("RAMP Programme|ರ‍್ಯಾಂಪ್ ಕಾರ್ಯಕ್ರಮ")}</p>
            <h2>{t("Building stronger MSMEs|ಕರ್ನಾಟಕದಾದ್ಯಂತ ಸದೃಢ")} <span>{t("across Karnataka|ಎಂಎಸ್‌ಎಂಇಗಳ ನಿರ್ಮಾಣ")}<em>.</em></span></h2>
          </div>
          <div>
            <p>{t("World Bank-assisted interventions for quality improvement, skill development and market access.|ಗುಣಮಟ್ಟ ಸುಧಾರಿಸಲು, ಕೌಶಲ ಬೆಳೆಸಲು ಮತ್ತು ಹೊಸ ಮಾರುಕಟ್ಟೆ ತಲುಪಲು ವಿಶ್ವ ಬ್ಯಾಂಕ್ ಬೆಂಬಲಿತ ತರಬೇತಿ ಮತ್ತು ಸೇವೆಗಳು.")}</p>
            <div className="rg-go">
              <Btn a="#events" className="btn"><Icon name="calendar" />{t("Find a workshop|ಕಾರ್ಯಾಗಾರ ಹುಡುಕಿ")}</Btn>
              <Btn a="svc9"><Icon name="info" />{t("About RAMP|ರ‍್ಯಾಂಪ್ ಬಗ್ಗೆ")}</Btn>
            </div>
          </div>
        </header>
        <div className="rg-ask">
          <h3>{t("Select an area of intervention|ನೀವು ಏನನ್ನು ಸುಧಾರಿಸಲು ಬಯಸುತ್ತೀರಿ?")}</h3>
          <Btn a="ramp-all"><Icon name="layout-grid" />{t("View all 17 interventions|ಎಲ್ಲಾ 17 ಮಧ್ಯಸ್ಥಿಕೆಗಳನ್ನು ನೋಡಿ")}</Btn>
        </div>
        <div className="rg-strip" ref={strip}>
          {interventions.map(([name, items], g) => (
            <div key={name} className={`rg-goal ${count >= 4 + g * 8 ? "in" : ""} ${open === g ? "open" : ""}`}>
              <img src={pictures[g][0]} alt="" loading="lazy" style={{ objectPosition: pictures[g][1] }} />
              <button type="button" className="rg-tab" aria-expanded={open === g} aria-controls={open === g ? "rg-list" : undefined} onClick={() => { setChosen(g); take() }}>
                <span>{t(name)}</span>
                <small>{t(`${items.length} interventions|${items.length} ಕಾರ್ಯಕ್ರಮ`)}</small>
                {open !== g && <Icon name="plus" />}
              </button>
              {open === g && (
                <ul id="rg-list" className={`rg-list ${items.length < 4 ? "few" : ""}`}>
                  {items.map(([item, about], i) => (
                    <li key={item} style={{ animationDelay: `${0.22 + i * 0.07}s` }}>
                      <Btn a={`ramp${first[g] + i}`}>
                        <i><ProgrammeIcon i={first[g] + i} /></i>
                        <span><b>{t(item)}</b>{t(about)}</span>
                        <Icon name="chevron-right" />
                      </Btn>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
