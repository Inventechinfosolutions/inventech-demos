import { useRef, useState, type CSSProperties } from "react"
import { districts } from "../content/districts"
import { schemes, sectors, sizes, supports } from "../content/schemes"
import { useLanding } from "../engine/context"
import { ease, span, useSteps } from "../engine/progress"
import { Btn, Ext, Icon, Sample, Select, hl } from "../ui"

const labels = ["Sector|ಉದ್ಯಮ ಕ್ಷೇತ್ರ", "Enterprise category|ಉದ್ಯಮದ ವರ್ಗ", "District|ಜಿಲ್ಲೆ", "Assistance required|ಬೇಕಾದ ನೆರವು"]
const options = [sectors, sizes, districts.map((d) => d.name), supports]
const example = [sectors[0], sizes[0], "Mysuru|ಮೈಸೂರು", supports[0]]
const links: [label: string, action: string, icon: string][] = [
  ["Policies and approvals|ನೀತಿ ಮತ್ತು ಅನುಮೋದನೆ", "svc7", "landmark"],
  ["District support|ಜಿಲ್ಲಾ ನೆರವು", "svc6", "map-pin"],
  ["Women-led enterprises|ಮಹಿಳಾ ನೇತೃತ್ವದ ಉದ್ಯಮಗಳು", "prog4", "users-round"],
  ["Enterprise registrations|ಉದ್ಯಮ ನೋಂದಣಿ", "svc10", "user-round"],
]

// Scroll timeline: fields fill in, the button is pressed, then the results arrive.
const STOPS = [0.52, 0.62, 1]
const FILL = [0.12, 0.22, 0.32, 0.42]
const PRESS = 0.54
const RESULTS = 0.62

