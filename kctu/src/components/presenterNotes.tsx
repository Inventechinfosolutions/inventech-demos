import { useEffect, useState, type MouseEvent } from "react"
import { SLIDES, DIVIDERS, type DividerId, type SlideId } from "@/content/facts"
import { PRESENTER_NOTES } from "@/content/notes"
import { Eye, X } from "@/lib/icons"

/** `?notes=1` opens the popup on first load. */
const openOnLoad = () => new URLSearchParams(window.location.search).has("notes")

function Points({ title, items, tone }: { title: string; items: string[]; tone: string }) {
  return (
    <section>
      <h3 className="m-0 text-[17px] font-extrabold" style={{ color: tone }}>{title}</h3>
      <ul className="m-0 mt-2 list-none space-y-1.5 p-0">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-[15px] leading-snug font-medium text-[#1b2a44]">
            <span className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full" style={{ background: tone }} />
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** One line for each slide, saying what it shows. */
function Covered({ covers }: { covers: Partial<Record<SlideId, string>> }) {
  const rows = Object.entries(covers).map(([slide, text]) => ({ label: SLIDES.find((item) => item.id === slide)?.label ?? slide, text }))
  return (
    <section>
      <h3 className="m-0 text-[17px] font-extrabold text-[#1c7a43]">What our slides cover</h3>
      {rows.length === 0 && <p className="m-0 mt-2 text-[15px] font-medium text-[#1b2a44]">One-page views of the modules already presented.</p>}
      <ol className="m-0 mt-2 list-none space-y-1.5 p-0">
        {rows.map((row) => (
          <li key={row.label} className="border-l-[3px] border-[#bfe3cb] pl-3 text-[14px] leading-snug font-medium text-[#1b2a44]">
            <b className="font-extrabold">{row.label}:</b> {row.text}
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Eye button that opens the presenter's preparation notes for a section. */
export function PresenterNotes({ id }: { id: DividerId }) {
  const [open, setOpen] = useState(openOnLoad)
  const note = PRESENTER_NOTES[id]

  // While open, keys stay here so the deck does not move on behind the popup.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      e.stopPropagation()
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey, true)
    return () => window.removeEventListener("keydown", onKey, true)
  }, [open])

  /** Clicks must not reach the stage, which advances the deck. */
  const toggle = (value: boolean) => (e: MouseEvent<HTMLElement>) => {
    e.stopPropagation()
    e.currentTarget.blur()
    setOpen(value)
  }

  return (
    <>
      <button
        type="button"
        onClick={toggle(true)}
        aria-label="Presenter notes"
        title="Presenter notes"
        className="absolute right-6 bottom-6 z-20 flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full border-0 bg-white text-[#4f1d9e] shadow-[0_8px_20px_rgba(79,29,158,0.2)] ring-2 ring-[#d5c8f4]"
      >
        <Eye size={28} weight="bold" />
      </button>
      {open && (
        <div className="absolute inset-0 z-30 flex cursor-default items-center justify-center bg-[rgba(20,12,30,0.6)] p-6 text-left" onClick={toggle(false)}>
          <div role="dialog" aria-label="Presenter notes" className="flex max-h-full w-[1300px] flex-col overflow-hidden rounded-[20px] bg-white" onClick={(e) => e.stopPropagation()}>
            <header className="flex items-start justify-between gap-6 bg-[#0b2a66] px-7 py-4 text-white">
              <div>
                <p className="m-0 text-[13px] font-bold text-[#f4c95d]">Presenter notes</p>
                <h2 className="m-0 text-[26px] leading-tight font-extrabold">{DIVIDERS[id].title}</h2>
                <p className="m-0 mt-1 text-[14px] font-semibold text-[#cfdcf5]">RFP: {note.ref} · {note.release}</p>
              </div>
              <button type="button" onClick={toggle(false)} aria-label="Close notes" className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 text-white">
                <X size={20} weight="bold" />
              </button>
            </header>
            <div className="min-h-0 overflow-y-auto px-7 py-4">
              <p className="m-0 rounded-[12px] bg-[#f3effc] px-4 py-3 text-[17px] leading-snug font-semibold text-[#4f1d9e]">Open with: “{note.say}”</p>
              <section className="mt-3">
                <h3 className="m-0 text-[17px] font-extrabold text-[#4f1d9e]">What is what</h3>
                <dl className="m-0 mt-2 grid grid-cols-2 gap-x-8 gap-y-1">
                  {note.terms.map(([term, meaning]) => (
                    <div key={term} className="text-[14px] leading-snug text-[#1b2a44]">
                      <dt className="inline font-extrabold">{term}: </dt>
                      <dd className="m-0 inline font-medium">{meaning}</dd>
                    </div>
                  ))}
                </dl>
              </section>
              <div className="mt-4 grid grid-cols-[2fr_3fr] gap-8">
                <Points title="What the RFP asks" items={note.asks} tone="#0b4a9e" />
                <Covered covers={note.covers} />
              </div>
              <div className="mt-4 flex gap-4">
                {note.missing && (
                  <div className="flex-1 rounded-[12px] bg-[#fdeeee] px-4 py-3">
                    <Points title="In the RFP, not on our slides" items={note.missing} tone="#c4121a" />
                  </div>
                )}
                <div className="flex-1 rounded-[12px] bg-[#fff4e8] px-4 py-3">
                  <Points title="If asked, and take care" items={note.ifAsked} tone="#c2570c" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
