import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent as ReactMouseEvent, type ReactNode } from "react"
import { events, faq, journeys, programmes, services } from "./data"
import { icons } from "./icons"
import { chapters, notes } from "./journey"
import { createMotion, type Motion } from "./motion"
import { PortalWalkthrough } from "./PortalWalkthrough"
import kctu from "./assets/kctu.jpg"
import orders from "./assets/orders.webp"
import photo0 from "./assets/photo0.webp"
import photo1 from "./assets/photo1.webp"
import photo2 from "./assets/photo2.webp"
import photo3 from "./assets/photo3.webp"
import photo4 from "./assets/photo4.webp"
import photo5 from "./assets/photo5.webp"
import svc0 from "./assets/svc0.webp"
import svc1 from "./assets/svc1.webp"
import svc2 from "./assets/svc2.webp"

const photos = [photo0, photo1, photo2, photo3, photo4, photo5]
const tourImages = [svc0, svc1, svc2]

type Pop =
  | { kind: "guide"; i: number }
  | { kind: "scheme"; i: number }
  | { kind: "search"; q: string }
  | { kind: "assistant" }
  | { kind: "login" }
  | { kind: "access"; i: number }
  | { kind: "event"; i: number }
  | { kind: "news" }
  | { kind: "tour" }

type LandingContext = { t: (s: string) => string; run: (action: string) => void }

const Ctx = createContext<LandingContext>({ t: (s) => s, run: () => {} })

const STOP_WORDS = ["how", "can", "do", "get", "for", "the", "my", "to", "want", "with", "need", "find", "am", "are", "in", "me", "and", "is", "of", "an", "what", "apply"]

function matches(q: string) {
  const words = q
    .toLowerCase()
    .split(/[\s.,?!-]+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.includes(w))
  return services
    .map((s, i) => ({
      i,
      v: words.reduce((n, w) => n + (s.slice(0, 4).join(" ").toLowerCase().includes(w) ? 1 : 0), 0),
    }))
    .filter((a) => a.v || !q.trim())
    .sort((a, b) => b.v - a.v)
    .map((a) => a.i)
}

const scenes = [
  [
    ["Udyam", "OTP", "Verified|ಪರಿಶೀಲಿಸಲಾಗಿದೆ"],
    ["Schemes|ಯೋಜನೆಗಳು", "Finance|ಹಣಕಾಸು", "SME Connect"],
    ["Scheme match|ಯೋಜನೆ ಹೊಂದಾಣಿಕೆ", "Buyer enquiry|ಖರೀದಿದಾರರ ವಿಚಾರಣೆ", "Workshop reminder|ಕಾರ್ಯಾಗಾರ ಜ್ಞಾಪನೆ"],
  ],
  [
    ["Organisation|ಸಂಸ್ಥೆ", "Contact|ಸಂಪರ್ಕ", "Verified|ಪರಿಶೀಲಿಸಲಾಗಿದೆ"],
    ["Requirement|ಅಗತ್ಯ", "Quote request|ದರ ವಿನಂತಿ", "Published|ಪ್ರಕಟಿಸಲಾಗಿದೆ"],
    ["Supplier match|ಪೂರೈಕೆದಾರ", "Response|ಪ್ರತಿಕ್ರಿಯೆ", "Discussion|ಚರ್ಚೆ"],
  ],
  [
    ["Department|ಇಲಾಖೆ", "Single sign-on|ಏಕ ಪ್ರವೇಶ", "District access|ಜಿಲ್ಲಾ ಪ್ರವೇಶ"],
    ["Proposal|ಪ್ರಸ್ತಾವನೆ", "Review|ಪರಿಶೀಲನೆ", "Work order|ಕಾರ್ಯಾದೇಶ"],
    ["Targets|ಗುರಿಗಳು", "Expenditure|ವೆಚ್ಚ", "Reports|ವರದಿಗಳು"],
  ],
]

const sceneIcons = [
  ["user-round", "badge-check", "circle-check"],
  ["file-text", "clipboard-list", "badge-check"],
  ["bell", "messages-square", "chart-no-axes-combined"],
]

function Icon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.85"
      dangerouslySetInnerHTML={{ __html: icons[name] ?? "" }}
    />
  )
}

function Btn({ a, className, children }: { a: string; className?: string; children: ReactNode }) {
  const { run } = useContext(Ctx)
  return (
    <button type="button" className={className} onClick={() => run(a)}>
      {children}
    </button>
  )
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a target="_blank" rel="noopener noreferrer" href={href} className="btn">
      {children}
    </a>
  )
}

function ServiceItem({ i }: { i: number }) {
  const { t } = useContext(Ctx)
  const s = services[i]
  return (
    <Btn a={`svc${i}`} className="item">
      <span className="medallion">
        <Icon name={s[4]} />
      </span>
      <span>
        <b>{t(s[0])}</b>
        <small>{t(s[1])}</small>
      </span>
      <Icon name="chevron-right" />
    </Btn>
  )
}

