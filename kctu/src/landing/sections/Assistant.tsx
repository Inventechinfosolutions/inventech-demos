import { useEffect, useRef, useState, type FormEvent } from "react"
import { searchServices, services } from "../content/services"
import { useLanding } from "../engine/context"
import { useReveal } from "../engine/progress"
import { Btn, Icon, Sample, hl } from "../ui"

/** Questions a visitor can try. `ids` are the services shown with the answer; the first question asks for a size before it answers. */
const topics: { name: string; icon: string; q: string; ids: number[] }[] = [
  {
    name: "Machinery assistance|ಯಂತ್ರ ಖರೀದಿ ನೆರವು",
    icon: "settings",
    q: "I own a small manufacturing unit in Mysuru. What assistance is available for the purchase of new machinery?|ಮೈಸೂರಿನಲ್ಲಿ ನನ್ನ ಸಣ್ಣ ಉತ್ಪಾದನಾ ಘಟಕವಿದೆ. ಹೊಸ ಯಂತ್ರ ಖರೀದಿಸಲು ಯಾವ ನೆರವು ಸಿಗುತ್ತದೆ?",
    ids: [1, 0],
  },
  { name: "Find buyers|ಖರೀದಿದಾರರ ಹುಡುಕಾಟ", icon: "handshake", q: "How can I find new buyers for my products?|ನನ್ನ ಉತ್ಪನ್ನಗಳಿಗೆ ಹೊಸ ಖರೀದಿದಾರರನ್ನು ಹುಡುಕುವುದು ಹೇಗೆ?", ids: [2, 8] },
  { name: "Join training|ತರಬೇತಿ", icon: "graduation-cap", q: "Where can I find training for my business?|ನನ್ನ ಉದ್ಯಮಕ್ಕೆ ತರಬೇತಿ ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ?", ids: [4, 9] },
  { name: "District office|ಜಿಲ್ಲಾ ಕಚೇರಿ", icon: "map-pin", q: "Which office provides assistance in my district?|ನನ್ನ ಜಿಲ್ಲೆಯಲ್ಲಿ ಯಾವ ಕಚೇರಿ ನೆರವಾಗುತ್ತದೆ?", ids: [6, 7] },
]
const askSize = "I can help you explore equipment finance and applicable Government schemes. Please select your enterprise category.|ಯಂತ್ರೋಪಕರಣ ಸಾಲ ಮತ್ತು ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು ನೆರವಾಗುತ್ತೇನೆ. ನಿಮ್ಮ ಉದ್ಯಮದ ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ."
const sizes = ["Micro|ಸೂಕ್ಷ್ಮ", "Small|ಸಣ್ಣ", "Medium|ಮಧ್ಯಮ"]
const replies = [
  "For a micro unit, start with equipment finance and ask the bank about CGTMSE guarantee cover. ZED and LEAN can support quality improvement.|ಸೂಕ್ಷ್ಮ ಘಟಕಕ್ಕೆ ಯಂತ್ರೋಪಕರಣ ಸಾಲದಿಂದ ಆರಂಭಿಸಿ. CGTMSE ಖಾತರಿ ಬಗ್ಗೆ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ. ಗುಣಮಟ್ಟಕ್ಕೆ ZED ಮತ್ತು LEAN ನೆರವಾಗುತ್ತವೆ.",
  "For a small unit, compare a term loan with equipment finance. CGTMSE cover may apply through a Member Lending Institution.|ಸಣ್ಣ ಘಟಕಕ್ಕೆ ಅವಧಿ ಸಾಲ ಮತ್ತು ಯಂತ್ರೋಪಕರಣ ಸಾಲ ಹೋಲಿಸಿ. ಭಾಗವಹಿಸುವ ಬ್ಯಾಂಕ್ ಮೂಲಕ CGTMSE ಖಾತರಿ ಅನ್ವಯಿಸಬಹುದು.",
  "For a medium unit, compare term loans. CGTMSE is for micro and small enterprises, while ZED and LEAN are open to medium units too.|ಮಧ್ಯಮ ಘಟಕಕ್ಕೆ ಅವಧಿ ಸಾಲ ಹೋಲಿಸಿ. CGTMSE ಸೂಕ್ಷ್ಮ ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮಗಳಿಗೆ ಮಾತ್ರ. ZED ಮತ್ತು LEAN ಮಧ್ಯಮ ಘಟಕಗಳಿಗೂ ಮುಕ್ತ.",
]

