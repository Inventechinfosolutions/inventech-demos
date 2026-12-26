import { useRef, useState } from "react"
import { listingSteps, materialTypes, materials, wasteSteps } from "../content/linkages"
import { CardScene } from "../engine/CardScene"
import { useLanding } from "../engine/context"
import { seek, useMedia } from "../engine/progress"
import { scenes } from "../engine/scenes"
import { Btn, Sample, Select, Tabs } from "../ui"

// Progress at which each of the three steps slides in, once the card is in place.
const STEPS = [0.57, 0.72, 0.87]

/** Status of the first material after 1, 2 and 3 steps: beside the amount, in the list, and its colour. */
const STATUS: [string, string, string][] = [
  ["Available for pickup|ಸಂಗ್ರಹಕ್ಕೆ ಲಭ್ಯ", "Available|ಲಭ್ಯ", "open"],
  ["Recycler found|ಮರುಬಳಕೆದಾರರು ಸಿಕ್ಕಿದ್ದಾರೆ", "Match found|ಹೊಂದಾಣಿಕೆ ಸಿಕ್ಕಿದೆ", "matched"],
  ["Collection recorded|ಸಂಗ್ರಹ ದಾಖಲಾಗಿದೆ", "Completed|ಪೂರ್ಣಗೊಂಡಿದೆ", "done"],
]
const AGREED: [string, string, string] = ["Pickup agreed|ಸಂಗ್ರಹಕ್ಕೆ ಒಪ್ಪಿಗೆ", "Pickup agreed|ಸಂಗ್ರಹಕ್ಕೆ ಒಪ್ಪಿಗೆ", "matched"]

export function Waste() {
  return <CardScene id="waste" long={scenes.waste} short={scenes.wasteShort} card={(p, pinned) => <WasteCard reached={STEPS.filter((s) => p >= s).length} playing={pinned} />} />
}

