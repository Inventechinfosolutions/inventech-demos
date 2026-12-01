import { motion } from "motion/react"
import {
  ArrowsClockwise,
  CheckCircle,
  Leaf,
  Plugs,
  Recycle,
  ShieldCheck,
  Stack,
  Target,
  Truck,
  UsersThree,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { COLLECTION } from "@/content/facts"
import { FlowChip, ScreenShell } from "@/components/graphics"
import { cn } from "@/lib/utils"

const OUTCOME_ICONS: CessIcon[] = [Recycle, Stack, ShieldCheck, Leaf, ArrowsClockwise]
const ease = [0.22, 1, 0.36, 1] as const
const asset = (path: string) => `${path}?v=4`

/** Beats: 0 sources+categories → 1 process → 2 outcomes */
export function EWasteCollection({ step }: { step: number }) {
  return (
    <ScreenShell className="h-full gap-3 px-5 pt-4 pb-4">
      <div className="flex shrink-0 items-center gap-3">
        <span className="relative inline-flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-mint-soft to-[#cfeec0] text-leaf shadow-sm ring-1 ring-[#c6e3b4]">
          <Truck weight="bold" className="size-5" />
          <Plugs
            weight="bold"
            className="absolute -right-1 -bottom-1 size-4 rounded-full bg-forest p-[2px] text-mint shadow"
          />
        </span>
        <div className="min-w-0">
          <h2 className="text-[18px] font-bold tracking-tight text-ink">{COLLECTION.title}</h2>
          <p className="mt-0.5 max-w-4xl text-[12px] leading-5 text-muted">{COLLECTION.description}</p>
        </div>
      </div>

      <div
        className={cn(
          "grid min-h-0 flex-1 gap-3 overflow-hidden",
          step === 0 && "grid-rows-1",
          step === 1 && "grid-rows-[minmax(300px,1.15fr)_minmax(220px,1fr)]",
          step >= 2 && "grid-rows-[minmax(290px,1.2fr)_minmax(190px,1fr)_76px]",
        )}
      >
        <div className="grid min-h-0 grid-cols-[280px_minmax(0,1fr)] gap-3 overflow-hidden">
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-[#c6e3b4] bg-card shadow-[0_6px_18px_rgba(10,61,46,0.06)]"
          >
            <div className="flex shrink-0 items-center gap-2 border-b border-[#c6e3b4] bg-mint-soft px-3.5 py-2.5">
              <span className="inline-flex size-6 items-center justify-center rounded-md bg-forest text-mint">
                <UsersThree weight="bold" className="size-3.5" />
              </span>
              <h3 className="text-[13px] font-bold text-forest">Collection Sources</h3>
            </div>
            <ul className="flex min-h-0 flex-1 flex-col justify-evenly px-3.5 py-2.5">
              {COLLECTION.sources.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03, duration: 0.25, ease }}
                  className="flex items-center gap-2.5"
                >
                  <CheckCircle weight="fill" className="size-4 shrink-0 text-leaf" />
                  <p className="text-[12px] leading-4 font-medium text-ink">{item}</p>
                </motion.li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-[#c6e3b4] bg-card shadow-[0_6px_18px_rgba(10,61,46,0.06)]"
          >
            <div className="flex shrink-0 items-center gap-2 border-b border-[#c6e3b4] bg-mint-soft px-3.5 py-2.5">
              <span className="inline-flex size-6 items-center justify-center rounded-md bg-forest text-mint">
                <Stack weight="bold" className="size-3.5" />
              </span>
              <h3 className="text-[13px] font-bold text-forest">Categories of E-Waste (Indicative)</h3>
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-5 grid-rows-2 gap-2.5 p-3">
              {COLLECTION.categories.map((cat, index) => (
                <motion.article
                  key={cat.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02, duration: 0.25, ease }}
                  className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#c6e3b4]/70 bg-white shadow-[0_4px_12px_rgba(10,61,46,0.05)]"
                >
                  <div className="relative min-h-0 flex-1 bg-linear-to-b from-[#f7fcf8] to-white p-1.5">
                    <img
                      src={asset(cat.image)}
                      alt=""
                      className="h-full w-full object-contain object-center drop-shadow-[0_4px_8px_rgba(10,61,46,0.12)]"
                    />
                  </div>
                  <p className="shrink-0 border-t border-[#d7ebcf] bg-mint-soft/40 px-1 py-1.5 text-center text-[10px] leading-tight font-bold text-ink">
                    {cat.label}
                  </p>
                </motion.article>
              ))}
            </div>
          </motion.section>
        </div>

        {step >= 1 ? (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-[#c6e3b4] bg-card px-3.5 pt-3 pb-3 shadow-[0_6px_18px_rgba(10,61,46,0.06)]"
          >
            <div className="mb-2.5 flex shrink-0 items-center gap-2">
              <span className="h-4 w-1 rounded-full bg-leaf" />
              <h3 className="text-[13px] font-bold text-forest">Receiving & Inspection Process</h3>
            </div>

            <div className="flex min-h-0 flex-1 items-stretch">
              {COLLECTION.process.map((item, index) => (
                <div key={item.id} className="flex min-h-0 min-w-0 flex-1 items-stretch">
                  <motion.article
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.28, ease }}
                    className="flex min-h-0 min-w-0 flex-1 flex-col"
                  >
                    <div
                      className="relative min-h-0 flex-1 overflow-hidden bg-[#eef6ea] shadow-[0_8px_18px_rgba(10,61,46,0.12)]"
                      style={{
                        clipPath:
                          index === 0
                            ? "polygon(0 0, 100% 0, 93% 100%, 0 100%)"
                            : index === COLLECTION.process.length - 1
                              ? "polygon(7% 0, 100% 0, 100% 100%, 0 100%)"
                              : "polygon(7% 0, 100% 0, 93% 100%, 0 100%)",
                      }}
                    >
                      <img src={asset(item.image)} alt="" className="h-full w-full object-cover" />
                      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest/20 via-transparent to-white/5" />
                    </div>
                    <div className="mt-2.5 flex shrink-0 items-start gap-2 px-1">
                      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-forest text-[11px] font-bold text-mint shadow-sm">
                        {index + 1}
                      </span>
                      <div className="min-w-0 pt-0.5">
                        <p className="text-[12px] leading-tight font-bold text-ink">{item.title}</p>
                        <p className="mt-0.5 text-[10px] leading-3 text-muted">({item.body})</p>
                      </div>
                    </div>
                  </motion.article>

                  {index < COLLECTION.process.length - 1 ? (
                    <div className="relative z-10 -mt-8 flex w-8 shrink-0 items-center justify-center self-center">
                      <FlowChip delay={index * 0.2} />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </motion.section>
        ) : null}

        {step >= 2 ? (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="grid shrink-0 grid-cols-[200px_minmax(0,1fr)] overflow-hidden rounded-2xl border border-[#c6e3b4] bg-card shadow-[0_6px_18px_rgba(10,61,46,0.06)]"
          >
            <div className="flex items-center gap-2 bg-forest px-4">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-mint/20 text-mint">
                <Target weight="bold" className="size-4" />
              </span>
              <h3 className="text-[12px] font-bold whitespace-nowrap text-mint">Collection Outcomes</h3>
            </div>
            <div className="grid grid-cols-5 divide-x divide-line bg-linear-to-b from-[#eef8e8] to-white">
              {COLLECTION.outcomes.map((item, index) => {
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
