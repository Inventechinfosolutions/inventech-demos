import { useEffect, useRef, useState, type ReactNode } from "react"
import { aboutTopics, contentStages } from "../content/about"
import { events, monthName } from "../content/events"
import { documents } from "../content/documents"
import { interventions, programmes as rampProgrammes } from "../content/ramp"
import { programmes, roles, searchServices, services } from "../content/services"
import { useLanding } from "../engine/context"
import { Btn, Ext, Icon } from "../ui"
import { DocumentInfo, ProgrammeInfo } from "./Drawers"
import { WorkshopList } from "./Events"
import { ProgrammeIcon } from "./ProgrammeIcon"

export type Pop =
  | { kind: "guide"; i: number }
  | { kind: "scheme"; i: number }
  | { kind: "search"; q: string }
  | { kind: "login" }
  | { kind: "access"; i: number }
  | { kind: "event"; i: number }
  | { kind: "ramp-all" }
  | { kind: "programme"; i: number }
  | { kind: "document"; i: number }
  | { kind: "workshops" }
  | { kind: "news" }
  | { kind: "about" }
  | { kind: "policies" }

export function Dialog({ pop, onClose }: { pop: Pop; onClose: () => void }) {
  const { t, motionOn } = useLanding()
  const ref = useRef<HTMLDialogElement>(null)
  const key = JSON.stringify(pop)
  const drawer = pop.kind === "programme" || pop.kind === "document"

  /** A drawer slides away before it closes. */
  const shut = () => {
    const d = ref.current
    if (!d) return
    if (!drawer || !motionOn) return d.close()
    d.classList.add("leaving")
    const out = d.animate({ transform: matchMedia("(max-width: 760px)").matches ? "translateY(100%)" : "translateX(100%)" }, { duration: 260, easing: "ease-in", fill: "forwards" })
    out.onfinish = () => {
      out.cancel()
      d.close()
    }
  }

  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = 0
  }, [key])

  const title = {
    guide: () => services[(pop as { i: number }).i][0],
    scheme: () => "Find a scheme|ಯೋಜನೆ ಹುಡುಕಿ",
    search: () => "All services|ಎಲ್ಲಾ ಸೇವೆಗಳು",
    login: () => "Login or register|ಪ್ರವೇಶ ಅಥವಾ ನೋಂದಣಿ",
    access: () => roles[(pop as { i: number }).i][0],
    event: () => events[(pop as { i: number }).i].name,
    programme: () => rampProgrammes[(pop as { i: number }).i].name,
    document: () => documents[(pop as { i: number }).i].title,
    "ramp-all": () => "17 RAMP interventions|17 ರ‍್ಯಾಂಪ್ ಮಧ್ಯಸ್ಥಿಕೆಗಳು",
    workshops: () => "All workshops|ಎಲ್ಲಾ ಕಾರ್ಯಾಗಾರಗಳು",
    news: () => "Government Orders and circulars|ಸರ್ಕಾರಿ ಪ್ರಕಟಣೆಗಳು",
    about: () => "About the portal|ಪೋರ್ಟಲ್ ಬಗ್ಗೆ",
    policies: () => "Website policies|ಜಾಲತಾಣ ನೀತಿಗಳು",
  }[pop.kind]()

  return (
    <dialog
      ref={ref}
      className={drawer ? "side-panel" : ""}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault()
        shut()
      }}
      onClick={(e) => {
        if (e.target === ref.current) shut()
      }}
    >
      <div className="dialog-head">
        <h2 id="dialog-title">{t(title)}</h2>
        <button type="button" aria-label={t("Close|ಮುಚ್ಚಿ")} autoFocus onClick={shut}>
          <Icon name="x" />
        </button>
      </div>
      <div className="dialog-body" key={key}>
        {body(pop)}
      </div>
    </dialog>
  )
}

function body(pop: Pop): ReactNode {
  switch (pop.kind) {
    case "guide":
      return <Guide i={pop.i} />
    case "scheme":
      return <Scheme i={pop.i} />
    case "search":
      return <Search q={pop.q} />
    case "login":
      return <Login />
    case "access":
      return <Access i={pop.i} />
    case "event":
      return <EventInfo i={pop.i} />
    case "ramp-all":
      return <Interventions />
    case "programme":
      return <ProgrammeInfo i={pop.i} />
    case "document":
      return <DocumentInfo i={pop.i} />
    case "workshops":
      return <WorkshopList />
    case "news":
      return <News />
    case "about":
      return <About />
    case "policies":
      return <Policies />
  }
}

