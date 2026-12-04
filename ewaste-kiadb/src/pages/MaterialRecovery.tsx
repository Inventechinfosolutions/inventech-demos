import type { ReactNode } from "react"
import { motion } from "motion/react"
import { CheckCircle, GearSix, Recycle, Stack } from "@/lib/icons"
import { RECOVERY } from "@/content/facts"
import { ScreenShell } from "@/components/graphics"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

type MaterialKey = keyof typeof RECOVERY.materialMeta

/** Beats: 0 full layout → 1 emphasize outputs */
export function MaterialRecovery({ step }: { step: number }) {
  return (
    <ScreenShell className="h-full gap-2.5 px-5 pt-3 pb-3">
      <div className="flex shrink-0 items-center gap-3">
        <span className="inline-flex size-9 items-center justify-center rounded-xl bg-mint-soft text-leaf ring-1 ring-[#c6e3b4]">
          <Stack weight="bold" className="size-4.5" />
        </span>
        <h2 className="text-[17px] font-bold tracking-tight text-forest">{RECOVERY.title}</h2>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1.7fr_0.85fr] gap-3 overflow-hidden">
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
          className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white shadow-[0_6px_16px_rgba(10,61,46,0.07)]"
        >
          <div className="grid shrink-0 grid-cols-[1.05fr_1.25fr] bg-forest text-white">
            <div className="flex items-center gap-2 px-4 py-2.5">
              <GearSix weight="bold" className="size-4 text-mint" />
              <span className="text-[12px] font-bold tracking-wide">E-Waste Component / Equipment</span>
            </div>
            <div className="flex items-center gap-2 border-l border-white/15 px-4 py-2.5">
              <Recycle weight="bold" className="size-4 text-mint" />
              <span className="text-[12px] font-bold tracking-wide">Materials Recovered / Obtained</span>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-hidden">
            {RECOVERY.rows.map((row, index) => (
              <motion.div
                key={row.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.015, duration: 0.18 }}
                className={cn(
                  "grid h-[calc(100%/12)] grid-cols-[1.05fr_1.25fr] border-b border-[#e4efdf] last:border-0",
                  index % 2 === 0 ? "bg-white" : "bg-[#f3faf4]",
                )}
              >
                <div className="flex min-w-0 items-center gap-3 px-3.5">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-[#d7ebcf]">
                    <img
                      src={asset(row.image, 4)}
                      alt=""
                      className="size-full object-contain p-0.5"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[12px] leading-tight font-bold text-ink">{row.component}</p>
                    {row.detail ? (
                      <p className="truncate text-[10px] leading-tight text-muted">({row.detail})</p>
                    ) : null}
                  </div>
                </div>

                <div className="flex min-w-0 flex-wrap items-center gap-1.5 overflow-hidden border-l border-[#e4efdf] px-2.5 py-1">
                  {row.materials.map((key) => {
                    const meta = RECOVERY.materialMeta[key as MaterialKey]
                    return (
                      <span
                        key={key}
                        title={meta.label}
                        className="inline-flex max-w-full items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] leading-none font-semibold text-ink ring-1 ring-black/5"
                        style={{ backgroundColor: meta.tint }}
                      >
                        <span
                          className="size-2 shrink-0 rounded-full shadow-sm ring-1 ring-black/10"
                          style={{ backgroundColor: meta.color }}
                          aria-hidden
                        />
                        <span className="truncate">{meta.label}</span>
                      </span>
                    )
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.aside
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease, delay: step >= 1 ? 0 : 0.06 }}
          className="flex min-h-0 flex-col gap-3 overflow-hidden"
        >
          <Panel
            title="Key Takeaways"
            icon={<GearSix weight="bold" className="size-3.5 text-white" />}
            className="shrink-0"
            headerClass="bg-forest text-white"
          >
            <ul className="flex flex-col gap-2.5 px-3 py-3">
              {RECOVERY.takeaways.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.22, ease }}
                  className="flex items-start gap-2"
                >
                  <CheckCircle weight="fill" className="mt-0.5 size-4 shrink-0 text-leaf" />
                  <p className="text-[12px] leading-[1.4] font-medium text-ink">{item}</p>
                </motion.li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Output Streams"
            subtitle="(from the Facility)"
            icon={<Recycle weight="bold" className="size-3.5 text-leaf" />}
            className="min-h-0 flex-1"
            headerClass="bg-[#e8f5e1] text-forest"
          >
            <div className="flex min-h-0 flex-1 flex-col justify-evenly gap-2 px-2.5 py-2.5">
              {RECOVERY.outputs.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.22, ease }}
                  className="flex shrink-0 items-center gap-2.5 rounded-lg border border-[#d7ebcf] bg-white px-2.5 py-2"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#f3faf4] ring-1 ring-[#d7ebcf]">
                    <img
                      src={asset(item.image, 4)}
                      alt=""
                      className="size-8 object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] leading-tight font-bold text-ink">{item.title}</p>
                    <p className="mt-0.5 text-[10px] leading-tight text-muted">{item.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Panel>
        </motion.aside>
      </div>
    </ScreenShell>
  )
}

function Panel({
  title,
  subtitle,
  icon,
  children,
  className,
  headerClass,
}: {
  title: string
  subtitle?: string
  icon?: ReactNode
  children: ReactNode
  className?: string
  headerClass?: string
}) {
  return (
    <div
      className={cn(
        "flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white shadow-[0_5px_14px_rgba(10,61,46,0.06)]",
        className,
      )}
    >
      <div className={cn("flex shrink-0 items-center gap-1.5 px-3 py-2", headerClass)}>
        {icon ? (
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/15">
            {icon}
          </span>
        ) : null}
        <div className="min-w-0">
          <h3 className="text-[12px] font-bold tracking-wide">{title}</h3>
          {subtitle ? <p className="text-[10px] font-medium opacity-80">{subtitle}</p> : null}
        </div>
      </div>
      {children}
    </div>
  )
}