/** The first conversation writes itself with the scroll. Any click or question hands it to the visitor. */
export function Assistant() {
  const { t: page, kn } = useLanding()
  const chat = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const { count, take, taken } = useReveal(chat, 100)
  const [lang, setLang] = useState<"en" | "kn" | null>(null)
  const [topic, setTopic] = useState(0)
  const [size, setSize] = useState(1)
  const [question, setQuestion] = useState("")
  const [asked, setAsked] = useState<{ q: string; ids: number[] } | null>(null)
  // The conversation can use a different language from the page.
  const kannada = lang ? lang === "kn" : kn
  const say = (s: string, inKannada: boolean) => s.split("|")[inKannada ? 1 : 0] ?? s
  const t = (s: string) => say(s, kannada)

  const words = (asked?.q ?? t(topics[topic].q)).split(" ")
  const written = Math.ceil(((count - 8) / 24) * words.length)
  const sized = !asked && topic === 0
  const ids = asked?.ids ?? topics[topic].ids
  const picked = count >= 52 ? size : -1
  const step = [34, 42, 52, 56, 62].filter((x) => count >= x).length
  const on = (n: number) => (step >= n ? "on" : "")
  const answer = sized
    ? replies[size]
    : ids.length
      ? services[ids[0]][2]
      : "I can answer sample questions about schemes, loans, buyers, training or registration. Try one of those words.|ಯೋಜನೆ, ಸಾಲ, ಖರೀದಿದಾರರು, ತರಬೇತಿ ಅಥವಾ ನೋಂದಣಿ ಬಗ್ಗೆ ಕೇಳಿ."

  // Keep the newest message in sight when the window is short. Only the message list moves, not the page.
  useEffect(() => {
    list.current?.scrollTo({ top: step < 4 ? 0 : list.current.scrollHeight })
  }, [step, topic, asked, size, kannada])

  const choose = (i: number) => {
    setTopic(i)
    setAsked(null)
    take()
    chat.current?.scrollIntoView({ block: "nearest" })
  }
  const ask = (e: FormEvent) => {
    e.preventDefault()
    const q = question.trim()
    if (!q) return
    setAsked({ q, ids: searchServices(q).slice(0, 2) })
    setQuestion("")
    take()
  }

  return (
    <section id="assistant" className="gd" tabIndex={-1}>
      <div className="wrap">
        <div className="gd-side">
          <p className="kicker">{page("MSME Assistant|ಎಂಎಸ್‌ಎಂಇ ಸಹಾಯಕ")}</p>
          <h2>{hl(page("Enterprise guidance *in your language.|ಉದ್ಯಮ ಮಾರ್ಗದರ್ಶನ *ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ."))}</h2>
          <p>{page("Ask in English or Kannada. The assistant directs you to the appropriate scheme, service or office; decisions rest with the competent authority.|ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ. ಸಹಾಯಕ ಸೂಕ್ತ ಯೋಜನೆ, ಸೇವೆ ಅಥವಾ ಕಚೇರಿ ತೋರಿಸುತ್ತದೆ.")}</p>
          <div className="gd-langs" role="group" aria-label={page("Assistant language|ಸಹಾಯಕದ ಭಾಷೆ")}>
            <button type="button" lang="en" aria-pressed={!kannada} onClick={() => { setLang("en"); take() }}><i aria-hidden="true">A</i>English</button>
            <button type="button" lang="kn" aria-pressed={kannada} onClick={() => { setLang("kn"); take() }}><i aria-hidden="true">ಅ</i>ಕನ್ನಡ</button>
          </div>
          <h3>{page("Try a question|ಒಂದು ಪ್ರಶ್ನೆ ಆರಿಸಿ")}</h3>
          <div className="gd-topics">
            {topics.map((x, i) => (
              <button key={x.name} type="button" aria-pressed={!asked && topic === i} onClick={() => choose(i)}>
                <Icon name={x.icon} />
                {page(x.name)}
              </button>
            ))}
          </div>
        </div>
        <div className="gd-chat" ref={chat} lang={kannada ? "kn" : "en"}>
          <header>
            <i><Icon name="messages-square" /></i>
            <b>{t("MSME Assistant|ಎಂಎಸ್‌ಎಂಇ ಸಹಾಯಕ")}</b>
            <Sample>{t("Demo, scripted answers|ಮಾದರಿ, ಪೂರ್ವನಿಗದಿತ ಉತ್ತರ")}</Sample>
          </header>
          <div className="gd-list" ref={list} tabIndex={0} role="log" aria-label={t("Conversation|ಸಂಭಾಷಣೆ")} aria-live={taken ? "polite" : "off"} key={`${kannada}-${topic}-${asked?.q ?? ""}`}>
            <div className={`me ${written > 0 ? "on" : ""}`}>
              <p>{words.map((w, i) => <span key={i} className={i < written ? "" : "off"}>{w} </span>)}</p>
              {!asked && <p className={`also ${on(1)}`} lang={kannada ? "en" : "kn"}>{say(topics[topic].q, !kannada)}</p>}
            </div>
            {sized && (
              <div className={`it ${on(2)}`}>
                <p>{t(askSize)}</p>
                <div className="gd-sizes">
                  {sizes.map((s, i) => (
                    <button type="button" key={s} aria-pressed={picked === i} onClick={() => { setSize(i); take() }}>{t(s)}</button>
                  ))}
                </div>
              </div>
            )}
            <div className={`it ${on(4)}`} key={size}>
              <p>{t(answer)}</p>
            </div>
            {ids.length > 0 && (
              <div className={`gd-cards ${on(5)}`}>
                {ids.map((i) => (
                  <Btn key={i} a={`svc${i}`}>
                    <i><Icon name={services[i][4]} /></i>
                    <span><small>{t(services[i][0])}</small>{t(services[i][1])}</span>
                    <Icon name="arrow" />
                  </Btn>
                ))}
              </div>
            )}
          </div>
          <form onSubmit={ask}>
            <input aria-label={t("Your question|ನಿಮ್ಮ ಪ್ರಶ್ನೆ")} aria-describedby="gd-note" maxLength={150} placeholder={t("Ask about a service|ಸೇವೆ ಕುರಿತು ಕೇಳಿ")} value={question} onChange={(e) => setQuestion(e.target.value)} />
            <button className="btn" aria-label={t("Send|ಕಳುಹಿಸಿ")}><Icon name="send" /></button>
            <p id="gd-note">{t("Leave out personal details. This demo does not send your question anywhere.|ವೈಯಕ್ತಿಕ ವಿವರ ಬೇಡ. ಈ ಮಾದರಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಎಲ್ಲಿಗೂ ಕಳುಹಿಸುವುದಿಲ್ಲ.")}</p>
          </form>
        </div>
      </div>
    </section>
  )
}