/** All 17 interventions by group. Each opens its own drawer. */
function Interventions() {
  const { t } = useLanding()
  let n = -1
  return (
    <div className="rx-all">
      {interventions.map(([group, items]) => (
        <section key={group}>
          <h3>{t(group)}</h3>
          {items.map(([name]) => {
            n += 1
            return (
              <Btn key={name} a={`ramp${n}`}>
                <ProgrammeIcon i={n} />
                <b>{t(name)}</b>
                <Icon name="chevron-right" />
              </Btn>
            )
          })}
        </section>
      ))}
    </div>
  )
}

function Note() {
  const { t } = useLanding()
  return <p className="notice">{t("Portal preview. No application or personal data is submitted here.|ಮಾದರಿ ಪೋರ್ಟಲ್. ಇಲ್ಲಿ ಅರ್ಜಿ ಅಥವಾ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಸಲ್ಲಿಕೆಯಾಗುವುದಿಲ್ಲ.")}</p>
}

export function ServiceItem({ i }: { i: number }) {
  const { t } = useLanding()
  const s = services[i]
  return (
    <Btn a={`svc${i}`} className="row-item">
      <Icon name={s[4]} />
      <span>
        <b>{t(s[0])}</b>
        <small>{t(s[1])}</small>
      </span>
      <Icon name="chevron-right" />
    </Btn>
  )
}

function AllServices() {
  const { t } = useLanding()
  return (
    <Btn a="all" className="textlink">
      {t("View all services|ಎಲ್ಲಾ ಸೇವೆಗಳು")}
    </Btn>
  )
}

function Guide({ i }: { i: number }) {
  const { t } = useLanding()
  const s = services[i]
  const contact = <Btn a="#contact" className="btn">{t("Contact KCTU|ಕೆಸಿಟಿಯು ಸಂಪರ್ಕ")}</Btn>
  const action: ReactNode[] = [
    <Btn a="#schemes" className="btn">{t("Open the scheme finder|ಯೋಜನೆ ಹುಡುಕಾಟ")}</Btn>,
    <><Btn a="#finance" className="btn">{t("View a sample application|ಮಾದರಿ ವಿನಂತಿ")}</Btn><Btn a="prog1" className="textlink">{t("Credit guarantee support|ಸಾಲ ಖಾತರಿ ನೆರವು")}</Btn></>,
    <Btn a="#connect" className="btn">{t("Follow a sample enquiry|ಮಾದರಿ ವಿಚಾರಣೆ")}</Btn>,
    <Btn a="#project-report" className="btn">{t("Try the sample report|ಮಾದರಿ ವರದಿ")}</Btn>,
    <Btn a="#events" className="btn">{t("See sample events|ಮಾದರಿ ಕಾರ್ಯಕ್ರಮಗಳು")}</Btn>,
    <Btn a="#waste" className="btn">{t("See a sample listing|ಮಾದರಿ ಪಟ್ಟಿ")}</Btn>,
    <><Btn a="#providers" className="btn">{t("Find experts|ತಜ್ಞರನ್ನು ಹುಡುಕಿ")}</Btn><Btn a="#contact" className="textlink">{t("Contact KCTU|ಕೆಸಿಟಿಯು ಸಂಪರ್ಕ")}</Btn></>,
    <Ext href="https://investkarnataka.co.in/">{t("Invest Karnataka|ಇನ್ವೆಸ್ಟ್ ಕರ್ನಾಟಕ")}</Ext>,
    <Btn a="#awards" className="btn">{t("MSME Awards|ಎಂಎಸ್‌ಎಂಇ ಪ್ರಶಸ್ತಿ")}</Btn>,
    <Btn a="#ramp" className="btn">{t("View the 17 interventions|17 ಮಧ್ಯಸ್ಥಿಕೆಗಳು")}</Btn>,
    <Ext href="https://udyamregistration.gov.in/">{t("Open official Udyam site|ಉದ್ಯಮ್ ಜಾಲತಾಣ ತೆರೆಯಿರಿ")}</Ext>,
    <Btn a="#platform" className="btn">{t("See the channels|ಮಾಧ್ಯಮಗಳನ್ನು ನೋಡಿ")}</Btn>,
    <><Ext href="https://ipgrs.karnataka.gov.in/">iPGRS Karnataka</Ext>{contact}</>,
  ]
  return (
    <>
      <p>{t(s[2])}</p>
      <ul>
        {s.slice(5).map((x) => (
          <li key={x}>{t(x)}</li>
        ))}
      </ul>
      <div className="actions">{action[i]}</div>
      <Note />
      <AllServices />
    </>
  )
}

