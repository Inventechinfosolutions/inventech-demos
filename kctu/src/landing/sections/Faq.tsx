import { useState } from "react"
import { faq } from "../content/services"
import { useLanding } from "../engine/context"
import { Head, Icon } from "../ui"

export function Faq() {
  const { t } = useLanding()
  const [find, setFind] = useState("")
  const list = faq.filter(([q, a]) => `${q} ${a}`.toLowerCase().includes(find.trim().toLowerCase()))
  return (
    <section id="faq" className="plain tint" tabIndex={-1}>
      <div className="wrap faq">
        <div>
          <Head kicker="Helpdesk|ಸಹಾಯ" title="Frequently asked *questions|ಪದೇ ಪದೇ ಕೇಳುವ *ಪ್ರಶ್ನೆಗಳು" />
          <div className="search">
            <Icon name="search" />
            <input aria-label={t("Search questions|ಪ್ರಶ್ನೆ ಹುಡುಕಿ")} placeholder={t("Search questions|ಪ್ರಶ್ನೆ ಹುಡುಕಿ")} value={find} maxLength={60} onChange={(e) => setFind(e.target.value)} />
          </div>
        </div>
        <div>
          {list.map(([q, a]) => (
            <details key={q}>
              <summary>{t(q)}</summary>
              <p>{t(a)}</p>
            </details>
          ))}
          {!list.length && <p className="notice">{t("No question matches. Contact KCTU using the details below.|ಹೊಂದುವ ಪ್ರಶ್ನೆ ಇಲ್ಲ. ಕೆಳಗಿನ ವಿವರ ಬಳಸಿ ಕೆಸಿಟಿಯು ಸಂಪರ್ಕಿಸಿ.")}</p>}
        </div>
      </div>
    </section>
  )
}
