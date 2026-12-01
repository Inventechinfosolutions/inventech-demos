import { motion } from "motion/react"
import {
  ChartLineUp,
  HandHeart,
  Leaf,
  Recycle,
  Stack,
  Trash,
  Warning,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { RECOVERY } from "@/content/facts"
import { FlowArrow, ScreenShell } from "@/components/graphics"
import { cn } from "@/lib/utils"

const OUTCOME_ICONS: CessIcon[] = [Stack, Leaf, ChartLineUp, Recycle, HandHeart]
const RESIDUAL_ICONS: CessIcon[] = [Warning, Trash]
const ease = [0.22, 1, 0.36, 1] as const
const asset = (path: string) => `${path}?v=1`

/** Beats: 0 materials → 1 flow+residuals → 2 outcomes */
export function MaterialRecovery({ step }: { step: number }) {
  return (
    <ScreenShell className="h-full gap-3 px-5 pt-3.5 pb-3.5">
      <div className="flex shrink-0 items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-mint-soft to-[#cfeec0] text-leaf ring-1 ring-[#c6e3b4] shadow-sm">
          <Stack weight="bold" className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-[18px] font-bold tracking-tight text-ink">{RECOVERY.title}</h2>
          <p className="mt-0.5 max-w-4xl text-[12px] leading-5 text-muted">{RECOVERY.description}</p>
        </div>
      </div>

      <div
        className={cn(
          "grid min-h-0 flex-1 gap-3 overflow-hidden",
          step === 0 && "grid-rows-1",
          step >= 1 && "grid-rows-[auto_auto_auto] content-start gap-3",
        )}
      >
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
          className={cn("flex flex-col overflow-hidden", step === 0 && "h-full justify-center py-3")}
        >
          <div className="mb-3 flex shrink-0 items-center gap-2">
            <span className="h-4 w-1 rounded-full bg-leaf" />
            <h3 className="text-[13px] font-bold text-forest">Recoverable Materials (Indicative)</h3>
          </div>

          <div className="flex shrink-0 items-stretch gap-2.5">
            {RECOVERY.materials.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03, duration: 0.25, ease }}
                className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white shadow-[0_4px_14px_rgba(10,61,46,0.05)]"
              >
                <div className="relative h-[132px] shrink-0 overflow-hidden bg-[#e8f4ea]">
                  <img src={asset(item.image)} alt="" className="h-full w-full scale-[1.03] object-cover object-center" />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest/25 via-transparent to-white/10" />
                </div>
                <div className="flex shrink-0 flex-col gap-1 px-2.5 pt-2.5 pb-3">
                  <p className="text-[13px] leading-snug font-bold text-ink">{item.title}</p>
                  <p className="text-[11px] leading-[15px] text-muted">{item.body}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {step >= 1 ? (
          <div className="grid shrink-0 grid-cols-[1.45fr_0.85fr] gap-3">
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              className="flex flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white px-3.5 pt-3 pb-3"
            >
              <div className="mb-2.5 flex shrink-0 items-center gap-2">
                <span className="h-3.5 w-1 rounded-full bg-leaf" />
                <h3 className="text-[12px] font-bold text-forest">Material Recovery Flow</h3>
              </div>
              <div className="flex items-stretch gap-1.5">
                {RECOVERY.flow.map((item, index) => (
                  <div key={item.id} className="flex min-w-0 flex-1 items-center gap-1.5">
                    <motion.article
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.04, duration: 0.25, ease }}
                      className="flex w-full flex-col overflow-hidden rounded-lg border border-line bg-white"
                    >
                      <div className="relative h-[88px] shrink-0 overflow-hidden bg-[#eef6ea]">
                        <img src={asset(item.image)} alt="" className="h-full w-full object-cover" />
                        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest/20 via-transparent to-transparent" />
                      </div>
                      <p className="shrink-0 px-1.5 py-2 text-center text-[11px] leading-tight font-bold text-ink">
                        {item.title}
                      </p>
                    </motion.article>
                    {index < RECOVERY.flow.length - 1 ? (
                      <FlowArrow size="sm" delay={index * 0.15} />
                    ) : null}
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              className="flex flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white"
            >
              <div className="flex shrink-0 items-center gap-2 border-b border-[#c6e3b4] bg-mint-soft px-3.5 py-2">
                <Leaf weight="fill" className="size-4 text-leaf" />
                <h3 className="text-[12px] font-bold text-forest">Handling of Residuals</h3>
              </div>
              <div className="flex flex-col justify-center gap-3 px-3.5 py-3">
                {RECOVERY.residuals.map((item, index) => {
                  const Icon = RESIDUAL_ICONS[index]
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.25, ease }}
                      className="flex items-start gap-2.5"
                    >
                      <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-mint-soft text-leaf ring-1 ring-[#c6e3b4]">
                        <Icon weight="duotone" className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[12px] leading-tight font-bold text-ink">{item.title}</p>
                        <p className="mt-1 text-[11px] leading-[15px] text-muted">{item.body}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.section>
          </div>
        ) : null}

        {step >= 2 ? (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="grid shrink-0 grid-cols-[190px_minmax(0,1fr)] overflow-hidden rounded-xl border border-[#c6e3b4] bg-white shadow-[0_4px_14px_rgba(10,61,46,0.05)]"
          >
            <div className="flex items-center gap-2 bg-forest px-4">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-mint/20 text-mint">
                <Recycle weight="bold" className="size-4" />
              </span>
              <h3 className="text-[12px] font-bold whitespace-nowrap text-mint">Key Outcomes</h3>
            </div>
            <div className="grid grid-cols-5 divide-x divide-line bg-linear-to-b from-[#eef8e8] to-white">
              {RECOVERY.outcomes.map((item, index) => {
                const Icon = OUTCOME_ICONS[index]
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.04, duration: 0.25 }}
                    className="flex flex-col items-center justify-center gap-1 px-2 py-2 text-center"
                  >
                    <Icon weight="duotone" className="size-6 text-leaf" />
                    <p className="text-[11px] leading-tight font-semibold text-ink">{item.title}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.section>
        ) : null}
      </div>
    </ScreenShell>
  )
}
