import { useState, type CSSProperties } from "react"
import { events, iso, monthName } from "../content/events"
import { useLanding } from "../engine/context"
import { Btn, Sample, Select } from "../ui"

const unique = (list: string[]) => [...new Set(list)]
const months = unique(events.map((e) => iso(e.date).slice(0, 7)))

/** One month at a time. Days with a workshop are buttons; pressing one again clears it. */
export function Calendar({ list, day, onDay }: { list: { date: Date }[]; day: string; onDay: (day: string) => void }) {
  const { t, kn } = useLanding()
  const [shownMonth, setShownMonth] = useState(() => Math.max(0, months.indexOf(day.slice(0, 7) || (list.length ? iso(list[0].date).slice(0, 7) : ""))))
  const [y, m] = months[shownMonth].split("-").map(Number)
  const first = new Date(y, m - 1, 1)
  const blanks = (first.getDay() + 6) % 7
  const days = new Date(y, m, 0).getDate()

  return (
    <div className="calendar">
      <div>
        <button type="button" disabled={!shownMonth} onClick={() => { setShownMonth(shownMonth - 1); onDay("") }}>{t("Previous|ಹಿಂದಿನ")}</button>
        <b>{t(monthName(first))} {y}</b>
        <button type="button" disabled={shownMonth === months.length - 1} onClick={() => { setShownMonth(shownMonth + 1); onDay("") }}>{t("Next|ಮುಂದೆ")}</button>
      </div>
      <div className="days" key={shownMonth}>
        {(kn ? ["ಸೋ", "ಮಂ", "ಬು", "ಗು", "ಶು", "ಶ", "ಭಾ"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]).map((d) => (
          <small key={d}>{d}</small>
        ))}
        {Array.from({ length: blanks }, (_, i) => (
          <i key={i} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const key = iso(new Date(y, m - 1, i + 1))
          const n = list.filter((e) => iso(e.date) === key).length
          return n ? (
            <button type="button" key={key} style={{ "--n": i } as CSSProperties} aria-pressed={day === key} aria-label={`${i + 1} ${t(monthName(first))}: ${n} ${t("event|ಕಾರ್ಯಕ್ರಮ")}`} onClick={() => onDay(day === key ? "" : key)}>
              {i + 1}
            </button>
          ) : (
            <span key={key} style={{ "--n": i } as CSSProperties}>{i + 1}</span>
          )
        })}
      </div>
    </div>
  )
}

/** Every workshop, with filters and a calendar. Shown in a dialog. */
export function WorkshopList() {
  const { t } = useLanding()
  const [district, setDistrict] = useState("")
  const [category, setCategory] = useState("")
  const [month, setMonth] = useState("")
  const [mode, setMode] = useState("")
  const [day, setDay] = useState("")
  const [view, setView] = useState<"list" | "calendar">("list")
  const list = events
    .map((e, i) => ({ ...e, i, key: iso(e.date) }))
    .filter((e) => (!district || e.district === district) && (!category || e.category === category) && (!month || monthName(e.date) === month) && (!mode || e.mode === mode))
  const visible = view === "calendar" && day ? list.filter((e) => e.key === day) : list

  return (
    <div className="ws-all">
            <div className="events-bar">
              <h3 className="gone">{t("Workshops and training|ಕಾರ್ಯಾಗಾರ ಮತ್ತು ತರಬೇತಿ")}</h3>
              <Sample>{t("Sample events, dates not confirmed|ಮಾದರಿ ಕಾರ್ಯಕ್ರಮ, ದಿನಾಂಕ ಖಚಿತವಲ್ಲ")}</Sample>
              <span className="view" role="group" aria-label={t("View|ನೋಟ")}>
                <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>{t("List|ಪಟ್ಟಿ")}</button>
                <button type="button" aria-pressed={view === "calendar"} onClick={() => setView("calendar")}>{t("Calendar|ಕ್ಯಾಲೆಂಡರ್")}</button>
              </span>
            </div>
            <form className="filters four" onSubmit={(e) => e.preventDefault()}>
              <Select label="District|ಜಿಲ್ಲೆ" value={district} onChange={setDistrict} options={unique(events.map((e) => e.district))} any="All|ಎಲ್ಲಾ" />
              <Select label="Category|ವರ್ಗ" value={category} onChange={setCategory} options={unique(events.map((e) => e.category))} any="All|ಎಲ್ಲಾ" />
              <Select label="Date|ದಿನಾಂಕ" value={month} onChange={setMonth} options={unique(events.map((e) => monthName(e.date)))} any="Any month|ಯಾವುದೇ ತಿಂಗಳು" />
              <Select label="Format|ವಿಧಾನ" value={mode} onChange={setMode} options={unique(events.map((e) => e.mode))} any="Any|ಯಾವುದಾದರೂ" />
            </form>
            {view === "calendar" && <Calendar list={list} day={day} onDay={setDay} />}
            <ul className="event-list" aria-live="polite">
              {visible.map((e) => (
                <li key={e.name}>
                  <time dateTime={e.key}>
                    <b>{e.date.getDate()}</b>
                    {t(monthName(e.date))}
                    <small>{e.date.getFullYear()}</small>
                  </time>
                  <div>
                    <b>{t(e.name)}</b>
                    <span>{t(e.district)}, {t(e.mode)}</span>
                    <small>{t(e.category)}. {t("Registration will commence with the live portal|ನೋಂದಣಿ ನೈಜ ಪೋರ್ಟಲ್‌ನೊಂದಿಗೆ ಆರಂಭ")}</small>
                  </div>
                  <Btn a={`event${e.i}`} className="btn quiet">{t("View details|ವಿವರ ನೋಡಿ")}</Btn>
                  <Btn a="svc4" className="textlink">{t("How to register|ನೋಂದಣಿ ವಿಧಾನ")}</Btn>
                </li>
              ))}
              {!visible.length && <li className="notice">{t("No sample event matches these filters.|ಈ ಆಯ್ಕೆಗೆ ಮಾದರಿ ಕಾರ್ಯಕ್ರಮ ಇಲ್ಲ.")}</li>}
            </ul>
    </div>
  )
}
