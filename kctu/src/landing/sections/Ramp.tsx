import { useEffect, useRef, useState } from "react"
import { districts } from "../content/districts"
import { events, iso, monthName, status } from "../content/events"
import { useLanding } from "../engine/context"
import { useMedia } from "../engine/progress"
import { Btn, Icon, Select } from "../ui"
import { Calendar } from "./Events"
import { Count } from "./Count"
import { Journey } from "./Journey"
import { MapPanel } from "./MapPanel"
import { useSeen } from "./Network"
import { RampGoals } from "./RampGoals"

const formats = ["In person|ನೇರ", "Online|ಆನ್‌ಲೈನ್"]
const isOnline = (mode: string) => mode.startsWith("Online")
// Online sessions are open to every district, so the map marks only the ones held in person.
const marks = events.filter((e) => !isOnline(e.mode)).reduce<Record<string, number>>((m, e) => ({ ...m, [e.district]: (m[e.district] ?? 0) + 1 }), {})

export function Ramp() {
  return (
    <>
      <RampGoals />
      <Workshops />
    </>
  )
}

/** The same rule as the list: workshops held in the district, plus every online one. */
function about(district: string) {
  const here = events.filter((e) => !isOnline(e.mode) && e.district === district).length
  const online = events.filter((e) => isOnline(e.mode)).length
  const all = here + online
  return [`${all} upcoming ${all === 1 ? "workshop" : "workshops"}|${all} ಮುಂಬರುವ ಕಾರ್ಯಾಗಾರ`, `${here} in person · ${online} online|${here} ನೇರ · ${online} ಆನ್‌ಲೈನ್`]
}