/** `reached` is how many steps scrolling has played so far. When not `playing`, all steps simply show. */
function WasteCard({ reached, playing }: { reached: number; playing: boolean }) {
  const { t } = useLanding()
  const narrow = useMedia("(max-width: 700px)")
  const root = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState(0)
  const [type, setType] = useState("")
  const [district, setDistrict] = useState("")
  const [picked, setPicked] = useState(0)
  // The step the visitor picked where scrolling does not play the steps.
  const [chosen, setChosen] = useState(1)
  // Once the visitor filters or picks a material, "Find materials" keeps the steps reached so far, and scrolling no longer changes it.
  const [taken, setTaken] = useState<number | null>(null)
  const own = <A,>(set: (v: A) => void) => (v: A) => {
    setTaken((was) => was ?? (playing ? reached : 1))
    set(v)
  }

  const finding = tab === 1
  const step = playing ? Math.max(1, reached) : chosen
  const story = listingSteps[step - 1]
  const list = materials.filter((m) => (!type || m.type === type) && (!district || m.district === district))
  const item = list.find((m) => m === materials[picked]) ?? list[0]
  const free = !playing || (finding && taken !== null)
  const lit = !finding ? (playing ? reached : chosen) : free ? wasteSteps.length : reached
  const played = playing ? (taken ?? reached) : 1
  const status = (m: (typeof materials)[number]) =>
    m.agreed ? AGREED : STATUS[m === materials[0] ? Math.max(0, played - 1) : 0]
  const open = (m: (typeof materials)[number]) => status(m) === STATUS[0]

  /** Shows one step: by scrolling to it where scrolling plays the steps, or directly. */
  const goTo = (i: number) => {
    setTaken(null)
    setChosen(i + 1)
    const section = root.current?.closest("section")
    if (playing && section) seek(section, STEPS[i] + 0.06)
    else setTab(0)
  }

  const facts = (rows: [string, string][]) => (
    <dl>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{t(k)}</dt>
          <dd>{t(v)}</dd>
        </div>
      ))}
    </dl>
  )
  const act = (label: string) => (
    <div className="match-act">
      <Btn a="svc5" className="btn">{t(label)}</Btn>
      <small>{t("Opens the guide. Nothing is sent in this demo.|ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯುತ್ತದೆ. ಈ ಡೆಮೊದಲ್ಲಿ ಏನೂ ಕಳುಹಿಸುವುದಿಲ್ಲ.")}</small>
    </div>
  )

  const detail = item && (
    <div className="match-detail">
      <div className="amount">
        <p>{item.kg} <small>{t("kg|ಕೆಜಿ")}</small></p>
        <div>
          <h4>{t(item.name)}</h4>
          <div className="now">
            <b key={status(item)[0]} className={status(item)[2]}>{t(status(item)[0])}</b>
            {t(item.district)}
          </div>
        </div>
      </div>
      {facts([
        ["Source|ಮೂಲ", item.source],
        ["Condition|ಸ್ಥಿತಿ", item.condition],
        ["Listed by|ಪಟ್ಟಿ ಮಾಡಿದವರು", item.by],
        ["Pickup|ಸಂಗ್ರಹ", item.pickup],
      ])}
      <p className="who-can">{t(item.allowed)}</p>
      {act(!open(item) ? "See how it works|ಹೇಗೆ ನಡೆಯುತ್ತದೆ ನೋಡಿ" : "Express interest|ಆಸಕ್ತಿ ತಿಳಿಸಿ")}
    </div>
  )

  return (
    <div className="match-card waste-card" ref={root}>
      <header>
        <h3>{t(finding ? "Find materials your enterprise can reuse|ನಿಮ್ಮ ಉದ್ಯಮ ಮರುಬಳಸಬಹುದಾದ ವಸ್ತು ಹುಡುಕಿ" : story.heading)}</h3>
        <span><Sample>{t("Sample listings|ಮಾದರಿ ಪಟ್ಟಿ")}</Sample></span>
      </header>
      <div className="match-bar">
        <Tabs items={["List materials|ವಸ್ತು ಪಟ್ಟಿ ಮಾಡಿ", "Find materials|ವಸ್ತು ಹುಡುಕಿ"]} value={tab} onChange={setTab} label="What you want to do|ನೀವು ಮಾಡಬೇಕಾದುದು" idBase="waste" />
        {finding && (
          <>
            <Select label="Material type|ವಸ್ತುವಿನ ಪ್ರಕಾರ" value={type} onChange={own(setType)} options={materialTypes} any="All materials|ಎಲ್ಲಾ ವಸ್ತುಗಳು" />
            <Select label="District|ಜಿಲ್ಲೆ" value={district} onChange={own(setDistrict)} options={materials.map((m) => m.district)} any="All districts|ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು" />
          </>
        )}
      </div>
      <div className="match-body" role="tabpanel" id="waste-panel" aria-labelledby={`waste-tab-${tab}`}>
        {finding ? (
          <>
            {!narrow && (detail ?? <div />)}
            <ul className="match-rows">
              {list.map((m) => (
                <li key={m.name}>
                  <button type="button" className={m === item ? "on" : ""} aria-pressed={m === item} onClick={() => own(setPicked)(materials.indexOf(m))}>
                    <span>
                      <b>{t(m.name)}</b>
                      <small>{t(m.district)}</small>
                    </span>
                    <span className="stock">
                      <b>{m.kg} {t("kg|ಕೆಜಿ")}</b>
                      <small className={status(m)[2]}>{t(status(m)[1])}</small>
                    </span>
                  </button>
                  {narrow && m === item && detail}
                </li>
              ))}
              {!list.length && <li className="notice">{t("No sample material matches. Change the material type or district.|ಹೊಂದುವ ಮಾದರಿ ವಸ್ತು ಇಲ್ಲ. ವಸ್ತುವಿನ ಪ್ರಕಾರ ಅಥವಾ ಜಿಲ್ಲೆ ಬದಲಿಸಿ.")}</li>}
            </ul>
          </>
        ) : (
          <>
            <div className="match-detail" key={step}>
              <h4>{t(story.title)}</h4>
              {facts(story.facts)}
              <p className="who-can">{t(story.note)}</p>
              {act(story.action)}
            </div>
            <dl className="match-rows rules" key={`rules-${step}`}>
              {story.rules.map(([k, v]) => (
                <div key={k}>
                  <dt>{t(k)}</dt>
                  <dd>{t(v)}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </div>
      <ol className="strip">
        {wasteSteps.map(([title, text], i) => (
          <li key={title} className={`${i < lit ? "on" : ""} ${free || i < lit ? "shown" : ""}`} aria-current={i === lit - 1 ? "step" : undefined}>
            <button type="button" disabled={!free && i >= lit} onClick={() => goTo(i)}>
              <i aria-hidden="true">{i + 1}</i>
              <span>
                <b>{t(title)}</b>
                <small>{t(text)}</small>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
