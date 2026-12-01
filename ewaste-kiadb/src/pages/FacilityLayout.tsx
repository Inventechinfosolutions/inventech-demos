import { motion } from "motion/react"
import {
  BatteryCharging,
  Cube,
  GearSix,
  Lightning,
  MapTrifold,
  Scales,
  Stack,
  Truck,
  UsersThree,
  Warning,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { LAYOUT } from "@/content/facts"
import { PhotoFrame, ScreenShell } from "@/components/graphics"
import { cn } from "@/lib/utils"

const ZONE_ICONS: CessIcon[] = [Scales, Cube, GearSix, Stack, Warning, BatteryCharging, Truck, UsersThree]
const ease = [0.22, 1, 0.36, 1] as const
const asset = (path: string) => `${path}?v=1`

/** Beats: 0 map → 1 area legend → 2 facility zones */
export function FacilityLayout({ step }: { step: number }) {
  return (
    <ScreenShell className="gap-3 px-5 pt-4 pb-4">
      <div className="flex shrink-0 items-center gap-2.5">
        <span className="inline-flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-mint-soft to-[#cfeec0] text-leaf shadow-sm ring-1 ring-[#c6e3b4]">
          <MapTrifold weight="bold" className="size-5" />
        </span>
        <div>
          <h2 className="text-[18px] font-bold tracking-tight text-ink">{LAYOUT.title}</h2>
          <p className="mt-0.5 max-w-3xl text-[12px] leading-5 text-muted">{LAYOUT.description}</p>
        </div>
      </div>

      <div className={cn("grid min-h-0 flex-1 gap-3 overflow-hidden", step >= 1 ? "grid-cols-[1.45fr_0.9fr]" : "grid-cols-1")}>
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
          className="relative min-h-0 overflow-hidden rounded-2xl border border-[#c6e3b4] bg-card p-2.5 shadow-[0_10px_26px_rgba(10,61,46,0.1)]"
        >
          <PhotoFrame
            src={asset(LAYOUT.mapImage)}
            alt="Proposed facility site layout"
            className="h-full min-h-[280px] rounded-xl"
            imgClassName="object-center"
            overlay
          >
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-bold tracking-wide text-forest shadow">
              <Lightning weight="bold" className="size-3 text-leaf" />
              Site Plan · Koorgally
            </div>
          </PhotoFrame>
        </motion.section>

        {step >= 1 ? (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-[0_8px_22px_rgba(10,61,46,0.07)]"
          >
            <div className="flex shrink-0 items-center gap-2 border-b border-line bg-mint-soft px-3.5 py-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-lg bg-forest text-mint">
                <Stack weight="bold" className="size-4" />
              </span>
              <h3 className="text-[13px] font-bold text-forest">Area-wise Components</h3>
            </div>
            <ul className="min-h-0 flex-1 space-y-0 overflow-auto px-3.5 py-2">
              {LAYOUT.areas.map((area, index) => (
                <motion.li
                  key={area.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.25, ease }}
                  className="flex items-center justify-between gap-3 border-b border-line/80 py-2.5 last:border-0"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="size-3.5 shrink-0 rounded-sm shadow-sm ring-1 ring-black/5" style={{ backgroundColor: area.color }} />
                    <p className="truncate text-[12px] font-semibold text-ink">{area.label}</p>
                  </div>
                  <p className="shrink-0 text-[12px] font-bold text-forest tabular-nums">{area.area}</p>
                </motion.li>
              ))}
            </ul>
            <div className="shrink-0 border-t border-line bg-canvas/70 px-3.5 py-2.5">
              <p className="text-[10px] font-bold tracking-wide text-muted uppercase">Total plotted area</p>
              <p className="mt-0.5 text-[15px] font-bold text-ink tabular-nums">7,400 sq. m</p>
            </div>
          </motion.section>
        ) : null}
      </div>

      {step >= 2 ? (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
          className="shrink-0 overflow-hidden rounded-2xl border border-line bg-card shadow-[0_8px_22px_rgba(10,61,46,0.07)]"
        >
          <div className="flex items-center gap-2 bg-mint-soft px-3.5 py-2">
            <span className="inline-flex size-7 items-center justify-center rounded-lg bg-forest text-mint">
              <GearSix weight="bold" className="size-4" />
            </span>
            <h3 className="text-[13px] font-bold text-forest">Facility Zones</h3>
          </div>
          <div className="grid grid-cols-8 gap-2 px-3 py-3">
            {LAYOUT.zones.map((zone, index) => {
              const Icon = ZONE_ICONS[index]
              return (
                <motion.article
                  key={zone.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03, duration: 0.25, ease }}
                  className="flex flex-col items-center rounded-xl border border-line bg-canvas/60 px-1.5 py-2.5 text-center"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-mint-soft text-forest ring-1 ring-[#c6e3b4]">
                    <Icon weight="duotone" className="size-5" />
                  </span>
                  <p className="mt-2 text-[9px] leading-[1.25] font-bold text-ink">{zone.title}</p>
                </motion.article>
              )
            })}
          </div>
        </motion.section>
      ) : step >= 1 ? (
        <div className="h-[108px] shrink-0 rounded-2xl border border-dashed border-line/70 bg-white/40" aria-hidden />
      ) : null}
    </ScreenShell>
  )
}