/** District map and workshops as a list or calendar, then the four steps for each audience. */
function Workshops() {
  const { t, kn } = useLanding()
  const [district, setDistrict] = useState("Mysuru|ಮೈಸೂರು")
  const [mode, setMode] = useState("")
  const [category, setCategory] = useState("")
  const [month, setMonth] = useState("")
  const [more, setMore] = useState(false)
  const [view, setView] = useState<"list" | "calendar">("list")
  const [day, setDay] = useState("")
  // Counts the requests from programme drawers; 0 means no highlight.
  const [flash, setFlash] = useState(0)
  const [live, setLive] = useState(false)
  const { section, seen } = useSeen()
  const main = useRef<HTMLDivElement>(null)
  const open = events
    .map((e, i) => ({ ...e, i }))
    .filter((e) => (!district || isOnline(e.mode) || e.district === district) && (!mode || e.mode === mode) && (!category || e.category === category) && (!month || monthName(e.date) === month))
  // Workshops in the chosen district come before online ones, which every district can join.
  const list = district ? [...open.filter((e) => !isOnline(e.mode)), ...open.filter((e) => isOnline(e.mode))] : open
  const picked = view === "calendar" && day ? list.filter((e) => iso(e.date) === day) : list
  const room = useMedia("(min-width: 1181px) and (min-height: 1000px)") ? 3 : 2
  const shown = picked.slice(0, room)
  const place = district || "All districts|ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು"
  const year = events[0].date.getFullYear()

  // Marker rings move only while the map is on screen.
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting))
    if (main.current) io.observe(main.current)
    return () => io.disconnect()
  }, [])

  // "Find related workshops" in a programme drawer sends its category here.
  useEffect(() => {
    const find = (e: Event) => {
      setCategory((e as CustomEvent<string>).detail)
      setMore(true)
      setDistrict("")
      setMode("")
      setMonth("")
      setDay("")
      setView("list")
      setFlash((n) => n + 1)
    }
    addEventListener("msme-find", find)
    return () => removeEventListener("msme-find", find)
  }, [])

  /** A filter the reader sets. It ends the short highlight that a programme drawer asked for. */
  const pick = (set: (v: string) => void) => (v: string) => {
    set(v)
    setDay("")
    setFlash(0)
  }

  return (
    <section id="events" ref={section} className={`ws ${seen} ${live ? "" : "rest"}`} tabIndex={-1}>
      <div className="wrap">
        <header>
          <div>
            <p className="rx-tag">{t("Events & training|ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ತರಬೇತಿ")}</p>
            <h2>{t("Find a workshop in|ಕಾರ್ಯಾಗಾರ ಹುಡುಕಿ:")} <em>{t("your district|ನಿಮ್ಮ ಜಿಲ್ಲೆಯಲ್ಲಿ")}</em></h2>
          </div>
          <div className={`ws-view ${view === "calendar" ? "right" : ""}`} role="group" aria-label={t("View|ನೋಟ")}>
            <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}><Icon name="list" />{t("List|ಪಟ್ಟಿ")}</button>
            <button type="button" aria-pressed={view === "calendar"} onClick={() => setView("calendar")}><Icon name="calendar" />{t("Calendar|ಕ್ಯಾಲೆಂಡರ್")}</button>
          </div>
        </header>
        <div className="ws-main" ref={main}>
          <MapPanel value={district} onSelect={pick(setDistrict)} about={about} marks={marks} label="Map of Karnataka districts with sample RAMP workshops|ಮಾದರಿ ರ‍್ಯಾಂಪ್ ಕಾರ್ಯಾಗಾರಗಳಿರುವ ಕರ್ನಾಟಕ ನಕ್ಷೆ">
            <p className="ws-key">
              <span>{t("Sample events|ಮಾದರಿ ಕಾರ್ಯಕ್ರಮ")}</span>
              <a href="https://commons.wikimedia.org/wiki/File:Karnataka_districts_map_-_Updated.svg" target="_blank" rel="noopener noreferrer">C1MM et al. · CC BY-SA 3.0</a>
            </p>
          </MapPanel>
          <div className="ws-side">
            <form className="net-filters" onSubmit={(e) => e.preventDefault()}>
              <div className="net-pin">
                <Icon name="map-pin" />
                <Select label="District|ಜಿಲ್ಲೆ" value={district} onChange={pick(setDistrict)} options={districts.map((d) => d.name)} any="All districts|ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು" />
              </div>
              <Select label="Format|ವಿಧಾನ" value={mode} onChange={pick(setMode)} options={formats} any="All formats|ಎಲ್ಲಾ ವಿಧಾನ" />
              <button
                type="button"
                className="net-more"
                aria-expanded={more}
                onClick={() => {
                  // Closing the extra filters clears them, so nothing keeps filtering out of sight.
                  if (more) {
                    setCategory("")
                    setMonth("")
                  }
                  setMore(!more)
                }}
              >
                <Icon name="sliders" />
                {t("Filters|ಫಿಲ್ಟರ್")}
              </button>
              {more && (
                <>
                  <Select label="Category|ವರ್ಗ" value={category} onChange={pick(setCategory)} options={[...new Set(events.map((e) => e.category))]} any="All topics|ಎಲ್ಲಾ ವಿಷಯ" />
                  <Select label="Date|ದಿನಾಂಕ" value={month} onChange={pick(setMonth)} options={[...new Set(events.map((e) => monthName(e.date)))]} any="Any month|ಯಾವುದೇ ತಿಂಗಳು" />
                </>
              )}
            </form>
            <div className="ws-count">
              <b aria-live="polite"><span className="ws-n" key={picked.length}>{picked.length}</span> {t(picked.length === 1 ? "workshop|ಕಾರ್ಯಾಗಾರ" : "workshops|ಕಾರ್ಯಾಗಾರಗಳು")} · {t(place)}</b>
              {district && <button type="button" onClick={() => pick(setDistrict)("")}>{t("All districts|ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು")}</button>}
            </div>
            <div key={view} className={`ws-live ${view === "calendar" ? "month" : ""}`}>
              {view === "calendar" && <Calendar key={month} list={list} day={day} onDay={setDay} />}
              <ul key={district + mode + category + month + view + day} className={`ws-list ${flash ? "flash" : ""}`}>
                {shown.map((e) => {
                  const state = status(e)
                  return (
                    <li key={e.name}>
                      <time dateTime={iso(e.date)}>
                        <b>{String(e.date.getDate()).padStart(2, "0")}</b>
                        {t(monthName(e.date).split("|").map((m, i) => (i ? m : m.slice(0, 3))).join("|"))}
                      </time>
                      <div>
                        <h3>{t(e.name)}</h3>
                        <p className="ws-where">
                          <span><Icon name={isOnline(e.mode) ? "globe" : "map-pin"} />{isOnline(e.mode) ? t("Open to every district|ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳಿಗೆ") : t(e.district)}</span>
                          <span><Icon name={isOnline(e.mode) ? "monitor" : "users-round"} />{t(e.mode)}</span>
                        </p>
                        <p className="ws-seats">
                          <span className={`ws-state ${state.key}`}>{t(state.text)}</span>
                          {e.seats ? (
                            <>
                              <i><i style={{ width: `${(e.seats[0] / e.seats[1]) * 100}%` }} /></i>
                              <span>{kn && `${e.seats[1]} ರಲ್ಲಿ `}<Count n={e.seats[0]} on={Boolean(seen)} />{kn ? " ಸ್ಥಾನ ಭರ್ತಿ" : ` of ${e.seats[1]} seats filled`}</span>
                            </>
                          ) : (
                            <span>{t("Seats to be notified|ಸ್ಥಾನಗಳ ವಿವರ ನಂತರ")}</span>
                          )}
                        </p>
                      </div>
                      <Btn a={`event${e.i}`} className="btn" aria-label={`${t("View details|ವಿವರ ನೋಡಿ")}: ${t(e.name)}`}>{t("View details|ವಿವರ ನೋಡಿ")}</Btn>
                    </li>
                  )
                })}
                {!picked.length && <li className="ws-none">{t("No workshop matches. Try another district or filter.|ಕಾರ್ಯಾಗಾರ ಇಲ್ಲ. ಬೇರೆ ಜಿಲ್ಲೆ ಅಥವಾ ಫಿಲ್ಟರ್ ಪ್ರಯತ್ನಿಸಿ.")}</li>}
              </ul>
            </div>
            <div className="ws-foot">
              <p>{t(`Indicative ${year} schedule · Dates, seats and registration are yet to be notified.|ವಿವರಣೆಗಾಗಿ ${year} ವೇಳಾಪಟ್ಟಿ · ದಿನಾಂಕ, ಸ್ಥಾನ ಮತ್ತು ನೋಂದಣಿ ಖಚಿತವಲ್ಲ.`)}</p>
              {picked.length > room && <Btn a="workshops" className="rx-link">{t(`View all ${events.length} workshops|ಎಲ್ಲಾ ${events.length} ಕಾರ್ಯಾಗಾರ`)}<Icon name="chevron-right" /></Btn>}
            </div>
          </div>
        </div>
        <Journey />
      </div>
    </section>
  )
}
