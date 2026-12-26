import { memo, type CSSProperties } from "react"
import { districts, mapBox, type District } from "../content/districts"
import { outline } from "../content/outline"
import { useLanding } from "../engine/context"

type Props = {
  value: string
  onSelect: (district: string) => void
  /** Number of items per district, shown as a dot sized by count. */
  marks?: Record<string, number>
  label: string
  /** Adds the state border and the soft rings that the entrance and marker animations use. */
  lively?: boolean
  /** The district under the mouse, with its shape. */
  onHover?: (district: District | null, shape?: Element) => void
}

/** North to south, the order in which the districts appear. */
const order = new Map([...districts].sort((a, b) => a.at[1] - b.at[1]).map((d, i) => [d.name, i]))
const nth = (n: number) => ({ "--n": n }) as CSSProperties

/** Clickable Karnataka map. Always pair it with a district select, which is the keyboard route. */
export const DistrictMap = memo(function DistrictMap({ value, onSelect, marks = {}, label, lively, onHover }: Props) {
  const { t } = useLanding()
  const active = districts.find((d) => d.name === value)
  const marked = districts.filter((d) => marks[d.name])
  return (
    <svg className={`district-map ${lively ? "lively" : ""} ${active ? "picked" : ""}`} viewBox={mapBox.join(" ")} role="img" aria-label={t(label)}>
      {districts.map((d) => (
        <path
          key={d.name}
          d={d.d}
          className={d === active ? "on" : marks[d.name] ? "has" : ""}
          style={lively ? nth(order.get(d.name)!) : undefined}
          onClick={() => onSelect(d.name === value ? "" : d.name)}
          onPointerEnter={onHover && ((e) => e.pointerType === "mouse" && onHover(d, e.currentTarget))}
          onPointerLeave={onHover && (() => onHover(null))}
        >
          {!onHover && <title>{t(d.name)}</title>}
        </path>
      ))}
      {lively && <path className="map-edge" d={outline} pathLength={1} />}
      {active && <path d={active.d} className="chosen-edge" />}
      {marked.map((d, i) => {
        const [cx, cy] = [d.at[0], d.at[1] + (d === active ? 26 : 0)]
        return (
          <g key={d.name} className={d === active ? "dot on" : "dot"} style={lively ? nth(i) : undefined}>
            {lively && <circle className="ring" cx={cx} cy={cy} r={16} />}
            {lively && <circle className="halo" cx={cx} cy={cy} r={26} />}
            <circle cx={cx} cy={cy} r={6 + marks[d.name] * 2.5} />
          </g>
        )
      })}
      {active && (
        <text x={Math.min(Math.max(active.at[0], 100), mapBox[2] - 100)} y={active.at[1] - 4}>
          {t(active.name)}
        </text>
      )}
    </svg>
  )
})
