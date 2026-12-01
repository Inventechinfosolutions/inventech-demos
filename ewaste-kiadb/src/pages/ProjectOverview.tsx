import { motion } from "motion/react"
import {
  Buildings,
  CalendarBlank,
  Coins,
  Cube,
  Drop,
  GearSix,
  Laptop,
  Lightning,
  MapPin,
  MapTrifold,
  Recycle,
  Stack,
  Truck,
  UsersThree,
  Wrench,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { ACTIVITIES, PROJECT, STATS } from "@/content/facts"
import { FlowArrow, Floaty, PhotoFrame, PulseRing, ScreenShell } from "@/components/graphics"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

const STAT_STYLE: Record<string, { bg: string; icon: string; Icon: CessIcon }> = {
  green: { bg: "bg-stat-green", icon: "text-[#3d8f2f]", Icon: Coins },
  blue: { bg: "bg-stat-blue", icon: "text-[#2aa0b8]", Icon: MapTrifold },
  orange: { bg: "bg-stat-orange", icon: "text-[#d4872a]", Icon: UsersThree },
  purple: { bg: "bg-stat-purple", icon: "text-[#7a63c7]", Icon: CalendarBlank },
  teal: { bg: "bg-stat-teal", icon: "text-[#2f9e6b]", Icon: Lightning },
  sky: { bg: "bg-stat-sky", icon: "text-[#2f8fc4]", Icon: Drop },
}

const ACTIVITY_ICONS: CessIcon[] = [Truck, Cube, GearSix, Recycle, Laptop]
const ease = [0.22, 1, 0.36, 1] as const

const LOCATION_ROWS = [
  { Icon: MapPin, title: PROJECT.addressTitle, body: PROJECT.addressBody },
  { Icon: Buildings, title: PROJECT.landModeTitle, body: PROJECT.landModeBody },
  { Icon: Stack, title: PROJECT.permittedTitle, body: PROJECT.permittedBody },
] as const

function SectionHeader({
  title,
  Icon,
}: {
  title: string
  Icon: CessIcon
}) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 border-b border-[#d7ebcf] bg-mint-soft px-4 py-2.5">
      <span className="inline-flex size-7 items-center justify-center rounded-full bg-forest text-mint">
        <Icon weight="bold" className="size-4" />
      </span>
      <h3 className="text-[14px] font-bold text-forest">{title}</h3>
    </div>
  )
}