function Scheme({ i }: { i: number }) {
  const { t } = useLanding()
  const [, name, about, url] = programmes[i]
  return (
    <>
      <div className="chips">
        {programmes.map(([goal], j) => (
          <Btn key={goal} a={`prog${j}`} className={`chip ${j === i ? "on" : ""}`}>
            {t(goal)}
          </Btn>
        ))}
      </div>
      <h3>{name}</h3>
      <p>{t(about)}</p>
      <div className="actions">
        <Ext href={url}>{t("Visit official website|ಅಧಿಕೃತ ಜಾಲತಾಣ ನೋಡಿ")}</Ext>
        <Btn a="#schemes" className="textlink">{t("Filter by your enterprise|ನಿಮ್ಮ ಉದ್ಯಮಕ್ಕೆ ತಕ್ಕಂತೆ")}</Btn>
      </div>
      <p className="notice">
        {t("This guide is indicative. Confirm current eligibility and last dates with the implementing agency.|ಇದು ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ಅರ್ಹತೆ ಮತ್ತು ಗಡುವನ್ನು ಅಧಿಕೃತ ಸಂಸ್ಥೆಯೊಂದಿಗೆ ದೃಢಪಡಿಸಿ.")}
      </p>
    </>
  )
}

function Search({ q }: { q: string }) {
  const { t } = useLanding()
  const [value, setValue] = useState(q)
  const ids = searchServices(value)
  return (
    <>
      <div className="search">
        <Icon name="search" />
        <input
          autoFocus
          maxLength={100}
          aria-label={t("Search services|ಸೇವೆ ಹುಡುಕಿ")}
          placeholder={t("Search by service or keyword|ಸೇವೆ ಅಥವಾ ಪದ ಹುಡುಕಿ")}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
      <div aria-live="polite">
        {ids.length ? (
          ids.map((i) => <ServiceItem key={i} i={i} />)
        ) : (
          <>
            <p className="notice">{t("No results. Try “loan”, “ZED” or “training”.|ಫಲಿತಾಂಶ ಇಲ್ಲ. ಸಾಲ ಅಥವಾ ತರಬೇತಿ ಪ್ರಯತ್ನಿಸಿ.")}</p>
            <button type="button" className="textlink" onClick={() => setValue("")}>
              {t("Clear search|ಹುಡುಕಾಟ ಅಳಿಸಿ")}
            </button>
          </>
        )}
      </div>
    </>
  )
}

function Login() {
  const { t } = useLanding()
  return (
    <>
      <p>{t("Select your role to view how to access the portal.|ಪ್ರವೇಶ ವಿಧಾನ ನೋಡಲು ಪಾತ್ರ ಆಯ್ಕೆಮಾಡಿ.")}</p>
      {roles.map(([name, icon], i) => (
        <Btn key={name} a={`access${i}`} className="row-item">
          <Icon name={icon} />
          <span>
            <b>{t(name)}</b>
          </span>
          <Icon name="chevron-right" />
        </Btn>
      ))}
      <Note />
    </>
  )
}

const accessText = [
  "In the connected portal, enter your Udyam Registration Number and confirm the OTP sent to your registered mobile number. If you need an Udyam Registration Number, use the official site below.|ಪೂರ್ಣ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಉದ್ಯಮ್ ಸಂಖ್ಯೆ ಮತ್ತು ಒಟಿಪಿ ಬಳಸಿ. ಹೊಸ ನೋಂದಣಿಗೆ ಅಧಿಕೃತ ತಾಣ ತೆರೆಯಿರಿ.",
  "Select your organisation type, complete the relevant fields and verify your registered mobile number or email with an OTP. Access is role-based.|ಸಂಸ್ಥೆಯ ಪ್ರಕಾರ ಆಯ್ಕೆ ಮಾಡಿ, ವಿವರ ತುಂಬಿ ಮತ್ತು ಮೊಬೈಲ್ ಅಥವಾ ಇಮೇಲ್ ಒಟಿಪಿಯಿಂದ ಪರಿಶೀಲಿಸಿ.",
  "Department officers log in with their assigned single sign-on credentials. Contact your department administrator for access.|ಅಧಿಕಾರಿಗಳು ಇಲಾಖೆಯ ಸಿಂಗಲ್ ಸೈನ್ ಆನ್ ಖಾತೆ ಬಳಸಬೇಕು. ಪ್ರವೇಶಕ್ಕೆ ಇಲಾಖೆಯ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
]