function Note() {
  const { t } = useContext(Ctx)
  return <p className="notice">{t("Portal preview. No application or personal data is submitted here.|ಮಾದರಿ ಪೋರ್ಟಲ್. ಇಲ್ಲಿ ಅರ್ಜಿ ಅಥವಾ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಸಲ್ಲಿಕೆಯಾಗುವುದಿಲ್ಲ.")}</p>
}

function AllServicesLink({ label = "View all services|ಎಲ್ಲಾ ಸೇವೆಗಳು" }: { label?: string }) {
  const { t } = useContext(Ctx)
  return (
    <Btn a="all" className="link">
      {t(label)}
    </Btn>
  )
}

function Modal({ title, resetKey, onClose, children }: { title: ReactNode; resetKey: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = 0
  }, [resetKey])

  return (
    <dialog
      ref={ref}
      aria-labelledby="heading"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close()
      }}
    >
      <div className="pophead">
        <h2 id="heading">{title}</h2>
        <button type="button" aria-label="Close" autoFocus onClick={() => ref.current?.close()}>
          <Icon name="x" />
        </button>
      </div>
      <div className="inside">{children}</div>
    </dialog>
  )
}

function GuideBody({ i }: { i: number }) {
  const { t } = useContext(Ctx)
  const s = services[i]
  const action: Record<number, ReactNode> = {
    1: (
      <>
        <Btn a="prog1" className="btn">{t("Explore credit support|ಸಾಲದ ನೆರವು")}</Btn>
        <Btn a="svc3" className="link">{t("Project report guide|ವರದಿ ಮಾರ್ಗದರ್ಶಿ")}</Btn>
      </>
    ),
    2: <Btn a="svc10" className="btn">{t("Business profile guide|ಉದ್ಯಮ ಪ್ರೊಫೈಲ್")}</Btn>,
    3: <Btn a="svc1" className="btn">{t("Loan checklist|ಸಾಲದ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ")}</Btn>,
    4: <Btn a="events" className="btn">{t("See sample events|ಮಾದರಿ ಕಾರ್ಯಕ್ರಮಗಳು")}</Btn>,
    5: <Btn a="access1" className="btn">{t("Partner guide|ಪಾಲುದಾರ ಮಾರ್ಗದರ್ಶಿ")}</Btn>,
    6: <Btn a="contact" className="btn">{t("Contact KCTU|ಸಂಪರ್ಕ")}</Btn>,
    7: <Ext href="https://investkarnataka.co.in/">{t("Invest Karnataka|ಇನ್ವೆಸ್ಟ್ ಕರ್ನಾಟಕ")}</Ext>,
    8: <Btn a="contact" className="btn">{t("Contact KCTU|ಸಂಪರ್ಕ")}</Btn>,
    9: <Btn a="svc4" className="btn">{t("Explore training|ತರಬೇತಿ ನೋಡಿ")}</Btn>,
    10: <Ext href="https://udyamregistration.gov.in/">{t("Open official Udyam site|ಉದ್ಯಮ್ ಜಾಲತಾಣ ತೆರೆಯಿರಿ")}</Ext>,
    11: <Btn a="about" className="btn">{t("See how it works|ವಿವರ ನೋಡಿ")}</Btn>,
    12: (
      <>
        <Ext href="https://ipgrs.karnataka.gov.in/">iPGRS Karnataka</Ext>
        <Btn a="contact" className="link">{t("Contact KCTU|ಸಂಪರ್ಕ")}</Btn>
      </>
    ),
  }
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
      <AllServicesLink />
    </>
  )
}

function SchemeBody({ i }: { i: number }) {
  const { t } = useContext(Ctx)
  const [, name, about, url] = programmes[i]
  return (
    <>
      <p>{t(services[0][2])}</p>
      <div className="chips">
        {programmes.map(([goal], j) => (
          <Btn key={goal} a={`prog${j}`} className={`pill ${j === i ? "on" : ""}`}>
            {t(goal)}
          </Btn>
        ))}
      </div>
      <div className="panel">
        <h3>{name}</h3>
        <p>{t(about)}</p>
        <Ext href={url}>{t("Visit official website|ಅಧಿಕೃತ ಜಾಲತಾಣ ನೋಡಿ")}</Ext>
      </div>
      <p className="notice">
        {t(
          "This guide suggests a starting point. Confirm current eligibility and deadlines with the programme provider.|ಇದು ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ಅರ್ಹತೆ ಮತ್ತು ಗಡುವನ್ನು ಅಧಿಕೃತ ಸಂಸ್ಥೆಯೊಂದಿಗೆ ದೃಢಪಡಿಸಿ.",
        )}
      </p>
      <AllServicesLink />
    </>
  )
}

function SearchBody({ q }: { q: string }) {
  const { t } = useContext(Ctx)
  const [value, setValue] = useState(q)
  const ids = matches(value)
  return (
    <>
      <div className="search">
        <Icon name="search" />
        <input
          autoFocus
          maxLength={100}
          aria-label="Search"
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
            <button type="button" className="link" onClick={() => setValue("")}>
              {t("Clear search|ಹುಡುಕಾಟ ಅಳಿಸಿ")}
            </button>
          </>
        )}
      </div>
    </>
  )
}

