import { motion } from "motion/react"
import {
  CheckCircle,
  GearSix,
  Recycle,
  Scales,
  Stack,
  Truck,
  Wrench,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { PROCESS } from "@/content/facts"
import { FlowArrow, ScreenShell } from "@/components/graphics"
import { cn } from "@/lib/utils"

const FLOW_ICONS: CessIcon[] = [Truck, Scales, Stack, Wrench, GearSix, Recycle, Truck]
const ease = [0.22, 1, 0.36, 1] as const
const asset = (path: string) => `${path}?v=3`

/** Beats: 0 stages → 1 flow → 2 outcomes */
export function RecyclingProcess({ step }: { step: number }) {
  return (
    <ScreenShell className="h-full gap-3 px-5 pt-3.5 pb-3.5">
      <div className="flex shrink-0 items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-mint-soft to-[#cfeec0] text-leaf ring-1 ring-[#c6e3b4] shadow-sm">
          <Recycle weight="bold" className="size-5" />
        </span>
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="text-[18px] font-bold tracking-tight text-ink">{PROCESS.title}</h2>
          <span className="hidden h-7 w-px shrink-0 bg-[#c6e3b4] sm:block" />
          <p className="min-w-0 text-[12px] leading-5 text-muted">{PROCESS.description}</p>
        </div>
      </div>

      <div
        className={cn(
          "grid min-h-0 flex-1 gap-4 overflow-hidden",
          step === 0 && "grid-rows-1",
          step >= 1 && "grid-rows-[auto_148px] content-start",
        )}
      >
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
          className={cn(
            "flex min-h-0 flex-col overflow-hidden",
            step === 0 && "h-full justify-center py-4",
          )}
        >
          <div className="mb-3 flex shrink-0 items-center gap-2 px-0.5">
            <span className="h-4 w-1 rounded-full bg-leaf" />
            <h3 className="text-[13px] font-bold text-forest">Our 7-Stage Recycling Process</h3>
          </div>

          <div className="flex shrink-0 items-stretch gap-1.5">
            {PROCESS.stages.map((stage, index) => (
              <div key={stage.id} className="flex min-w-0 flex-1 items-stretch gap-1.5">
                <motion.article
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.28, ease }}
                  className="flex w-full flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white shadow-[0_4px_14px_rgba(10,61,46,0.05)]"
                >
                  <div className="relative h-[148px] shrink-0 overflow-hidden bg-[#e8f4ea]">
                    <img
                      src={asset(stage.image)}
                      alt=""
                      className="h-full w-full scale-[1.03] object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest/22 via-transparent to-white/8" />
                    <span className="absolute top-2 left-2 inline-flex size-7 items-center justify-center rounded-full bg-forest text-[12px] font-bold text-mint shadow-md ring-2 ring-white/90">
                      {index + 1}
                    </span>
                  </div>
                  <div className="flex shrink-0 flex-col gap-1.5 px-3 pt-3 pb-3.5">
                    <p className="text-[13px] leading-snug font-bold text-ink">{stage.title}</p>
                    <p className="text-[11px] leading-[15px] text-muted">{stage.body}</p>
                  </div>
                </motion.article>

                {index < PROCESS.stages.length - 1 ? (
                  <div className="flex w-4 shrink-0 items-center justify-center">
                    <FlowArrow size="sm" delay={index * 0.14} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </motion.section>

        {step >= 1 ? (
          <div
            className={cn(
              "grid min-h-0 gap-3 overflow-hidden",
              step >= 2 ? "grid-cols-[1.35fr_0.9fr]" : "grid-cols-1",
            )}
          >
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white px-4 py-3"
            >
              <div className="mb-2.5 flex shrink-0 items-center gap-2">
                <span className="h-3.5 w-1 rounded-full bg-leaf" />
                <h3 className="text-[12px] font-bold text-forest">End-to-End Process Flow</h3>
              </div>
              <div className="flex min-h-0 flex-1 items-center justify-between">
                {PROCESS.flow.map((item, index) => {
                  const Icon = FLOW_ICONS[index]
                  return (
                    <div key={item.id} className="flex min-w-0 flex-1 items-center">
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.04, duration: 0.25, ease }}
                        className="flex min-w-0 flex-1 flex-col items-center gap-1.5"
                      >
                        <span className="inline-flex size-11 items-center justify-center rounded-full border border-[#c6e3b4] bg-mint-soft text-leaf">
                          <Icon weight="duotone" className="size-5" />
                        </span>
                        <p className="text-center text-[10px] leading-tight font-semibold text-ink">
                          {item.label}
                        </p>
                      </motion.div>
                      {index < PROCESS.flow.length - 1 ? (
                        <FlowArrow size="sm" delay={index * 0.12} className="mx-0.5" />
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
                className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white"
              >
                <div className="flex shrink-0 items-center gap-2 border-b border-[#c6e3b4] bg-mint-soft px-3.5 py-2">
                  <CheckCircle weight="fill" className="size-4 text-leaf" />
                  <h3 className="text-[12px] font-bold text-forest">Key Outcomes</h3>
                </div>
                <ul className="flex min-h-0 flex-1 flex-col justify-evenly px-3.5 py-2">
                  {PROCESS.outcomes.map((item, index) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03, duration: 0.22, ease }}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle weight="fill" className="size-3.5 shrink-0 text-leaf" />
                      <p className="text-[11px] leading-tight font-medium text-ink">{item}</p>
                    </motion.li>
                  ))}
                </ul>
              </motion.section>
            ) : null}
          </div>
        ) : null}
      </div>
    </ScreenShell>
  )
}
