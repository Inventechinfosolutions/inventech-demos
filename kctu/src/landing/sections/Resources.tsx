import { useEffect, useRef, useState } from "react"
import { documents, isNew, resources, updates, type Doc } from "../content/documents"
import { useLanding } from "../engine/context"
import { Btn, Icon, Sample, hl } from "../ui"
import { useSeen } from "./Network"

/** Marks the searched words inside a title. */
function Marked({ text, find }: { text: string; find: string }) {
  const i = find ? text.toLowerCase().indexOf(find) : -1
  if (i < 0) return text
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + find.length)}</mark>
      {text.slice(i + find.length)}
    </>
  )
}

/** Updates on the left, official notices, policies and tenders on the right, one search for both. */
export function Resources() {
  const { t } = useLanding()
  const [typed, setTyped] = useState("")
  const [find, setFind] = useState("")
  const input = useRef<HTMLInputElement>(null)
  const { section, seen } = useSeen()

  // Filter shortly after typing stops.
  useEffect(() => {
    const timer = setTimeout(() => setFind(typed.trim().toLowerCase()), 180)
    return () => clearTimeout(timer)
  }, [typed])

  const match = (d: Doc) => `${d.title} ${d.text} ${d.words}`.toLowerCase().includes(find)
  const news = updates.filter(match)
  const found = resources.filter(match)
  const clear = () => {
    setTyped("")
    setFind("")
    input.current?.focus()
  }
  const open = (d: Doc) => `doc${documents.indexOf(d)}`

  return (
    <section id="resources" ref={section} className={`info ${seen}`} tabIndex={-1}>
      <div className="wrap">
        <p className="rx-tag">{t("Notice board|ಮಾಹಿತಿ ಕೇಂದ್ರ")}</p>
        <header>
          <h2>{hl(t("Notifications, circulars *and resources|ಅಧಿಸೂಚನೆ, ಸುತ್ತೋಲೆ *ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು"))}</h2>
          <div className={`search ${typed ? "busy" : ""}`}>
            <Icon name="search" />
            <input ref={input} aria-label={t("Search resources|ಸಂಪನ್ಮೂಲ ಹುಡುಕಿ")} placeholder={t("Search resources|ಸಂಪನ್ಮೂಲ ಹುಡುಕಿ")} value={typed} maxLength={60} onChange={(e) => setTyped(e.target.value)} />
            {typed && <button type="button" className="info-clear" onClick={clear} aria-label={t("Clear search|ಹುಡುಕಾಟ ಅಳಿಸಿ")}><Icon name="x" /></button>}
          </div>
        </header>
        <p className="gone" aria-live="polite">{find && t(`${news.length + found.length} results|${news.length + found.length} ಫಲಿತಾಂಶ`)}</p>
        {news.length + found.length ? (
          <div className="info-cols">
            <div>
              <h3>{t("What's new|ಇತ್ತೀಚಿನ ಮಾಹಿತಿ")} <Sample>{t("Preview|ಮುನ್ನೋಟ")}</Sample></h3>
              <ul className="info-news">
                {news.map((d) => (
                  <li key={d.title}>
                    <Btn a={open(d)}>
                      <i><Icon name={d.icon} /></i>
                      <span>
                        <b><Marked text={t(d.title)} find={find} />{isNew(d) && <em className="info-new">{t("NEW|ಹೊಸ")}</em>}</b>
                        <small><Marked text={t(d.text)} find={find} /></small>
                      </span>
                      <span className="info-act">{t("Preview|ಮುನ್ನೋಟ")}</span>
                      <Icon name="chevron-right" />
                    </Btn>
                  </li>
                ))}
              </ul>
              {!news.length && <p className="aside">{t("No matching notification. View the resources.|ಹೊಂದುವ ಮಾಹಿತಿ ಇಲ್ಲ. ಸಂಪನ್ಮೂಲ ನೋಡಿ.")}</p>}
            </div>
            <div>
              <h3>{t("Official resources|ಅಧಿಕೃತ ಸಂಪನ್ಮೂಲಗಳು")}</h3>
              <ul className="info-links">
                {found.map((d) => (
                  <li key={d.title}>
                    <Btn a={open(d)}>
                      <Icon name={d.icon} />
                      <b><Marked text={t(d.title)} find={find} /></b>
                      <span className="info-act">{t("Preview|ಮುನ್ನೋಟ")}</span>
                      <Icon name="chevron-right" />
                    </Btn>
                  </li>
                ))}
              </ul>
              {!found.length && <p className="aside">{t("No matching resource. View the notifications.|ಹೊಂದುವ ಸಂಪನ್ಮೂಲ ಇಲ್ಲ. ಮಾಹಿತಿ ನೋಡಿ.")}</p>}
            </div>
          </div>
        ) : (
          <div className="info-none">
            <Icon name="search" />
            <b>{t("Nothing matches your search|ಹುಡುಕಾಟಕ್ಕೆ ಫಲಿತಾಂಶ ಇಲ್ಲ")}</b>
            <p>{t("Try “policy”, “tender” or “export”.|“policy”, “tender” ಅಥವಾ “export” ಪ್ರಯತ್ನಿಸಿ.")}</p>
            <button type="button" className="btn quiet" onClick={clear}>{t("Clear search|ಹುಡುಕಾಟ ಅಳಿಸಿ")}</button>
          </div>
        )}
      </div>
    </section>
  )
}
