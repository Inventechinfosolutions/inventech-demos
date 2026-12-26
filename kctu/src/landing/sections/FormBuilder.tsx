import { useLayoutEffect, useRef, useState } from "react"
import { useLanding } from "../engine/context"
import { ease, span, useArrive, useRoomy, useScrollFrame } from "../engine/progress"
import { Icon, Tabs, hl } from "../ui"

const fields: [label: string, type: "text" | "list" | "file", icon: string][] = [
  ["Name of applicant|ಪೂರ್ಣ ಹೆಸರು", "text", "user-round"],
  ["Name of enterprise|ಉದ್ಯಮದ ಹೆಸರು", "text", "store"],
  ["Udyam Registration Number|ಉದ್ಯಮ್ ಸಂಖ್ಯೆ", "text", "badge-check"],
  ["District|ಜಿಲ್ಲೆ", "list", "map-pin"],
  ["Enterprise category|ಉದ್ಯಮದ ವರ್ಗ", "list", "layout-grid"],
  ["Contact details|ಸಂಪರ್ಕ ಮಾಹಿತಿ", "text", "phone"],
  ["Document upload|ದಾಖಲೆ ಸೇರ್ಪಡೆ", "file", "upload"],
]
const typeNames = { text: "Text|ಪಠ್ಯ", list: "List|ಪಟ್ಟಿ", file: "File|ಫೈಲ್" }
/** Example forms. The numbers are positions in `fields`. */
const programmes: { name: string; used: number[]; required: number[] }[] = [
  { name: "Training registration|ತರಬೇತಿ ನೋಂದಣಿ", used: [0, 1, 2, 3, 5], required: [0, 1, 2] },
  { name: "Award application|ಪ್ರಶಸ್ತಿ ಅರ್ಜಿ", used: [1, 2, 4, 3, 6], required: [1, 2, 6] },
  { name: "Scheme application|ಯೋಜನೆ ಅರ್ಜಿ", used: [0, 2, 4, 3, 5, 6], required: [0, 2, 6] },
]
const PUBLISH = 0.86