function AssistantBody() {
  const { t } = useContext(Ctx)
  const [question, setQuestion] = useState("")
  const [ids, setIds] = useState<number[] | null>(null)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setIds(matches(question).slice(0, 3))
  }
  return (
    <>
      <p>
        {t(
          "What would you like to do? This preview matches your question to portal guides. Please leave out personal details.|ನಿಮಗೆ ಯಾವ ಸಹಾಯ ಬೇಕು? ಈ ಮಾದರಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಸಂಬಂಧಿಸಿದ ಮಾರ್ಗದರ್ಶಿ ತೋರಿಸುತ್ತದೆ. ವೈಯಕ್ತಿಕ ವಿವರ ನಮೂದಿಸಬೇಡಿ.",
        )}
      </p>
      <div className="chips">
        {["Get a loan|ಸಾಲ ಪಡೆಯಿರಿ", "Find buyers|ಖರೀದಿದಾರರು", "Prepare a DPR|ಡಿಪಿಆರ್ ತಯಾರಿ"].map((s, i) => (
          <Btn key={s} a={`svc${i + 1}`} className="pill">
            {t(s)}
          </Btn>
        ))}
      </div>
      <form className="search" onSubmit={submit}>
        <input
          aria-label="Question"
          maxLength={150}
          required
          placeholder={t("Ask about a service|ಸೇವೆ ಕುರಿತು ಕೇಳಿ")}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button className="btn" aria-label="Send">
          <Icon name="send" />
        </button>
      </form>
      <div aria-live="polite">
        {ids && (
          <>
            <p className="notice">
              {ids.length ? t(services[ids[0]][2]) : t("Try a topic like Udyam or finance, or browse all services.|ಉದ್ಯಮ್ ಅಥವಾ ಸಾಲ ಹುಡುಕಿ.")}
            </p>
            {ids.map((i) => (
              <ServiceItem key={i} i={i} />
            ))}
            <AllServicesLink label="All services|ಎಲ್ಲಾ ಸೇವೆಗಳು" />
          </>
        )}
      </div>
    </>
  )
}

function LoginBody() {
  const { t } = useContext(Ctx)
  return (
    <>
      <p>{t("Choose your role to see how to access the portal.|ಪ್ರವೇಶ ವಿಧಾನ ನೋಡಲು ಪಾತ್ರ ಆಯ್ಕೆಮಾಡಿ.")}</p>
      {journeys.map(([name, [icon]], i) => (
        <Btn key={name} a={`access${i}`} className="item">
          <Icon name={icon} />
          <span>{t(name)}</span>
          <Icon name="chevron-right" />
        </Btn>
      ))}
      <Note />
    </>
  )
}

const accessText = [
  "In the connected portal, enter your Udyam number and confirm the OTP sent to your registered phone. If you need an Udyam number, use the official site below.|ಪೂರ್ಣ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಉದ್ಯಮ್ ಸಂಖ್ಯೆ ಮತ್ತು ಒಟಿಪಿ ಬಳಸಿ. ಹೊಸ ನೋಂದಣಿಗೆ ಅಧಿಕೃತ ತಾಣ ತೆರೆಯಿರಿ.",
  "Select your organisation type, complete the relevant fields and verify your registered phone or email with an OTP. Access depends on your role.|ಸಂಸ್ಥೆಯ ಪ್ರಕಾರ ಆಯ್ಕೆ ಮಾಡಿ, ವಿವರ ತುಂಬಿ ಮತ್ತು ಮೊಬೈಲ್ ಅಥವಾ ಇಮೇಲ್ ಒಟಿಪಿಯಿಂದ ಪರಿಶೀಲಿಸಿ.",
  "Department officers use their assigned single sign-on account. Contact your department administrator if you need access.|ಅಧಿಕಾರಿಗಳು ಇಲಾಖೆಯ ಸಿಂಗಲ್ ಸೈನ್ ಆನ್ ಖಾತೆ ಬಳಸಬೇಕು. ಪ್ರವೇಶಕ್ಕೆ ಇಲಾಖೆಯ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
]

function AccessBody({ i }: { i: number }) {
  const { t } = useContext(Ctx)
  return (
    <>
      <p>{t(accessText[i])}</p>
      <Note />
      <div className="actions">
        {i === 0 ? (
          <Ext href="https://udyamregistration.gov.in/">{t("Visit Udyam registration|ಉದ್ಯಮ್ ನೋಂದಣಿ")}</Ext>
        ) : (
          <Btn a="contact" className="btn">{t("Contact KCTU|ಸಂಪರ್ಕ")}</Btn>
        )}
        <Btn a="login" className="link">{t("Change role|ಪಾತ್ರ ಬದಲಿಸಿ")}</Btn>
      </div>
    </>
  )
}

