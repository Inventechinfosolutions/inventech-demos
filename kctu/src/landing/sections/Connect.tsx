import { useState } from "react"
import { categories, myRequirements, quotes, requirements, stages } from "../content/linkages"
import { CardScene } from "../engine/CardScene"
import { useLanding } from "../engine/context"
import { useMedia } from "../engine/progress"
import { scenes } from "../engine/scenes"
import { Btn, Icon, Select, Tabs } from "../ui"

// Progress at which each of the five stages lights up, once the card is in place.
const STAGES = [0.56, 0.65, 0.74, 0.83, 0.92]

/** Buyer and supplier matching: a short film, then one card seen from both sides. */
export function Connect() {
  return <CardScene id="connect" long={scenes.connect} short={scenes.connectShort} card={(p) => <MatchCard reached={STAGES.filter((s) => p >= s).length} />} />
}

/** `reached` is how many stages of the first requirement scrolling has played so far. */
function MatchCard({ reached }: { reached: number }) {
  const { t } = useLanding()
  const narrow = useMedia("(max-width: 700px)")
  const [tab, setTab] = useState(0)
  const [category, setCategory] = useState("")
  const [district, setDistrict] = useState("")
  const [picked, setPicked] = useState(0)
  const [mine, setMine] = useState(0)
  // Once the visitor uses the card, scrolling no longer changes it.
  const [taken, setTaken] = useState(false)
  const own = <A,>(set: (v: A) => void) => (v: A) => {
    setTaken(true)
    set(v)
  }

  const supplier = tab === 0
  const list = requirements.filter((r) => (!category || r.category === category) && (!district || r.district === district))
  const item = list.find((r) => r === requirements[picked]) ?? list[0]
  const order = myRequirements[mine]
  const played = (stage: number, first: boolean) => (first && !taken ? reached : stage)
  const stage = supplier ? (item ? played(item.stage, item === requirements[0]) : 0) : played(order.stage, mine === 0)

  const detail = supplier ? (
    item && (
      <>
        <h4>{t(item.name)}</h4>
        <dl>
          {[
            ["Details|ವಿವರ", item.spec],
            ["Place of delivery|ವಿತರಣೆ", item.deliver],
            ["Category|ವರ್ಗ", item.category],
            ["Your quotation|ನಿಮ್ಮ ದರ", stage >= 3 ? item.quote : "Not submitted|ಇನ್ನೂ ಕಳುಹಿಸಿಲ್ಲ"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{t(k)}</dt>
              <dd>{t(v)}</dd>
            </div>
          ))}
        </dl>
      </>
    )
  ) : (
    <>
      <h4>{t(order.name)}</h4>
      {order.quoted ? (
        <div className="table-scroll" tabIndex={0} role="region" aria-label={t("Quotations received|ಬಂದಿರುವ ದರಪಟ್ಟಿಗಳು")}>
          <table>
            <thead>
              <tr>
                {["Supplier|ಪೂರೈಕೆದಾರ", "Price per piece|ಪ್ರತಿ ಬಿಡಿಭಾಗದ ಬೆಲೆ", "Time|ಅವಧಿ", "Status|ಸ್ಥಿತಿ"].map((h) => (
                  <th key={h} scope="col">{t(h)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {quotes.map(([who, price, time], i) => (
                <tr key={who}>
                  <th scope="row">{t(who)}</th>
                  <td>{price}</td>
                  <td>{t(time)}</td>
                  <td>{t(stage < 4 ? "Received|ಬಂದಿದೆ" : i ? "Reviewed|ಪರಿಶೀಲಿಸಲಾಗಿದೆ" : stage < 5 ? "Shortlisted|ಆಯ್ಕೆಪಟ್ಟಿಯಲ್ಲಿದೆ" : "Selected|ಆಯ್ಕೆಯಾಗಿದೆ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="notice">{t("No quotations received. Matching suppliers will be able to view this requirement.|ಇನ್ನೂ ದರಪಟ್ಟಿ ಬಂದಿಲ್ಲ. ಹೊಂದುವ ಪೂರೈಕೆದಾರರಿಗೆ ಈ ಬೇಡಿಕೆ ಕಾಣಿಸುತ್ತದೆ.")}</p>
      )}
    </>
  )

  const panel = (supplier ? item : order) && (
    <div className="match-detail">
      {detail}
      <ol className="deal-steps">
        {stages.map(([label], i) => (
          <li key={label} className={i < stage ? "past" : ""} aria-current={i === stage - 1 ? "step" : undefined}>{t(label)}</li>
        ))}
      </ol>
      <p className="stage-note">{t(stages[Math.max(0, stage - 1)][1])}</p>
      <div className="match-act">
        <Btn a="svc2" className="btn">
          {t(!supplier ? "Publish a requirement|ಬೇಡಿಕೆ ಪ್ರಕಟಿಸಿ" : stage < 3 ? "Express interest|ಆಸಕ್ತಿ ತಿಳಿಸಿ" : "See how it works|ಹೇಗೆ ನಡೆಯುತ್ತದೆ ನೋಡಿ")}
        </Btn>
        <small>{t("Opens the guide. Nothing is sent in this demo.|ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯುತ್ತದೆ. ಈ ಡೆಮೊದಲ್ಲಿ ಏನೂ ಕಳುಹಿಸುವುದಿಲ್ಲ.")}</small>
      </div>
    </div>
  )

  const row = (name: string, sub: string, on: boolean, pick: () => void) => (
    <li key={name}>
      <button type="button" className={on ? "on" : ""} aria-pressed={on} onClick={pick}>
        <span>
          <b>{t(name)}</b>
          <small>{sub}</small>
        </span>
        <Icon name="chevron-right" />
      </button>
      {narrow && on && panel}
    </li>
  )

  return (
    <div className="match-card">
      <header>
        <h3>{t("One requirement, more business opportunities|ಒಂದು ಬೇಡಿಕೆ, ಹೆಚ್ಚು ವ್ಯಾಪಾರ ಅವಕಾಶಗಳು")}</h3>
      </header>
      <div className="match-bar">
        <Tabs items={["I am a supplier|ನಾನು ಪೂರೈಕೆದಾರ", "I am a buyer|ನಾನು ಖರೀದಿದಾರ"]} value={tab} onChange={own(setTab)} label="Your role|ನಿಮ್ಮ ಪಾತ್ರ" idBase="match" />
        {supplier && (
          <>
            <Select label="Product category|ಉತ್ಪನ್ನ ವರ್ಗ" value={category} onChange={own(setCategory)} options={categories} any="All categories|ಎಲ್ಲಾ ವರ್ಗಗಳು" />
            <Select label="District|ಜಿಲ್ಲೆ" value={district} onChange={own(setDistrict)} options={requirements.map((r) => r.district)} any="All districts|ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು" />
          </>
        )}
      </div>
      <div className="match-body" role="tabpanel" id="match-panel" aria-labelledby={`match-tab-${tab}`}>
        <ul className="match-rows">
          {supplier
            ? list.map((r) => row(r.name, `${t(r.category)}, ${t(r.district)}`, r === item, () => own(setPicked)(requirements.indexOf(r))))
            : myRequirements.map((r, i) => row(r.name, t(r.state), i === mine, () => own(setMine)(i)))}
          {supplier && !list.length && <li className="notice">{t("No sample requirement matches. Change the category or district.|ಹೊಂದುವ ಮಾದರಿ ಬೇಡಿಕೆ ಇಲ್ಲ. ವರ್ಗ ಅಥವಾ ಜಿಲ್ಲೆ ಬದಲಿಸಿ.")}</li>}
        </ul>
        {!narrow && panel}
      </div>
    </div>
  )
}
