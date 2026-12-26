import { useCallback, useRef, useState, type ReactNode } from "react"
import { districts, mapBox, type District } from "../content/districts"
import { useLanding } from "../engine/context"
import { Icon } from "../ui"
import { DistrictMap } from "./DistrictMap"

const zooms = [1, 1.5, 2, 2.5]

type Props = {
  value: string
  onSelect: (district: string) => void
  marks: Record<string, number>
  label: string
  /** Lines to show when the mouse is over a district. Also turns on the entrance, marker rings and zoom to the chosen district. */
  about?: (district: string) => string[]
  children?: ReactNode
}

/** The district map on its pale panel, with zoom buttons and a name tag. Pair it with a district select. */
export function MapPanel({ value, onSelect, marks, label, about, children }: Props) {
  const { t } = useLanding()
  const lively = Boolean(about)
  const panel = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(0)
  const [before, setBefore] = useState(value)
  const [tip, setTip] = useState<{ name: string; x: number; y: number; below: boolean } | null>(null)
  if (value !== before) {
    setBefore(value)
    if (lively) setZoom(value ? Math.max(1, zoom) : 0)
  }
  const chosen = districts.find((d) => d.name === value)
  // The map zooms towards the chosen district, so choosing a neighbour also moves the view.
  const [x, y] = chosen ? [(chosen.at[0] / mapBox[2]) * 100, ((chosen.at[1] + 26) / mapBox[3]) * 100] : [50, 50]
  const scale = zooms[zoom]
  const pan = lively && zoom ? 0.7 : 0

  const hover = useCallback((d: District | null, shape?: Element) => {
    if (!d || !shape || !panel.current) return setTip(null)
    const box = panel.current.getBoundingClientRect()
    const s = shape.getBoundingClientRect()
    const below = s.top - box.top < 96
    // Keep the whole tooltip, about 220 by 90 pixels, inside the panel.
    setTip({ name: d.name, x: Math.min(Math.max(s.left + s.width / 2 - box.left, 118), box.width - 118), y: Math.min(Math.max((below ? s.bottom : s.top) - box.top, 0), box.height - (below ? 96 : 0)), below })
  }, [])

  return (
    <div className="net-map" ref={panel}>
      <svg className="net-lines" viewBox="0 0 600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${440 + i * 34} 0c10 60 60 50 80 100s40 60 100 ${70 - i * 12}M0 ${640 + i * 44}c50 20 60 70 100 90s40 80 90 100 40 50 60 90`} />
        ))}
      </svg>
      <div className="net-zoom" role="group" aria-label={t("Map size|ನಕ್ಷೆಯ ಗಾತ್ರ")}>
        <button type="button" disabled={zoom === zooms.length - 1} onClick={() => setZoom(zoom + 1)} aria-label={t("Zoom in|ದೊಡ್ಡದಾಗಿಸಿ")}><Icon name="plus" /></button>
        <button type="button" disabled={!zoom} onClick={() => setZoom(zoom - 1)} aria-label={t("Zoom out|ಚಿಕ್ಕದಾಗಿಸಿ")}><Icon name="minus" /></button>
        {lively && <button type="button" disabled={!zoom} onClick={() => setZoom(0)} aria-label={t("Reset map|ನಕ್ಷೆ ಮೊದಲಿನಂತೆ")}><Icon name="locate" /></button>}
      </div>
      <div className="net-land" style={{ aspectRatio: `${mapBox[2]} / ${mapBox[3]}`, transform: `translate(${(50 - x) * pan}%, ${(50 - y) * pan}%) scale(${scale})`, transformOrigin: `${x}% ${y}%` }}>
        <DistrictMap value={value} onSelect={onSelect} marks={marks} label={label} lively={lively} onHover={lively ? hover : undefined} />
        {chosen && !tip && (
          <span className="net-tip" key={value} style={{ left: `${x}%`, top: `${y}%`, scale: String(1 / scale) }} aria-hidden="true">
            <b><Icon name="map-pin" />{t(value)}</b>
          </span>
        )}
      </div>
      {tip && about && (
        <div className={`map-tip ${tip.below ? "below" : ""}`} key={tip.name} style={{ left: tip.x, top: tip.y }} aria-hidden="true">
          <b>{t(tip.name)}</b>
          {about(tip.name).map((line) => <span key={line}>{t(line)}</span>)}
        </div>
      )}
      {children}
    </div>
  )
}