function EventBody({ i }: { i: number }) {
  const { t } = useContext(Ctx)
  const [d, m, , city, desc] = events[i]
  return (
    <>
      <b>
        {d} {t(m)} · {t(city)}
      </b>
      <p className="notice">{t(desc)}</p>
      <p>
        {t(
          "Sample event only. Contact your district office for confirmed dates and registration.|ಮಾದರಿ ಕಾರ್ಯಕ್ರಮ ಮಾತ್ರ. ನಿಗದಿತ ದಿನಾಂಕ ಮತ್ತು ನೋಂದಣಿಗೆ ಜಿಲ್ಲಾ ಕಚೇರಿ ಸಂಪರ್ಕಿಸಿ.",
        )}
      </p>
      <div className="actions">
        <Btn a="contact" className="btn">{t("Contact KCTU|ಸಂಪರ್ಕ")}</Btn>
      </div>
    </>
  )
}

function NewsBody() {
  const { t } = useContext(Ctx)
  return (
    <>
      <p>
        {t(
          "Read KCTU circulars and notices on the council website. Search Karnataka Public Procurement Portal for government tenders and amendments.|ಸುತ್ತೋಲೆ ಮತ್ತು ಸೂಚನೆಗಳನ್ನು ಕೆಸಿಟಿಯು ತಾಣದಲ್ಲಿ ನೋಡಿ. ಟೆಂಡರ್‌ಗಳಿಗೆ ಕರ್ನಾಟಕ ಸಾರ್ವಜನಿಕ ಸಂಗ್ರಹಣೆ ಪೋರ್ಟಲ್ ನೋಡಿ.",
        )}
      </p>
      <div className="actions">
        <Ext href="https://kctu.karnataka.gov.in/">KCTU</Ext>
        <Ext href="https://kppp.karnataka.gov.in/">KPPP</Ext>
      </div>
    </>
  )
}

function TourBody({ role, autoplay }: { role: number; autoplay: boolean }) {
  const { t, run } = useContext(Ctx)
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(autoplay)

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (i < 2) setI(i + 1)
      else setPlaying(false)
    }, 6500)
    return () => clearTimeout(timer)
  }, [i, playing])

  const [, title, info] = journeys[role][i + 1]
  return (
    <>
      <div aria-live="polite" key={i}>
        <div className="showcase">
          {scenes[role][i].map((name, k) => (
            <div key={name} style={{ "--i": k } as CSSProperties}>
              {role === 0 && i === 1 ? <img alt="" src={tourImages[k]} /> : <Icon name={sceneIcons[i][k]} />}
              <b>{t(name)}</b>
            </div>
          ))}
        </div>
        <div className="progress">
          {[0, 1, 2].map((j) => (
            <i key={j} className={j <= i ? "done" : ""} />
          ))}
        </div>
        <h3>{t(title)}</h3>
        <p>{t(info)}</p>
      </div>
      <div className="between controls">
        <button type="button" className="pill" disabled={i === 0} onClick={() => setI(i - 1)}>
          {t("Previous|ಹಿಂದಿನ")}
        </button>
        <button
          type="button"
          id="toggle"
          className="pill"
          onClick={() => {
            if (!playing && i === 2) setI(0)
            setPlaying(!playing)
          }}
        >
          <Icon name={playing ? "pause" : "play"} />
          {playing ? t("Pause|ವಿರಾಮ") : t("Play|ಚಾಲನೆ")}
        </button>
        <button type="button" className="pill" onClick={() => (i === 2 ? run("close") : setI(i + 1))}>
          {i === 2 ? t("Finish|ಮುಗಿಸಿ") : t("Next|ಮುಂದೆ")}
        </button>
      </div>
    </>
  )
}

