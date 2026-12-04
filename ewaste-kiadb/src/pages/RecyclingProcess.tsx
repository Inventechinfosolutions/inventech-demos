import { motion } from "motion/react"
import {
  ArrowRight,
  CheckCircle,
  Cpu,
  Cube,
  GearSix,
  Recycle,
  Stack,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { PROCESS } from "@/content/facts"
import { ScreenShell } from "@/components/graphics"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

const OUTCOME_ICONS: CessIcon[] = [Stack, Cube, Cpu, Recycle]
const ease = [0.22, 1, 0.36, 1] as const
const ROW_SIZE = 4
const ROWS = [
  PROCESS.stages.slice(0, ROW_SIZE),
  PROCESS.stages.slice(ROW_SIZE),
] as const

/** Beats: 0 stages → 1 outcomes highlight */
export function RecyclingProcess({ step }: { step: number }) {
  return (
    <ScreenShell className="h-full gap-2.5 px-4 pt-3 pb-3">
      <div className="flex shrink-0 items-stretch overflow-hidden rounded-xl shadow-[0_8px_20px_rgba(10,61,46,0.18)]">
        <div className="flex min-w-0 flex-1 items-center gap-3 bg-forest px-4 py-2.5">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-mint/15 text-mint ring-1 ring-mint/30">
            <GearSix weight="bold" className="size-4.5" />
          </span>
          <h2 className="text-[16px] font-bold tracking-tight text-white">{PROCESS.title}</h2>
        </div>
        <div className="flex max-w-[42%] items-center bg-mint-soft px-4 py-2.5">
          <p className="text-[12px] font-semibold text-forest">{PROCESS.description}</p>
        </div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease }}
        className="relative flex min-h-0 flex-1 flex-col gap-3 overflow-hidden"
      >
        {ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="relative z-10 flex min-h-0 flex-1 items-stretch">
            {/* Thick continuous rail behind this row */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 right-3 left-3 z-0 h-3 -translate-y-1/2 rounded-full bg-linear-to-r from-leaf/25 via-leaf to-leaf/25 shadow-[0_0_0_4px_rgba(207,238,192,0.55)]"
            />

            {row.map((stage, colIndex) => {
              const index = rowIndex * ROW_SIZE + colIndex
              const isLastInRow = colIndex === row.length - 1
              const isLastOverall = index === PROCESS.stages.length - 1
              return (
                <div key={stage.id} className="relative z-10 flex min-w-0 flex-1 items-stretch">
                  <motion.article
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.28, ease }}
                    className="flex w-full min-w-0 flex-col overflow-hidden rounded-xl border-2 border-[#c6e3b4] bg-white shadow-[0_6px_16px_rgba(10,61,46,0.08)]"
                  >
                    <div className="flex shrink-0 items-center gap-2 bg-forest px-3 py-2">
                      <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-mint text-[12px] font-bold text-forest">
                        {index + 1}
                      </span>
                      <p className="min-w-0 text-[13px] leading-tight font-bold text-white">
                        {stage.title}
                      </p>
                    </div>

                    <div className="relative mx-3 mt-2 h-[52px] shrink-0 overflow-hidden rounded-md bg-[#e8f4ea] ring-1 ring-[#d7ebcf]">
                      <img
                        src={asset(stage.image, 2)}
                        alt=""
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <ul className="flex min-h-0 flex-1 flex-col justify-center gap-1.5 px-3 py-2.5">
                      {stage.points.map((point) => (
                        <li key={point} className="flex gap-2">
                          <CheckCircle weight="fill" className="mt-0.5 size-3.5 shrink-0 text-leaf" />
                          <p className="text-[12.5px] leading-[1.35] font-medium text-ink">{point}</p>
                        </li>
                      ))}
                    </ul>
                  </motion.article>

                  {!isLastInRow ? (
                    <div className="relative z-20 flex w-10 shrink-0 items-center justify-center self-center">
                      <motion.span
                        aria-hidden
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-leaf text-white shadow-[0_4px_14px_rgba(47,122,69,0.4)] ring-[3px] ring-white"
                        animate={{ x: [0, 5, 0], scale: [1, 1.08, 1] }}
                        transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut", delay: index * 0.1 }}
                      >
                        <ArrowRight weight="bold" className="size-5" />
                      </motion.span>
                    </div>
                  ) : !isLastOverall ? (
                    <div className="relative z-20 flex w-10 shrink-0 items-center justify-center self-center">
                      <motion.span
                        aria-hidden
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-leaf text-white shadow-[0_4px_14px_rgba(47,122,69,0.4)] ring-[3px] ring-white"
                        animate={{ y: [0, 4, 0], scale: [1, 1.08, 1] }}
                        transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <svg viewBox="0 0 20 20" className="size-5" fill="none" aria-hidden>
                          <path
                            d="M10 3v11M5.5 10.5 10 15l4.5-4.5"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </motion.span>
                    </div>
                  ) : (
                    <div className="relative z-20 flex w-10 shrink-0 items-center justify-center self-center">
                      <motion.span
                        aria-hidden
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest text-mint shadow-[0_4px_14px_rgba(10,61,46,0.35)] ring-[3px] ring-white"
                        animate={{ scale: [1, 1.06, 1] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Recycle weight="bold" className="size-4.5" />
                      </motion.span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        ))}

        {/* Vertical wrap segment joining row 1 → row 2 as one continued flow */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[42%] right-1 z-0 flex h-[16%] w-10 flex-col items-center justify-center"
        >
          <div className="h-full w-3 rounded-full bg-leaf shadow-[0_0_0_4px_rgba(207,238,192,0.55)]" />
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: step >= 1 ? 1 : 0.85, y: 0 }}
        transition={{ duration: 0.35, ease }}
        className={cn(
          "grid shrink-0 grid-cols-[76px_minmax(0,1fr)] overflow-hidden rounded-xl border border-[#c6e3b4] bg-white shadow-[0_5px_14px_rgba(10,61,46,0.06)]",
          step >= 1 && "ring-1 ring-leaf/25",
        )}
      >
        <div className="flex items-center justify-center bg-forest px-1.5">
          <span className="text-center text-[11px] font-bold tracking-wide text-mint">
            Outcome
            <span className="mt-0.5 block text-[13px] leading-none">»</span>
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2 px-2.5 py-2">
          {PROCESS.outcomes.map((item, index) => {
            const Icon = OUTCOME_ICONS[index]
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.22, ease }}
                className="flex items-center gap-2 rounded-lg border border-line bg-[#f7fcf8] px-2 py-1.5"
              >
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-mint-soft text-leaf ring-1 ring-[#c6e3b4]">
                  <Icon weight="duotone" className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11px] leading-tight font-bold text-ink">{item.title}</p>
                  <p className="mt-0.5 truncate text-[9px] leading-tight text-muted">{item.body}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.section>
    </ScreenShell>
  )
}
