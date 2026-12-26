import { documents } from "../content/documents"
import { events, monthName } from "../content/events"
import { programmes } from "../content/ramp"
import { useLanding } from "../engine/context"
import { Btn, Ext, Icon } from "../ui"
import { ProgrammeIcon } from "./ProgrammeIcon"

/** Body of the side drawer for one of the 17 programmes. */
export function ProgrammeInfo({ i }: { i: number }) {
  const { t } = useLanding()
  const p = programmes[i]
  const related = events.map((e, n) => ({ ...e, n })).filter((e) => p.topic && e.category.startsWith(p.topic))
  return (
    <>
      <div className="dr-top">
        <i><ProgrammeIcon i={i} /></i>
        <p><small>{t(p.group)}</small>{t(p.about)}</p>
      </div>
      <section>
        <h3>{t("Information to be published|ಈ ಪುಟದಲ್ಲಿ ಏನಿರುತ್ತದೆ")}</h3>
        <ul>{p.info.map((x) => <li key={x}>{t(x)}</li>)}</ul>
        <p className="aside">{t("The department will publish the benefits and eligibility criteria. Refer to the official website for current guidelines.|ಪ್ರಯೋಜನ ಮತ್ತು ಅರ್ಹತೆಯನ್ನು ಇಲಾಖೆ ಪ್ರಕಟಿಸುತ್ತದೆ. ಸದ್ಯದ ನಿಯಮಗಳಿಗೆ ಅಧಿಕೃತ ತಾಣ ನೋಡಿ.")}</p>
      </section>
      <section>
        <h3>{t("Related workshops|ಸಂಬಂಧಿತ ಕಾರ್ಯಾಗಾರಗಳು")}</h3>
        {related.map((e) => (
          <Btn key={e.name} a={`event${e.n}`} className="row-item">
            <Icon name="calendar" />
            <span>
              <b>{t(e.name)}</b>
              <small>{e.date.getDate()} {t(monthName(e.date))} · {t(e.district)} · {t(e.mode)}</small>
            </span>
            <Icon name="chevron-right" />
          </Btn>
        ))}
        {!related.length && <p className="aside">{t("No workshop has been notified for this programme yet.|ಈ ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಸದ್ಯ ಕಾರ್ಯಾಗಾರ ಇಲ್ಲ.")}</p>}
      </section>
      <div className="dr-act">
        <Btn a={related.length ? `find:${related[0].category}` : "#events"} className="btn">{t(related.length ? "Find related workshops|ಸಂಬಂಧಿತ ಕಾರ್ಯಾಗಾರ ಹುಡುಕಿ" : "View all workshops|ಎಲ್ಲಾ ಕಾರ್ಯಾಗಾರ ನೋಡಿ")}</Btn>
        <Ext href={p.url} className="btn quiet">{t("Visit official website|ಅಧಿಕೃತ ತಾಣಕ್ಕೆ ಭೇಟಿ ನೀಡಿ")}<Icon name="external" /></Ext>
        <Btn a="ramp-all" className="textlink">{t("Explore other programmes|ಇತರ ಕಾರ್ಯಕ್ರಮ ನೋಡಿ")}</Btn>
      </div>
    </>
  )
}

/** Body of the side drawer for an update or an official resource. Shows only the details that exist. */
export function DocumentInfo({ i }: { i: number }) {
  const { t } = useLanding()
  const d = documents[i]
  const facts: [string, string | undefined][] = [
    ["Type|ಪ್ರಕಾರ", t(d.type)],
    ["Issued by|ಪ್ರಕಟಿಸಿದವರು", d.by && t(d.by)],
    ["Date|ದಿನಾಂಕ", d.date && `${d.date.getDate()} ${t(monthName(d.date))} ${d.date.getFullYear()}`],
    ["File size|ಫೈಲ್ ಗಾತ್ರ", d.size],
  ]
  return (
    <>
      <div className="dr-top">
        <i><Icon name={d.icon} /></i>
        <p>{t(d.text)}</p>
      </div>
      <dl>
        {facts.map(([label, value]) => value && (
          <div key={label}>
            <dt>{t(label)}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {d.pdf ? (
        <iframe className="dr-pdf" src={d.pdf} title={t(d.title)} loading="lazy" />
      ) : (
        <div className="dr-empty">
          <Icon name="file-text" />
          <b>{t("No file to preview yet|ಮುನ್ನೋಟಕ್ಕೆ ಇನ್ನೂ ಫೈಲ್ ಇಲ್ಲ")}</b>
          <p>{t("The document will open here once the department publishes it.|ಇಲಾಖೆ ಪ್ರಕಟಿಸಿದ ನಂತರ ದಾಖಲೆ ಇಲ್ಲಿ ತೆರೆಯುತ್ತದೆ.")}</p>
        </div>
      )}
      <div className="dr-act">
        {d.pdf && <a className="btn" href={d.pdf} download><Icon name="download" />{t("Download|ಡೌನ್‌ಲೋಡ್")}</a>}
        {d.action && <Btn a={d.action[0]} className="btn">{t(d.action[1])}</Btn>}
        {d.href && <Ext href={d.href} className={d.action ? "btn quiet" : "btn"}>{t("Open official website|ಅಧಿಕೃತ ತಾಣ ತೆರೆಯಿರಿ")}<Icon name="external" /></Ext>}
      </div>
    </>
  )
}