export default function Landing() {
  const [kn, setKn] = useState(false)
  const [size, setSize] = useState(100)
  const [role, setRole] = useState(0)
  const [contrast, setContrast] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [pop, setPop] = useState<Pop | null>(null)
  const [query, setQuery] = useState("")
  const [motionOn, setMotionOn] = useState(true)
  const rootRef = useRef<HTMLDivElement>(null)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLElement>(null)
  const motion = useRef<Motion | null>(null)

  const t = (s: string) => {
    const [en, kannada] = s.split("|")
    return kn && kannada ? kannada : en
  }

  const run = (a: string) => {
    setMobile(false)
    const n = Number(a.replace(/\D/g, ""))
    if (a === "enter") motion.current?.go("enter")
    else if (a.startsWith("trip")) {
      setRole(n)
      setPop({ kind: "tour" })
    } else if (a === "tour") setPop({ kind: "tour" })
    else if (a === "all") setPop({ kind: "search", q: "" })
    else if (a === "guide") setPop({ kind: "assistant" })
    else if (a === "close") setPop(null)
    else if (a === "login") setPop({ kind: "login" })
    else if (a.startsWith("svc")) setPop(n === 0 ? { kind: "scheme", i: 0 } : { kind: "guide", i: n })
    else if (a.startsWith("prog")) setPop({ kind: "scheme", i: n })
    else if (a.startsWith("access")) setPop({ kind: "access", i: n })
    else if (a === "contact" || a === "events" || a === "about") {
      setPop(null)
      motion.current?.go(`#${a}`)
    } else if (a.startsWith("event")) setPop({ kind: "event", i: n })
    else if (a === "news") setPop({ kind: "news" })
  }

  useEffect(() => {
    const m = createMotion(rootRef.current!, setMotionOn)
    motion.current = m
    return () => {
      m.destroy()
      motion.current = null
    }
  }, [])

  useEffect(() => {
    motion.current?.lock(pop !== null || mobile)
  }, [pop, mobile])

  useEffect(() => {
    document.documentElement.lang = kn ? "kn" : "en"
    motion.current?.refresh()
  }, [kn])

  useEffect(() => {
    document.documentElement.style.fontSize = `${size}%`
  }, [size])

  // The motion engine also toggles classes on the wrapper, so these are set directly rather than through className.
  useEffect(() => {
    rootRef.current?.classList.toggle("contrast", contrast)
  }, [contrast])

  useEffect(() => {
    rootRef.current?.classList.toggle("open", mobile)
    if (!mobile && drawerRef.current?.contains(document.activeElement)) burgerRef.current?.focus({ preventScroll: true })
  }, [mobile])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobile(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  const scene = (i: number) => {
    if (!motion.current?.scene(i)) run(`svc${[1, 2, 0, 4][i]}`)
  }

  const onClick = (e: ReactMouseEvent) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
    if (!link) return
    e.preventDefault()
    setMobile(false)
    motion.current?.go(link.hash)
  }

  const popTitle = (p: Pop): ReactNode => {
    switch (p.kind) {
      case "guide":
        return t(services[p.i][0])
      case "scheme":
        return t("Find a scheme|ಯೋಜನೆ ಹುಡುಕಿ")
      case "search":
        return t("All services|ಎಲ್ಲಾ ಸೇವೆಗಳು")
      case "assistant":
        return (
          <>
            <Icon name="sparkles" /> {t("Ask MSME|ಎಂಎಸ್‌ಎಂಇ ಸಹಾಯ")}
          </>
        )
      case "login":
        return t("Login / Register|ಪ್ರವೇಶ / ನೋಂದಣಿ")
      case "access":
        return t(journeys[p.i][0])
      case "event":
        return t(events[p.i][2])
      case "news":
        return t("Government announcements|ಸರ್ಕಾರಿ ಪ್ರಕಟಣೆಗಳು")
      case "tour":
        return t(journeys[role][0])
    }
  }

  const popBody = (p: Pop): ReactNode => {
    switch (p.kind) {
      case "guide":
        return <GuideBody i={p.i} />
      case "scheme":
        return <SchemeBody i={p.i} />
      case "search":
        return <SearchBody q={p.q} />
      case "assistant":
        return <AssistantBody />
      case "login":
        return <LoginBody />
      case "access":
        return <AccessBody i={p.i} />
      case "event":
        return <EventBody i={p.i} />
      case "news":
        return <NewsBody />
      case "tour":
        return <TourBody role={role} autoplay={motionOn} />
    }
  }

  const popKey = pop ? `${pop.kind}-${"i" in pop ? pop.i : "q" in pop ? pop.q : ""}` : ""
  const portal = t("Karnataka MSME Portal|ಕರ್ನಾಟಕ ಎಂಎಸ್‌ಎಂಇ ಪೋರ್ಟಲ್")
  const login = t("Login / Register|ಪ್ರವೇಶ / ನೋಂದಣಿ")
  const explore = t("Explore services|ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ")
  const how = t("How it works|ಬಳಕೆಯ ವಿಧಾನ")
  const ppt = t("Go to PPT|ಪಿಪಿಟಿ ನೋಡಿ")

  return (
    <Ctx.Provider value={{ t, run }}>
      <div className="landing" ref={rootRef} onClick={onClick}>
        <div id="top" />
        <a className="bypass" href="#main">
          {t("Skip to main content|ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ")}
        </a>

        <div className="mast">
          <button
            ref={burgerRef}
            type="button"
            className="burger"
            aria-controls="drawer"
            aria-expanded={mobile}
            aria-label={t("Menu|ಮೆನು")}
            onClick={() => setMobile(!mobile)}
          >
            <i />
            <i />
            <i />
          </button>
          <a href="#top" className="wordmark">
            <img src={kctu} alt="KCTU" />
            <span>
              {portal}
              <small>{t("Department of Industries & Commerce|ಕೈಗಾರಿಕೆ ಮತ್ತು ವಾಣಿಜ್ಯ ಇಲಾಖೆ")}</small>
            </span>
          </a>
          <nav className="topnav">
            <a href="#services">{t("Services|ಸೇವೆಗಳು")}</a>
            <Btn a="svc0">{t("Schemes|ಯೋಜನೆಗಳು")}</Btn>
            <a href="#events">{t("Events|ಕಾರ್ಯಕ್ರಮಗಳು")}</a>
            <a href="#about">{how}</a>
          </nav>
          <button type="button" className="lens" aria-label={t("Search services|ಸೇವೆ ಹುಡುಕಿ")} onClick={() => run("all")}>
            <Icon name="search" />
          </button>
          <button type="button" className="local" onClick={() => setKn(!kn)}>
            <Icon name="globe" />
            {kn ? "English" : "ಕನ್ನಡ"}
          </button>
          <a className="ppt" href="?slide=title">
            {ppt}
          </a>
          <Btn a="login" className="account">
            <Icon name="user-round" />
            {login}
          </Btn>
        </div>

        <nav id="drawer" ref={drawerRef} inert={!mobile}>
          <div className="choices wide">
            {[
              ["story", t("The portal|ಪೋರ್ಟಲ್")],
              ["services", t("Services|ಸೇವೆಗಳು")],
              ["about", how],
            ].map(([id, label], i) => (
              <a key={id} style={{ "--i": i } as CSSProperties} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>
          <div className="other">
            <a href="#events">{t("Events & resources|ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು")}</a>
            <a href="#faq">{t("FAQs|ಪ್ರಶ್ನೆಗಳು")}</a>
            <a href="#contact">{t("Contact KCTU|ಸಂಪರ್ಕ")}</a>
            <a href="?slide=title">{ppt}</a>
            <Btn a="login">{login}</Btn>
            <Btn a="guide">{t("Ask MSME|ಸಹಾಯ")}</Btn>
          </div>
          <div className="options">
            <div className="line">
              <i className="flag" />
              {t("Government of Karnataka|ಕರ್ನಾಟಕ ಸರ್ಕಾರ")}
            </div>
            <div className="row" aria-label="Text size">
              <button type="button" aria-label="Decrease text size" onClick={() => setSize(Math.max(90, size - 5))}>
                A−
              </button>
              <button type="button" aria-label="Default text size" onClick={() => setSize(100)}>
                A
              </button>
              <button type="button" aria-label="Increase text size" onClick={() => setSize(Math.min(125, size + 5))}>
                A+
              </button>
            </div>
            <i className="sep" />
            <button type="button" className="motion-switch" aria-pressed={!motionOn} onClick={() => motion.current?.toggle()}>
              <Icon name={motionOn ? "pause" : "play"} />
              {t(motionOn ? "Reduce motion|ಚಲನೆ ಕಡಿಮೆ ಮಾಡಿ" : "Enable motion|ಚಲನೆ ಸಕ್ರಿಯಗೊಳಿಸಿ")}
            </button>
            <i className="sep" />
            <button type="button" aria-label="High contrast" aria-pressed={contrast} onClick={() => setContrast(!contrast)}>
              <Icon name="contrast" />
            </button>
            <i className="sep" />
            <button type="button" className="line lang" onClick={() => setKn(!kn)}>
              <Icon name="globe" />
              {kn ? "English" : "ಕನ್ನಡ"}
            </button>
          </div>
        </nav>

        <div className="walk" aria-label={portal} role="region" inert={mobile}>
          <div className="stage">
            <canvas className="film" aria-hidden="true" />
            <div className="opening">
              <div className="pretitle">{t("Government of Karnataka|ಕರ್ನಾಟಕ ಸರ್ಕಾರ")}</div>
              <h1>
                {t("Empowering Businesses.|ಉದ್ಯಮಗಳಿಗೆ ಶಕ್ತಿ.")}
                <em>{t("Building Karnataka.|ಕರ್ನಾಟಕದ ಅಭಿವೃದ್ಧಿ.")}</em>
              </h1>
              <p>
                {t(
                  "Find government schemes, access finance, connect with buyers and build skills for your MSME.|ನಿಮ್ಮ ಉದ್ಯಮಕ್ಕೆ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಹಣಕಾಸು, ಖರೀದಿದಾರರು ಮತ್ತು ಕೌಶಲ ತರಬೇತಿ ಹುಡುಕಿ.",
                )}
              </p>
              <div className="options-row">
                <a className="primary" href="#services">
                  {explore}
                  <Icon name="arrow" />
                </a>
                <Btn a="svc0">{t("Find schemes|ಯೋಜನೆ ಹುಡುಕಿ")}</Btn>
              </div>
            </div>
            <button type="button" className="cue" onClick={() => run("enter")}>
              <i />
              <span>{t(motionOn ? "Scroll to discover|ಸ್ಕ್ರಾಲ್ ಮಾಡಿ" : "Enter the portal|ಪೋರ್ಟಲ್ ಪ್ರವೇಶಿಸಿ")}</span>
            </button>
            <div className="industries">
              {chapters.slice(0, 4).map(([name, , , symbol], i) => (
                <button type="button" key={name} onClick={() => scene(i)}>
                  <Icon name={symbol} />
                  {t(name)}
                </button>
              ))}
            </div>
            <svg className="wire" aria-hidden="true" fill="none">
              <path pathLength={1} />
              <g>
                <circle r="14" fill="#ffcc6033" />
                <circle r="9" />
                <circle r="4" fill="currentColor" />
              </g>
            </svg>
            <div className="captions">
              {notes.map(([title, desc, action, key], i) => (
                <article className="story-note" inert key={title}>
                  <span>{t(chapters[Math.min(5, Math.floor(i / 2) + (i === 9 ? 1 : 0))][0])}</span>
                  <h2>{t(title)}</h2>
                  <p>{t(desc)}</p>
                  <Btn a={key} className="deep-link">
                    {t(action)}
                    <Icon name="arrow" />
                  </Btn>
                </article>
              ))}
            </div>
            <aside className="report-demo" aria-hidden="true" hidden>
              <header>
                <Icon name="file-text" />
                {t("Sample project report|ಮಾದರಿ ಯೋಜನಾ ವರದಿ")}
              </header>
              <div>
                <span>{t("Machinery|ಯಂತ್ರಗಳು")}</span>
                <strong>₹8,00,000</strong>
              </div>
              <div>
                <span>{t("Working capital|ಕಾರ್ಯ ಬಂಡವಾಳ")}</span>
                <strong>₹2,00,000</strong>
              </div>
              <div>
                <span>{t("Total investment|ಒಟ್ಟು ಹೂಡಿಕೆ")}</span>
                <strong>₹10,00,000</strong>
              </div>
              <section>
                {t("Projected sales|ಅಂದಾಜು ಮಾರಾಟ")}
                <svg viewBox="0 0 122 32">
                  <path d="M1 30L28 23L49 26L73 12L91 16L121 2" fill="none" stroke="currentColor" strokeWidth="3" pathLength={1} />
                </svg>
              </section>
            </aside>
            <div className="track" role="group" inert aria-label={t("Jump to a chapter|ವಿಭಾಗ ಆರಿಸಿ")}>
              {chapters.map(([name, , , symbol], i) => (
                <button type="button" key={name} aria-label={t(name)} onClick={() => scene(i)}>
                  <Icon name={symbol} />
                  <span>{t(name)}</span>
                </button>
              ))}
            </div>
            <div className="ending" inert>
              <h2>
                {t("One Karnataka.|ಒಂದೇ ಕರ್ನಾಟಕ.")} <em>{t("Endless Business Opportunities.|ಅನಂತ ಉದ್ಯಮ ಅವಕಾಶಗಳು.")}</em>
              </h2>
              <p>{t("Find support to start, run and grow your MSME.|ನಿಮ್ಮ ಉದ್ಯಮ ಆರಂಭಿಸಲು, ನಡೆಸಲು ಮತ್ತು ಬೆಳೆಸಲು ನೆರವು ಪಡೆಯಿರಿ.")}</p>
              <div className="options-row">
                <Btn a="access0" className="primary">
                  {t("Register your business|ಉದ್ಯಮ ನೋಂದಣಿ")}
                </Btn>
                <a href="#services">{t("Explore all services|ಎಲ್ಲ ಸೇವೆಗಳು")}</a>
              </div>
            </div>
          </div>
        </div>

        <main className="sheet" id="main" tabIndex={-1} inert={mobile}>
          <section id="story" className="wrap">
            <div className="intro">
              <div className="script">{t("Department of Industries & Commerce|ಕೈಗಾರಿಕೆ ಮತ್ತು ವಾಣಿಜ್ಯ ಇಲಾಖೆ")}</div>
              <h2>{kn ? "ಕರ್ನಾಟಕದಲ್ಲಿ ನಿಮ್ಮ ಉದ್ಯಮ ಬೆಳೆಸಿ" : "Grow your business in Karnataka."}</h2>
              <p>
                {t(
                  "Find government schemes, access finance, connect with buyers and build skills for your MSME.|ನಿಮ್ಮ ಉದ್ಯಮಕ್ಕೆ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಹಣಕಾಸು ನೆರವು, ಖರೀದಿದಾರರು ಮತ್ತು ಕೌಶಲ ತರಬೇತಿ ಹುಡುಕಿ.",
                )}
              </p>
              <form
                className="search"
                id="find"
                role="search"
                onSubmit={(e) => {
                  e.preventDefault()
                  setPop({ kind: "search", q: query })
                }}
              >
                <Icon name="search" />
                <input
                  aria-label={t("Search services|ಸೇವೆ ಹುಡುಕಿ")}
                  name="q"
                  autoComplete="off"
                  maxLength={100}
                  placeholder={t("What do you need today?|ಇಂದು ನಿಮಗೆ ಏನು ಬೇಕು?")}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button className="btn">{t("Search|ಹುಡುಕಿ")}</button>
              </form>
              <div className="popular">
                <strong>{t("Popular:|ಜನಪ್ರಿಯ:")}</strong>
                <Btn a="svc1">{t("Machinery loan|ಯಂತ್ರ ಸಾಲ")}</Btn>
                <Btn a="prog4">{t("Women-led schemes|ಮಹಿಳಾ ಯೋಜನೆ")}</Btn>
                <Btn a="prog2">{t("ZED certification|ಝೆಡ್ ಪ್ರಮಾಣೀಕರಣ")}</Btn>
              </div>
            </div>
            <div className="dispatch">
              <img src={orders} alt={t("A small business owner packing an online order|ಆನ್‌ಲೈನ್ ಆದೇಶವನ್ನು ಪ್ಯಾಕ್ ಮಾಡುತ್ತಿರುವ ಉದ್ಯಮಿ")} loading="lazy" />
            </div>
          </section>

          <section id="services" className="wrap">
            <div className="title">
              <h2>{explore}</h2>
              <Btn a="all" className="link">
                <Icon name="layout-grid" />
                {t("View all services|ಎಲ್ಲಾ ಸೇವೆಗಳು")}
              </Btn>
            </div>
            <div className="photos">
              {services.slice(0, 6).map(([name, desc], i) => (
                <div className="holder" key={name}>
                  <button type="button" className="photo" onClick={() => run(`svc${i}`)}>
                    <span>
                      <img alt="" loading="lazy" src={photos[i]} />
                    </span>
                    <b className="wide">{t(name)}</b>
                    {t(desc)}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <PortalWalkthrough
            role={role}
            onRoleChange={setRole}
            motionOn={motionOn}
            t={t}
            run={run}
          />

          <section id="events" className="wrap columns">
            <div>
              <h2>{t("Events & workshops|ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಕಾರ್ಯಾಗಾರಗಳು")}</h2>
              <p className="sub">{t("Sample events from the portal preview|ಪೋರ್ಟಲ್‌ನ ಮಾದರಿ ಕಾರ್ಯಕ್ರಮಗಳು")}</p>
              {events.map(([d, m, name, city], i) => (
                <Btn key={name} a={`event${i}`} className="item">
                  <span className="date">
                    <strong>{d}</strong>
                    {t(m)}
                  </span>
                  <span>
                    <b>{t(name)}</b>
                    <small>{t(city)}</small>
                  </span>
                  <Icon name="chevron-right" />
                </Btn>
              ))}
            </div>
            <div>
              <h2>{t("News & resources|ಸುದ್ದಿ ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು")}</h2>
              <p className="sub">{t("Find notices, guidance and local support|ಸೂಚನೆಗಳು, ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಸ್ಥಳೀಯ ನೆರವು")}</p>
              <Btn a="news" className="item">
                <span className="medallion">
                  <Icon name="megaphone" />
                </span>
                <span>
                  <b>{t("Government announcements|ಸರ್ಕಾರಿ ಪ್ರಕಟಣೆಗಳು")}</b>
                  <small>{t("Orders, tenders and notices|ಆದೇಶಗಳು, ಟೆಂಡರ್ ಮತ್ತು ಸೂಚನೆಗಳು")}</small>
                </span>
                <Icon name="chevron-right" />
              </Btn>
              <ServiceItem i={7} />
              <ServiceItem i={6} />
            </div>
          </section>

          <section id="faq" className="band">
            <div className="wrap faq">
              <div className="title">
                <h2>{t("Frequently asked questions|ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು")}</h2>
              </div>
              {faq.map(([q, a]) => (
                <details key={q}>
                  <summary>{t(q)}</summary>
                  <p>{t(a)}</p>
                </details>
              ))}
            </div>
          </section>
        </main>

        <footer id="contact" inert={mobile}>
          <div className="wrap">
            <div>
              <b>{portal}</b>
              <p>
                {t(
                  "An interactive preview for micro, small and medium enterprises. Live accounts, applications and notifications are not connected.|ಸೂಕ್ಷ್ಮ, ಸಣ್ಣ ಮತ್ತು ಮಧ್ಯಮ ಉದ್ಯಮಗಳಿಗೆ ಮಾದರಿ ಪೋರ್ಟಲ್. ನೈಜ ಖಾತೆ, ಅರ್ಜಿ ಮತ್ತು ಸೂಚನೆ ಸೇವೆ ಸಂಪರ್ಕಿಸಿಲ್ಲ.",
                )}
              </p>
            </div>
            <div>
              <b>{t("Contact KCTU|ಕೆಸಿಟಿಯು ಸಂಪರ್ಕ")}</b>
              <p>
                {t("Karnataka Council for Technological Upgradation|ಕರ್ನಾಟಕ ತಾಂತ್ರಿಕ ಉನ್ನತೀಕರಣ ಪರಿಷತ್")}
                <br />
                <a href="tel:+918029550771">080-29550771</a> · <a href="mailto:mdkctu@gmail.com">mdkctu@gmail.com</a>
              </p>
            </div>
            <div>
              <b>{t("Quick links|ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು")}</b>
              <p>
                <Btn a="svc12">{t("Feedback & grievances|ದೂರುಗಳು")}</Btn>
                <br />
                <a href="https://kctu.karnataka.gov.in/" target="_blank" rel="noopener">
                  KCTU
                </a>{" "}
                · <a href="#top">{t("Back to top|ಮೇಲಕ್ಕೆ")}</a>
              </p>
            </div>
          </div>
        </footer>

        {pop && (
          <Modal title={popTitle(pop)} resetKey={popKey} onClose={() => setPop(null)}>
            <div key={popKey}>{popBody(pop)}</div>
          </Modal>
        )}
      </div>
    </Ctx.Provider>
  )
}
