import { useEffect, useRef, useState, type CSSProperties } from "react"
import owner from "../assets/report-owner.webp"
import { districts } from "../content/districts"
import { useLanding } from "../engine/context"
import { ease, mix, span, useReveal } from "../engine/progress"
import { reel } from "../engine/scrub"
import { Icon, Sample, Select } from "../ui"

const LAKH = 100000
const MIN = LAKH
const MAX = 50 * LAKH
const STEP = 50000
const businesses = [
  "Bakery & food processing|ಬೇಕರಿ ಮತ್ತು ಆಹಾರ ಸಂಸ್ಕರಣೆ",
  "Garments & textiles|ಉಡುಪು ಮತ್ತು ಜವಳಿ",
  "Machine parts|ಯಂತ್ರದ ಬಿಡಿಭಾಗಗಳು",
  "Handicrafts|ಕರಕುಶಲ ವಸ್ತುಗಳು",
  "Business services|ಉದ್ಯಮ ಸೇವೆಗಳು",
]
const start = { business: businesses[0], district: "Bengaluru Urban", investment: 15 * LAKH, loan: 10 * LAKH, people: 5 }
const names = districts.map((d) => d.name)
const home = names.find((n) => n.startsWith(start.district)) ?? names[0]
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`
const snap = (n: number) => Math.round(n / STEP) * STEP

/** A slider and an amount box for the same number. The box takes any whole amount and is checked when the visitor leaves it. */
function Amount({ label, value, min, max, ends, onChange }: { label: string; value: number; min: number; max: number; ends: [string, string]; onChange: (n: number) => void }) {
  const [typed, setTyped] = useState<string | null>(null)
  const done = () => {
    if (typed) onChange(Math.min(max, Math.max(min, Number(typed))))
    setTyped(null)
  }
  return (
    <div className="pr-amount">
      <b>{label}</b>
      <span className="pr-box">
        ₹
        <input
          inputMode="numeric"
          aria-label={`${label} (₹)`}
          value={typed === null ? value.toLocaleString("en-IN") : typed && Number(typed).toLocaleString("en-IN")}
          onChange={(e) => setTyped(e.target.value.replace(/\D/g, "").slice(0, 8))}
          onBlur={done}
          onKeyDown={(e) => e.key === "Enter" && done()}
        />
      </span>
      <input
        type="range"
        aria-label={label}
        aria-valuetext={rupees(value)}
        min={min}
        max={max}
        step={STEP}
        value={value}
        style={{ "--k": max > min ? (value - min) / (max - min) : 0 } as CSSProperties}
        onChange={(e) => onChange(Math.min(max, Number(e.target.value)))}
      />
      <small>{ends[0]}</small>
      <small>{ends[1]}</small>
    </div>
  )
}

/** One screen: the idea on the left, the inputs and the draft on the right. The amounts count up with the scroll until the visitor changes one. */
export function ProjectReport() {
  const { t, run, motionOn } = useLanding()
  const card = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const full = useRef<HTMLDialogElement>(null)
  const { count, take } = useReveal(card, 100)
  const [form, setForm] = useState({ ...start, district: home })
  const [playing, setPlaying] = useState(false)
  const [open, setOpen] = useState(false)

  const grow = ease(span(count, 14, 62))
  const investment = grow < 1 ? snap(mix(MIN, form.investment, grow)) : form.investment
  const loan = grow < 1 ? Math.min(investment, snap(mix(0, form.loan, grow))) : form.loan
  const own = investment - loan
  const share = investment ? loan / investment : 0
  const set = (change: Partial<typeof form>) => {
    setForm((f) => {
      const next = { ...f, ...change }
      return { ...next, loan: Math.min(next.loan, next.investment) }
    })
    take()
  }
  const [title, gold] = t("Turn your business idea into a *project report.|ನಿಮ್ಮ ಉದ್ಯಮ ಕಲ್ಪನೆಯನ್ನು *ಯೋಜನಾ ವರದಿಯಾಗಿಸಿ.").split("*")
  const todo = "To be furnished by the applicant|ನೀವು ಪೂರ್ಣಗೊಳಿಸಬೇಕು"
  const pages: [string, string][] = [
    ["Executive summary|ಸಾರಾಂಶ", `${t(form.business)}, ${t(form.district)}`],
    ["Business overview|ಉದ್ಯಮದ ಪರಿಚಯ", `${form.people} people, one production unit|${form.people} ಜನ, ಒಂದು ಉತ್ಪಾದನಾ ಘಟಕ`],
    ["Machinery requirements|ಯಂತ್ರಗಳ ಅಗತ್ಯ", "Enclose supplier quotations|ಪೂರೈಕೆದಾರರ ದರಪಟ್ಟಿ ಸೇರಿಸಿ"],
    ["Investment details|ಹೂಡಿಕೆಯ ವಿವರ", rupees(form.investment)],
    ["Operating expenses|ನಿರ್ವಹಣಾ ವೆಚ್ಚ", todo],
    ["Revenue assumptions|ಆದಾಯದ ಅಂದಾಜು", todo],
    ["Financial projections|ಹಣಕಾಸು ಮುನ್ಸೂಚನೆ", "Drafted from your figures|ನಿಮ್ಮ ಅಂಕಿಗಳಿಂದ ಕರಡು"],
    ["Loan requirement|ಸಾಲದ ಅಗತ್ಯ", `${rupees(form.loan)} loan, ${rupees(form.investment - form.loan)} promoter's contribution|${rupees(form.loan)} ಸಾಲ, ${rupees(form.investment - form.loan)} ಸ್ವಂತ ಹಣ`],
  ]

  // The film stops when it leaves the screen.
  useEffect(() => {
    const el = film.current
    if (!playing || !el) return
    void el.play().catch(() => setPlaying(false))
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && setPlaying(false))
    io.observe(el)
    return () => io.disconnect()
  }, [playing])

  useEffect(() => {
    if (!open) return
    full.current?.showModal()
    document.documentElement.classList.add("msme-locked")
    return () => document.documentElement.classList.remove("msme-locked")
  }, [open])

  return (
    <section id="tools" className="pr" tabIndex={-1}>
      <div className="pr-photo">
        <img src={owner} alt={t("A bakery owner writes in a notebook beside a laptop and fresh bread|ಬೇಕರಿ ಮಾಲೀಕರು ಲ್ಯಾಪ್‌ಟಾಪ್ ಪಕ್ಕದಲ್ಲಿ ಪುಸ್ತಕದಲ್ಲಿ ಬರೆಯುತ್ತಿದ್ದಾರೆ")} loading="lazy" />
        {playing && <video ref={film} src={reel("report", "mp4")} poster={reel("report", "webp")} muted playsInline aria-label={t("Film: working on a business plan with a laptop and charts|ಚಿತ್ರ: ಲ್ಯಾಪ್‌ಟಾಪ್ ಮತ್ತು ನಕ್ಷೆಗಳೊಂದಿಗೆ ಉದ್ಯಮ ಯೋಜನೆ")} onEnded={() => setPlaying(false)} />}
      </div>
      <div className="wrap">
        <div className="pr-text">
          <button type="button" className="pr-play" onClick={() => setPlaying(!playing)}>
            <Icon name={playing ? "x" : "play"} />
            {t(playing ? "Stop film|ಚಿತ್ರ ನಿಲ್ಲಿಸಿ" : "Play film|ಚಿತ್ರ ನೋಡಿ")}
          </button>
          <p className="pr-tag">{t("Smart digital tools|ಸ್ಮಾರ್ಟ್ ಡಿಜಿಟಲ್ ಸಾಧನಗಳು")}</p>
          <h2>{title}<em>{gold}</em></h2>
          <p>{t("A Detailed Project Report (DPR) presents to the bank the proposed activity, the project cost and the projected revenue.|ವಿವರವಾದ ಯೋಜನಾ ವರದಿ (DPR) ನೀವು ಏನು ತಯಾರಿಸುತ್ತೀರಿ, ವೆಚ್ಚ ಮತ್ತು ನಿರೀಕ್ಷಿತ ಆದಾಯವನ್ನು ಬ್ಯಾಂಕ್‌ಗೆ ತೋರಿಸುತ್ತದೆ.")}</p>
        </div>
        <div className="pr-card" id="project-report" ref={card} tabIndex={-1}>
          <form onSubmit={(e) => e.preventDefault()}>
            <header>
              <h3>{t("Enterprise details|ಉದ್ಯಮದ ವಿವರ")}</h3>
              <button type="button" className="pr-reset" onClick={() => set({ ...start, district: home })}><Icon name="replay" />{t("Reset|ಮರುಹೊಂದಿಸಿ")}</button>
            </header>
            <div className="pr-pick">
              <Select label="Nature of activity|ಉದ್ಯಮದ ಪ್ರಕಾರ" value={form.business} options={businesses} onChange={(business) => set({ business })} />
              <Select label="District|ಜಿಲ್ಲೆ" value={form.district} options={names} onChange={(district) => set({ district })} />
            </div>
            <Amount label={t("Total investment|ಒಟ್ಟು ಹೂಡಿಕೆ")} value={investment} min={MIN} max={MAX} ends={[t("₹1 lakh|₹1 ಲಕ್ಷ"), t("₹50 lakh|₹50 ಲಕ್ಷ")]} onChange={(n) => set({ investment: n })} />
            <Amount label={t("Loan amount required|ಬೇಕಾದ ಸಾಲ")} value={loan} min={0} max={investment} ends={["₹0", rupees(investment)]} onChange={(n) => set({ loan: n })} />
            <div className="pr-people" role="group" aria-label={t("Employees|ಉದ್ಯೋಗಿಗಳು")}>
              <b>{t("Employees|ಉದ್ಯೋಗಿಗಳು")}</b>
              <span>
                <button type="button" aria-label={t("One fewer|ಒಂದು ಕಡಿಮೆ")} disabled={form.people <= 1} onClick={() => set({ people: form.people - 1 })}><Icon name="minus" /></button>
                <output aria-live="polite">{form.people}</output>
                <button type="button" aria-label={t("One more|ಒಂದು ಹೆಚ್ಚು")} disabled={form.people >= 250} onClick={() => set({ people: form.people + 1 })}><Icon name="plus" /></button>
              </span>
            </div>
          </form>
          <div className="pr-draft">
            <header>
              <h3>{t("Detailed Project Report|ವಿವರವಾದ ಯೋಜನಾ ವರದಿ")}</h3>
              <Sample>{t("Sample draft|ಮಾದರಿ ಕರಡು")}</Sample>
            </header>
            <div className="pr-ring">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="50" />
                <circle cx="60" cy="60" r="50" pathLength="100" strokeDasharray={`${share * 100} 100`} opacity={share ? 1 : 0} />
              </svg>
              <p><b>{Math.round(share * 100)}%</b>{t("Loan|ಸಾಲ")}</p>
            </div>
            <dl>
              <div><dt><i />{t("Bank loan|ಬ್ಯಾಂಕ್ ಸಾಲ")}</dt><dd>{rupees(loan)}</dd></div>
              <div><dt><i />{t("Promoter's contribution|ಸ್ವಂತ ಹಣ")}</dt><dd>{rupees(own)}</dd></div>
              <div><dt>{t("Total investment|ಒಟ್ಟು ಹೂಡಿಕೆ")}</dt><dd>{rupees(investment)}</dd></div>
            </dl>
          </div>
          <footer>
            <span><Icon name="activity" />{t("Live preview|ನೇರ ಮುನ್ನೋಟ")}</span>
            <button type="button" className="btn" onClick={() => setOpen(true)}><Icon name="eye" />{t("Preview report|ವರದಿ ಮುನ್ನೋಟ")}</button>
          </footer>
        </div>
      </div>
      {open && (
        <dialog
          ref={full}
          className={motionOn ? "side-panel" : "side-panel still"}
          aria-labelledby="pr-title"
          onClose={() => setOpen(false)}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close()
          }}
        >
          <div className="dialog-head">
            <h2 id="pr-title">{t("Detailed Project Report|ವಿವರವಾದ ಯೋಜನಾ ವರದಿ")}</h2>
            <button type="button" aria-label={t("Close|ಮುಚ್ಚಿ")} autoFocus onClick={() => full.current?.close()}><Icon name="x" /></button>
          </div>
          <div className="dialog-body">
            <p><Sample>{t("Sample draft, subject to verification|ಮಾದರಿ ಕರಡು, ಪರಿಶೀಲನೆ ಅಗತ್ಯ")}</Sample></p>
            <ol className="pr-pages">
              {pages.map(([name, text]) => (
                <li key={name}><b>{t(name)}</b><span>{t(text)}</span></li>
              ))}
            </ol>
            <section>
              <h3>{t("What the portal will offer|ಪೋರ್ಟಲ್ ಏನು ನೀಡುತ್ತದೆ")}</h3>
              <ul>
                <li>{t("Phase I: a library of 200 sample project reports.|ಮೊದಲ ಬಿಡುಗಡೆ: 200 ಮಾದರಿ ಯೋಜನಾ ವರದಿಗಳ ಸಂಗ್ರಹ.")}</li>
                <li>{t("Phase II: AI drafts a report from your own details.|ಎರಡನೇ ಬಿಡುಗಡೆ: ನಿಮ್ಮ ವಿವರಗಳಿಂದ ಎಐ ಕರಡು ವರದಿ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ.")}</li>
              </ul>
            </section>
            <div className="dr-act">
              <button type="button" className="btn" onClick={() => { full.current?.close(); run("svc3") }}>{t("Explore project reports|ಯೋಜನಾ ವರದಿ ನೋಡಿ")}</button>
            </div>
          </div>
        </dialog>
      )}
    </section>
  )
}
