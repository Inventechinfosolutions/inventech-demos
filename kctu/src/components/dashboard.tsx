/** Widgets for sample dashboards. Positions are in the `RefSlide` space. */
import type { ReactNode } from "react"
import { at } from "@/components/refSlide"
import { Rise } from "@/components/showcase"
import type { KctuIcon } from "@/lib/icons"

export function Widget({ x, y, w, h, show, delay, title, icon: Icon, tone, children }: { x: number; y: number; w: number; h: number; show: boolean; delay: number; title: string; icon: KctuIcon; tone: string; children: ReactNode }) {
  return (
    <Rise show={show} delay={delay} className="flex flex-col rounded-[22px] bg-white px-5 py-3 shadow-[0_10px_24px_rgba(11,31,85,0.12)]" style={at(x, y, w, h)}>
      <p className="m-0 flex items-center gap-3 text-[20px] font-extrabold text-[#0b1f55]">
        <span className="flex size-[38px] shrink-0 items-center justify-center rounded-xl text-white" style={{ background: tone }}>
          <Icon size={23} weight="fill" />
        </span>
        {title}
      </p>
      <div className="flex min-h-0 flex-1 flex-col justify-center">{children}</div>
    </Rise>
  )
}

export function Figures({ items }: { items: readonly (readonly [number, string, string])[] }) {
  return (
    <div className="flex justify-around">
      {items.map(([value, label, tone]) => (
        <div key={label} className="text-center">
          <p className="m-0 text-[54px] leading-[60px] font-extrabold" style={{ color: tone }}>{value}</p>
          <p className="m-0 text-[17px] font-bold text-[#4a5a78]">{label}</p>
        </div>
      ))}
    </div>
  )
}