function Access({ i }: { i: number }) {
  const { t } = useLanding()
  return (
    <>
      <p>{t(accessText[i])}</p>
      <div className="actions">
        {i === 0 && <Btn a="#register" className="btn">{t("View the steps|ಹಂತಗಳನ್ನು ನೋಡಿ")}</Btn>}
        {i === 0 ? (
          <Ext href="https://udyamregistration.gov.in/" className="btn quiet">{t("Official Udyam site|ಅಧಿಕೃತ ಉದ್ಯಮ್ ತಾಣ")}</Ext>
        ) : (
          <Btn a="#dashboard" className="btn">{t("Preview the dashboard|ಫಲಕದ ಮಾದರಿ")}</Btn>
        )}
        <Btn a="login" className="textlink">{t("Change role|ಪಾತ್ರ ಬದಲಿಸಿ")}</Btn>
      </div>
      <Note />
    </>
  )
}

function EventInfo({ i }: { i: number }) {
  const { t } = useLanding()
  const e = events[i]
  return (
    <>
      <p>
        <b>
          {e.date.getDate()} {t(monthName(e.date))} {e.date.getFullYear()}, {t(e.district)}
        </b>
        <br />
        {t(e.category)}, {t(e.mode)}
      </p>
      <p>{t(e.text)}</p>
      <p className="notice">
        {t("Sample event only. Contact KCTU or your District Industries Centre for confirmed dates and registration.|ಮಾದರಿ ಕಾರ್ಯಕ್ರಮ ಮಾತ್ರ. ನಿಗದಿತ ದಿನಾಂಕ ಮತ್ತು ನೋಂದಣಿಗೆ ಕೆಸಿಟಿಯು ಅಥವಾ ಜಿಲ್ಲಾ ಕಚೇರಿ ಸಂಪರ್ಕಿಸಿ.")}
      </p>
      <div className="actions">
        <Btn a="#contact" className="btn">{t("Contact KCTU|ಕೆಸಿಟಿಯು ಸಂಪರ್ಕ")}</Btn>
      </div>
    </>
  )
}

function News() {
  const { t } = useLanding()
  return (
    <>
      <p>
        {t("KCTU circulars and notifications are available on the council website. Government tenders and corrigenda are published on the Karnataka Public Procurement Portal.|ಸುತ್ತೋಲೆ ಮತ್ತು ಸೂಚನೆಗಳನ್ನು ಕೆಸಿಟಿಯು ತಾಣದಲ್ಲಿ ನೋಡಿ. ಟೆಂಡರ್‌ಗಳಿಗೆ ಕರ್ನಾಟಕ ಸಾರ್ವಜನಿಕ ಸಂಗ್ರಹಣೆ ಪೋರ್ಟಲ್ ನೋಡಿ.")}
      </p>
      <div className="actions">
        <Ext href="https://kctu.karnataka.gov.in/">KCTU</Ext>
        <Ext href="https://kppp.karnataka.gov.in/" className="btn quiet">KPPP</Ext>
      </div>
    </>
  )
}

function About() {
  const { t } = useLanding()
  return (
    <>
      {aboutTopics.map(([title, text]) => (
        <section key={title}>
          <h3>{t(title)}</h3>
          <p>{t(text)}</p>
        </section>
      ))}
      <h3>{t("How content is managed|ವಿಷಯ ನಿರ್ವಹಣೆ")}</h3>
      <ol className="stages">
        {contentStages.map(([title, text]) => (
          <li key={title}>
            <b>{t(title)}</b>
            <span>{t(text)}</span>
          </li>
        ))}
      </ol>
    </>
  )
}

