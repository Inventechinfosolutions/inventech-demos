import { useCallback, useRef, useState, type ReactNode } from "react"
import { Btn } from "../ui"
import { CinematicScene } from "./CinematicScene"
import { useLanding } from "./context"
import { ease, seek, span, useRoomy } from "./progress"
import type { SceneConfig } from "./scenes"

const FILM_END = 0.3
const CARD_UP = 0.52

/**
 * A short film with a card that slides over it, inside one pinned scene. `long` plays that version.
 * On small screens, or with reduced motion, `short` plays and the card follows as its own section.
 * The heading comes from the first note of `short`. `card` gets the scroll progress, or 1 when unpinned, and whether scrolling plays it.
 */
export function CardScene({ id, long, short, card }: { id: string; long: SceneConfig; short: SceneConfig; card: (p: number, pinned: boolean) => ReactNode }) {
  const { t, motionOn } = useLanding()
  const roomy = useRoomy()
  const layer = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)
  const onProgress = useCallback((x: number) => setP(Math.round(x * 200) / 200), [])
  const note = short.notes[0]

  if (!motionOn || !roomy)
    return (
      <>
        <CinematicScene key="short" id={id} config={short} />
        <section className="card-below">
          <div className="wrap">{card(1, false)}</div>
        </section>
      </>
    )

  const intro = 1 - ease(span(p, FILM_END - 0.08, FILM_END))
  const rise = ease(span(p, FILM_END - 0.04, CARD_UP))
  return (
    <CinematicScene key="long" id={id} config={long} onProgress={onProgress}>
      <i className="card-shade" style={{ opacity: rise }} />
      <div className={`card-intro ${long.shots[0].side}`} style={{ opacity: intro, transform: `translateY(${(1 - intro) * -40}px)` }}>
        <span className="tag">{t(note.tag!)}</span>
        <h2>{t(note.title)}</h2>
        <p>{t(note.text)}</p>
        <span style={{ visibility: intro > 0.4 ? "visible" : "hidden" }}>
          <Btn a={note.action!} className="textlink">{t(note.label!)}</Btn>
        </span>
      </div>
      <div
        ref={layer}
        className={`card-layer ${rise > 0 ? "up" : ""}`}
        // Keyboard focus can reach the card before it has risen, so scroll to where it is in view.
        onFocus={(e) => {
          const section = layer.current?.closest("section")
          if (rise < 1 && section && e.target.matches(":focus-visible")) seek(section, 1)
        }}
      >
        <p className="card-title" aria-hidden="true" style={{ opacity: rise }}>{t(note.title)}</p>
        <div style={{ transform: `translateY(${(1 - rise) * 100}vh)` }}>{card(p, true)}</div>
      </div>
    </CinematicScene>
  )
}
