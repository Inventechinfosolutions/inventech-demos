import { motion } from "motion/react"
import {
  Blueprint,
  Buildings,
  Bulldozer,
  CalendarBlank,
  CheckSquare,
  ClipboardText,
  CraneTower,
  Factory,
  GearSix,
  HardHat,
  Info,
  Laptop,
  NotePencil,
  Package,
  Recycle,
  ShieldCheck,
  Stack,
  User,
  UsersThree,
  Wrench,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { IMPLEMENTATION } from "@/content/facts"
import { FlowArrow, ScreenShell, SkylineDecor } from "@/components/graphics"
import { cn } from "@/lib/utils"

const ACTIVITY_ICONS: CessIcon[] = [
  ClipboardText,
  NotePencil,
  Bulldozer,
  Blueprint,
  Buildings,
  GearSix,
  Factory,
  Recycle,
]

const ROLE_ICONS: CessIcon[] = [
  User,
  Wrench,
  HardHat,
  UsersThree,
  Package,
  CheckSquare,
  Laptop,
  ShieldCheck,
]

const ease = [0.22, 1, 0.36, 1] as const

/** Beats: 0 period → 1 activities → 2 workforce + note */
export function Implementation({ step }: { step: number }) {
  return (
    <ScreenShell className="h-full gap-3 px-5 pt-3.5 pb-3.5">
      <div className="flex shrink-0 items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-mint-soft to-[#cfeec0] text-leaf ring-1 ring-[#c6e3b4] shadow-sm">
          <CalendarBlank weight="bold" className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-[18px] font-bold tracking-tight text-ink">{IMPLEMENTATION.title}</h2>
          <p className="mt-0.5 max-w-4xl text-[12px] leading-5 text-muted">{IMPLEMENTATION.description}</p>
        </div>
      </div>

      <div
        className={cn(
          "grid min-h-0 flex-1 gap-3 overflow-hidden content-start",
          step === 0 && "grid-rows-[auto]",
          step === 1 && "grid-rows-[auto_auto]",
          step >= 2 && "grid-rows-[auto_auto_auto_auto]",
        )}
      >
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
          className={cn(
            "flex flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white px-4 py-3",
            step === 0 && "my-auto",
          )}
        >
          <div className="mb-2.5 flex items-center gap-2">
            <CraneTower weight="duotone" className="size-4 text-leaf" />
            <h3 className="text-[13px] font-bold text-forest">Implementation Period</h3>
          </div>
          <div className="flex items-center gap-4 rounded-xl border border-line bg-mint-soft/40 px-4 py-3">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-mint-soft text-leaf ring-1 ring-[#c6e3b4]">
              <CraneTower weight="bold" className="size-6" />
            </span>
            <p className="text-[13px] font-semibold text-ink">{IMPLEMENTATION.periodLabel}</p>
            <span className="ml-auto rounded-lg bg-forest px-5 py-2 text-[16px] font-bold text-mint shadow-sm">
              {IMPLEMENTATION.periodValue}
            </span>
          </div>
        </motion.section>

        {step >= 1 ? (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="flex flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white px-3.5 pt-3 pb-3"
          >
            <div className="mb-2.5 flex items-center gap-2">
              <Stack weight="bold" className="size-4 text-leaf" />
              <h3 className="text-[13px] font-bold text-forest">
                Implementation Plan – Key Activities (Sequential)
              </h3>
            </div>
            <div className="flex items-stretch gap-1">
              {IMPLEMENTATION.activities.map((item, index) => {
                const Icon = ACTIVITY_ICONS[index]
                return (
                  <div key={item.id} className="flex min-w-0 flex-1 items-center gap-1">
                    <motion.article
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03, duration: 0.25, ease }}
                      className="flex w-full flex-col items-center gap-2 rounded-xl border border-line bg-[#f7fcf8] px-1.5 py-3 text-center"
                    >
                      <span className="inline-flex size-6 items-center justify-center rounded-full bg-forest text-[11px] font-bold text-mint">
                        {index + 1}
                      </span>
                      <span className="inline-flex size-9 items-center justify-center rounded-lg bg-mint-soft text-leaf">
                        <Icon weight="duotone" className="size-5" />
                      </span>
                      <p className="text-[10px] leading-tight font-bold text-ink">{item.title}</p>
                    </motion.article>
                    {index < IMPLEMENTATION.activities.length - 1 ? (
                      <FlowArrow size="sm" delay={index * 0.1} />
                    ) : null}
                  </div>
                )
              })}
            </div>
          </motion.section>
        ) : null}

        {step >= 2 ? (
          <>
            <div className="grid shrink-0 grid-cols-[0.7fr_1.5fr] gap-3">
              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease }}
                className="relative flex flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white"
              >
                <div className="flex items-center gap-2 border-b border-[#c6e3b4] bg-mint-soft px-3.5 py-2.5">
                  <UsersThree weight="bold" className="size-4 text-leaf" />
                  <h3 className="text-[13px] font-bold text-forest">{IMPLEMENTATION.employmentLabel}</h3>
                </div>
                <div className="relative flex flex-1 items-center justify-center p-3 pb-10">
                  <div className="relative z-10 w-full rounded-xl bg-forest px-4 py-6 text-center shadow-sm">
                    <p className="text-[18px] leading-snug font-bold text-mint">
                      {IMPLEMENTATION.employmentValue}
                    </p>
                  </div>
                  <SkylineDecor className="h-[56px] opacity-80" />
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease }}
                className="flex flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white"
              >
                <div className="flex items-center gap-2 border-b border-[#c6e3b4] bg-mint-soft px-3.5 py-2.5">
                  <HardHat weight="bold" className="size-4 text-leaf" />
                  <h3 className="text-[13px] font-bold text-forest">Indicative Workforce Roles</h3>
                </div>
                <div className="grid flex-1 grid-cols-4 grid-rows-2 gap-2 p-3">
                  {IMPLEMENTATION.roles.map((item, index) => {
                    const Icon = ROLE_ICONS[index]
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.03, duration: 0.22, ease }}
                        className="flex items-center gap-2 rounded-lg border border-line bg-[#f7fcf8] px-2.5 py-2"
                      >
                        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-mint-soft text-leaf">
                          <Icon weight="duotone" className="size-4" />
                        </span>
                        <p className="text-[11px] leading-tight font-semibold text-ink">{item.title}</p>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.section>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease }}
              className="flex shrink-0 items-center gap-3 rounded-xl border border-[#c6e3b4] bg-linear-to-r from-[#e8f6df] to-[#f4fbf6] px-4 py-2.5"
            >
              <Info weight="bold" className="size-5 shrink-0 text-leaf" />
              <span className="h-5 w-px shrink-0 bg-[#c6e3b4]" />
              <p className="text-[12px] font-medium text-ink">{IMPLEMENTATION.note}</p>
            </motion.div>
          </>
        ) : null}
      </div>
    </ScreenShell>
  )
}