function Policies() {
  const { t } = useLanding()
  return (
    <>
      <h3>{t("Privacy|ಗೌಪ್ಯತೆ")}</h3>
      <p>{t("This preview does not collect, store or send personal data. Anything you type stays in your browser and is cleared when you leave.|ಈ ಮಾದರಿ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ ಅಥವಾ ಕಳುಹಿಸುವುದಿಲ್ಲ. ನೀವು ಬರೆದದ್ದು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಇರುತ್ತದೆ.")}</p>
      <h3>{t("Terms|ನಿಯಮಗಳು")}</h3>
      <p>{t("Enterprises, banks, figures and events shown in the demos are samples. The approved terms and privacy policy will be published with the live portal.|ಮಾದರಿಯಲ್ಲಿರುವ ಉದ್ಯಮ, ಬ್ಯಾಂಕ್, ಅಂಕಿ ಅಂಶ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು ಕಾಲ್ಪನಿಕ. ಅನುಮೋದಿತ ನಿಯಮಗಳು ನೈಜ ಪೋರ್ಟಲ್‌ನೊಂದಿಗೆ ಪ್ರಕಟವಾಗುತ್ತವೆ.")}</p>
      <h3>{t("Accessibility|ಪ್ರವೇಶಸಾಧ್ಯತೆ")}</h3>
      <p>{t("Use the controls at the top of the page to change text size, contrast, motion and language. With motion reduced, every film scene becomes a still picture with its text beside it. Inform KCTU of any accessibility difficulty.|ಅಕ್ಷರ ಗಾತ್ರ, ವ್ಯತಿರಿಕ್ತತೆ, ಚಲನೆ ಮತ್ತು ಭಾಷೆಯನ್ನು ಪುಟದ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಬದಲಿಸಿ. ಬಳಕೆಯಲ್ಲಿ ತೊಂದರೆಯಾದರೆ ಕೆಸಿಟಿಯುಗೆ ತಿಳಿಸಿ.")}</p>
      <h3>{t("Footage and map credits|ಚಿತ್ರೀಕರಣ ಮತ್ತು ನಕ್ಷೆ ಕೃಪೆ")}</h3>
      <p>
        {t("Footage is illustrative. The people and businesses shown are not Karnataka MSMEs unless stated and do not endorse this portal.|ಚಿತ್ರೀಕರಣ ವಿವರಣೆಗಾಗಿ ಮಾತ್ರ. ಕಾಣಿಸುವ ವ್ಯಕ್ತಿಗಳು ಮತ್ತು ಉದ್ಯಮಗಳು ಈ ಪೋರ್ಟಲ್ ಅನ್ನು ಅನುಮೋದಿಸಿಲ್ಲ.")}{" "}
        {t("The entrepreneur in the opening picture is computer-generated, not a real person.|ಮೊದಲ ಚಿತ್ರದಲ್ಲಿರುವ ಉದ್ಯಮಿ ಕಂಪ್ಯೂಟರ್‌ನಿಂದ ರಚಿಸಿದ ಚಿತ್ರ, ನಿಜವಾದ ವ್ಯಕ್ತಿಯಲ್ಲ.")}
        {" "}{t("The two people in the expert guidance picture also appear to be computer-generated.|ತಜ್ಞರನ್ನು ಹುಡುಕುವ ವಿಭಾಗದ ಚಿತ್ರದಲ್ಲಿರುವ ಇಬ್ಬರು ಸಹ ಕಂಪ್ಯೂಟರ್‌ನಿಂದ ರಚಿಸಿದಂತೆ ಕಾಣುತ್ತಾರೆ.")}
      </p>
      <ul className="credits">
        <li><a href="https://commons.wikimedia.org/wiki/File:CNC_lathe.webm">CNC lathe</a>, Vandurit inserti, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, trimmed</li>
        <li><a href="https://commons.wikimedia.org/wiki/File:EGU-Metall_CNC-Fr%C3%A4sen_Aluminium.webm">CNC-Fräsen Aluminium</a>, EGU-Metall, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, trimmed and graded</li>
        <li><a href="https://commons.wikimedia.org/wiki/File:Recyclage_M%C3%A9tal.webm">Recyclage Métal</a>, Damien-VICART, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, trimmed and cropped</li>
        <li><a href="https://commons.wikimedia.org/wiki/File:Ripen_coffee_fruits,_Kodagu,_Karnataka.webm">Ripen coffee fruits, Kodagu</a>, Subhashish Panigrahi, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, trimmed and sped up</li>
        <li><a href="https://commons.wikimedia.org/wiki/File:Rattle_bell_toy,_Channapatna,_Karnataka,_India.webm">Rattle bell toy, Channapatna</a>, Subhashish Panigrahi, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, trimmed</li>
        <li><a href="https://commons.wikimedia.org/wiki/File:Karnataka_districts_map_-_Updated.svg">Karnataka districts map</a>, C1MM and Nayvik, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, simplified</li>
        <li>{t("Other clips|ಇತರ ಕ್ಲಿಪ್‌ಗಳು")}: <a href="https://www.pexels.com/license/">Pexels</a></li>
      </ul>
    </>
  )
}