export function ProjectOverview({ step }: { step: number }) {
  const showBottom = step >= 2

  return (
    <ScreenShell className="gap-3 px-5 pt-4 pb-4">
      <section
        className={cn(
          "grid shrink-0 grid-cols-12 items-center gap-4",
          !showBottom && step >= 1 && "min-h-[240px]",
          step === 0 && "min-h-0 flex-1",
        )}
      >
        <div className="col-span-5 pr-2">
          <p className="text-[11px] font-bold tracking-[0.2em] text-leaf uppercase">{PROJECT.overviewLabel}</p>
          <h2
            className={cn(
              "mt-1.5 leading-[1.15] font-bold tracking-tight text-ink",
              showBottom ? "text-[clamp(1.35rem,1.9vw,1.7rem)]" : "text-[clamp(1.55rem,2.3vw,2rem)]",
            )}
          >
            {PROJECT.title}
          </h2>
          <p
            className={cn(
              "mt-3 text-muted",
              showBottom ? "line-clamp-3 text-[12px] leading-[1.45]" : "text-[13px] leading-[1.55]",
            )}
          >
            {PROJECT.description}
          </p>
        </div>
        <div className="col-span-7 h-full">
          <div
            className={cn(
              "relative h-full min-h-[180px] overflow-hidden rounded-r-2xl shadow-[0_14px_32px_rgba(10,61,46,0.16)] ring-1 ring-[#c6e3b4]/50",
              showBottom ? "max-h-[200px]" : "min-h-[220px]",
              step === 0 && "max-h-none min-h-[280px]",
            )}
            style={{ clipPath: "polygon(8% 0, 100% 0, 100% 100%, 0 100%)" }}
          >
            <motion.img
              src={asset("/ref/hero-facility.jpg", 2)}
              alt="E-waste recycling facility"
              className="h-full w-full object-cover object-[center_35%]"
              animate={{ scale: [1.02, 1.08, 1.02] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/10 via-transparent to-forest/15" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[14%] bg-linear-to-r from-canvas to-transparent" />
          </div>
        </div>
      </section>

      {step >= 1 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
          className={cn("grid grid-cols-6 gap-3", showBottom ? "shrink-0" : "min-h-[140px] flex-1 content-stretch")}
        >
          {STATS.map((stat, index) => {
            const style = STAT_STYLE[stat.tone]
            const Icon = style.Icon
            return (
              <motion.article
                key={stat.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.28, ease }}
                className={cn(
                  "flex h-full flex-col items-center justify-center rounded-2xl px-3 text-center shadow-[0_6px_16px_rgba(10,61,46,0.06)] ring-1 ring-white/70",
                  showBottom ? "py-3.5" : "py-5",
                  style.bg,
                )}
              >
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-white/55 shadow-sm">
                  <Icon weight="duotone" className={cn(showBottom ? "size-7" : "size-8", style.icon)} />
                </span>
                <p className={cn("mt-2 font-bold tracking-tight text-ink tabular-nums", showBottom ? "text-[15px]" : "text-[17px]")}>
                  {stat.value}
                </p>
                <p className={cn("mt-1 font-medium text-ink/70", showBottom ? "text-[11px]" : "text-[12px]")}>{stat.label}</p>
              </motion.article>
            )
          })}
        </motion.div>
      ) : null}

      {showBottom ? (
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_1.15fr] gap-3.5 overflow-hidden">
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-[0_6px_18px_rgba(10,61,46,0.06)]"
          >
            <SectionHeader title="Project Location" Icon={MapPin} />

            <div className="grid min-h-0 flex-1 grid-cols-[48%_1fr]">
              <div className="relative min-h-0 overflow-hidden border-r border-line p-3">
                <PhotoFrame
                  src={asset("/ref/location-map.jpg", 2)}
                  alt="Koorgally Industrial Area site"
                  className="h-full min-h-[160px] rounded-xl"
                  imgClassName="object-center"
                  overlay
                >
                  <div className="absolute top-[42%] left-[48%] -translate-x-1/2 -translate-y-1/2">
                    <PulseRing />
                  </div>
                </PhotoFrame>
              </div>

              <ul className="flex min-h-0 flex-col justify-center px-4 py-2">
                {LOCATION_ROWS.map(({ Icon, title, body }, index) => (
                  <motion.li
                    key={title}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + index * 0.06, duration: 0.28, ease }}
                    className={cn("flex gap-3 py-3", index < LOCATION_ROWS.length - 1 && "border-b border-line")}
                  >
                    <Icon weight="bold" className="mt-0.5 size-5 shrink-0 text-leaf" />
                    <div className="min-w-0">
                      <p className="text-[13px] leading-4 font-bold text-ink">{title}</p>
                      <p className="mt-1 text-[12px] leading-4 text-muted">{body}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.section>

          {step >= 3 ? (
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-[0_6px_18px_rgba(10,61,46,0.06)]"
            >
              <SectionHeader title="Key Activities" Icon={GearSix} />

              <div className="flex min-h-0 flex-1 items-stretch px-3 py-4">
                {ACTIVITIES.map((activity, index) => {
                  const Icon = ACTIVITY_ICONS[index]
                  return (
                    <div key={activity.id} className="flex min-w-0 flex-1 items-center">
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.28, ease }}
                        className="flex h-full min-w-0 flex-1 flex-col items-center justify-center px-1.5 text-center"
                      >
                        <Floaty amp={3} duration={3.2} delay={index * 0.25}>
                          <span className="relative inline-flex size-14 items-center justify-center rounded-full bg-linear-to-br from-mint-soft to-[#cfeec0] text-forest shadow-[0_6px_14px_rgba(47,122,69,0.16)] ring-1 ring-[#c6e3b4]">
                            <Icon weight="duotone" className="size-7" />
                            {activity.id === "refurbishment" ? (
                              <Wrench weight="bold" className="absolute right-1.5 bottom-1.5 size-3.5 text-leaf" />
                            ) : null}
                          </span>
                        </Floaty>
                        <p className="mt-3 text-[13px] leading-tight font-bold text-forest">{activity.title}</p>
                        <p className="mt-1.5 max-w-[8.5rem] text-[10px] leading-[1.35] text-muted">{activity.body}</p>
                      </motion.div>
                      {index < ACTIVITIES.length - 1 ? (
                        <FlowArrow size="lg" delay={index * 0.18} className="text-forest" />
                      ) : null}
                    </div>
                  )
                })}
              </div>
            </motion.section>
          ) : (
            <div className="rounded-2xl border border-dashed border-line/70 bg-white/50" aria-hidden />
          )}
        </div>
      ) : null}
    </ScreenShell>
  )
}