/** Fields move from the toolbox into the form with the scroll. Any click hands the form to the visitor. */
export function FormBuilder() {
  const { t, kn, motionOn } = useLanding()
  const pinned = useRoomy() && motionOn
  const root = useRef<HTMLElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(0)
  const [chosen, setChosen] = useState(0)
  const [own, setOwn] = useState<{ used: number[]; required: number[]; published: boolean } | null>(null)
  /** From each form row back to its toolbox tile, in pixels. */
  const [away, setAway] = useState<Record<number, [x: number, y: number]>>({})
  useScrollFrame(root, (x) => setScrolled(Math.round(x * 400) / 400), pinned)
  useArrive(root, ".fb-part", motionOn && !pinned)

  const plan = programmes[chosen]
  const p = pinned ? scrolled : 1
  const each = 0.6 / plan.used.length
  const used = own?.used ?? plan.used
  const placed = (n: number) => (own ? 1 : span(p, n * each - 0.03, (n + 1) * each - 0.03))
  const ticked = plan.required.filter((_, n) => p >= 0.65 + n * 0.05)
  const required = own?.required ?? ticked
  const published = own?.published ?? p >= PUBLISH
  const inForm = used.filter((_, n) => placed(n) >= 1)
  const stage = published ? 3 : required.length || (own && inForm.length) ? 2 : 1

  useLayoutEffect(() => {
    const el = body.current
    if (!el || own) return
    const measure = () => {
      const next: typeof away = {}
      el.querySelectorAll<HTMLElement>(".fb-row").forEach((row) => {
        const i = Number(row.dataset.field)
        const tile = el.querySelector<HTMLElement>(`[data-tile="${i}"]`)!
        next[i] = [tile.offsetLeft - row.offsetLeft, tile.offsetTop - row.offsetTop]
      })
      setAway(next)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [chosen, own, kn, pinned])

  /** The first click keeps what is on screen and stops the scroll from changing it. */
  const edit = (change: Partial<NonNullable<typeof own>>) => setOwn({ used: inForm, required, published: false, ...change })
  const toggle = (list: number[], i: number) => (list.includes(i) ? list.filter((x) => x !== i) : [...list, i])

  return (
    <section ref={root} id="form-builder" className={`fb ${pinned ? "pinned" : ""}`} style={pinned ? { height: "200vh" } : undefined} tabIndex={-1}>
      <div className="fb-stage wrap">
        <header>
          <div>
            <p className="kicker">{t("For departments|ಇಲಾಖೆಗಳಿಗೆ")}</p>
            <h2>{hl(t("Application forms *for every programme.|ಪ್ರತಿ ಕಾರ್ಯಕ್ರಮಕ್ಕೂ *ಅರ್ಜಿ ನಮೂನೆ."))}</h2>
            <p>{t("Authorised departments design and manage their own forms. Add fields, mark mandatory fields, preview and publish.|ಅಧಿಕೃತ ಇಲಾಖೆಗಳು ತಮ್ಮ ನಮೂನೆ ರಚಿಸಿ ನಿರ್ವಹಿಸುತ್ತವೆ. ಕ್ಷೇತ್ರ ಸೇರಿಸಿ, ಕಡ್ಡಾಯವೆಂದು ಗುರುತಿಸಿ, ಮುನ್ನೋಟ ನೋಡಿ ಪ್ರಕಟಿಸಿ.")}</p>
          </div>
          <Tabs glide items={programmes.map((x) => x.name)} value={chosen} onChange={(i) => { setChosen(i); setOwn(null) }} label="Example form|ಮಾದರಿ ನಮೂನೆ" idBase="form" />
        </header>
        <div className="fb-app" role="tabpanel" id="form-panel" aria-labelledby={`form-tab-${chosen}`}>
          <div className="fb-bar">
            <ol>
              {["Add fields|ಕ್ಷೇತ್ರ ಸೇರಿಸಿ", "Mark mandatory|ಕಡ್ಡಾಯ ಗುರುತಿಸಿ", "Publish|ಪ್ರಕಟಿಸಿ"].map((s, i) => (
                <li key={s} className={stage > i + 1 || published ? "done" : stage === i + 1 ? "on" : ""}><i>{stage > i + 1 || published ? <Icon name="check" /> : i + 1}</i>{t(s)}</li>
              ))}
            </ol>
            <span className="status">{t("Proposed capability|ಯೋಜಿತ ಸೌಲಭ್ಯ")}</span>
          </div>
          <div className="fb-body" ref={body}>
            <div className="fb-tools fb-part">
              <h3>{t("Fields|ಕ್ಷೇತ್ರಗಳು")}</h3>
              {fields.map(([label, type, icon], i) => {
                const on = own ? used.includes(i) : used.includes(i) && placed(used.indexOf(i)) > 0
                return (
                  <button key={label} type="button" data-tile={i} aria-pressed={on} onClick={() => edit({ used: toggle(inForm, i), required: required.filter((x) => x !== i) })}>
                    <i><Icon name={icon} /></i>
                    <span>{t(label)}<small>{t(typeNames[type])}</small></span>
                    <Icon name={on ? "check" : "plus"} />
                  </button>
                )
              })}
            </div>
            <div className="fb-form fb-part">
              <h3>{t(plan.name)}</h3>
              {used.map((i, n) => {
                const k = ease(placed(n))
                const [x, y] = away[i] ?? [0, 0]
                const must = required.includes(i)
                return (
                  <div key={`${chosen}-${i}`} data-field={i} className={`fb-row ${k > 0 && k < 1 ? "moving" : ""}`} style={own ? undefined : { transform: `translate(${x * (1 - k)}px, ${y * (1 - k)}px)`, opacity: k ? 1 : 0, visibility: k ? undefined : "hidden" }}>
                    <i><Icon name={fields[i][2]} /></i>
                    <b>{t(fields[i][0])}</b>
                    <label>
                      <input type="checkbox" role="switch" checked={must} aria-label={`${t(fields[i][0])}: ${t("Mandatory|ಕಡ್ಡಾಯ")}`} onChange={() => edit({ required: toggle(required, i) })} />
                      <span>{t(must ? "Mandatory|ಕಡ್ಡಾಯ" : "Optional|ಐಚ್ಛಿಕ")}</span>
                    </label>
                  </div>
                )
              })}
              {!inForm.length && own && <p className="fb-empty">{t("Add a field to begin.|ಆರಂಭಿಸಲು ಕ್ಷೇತ್ರ ಸೇರಿಸಿ.")}</p>}
              <button type="button" className={`btn ${published ? "live" : ""}`} disabled={!inForm.length || published} onClick={() => edit({ published: true })}>
                <Icon name={published ? "check" : "send"} />
                {t(published ? "Published in this demo|ಮಾದರಿಯಲ್ಲಿ ಪ್ರಕಟವಾಗಿದೆ" : "Publish form|ನಮೂನೆ ಪ್ರಕಟಿಸಿ")}
              </button>
            </div>
            <div className={`fb-phone fb-part ${published ? "live" : ""}`}>
              <p>{t(published ? "Live for applicants|ಅರ್ಜಿದಾರರಿಗೆ ಲಭ್ಯ" : "Preview|ಮುನ್ನೋಟ")}</p>
              <div aria-hidden="true">
                <b>{t(plan.name)}</b>
                {inForm.map((i) => (
                  <span key={i}>
                    {t(fields[i][0])}{required.includes(i) && <em> *</em>}
                    <i>{fields[i][1] === "list" ? <Icon name="chevron-right" /> : fields[i][1] === "file" ? <Icon name="upload" /> : null}</i>
                  </span>
                ))}
                {inForm.length > 0 && <strong>{t("Submit|ಸಲ್ಲಿಸಿ")}</strong>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
