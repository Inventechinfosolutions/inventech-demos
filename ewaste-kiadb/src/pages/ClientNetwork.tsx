import { motion } from "motion/react"
import {
  Briefcase,
  Buildings,
  CheckCircle,
  Desktop,
  Factory,
  GearSix,
  GraduationCap,
  HandHeart,
  Leaf,
  Monitor,
  Recycle,
  Scales,
  ShieldCheck,
  Storefront,
  Truck,
  UsersThree,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { CLIENTS } from "@/content/facts"
import { FlowArrow, ScreenShell } from "@/components/graphics"
import { cn } from "@/lib/utils"

const CATEGORY_ICONS: CessIcon[] = [Monitor, Factory, Buildings, Briefcase, GraduationCap, Storefront]
const FLOW_ICONS: CessIcon[] = [Desktop, Truck, Scales, Factory]
const VALUE_ICONS: CessIcon[] = [Leaf, Recycle, ShieldCheck, HandHeart]
const ease = [0.22, 1, 0.36, 1] as const
const ASSET = (path: string) => `${path}?v=2`

/** Beats: 0 categories → 1 supply flow → 2 engagement → 3 value */
export function ClientNetwork({ step }: { step: number }) {
  return (
    <ScreenShell className="gap-3 px-5 pt-4 pb-4">
      <div className="shrink-0">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-mint-soft to-[#cfeec0] text-leaf shadow-sm ring-1 ring-[#c6e3b4]">
            <UsersThree weight="bold" className="size-5" />
          </span>
          <div>
            <h2 className="text-[18px] font-bold tracking-tight text-ink">{CLIENTS.title}</h2>
            <p className="mt-0.5 max-w-3xl text-[12px] leading-5 text-muted">{CLIENTS.description}</p>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease }}
        className={cn("grid shrink-0 grid-cols-6 gap-3", step === 0 && "min-h-0 flex-1")}
      >
        {CLIENTS.categories.map((cat, index) => {
          const Icon = CATEGORY_ICONS[index]
          return (
            <motion.article
              key={cat.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04, duration: 0.28, ease }}
              className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[#c6e3b4]/80 bg-card shadow-[0_8px_20px_rgba(10,61,46,0.08)]"
            >
              <div className={cn("relative overflow-hidden bg-canvas", step === 0 ? "min-h-0 flex-[1.35]" : "h-[110px] shrink-0")}>
                <img src={ASSET(cat.image)} alt="" className="h-full w-full scale-[1.03] object-cover" />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest/35 via-transparent to-white/5" />
                <span className="absolute bottom-2.5 left-1/2 inline-flex size-9 -translate-x-1/2 items-center justify-center rounded-full bg-forest text-mint shadow-lg ring-2 ring-white/80">
                  <Icon weight="bold" className="size-4" />
                </span>
              </div>
              <div className="shrink-0 px-2.5 pt-3.5 pb-3 text-center">
                <p className="text-[12px] leading-tight font-bold text-ink">{cat.title}</p>
                <p className="mt-1 text-[9px] leading-3 text-muted">{cat.body}</p>
              </div>
            </motion.article>
          )
        })}
      </motion.div>

      {step >= 1 ? (
        <div className="grid min-h-0 flex-1 grid-cols-[1.35fr_1fr] gap-3 overflow-hidden">
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-card p-3.5 shadow-[0_8px_20px_rgba(10,61,46,0.06)]"
          >
            <div className="mb-2.5 flex items-center gap-2">
              <span className="inline-flex size-7 items-center justify-center rounded-lg bg-mint-soft text-leaf">
                <Truck weight="bold" className="size-4" />
              </span>
              <h3 className="text-[13px] font-bold text-forest">E-Waste Supply Flow</h3>
            </div>
            <div className="flex min-h-0 flex-1 items-center rounded-xl bg-canvas/80 px-2 py-3">
              {CLIENTS.supplyFlow.map((item, index) => {
                const Icon = FLOW_ICONS[index]
                return (
                  <div key={item.id} className="flex min-w-0 flex-1 items-center">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.25, ease }}
                      className="flex min-w-0 flex-1 flex-col items-center px-1 text-center"
                    >
                      <span className="inline-flex size-14 items-center justify-center overflow-hidden rounded-full bg-white text-forest shadow-sm ring-1 ring-[#c6e3b4]">
                        {item.id === "facility" ? (
                          <img src={ASSET("/ref/client-facility.jpg")} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <Icon weight="duotone" className="size-7" />
                        )}
                      </span>
                      <p className="mt-2.5 text-[11px] leading-tight font-bold text-forest">{item.title}</p>
                      <p className="mt-1 text-[9px] leading-3 text-muted">{item.body}</p>
                    </motion.div>
                    {index < CLIENTS.supplyFlow.length - 1 ? (
                      <FlowArrow size="lg" delay={index * 0.2} className="mb-6" />
                    ) : null}
                  </div>
                )
              })}
            </div>
          </motion.section>

          {step >= 2 ? (
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-card p-3.5 shadow-[0_8px_20px_rgba(10,61,46,0.06)]"
            >
              <div className="mb-2.5 flex items-center gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-lg bg-mint-soft text-leaf">
                  <GearSix weight="bold" className="size-4" />
                </span>
                <h3 className="text-[13px] font-bold text-forest">Engagement & Services</h3>
              </div>
              <ul className="flex min-h-0 flex-1 flex-col justify-center gap-2.5">
                {CLIENTS.engagement.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.25, ease }}
                    className="flex gap-2.5 rounded-lg bg-canvas/70 px-2.5 py-2"
                  >
                    <CheckCircle weight="fill" className="mt-0.5 size-4 shrink-0 text-leaf" />
                    <p className="text-[12px] leading-[1.4] text-ink">{item}</p>
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          ) : (
            <div className="rounded-2xl border border-dashed border-line/70 bg-white/40" aria-hidden />
          )}
        </div>
      ) : null}

      {step >= 3 ? (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
          className="grid shrink-0 grid-cols-[11rem_1fr] overflow-hidden rounded-2xl border border-line shadow-[0_8px_20px_rgba(10,61,46,0.08)]"
        >
          <div className="relative min-h-[108px] overflow-hidden bg-forest">
            <img src={ASSET("/ref/client-recycle-key.jpg")} alt="" className="h-full w-full object-cover" />
            <p className="absolute top-2.5 left-2.5 rounded-md bg-forest/85 px-2 py-1 text-[10px] font-bold tracking-wide text-mint uppercase">
              Value to Clients
            </p>
          </div>
          <div className="grid grid-cols-4 gap-3 bg-forest px-4 py-3.5 text-white">
            {CLIENTS.value.map((item, index) => {
              const Icon = VALUE_ICONS[index]
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05, duration: 0.25 }}
                  className="flex items-center gap-2.5"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-mint/20 text-mint ring-1 ring-mint/30">
                    <Icon weight="bold" className="size-4" />
                  </span>
                  <p className="text-[11px] leading-tight font-semibold">{item.title}</p>
                </motion.div>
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