/** One pinned section with the heading on the left and one card on the right: the visitor's business, then the matching schemes. */
export function Schemes() {
  const { t } = useLanding()
  const root = useRef<HTMLElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const { p: raw, pinned } = useSteps(root, STOPS)
  const p = pinned ? raw : 1
  // Null until the visitor makes a choice. From then on scrolling no longer changes the form.
  const [own, setOwn] = useState<string[] | null>(null)
  const [open, setOpen] = useState(0)

  const values = own ?? example.map((v, i) => (p >= FILL[i] ? v : ""))
  const ready = own !== null || p >= RESULTS
  const [sector, size, , support] = values
  const results = schemes.filter(
    (s) => (!size || s.sizes.includes(sizes.indexOf(size))) && (!support || s.supports.includes(supports.indexOf(support))) && !(s.manufacturing && sector === sectors[5]),
  )

  const choose = (next: string[]) => {
    setOwn(next)
    setOpen(0)
  }
  const change = (i: number, value: string) => choose(values.map((v, j) => (j === i ? value : v)))
  // On a phone the results sit below the form, so bring them into view.
  const show = (next: string[]) => {
    choose(next)
    requestAnimationFrame(() => {
      list.current?.focus({ preventScroll: true })
      if (!pinned) list.current?.scrollIntoView({ block: "center" })
    })
  }
  const bar = (a: number, b: number) => ({ "--k": own ? 1 : span(p, a, b) }) as CSSProperties

  return (
    <section ref={root} id="schemes" className={`demo support ${pinned ? "pinned" : ""}`} style={pinned ? { height: "230vh" } : undefined} tabIndex={-1}>
      <div className="demo-stage wrap">
        <div className="offer">
          <p className="kicker">{t("Government schemes|ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು")}</p>
          <h2>{hl(t("Find Government schemes *for your enterprise.|ನಿಮ್ಮ ಉದ್ಯಮಕ್ಕೆ *ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ."))}</h2>
          <p>{t("Furnish your enterprise details to view the central schemes that may apply. Refer to the official scheme guidelines and documents before applying.|ಯಾವ ಕೇಂದ್ರ ಯೋಜನೆಗಳನ್ನು ಮೊದಲು ನೋಡಬೇಕೆಂದು ತಿಳಿಯಲು ನಿಮ್ಮ ಉದ್ಯಮದ ಬಗ್ಗೆ ತಿಳಿಸಿ. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ನಿಯಮ ಮತ್ತು ದಾಖಲೆ ಪರಿಶೀಲಿಸಿ.")}</p>
          <ul>
            {links.map(([label, a, icon]) => (
              <li key={a}>
                <Btn a={a}>
                  <Icon name={icon} />
                  {t(label)}
                </Btn>
              </li>
            ))}
          </ul>
        </div>

        <div className="finder-card">
          <form
            className="col about"
            style={bar(0, PRESS)}
            onSubmit={(e) => {
              e.preventDefault()
              show(own ?? example)
            }}
          >
            <h3>{t("Details of your enterprise|ನಿಮ್ಮ ಉದ್ಯಮದ ಬಗ್ಗೆ ತಿಳಿಸಿ")}</h3>
            {labels.map((label, i) => (
              <div key={label} className={values[i] ? "filled" : ""}>
                <Select label={label} value={values[i]} onChange={(v) => change(i, v)} options={options[i]} any="Any|ಯಾವುದಾದರೂ" />
              </div>
            ))}
            <button className={`btn ${!own && p >= PRESS && p < RESULTS + 0.06 ? "press" : ""}`}>{t("View applicable schemes|ಸೂಕ್ತ ಯೋಜನೆ ಹುಡುಕಿ")}</button>
          </form>

          <div className={`col found ${ready ? "ready" : ""}`} style={bar(PRESS, 0.9)} ref={list} tabIndex={-1}>
            <p className="count" aria-live={own ? "polite" : "off"}>
              {ready ? `${results.length} ${t("schemes to review|ಪರಿಶೀಲಿಸಬಹುದಾದ ಯೋಜನೆಗಳು")}` : t("Applicable schemes|ಸೂಕ್ತ ಯೋಜನೆಗಳು")}
              {ready && <Sample>{t("Indicative only|ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ")}</Sample>}
            </p>
            {!ready && <p className="waiting">{t("Applicable schemes will be listed here.|ನಿಮಗೆ ಹೊಂದುವ ಯೋಜನೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.")}</p>}
            {ready && !results.length && (
              <p className="notice">{t("None of the four schemes listed here is applicable. Change a selection, or contact your District Industries Centre.|ಇಲ್ಲಿರುವ ನಾಲ್ಕು ಯೋಜನೆಗಳಲ್ಲಿ ಯಾವುದೂ ಹೊಂದುವುದಿಲ್ಲ. ಒಂದು ಆಯ್ಕೆ ಬದಲಿಸಿ ಅಥವಾ ಜಿಲ್ಲಾ ಕೈಗಾರಿಕಾ ಕೇಂದ್ರವನ್ನು ಕೇಳಿ.")}</p>
            )}
            {ready && (
              <ul>
                {results.map((s, i) => {
                  const k = own ? 1 : ease(span(p, RESULTS + i * 0.07, RESULTS + 0.12 + i * 0.07))
                  return (
                    <li key={s.name} className={i === open ? "open" : ""} style={{ opacity: k, transform: `translateX(${(1 - k) * 48}px)`, visibility: k ? "visible" : "hidden" }}>
                      <button type="button" aria-expanded={i === open} onClick={() => setOpen(i === open ? -1 : i)}>
                        <span>
                          <b>{s.name}</b>
                          <small>{s.full}</small>
                        </span>
                        <Icon name="chevron-right" />
                      </button>
                      {i === open && (
                        <div>
                          <p>{t(s.benefit)}</p>
                          <dl>
                            <dt>{t("Eligibility|ಯಾರಿಗೆ")}</dt>
                            <dd>{t(s.who)}</dd>
                            <dt>{t("Documents required|ದಾಖಲೆಗಳು")}</dt>
                            <dd>{t(s.documents)}</dd>
                          </dl>
                          <Ext href={s.url} className="textlink">{t("Visit official website|ಅಧಿಕೃತ ತಾಣ ತೆರೆಯಿರಿ")}</Ext>
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
            {ready && results.length < schemes.length && (
              <button type="button" className="textlink" onClick={() => show(["", "", "", ""])}>
                {t("Explore all schemes|ಎಲ್ಲಾ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ")}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
