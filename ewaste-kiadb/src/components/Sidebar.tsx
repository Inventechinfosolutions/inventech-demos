import {
  Buildings,
  CalendarBlank,
  ChartPieSlice,
  Coins,
  Factory,
  Handshake,
  MapTrifold,
  Recycle,
  Stack,
  Truck,
  UsersThree,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { BRAND, NAV, type NavId } from "@/content/facts"
import { Floaty } from "@/components/graphics"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

const ICONS: Record<NavId, CessIcon> = {
  overview: Factory,
  company: Buildings,
  clients: UsersThree,
  transactions: ChartPieSlice,
  layout: MapTrifold,
  collection: Truck,
  process: Recycle,
  recovery: Stack,
  financials: Coins,
  implementation: CalendarBlank,
  thanks: Handshake,
}

export function Sidebar({
  active,
  onSelect,
}: {
  active: NavId
  onSelect: (id: NavId) => void
}) {
  return (
    <aside className="relative flex h-full w-[220px] shrink-0 flex-col overflow-hidden bg-linear-to-b from-forest-mid via-forest to-forest-deep text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(380px_240px_at_20%_0%,rgba(210,249,186,0.16),transparent_55%)]" />

      <div className="relative flex flex-col gap-1 px-3.5 pt-4 pb-3">
        <img
          src={asset("/ref/inventech-logo-light.png", 5)}
          alt={`${BRAND.name} logo`}
          className="h-9 w-auto max-w-full object-contain object-left drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
        />
        <p className="text-[9px] leading-tight text-white/65">{BRAND.legal}</p>
      </div>

      <nav className="relative flex-1 space-y-0.5 overflow-y-auto px-2.5 pb-2">
        {NAV.map((item) => {
          const Icon = ICONS[item.id]
          const on = item.id === active
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={cn(
                "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12px] font-medium transition",
                on ? "bg-mint text-forest shadow-[0_6px_14px_rgba(0,0,0,0.18)]" : "text-white/85 hover:bg-white/8 hover:text-white",
              )}
            >
              <Icon weight="bold" className={cn("size-3.5 shrink-0", on ? "text-leaf" : "text-mint/90")} />
              <span className="truncate">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="relative mt-auto px-3 pt-1 pb-3.5">
        <div className="flex flex-col items-center gap-1">
          <Floaty amp={4} duration={4.5}>
            <img
              src={asset("/ref/earth-logo.png")}
              alt=""
              className="h-[84px] w-auto object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)]"
            />
          </Floaty>
          <p className="text-center text-[11px] leading-tight font-semibold text-white/90 italic">
            E-Waste to
            <br />
            Resources
          </p>
        </div>
      </div>
    </aside>
  )
}
