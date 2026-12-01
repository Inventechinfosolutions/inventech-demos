import { useState } from "react"
import { motion } from "motion/react"
import {
  Buildings,
  CalendarBlank,
  CheckCircle,
  ClipboardText,
  Leaf,
  NotePencil,
  Recycle,
  Scales,
  Stack,
  Tag,
  Trash,
  Truck,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { TRANSACTIONS } from "@/content/facts"
import { FlowArrow, ScreenShell } from "@/components/graphics"
import { cn } from "@/lib/utils"

const DETAIL_ICONS: CessIcon[] = [Tag, CalendarBlank, Scales, Buildings, Truck, ClipboardText]
const OUTCOME_ICONS: CessIcon[] = [Recycle, Stack, Trash, Leaf]
const ease = [0.22, 1, 0.36, 1] as const
const asset = (path: string) => `${path}?v=1`

/** Beats: 0 flow → 1 register → 2 details → 3 outcomes */
export function Transactions({ step }: { step: number }) {
  const [page, setPage] = useState(1)
  const selected = TRANSACTIONS.register[0]

  return (
    <ScreenShell className="gap-3 px-5 pt-4 pb-4">
      <div className="flex shrink-0 items-start gap-3">
        <span className="inline-flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-mint-soft to-[#cfeec0] text-leaf shadow-sm ring-1 ring-[#c6e3b4]">
          <NotePencil weight="bold" className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-[18px] font-bold tracking-tight text-ink">{TRANSACTIONS.title}</h2>
          <p className="mt-0.5 max-w-3xl text-[12px] leading-5 text-muted">{TRANSACTIONS.description}</p>
        </div>
      </div>

      {/* Process flow */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease }}
        className={cn("shrink-0", step === 0 && "min-h-0 flex-1")}
      >
        <div className="flex h-full items-stretch gap-1.5">
          {TRANSACTIONS.flow.map((item, index) => (
            <div key={item.id} className="flex min-w-0 flex-1 items-center gap-1.5">
              <motion.article
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.28, ease }}
                className="relative flex h-full min-h-[148px] w-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-[0_6px_16px_rgba(10,61,46,0.06)]"
              >
                <div className={cn("relative overflow-hidden bg-canvas", step === 0 ? "min-h-0 flex-1" : "h-[72px] shrink-0")}>
                  <img src={asset(item.image)} alt="" className="h-full w-full object-cover" />
                  {"badge" in item && item.badge ? (
                    <span className="absolute top-1.5 right-1.5 rounded-md bg-forest px-1.5 py-0.5 text-[9px] font-bold text-mint shadow">
                      {item.badge}
                    </span>
                  ) : null}
                </div>
                <div className="px-1.5 py-2 text-center">
                  <p className="text-[10px] leading-tight font-bold text-ink">{item.title}</p>
                  <p className="mt-0.5 text-[8px] leading-3 text-muted">{item.body}</p>
                </div>
              </motion.article>
              {index < TRANSACTIONS.flow.length - 1 ? (
                <FlowArrow size="md" delay={index * 0.12} />
              ) : null}
            </div>
          ))}
        </div>
      </motion.section>

      {step >= 1 ? (
        <div className="grid min-h-0 flex-1 grid-cols-[1.15fr_1fr] gap-3 overflow-hidden">
          {/* Register */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-[0_6px_18px_rgba(10,61,46,0.06)]"
          >
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-line px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex size-6 items-center justify-center rounded-md bg-mint-soft text-leaf">
                  <ClipboardText weight="bold" className="size-3.5" />
                </span>
                <h3 className="text-[13px] font-bold text-forest">Transaction Register</h3>
              </div>
              <button
                type="button"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-2.5 py-1 text-[11px] font-semibold text-ink"
              >
                <CalendarBlank weight="bold" className="size-3.5 text-leaf" />
                {TRANSACTIONS.period}
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-auto">
              <table className="w-full border-collapse text-left text-[11px]">
                <thead>
                  <tr className="bg-forest text-white">
                    <th className="px-3 py-2 font-semibold">Txn ID</th>
                    <th className="px-3 py-2 font-semibold">Client</th>
                    <th className="px-3 py-2 font-semibold">Category</th>
                    <th className="px-3 py-2 font-semibold">Date</th>
                    <th className="px-3 py-2 font-semibold">Weight</th>
                    <th className="px-3 py-2 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {TRANSACTIONS.register.map((row, index) => (
                    <tr
                      key={row.id}
                      className={cn(
                        "border-b border-line",
                        row.id === selected.id ? "bg-mint-soft/70" : index % 2 === 0 ? "bg-white" : "bg-canvas/80",
                      )}
                    >
                      <td className="px-3 py-2 font-semibold text-ink">{row.id}</td>
                      <td className="px-3 py-2 text-muted">{row.client}</td>
                      <td className="px-3 py-2 text-muted">{row.category}</td>
                      <td className="px-3 py-2 text-muted">{row.date}</td>
                      <td className="px-3 py-2 font-medium text-ink tabular-nums">{row.weight}</td>
                      <td className="px-3 py-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#e4f7d8] px-2 py-0.5 text-[10px] font-semibold text-leaf">
                          <CheckCircle weight="fill" className="size-3" />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex shrink-0 items-center justify-center gap-1.5 border-t border-line px-3 py-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setPage((p) => Math.max(1, p - 1))
                }}
                className="rounded-md px-2 py-1 text-[10px] font-semibold text-muted hover:bg-canvas"
              >
                Prev
              </button>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setPage(n)
                  }}
                  className={cn(
                    "size-6 rounded-md text-[10px] font-bold",
                    page === n ? "bg-forest text-mint" : "bg-canvas text-muted hover:bg-mint-soft",
                  )}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setPage((p) => Math.min(5, p + 1))
                }}
                className="rounded-md px-2 py-1 text-[10px] font-semibold text-muted hover:bg-canvas"
              >
                Next
              </button>
            </div>
          </motion.section>

          {/* Details */}
          {step >= 2 ? (
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-[0_6px_18px_rgba(10,61,46,0.06)]"
            >
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-line px-3.5 py-2.5">
                <h3 className="text-[13px] font-bold text-forest">Transaction Details – {TRANSACTIONS.detail.id}</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#e4f7d8] px-2.5 py-1 text-[10px] font-semibold text-leaf">
                  <CheckCircle weight="fill" className="size-3" />
                  {TRANSACTIONS.detail.status}
                </span>
              </div>

              <div className="grid min-h-0 flex-1 grid-cols-[1fr_1.05fr] gap-0 overflow-hidden">
                <ul className="space-y-0 overflow-auto border-r border-line px-3.5 py-2">
                  {TRANSACTIONS.detail.fields.map((field, index) => {
                    const Icon = DETAIL_ICONS[index]
                    return (
                      <li key={field.label} className="flex items-start gap-2.5 border-b border-line/80 py-2.5 last:border-0">
                        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-mint-soft text-leaf">
                          <Icon weight="bold" className="size-3.5" />
                        </span>
                        <div>
                          <p className="text-[9px] font-bold tracking-wide text-muted uppercase">{field.label}</p>
                          <p className="mt-0.5 text-[12px] font-semibold text-ink">{field.value}</p>
                        </div>
                      </li>
                    )
                  })}
                </ul>

                <div className="flex min-h-0 flex-col bg-canvas/50 p-3">
                  <p className="mb-2 text-[11px] font-bold text-forest">Material Recovery</p>
                  <div className="grid min-h-0 flex-1 grid-cols-2 gap-2">
                    {TRANSACTIONS.detail.materials.map((mat, index) => (
                      <motion.div
                        key={mat.id}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05, duration: 0.25, ease }}
                        className="flex flex-col overflow-hidden rounded-xl border border-line bg-card"
                      >
                        <div className="h-[58px] overflow-hidden bg-white">
                          <img src={asset(mat.image)} alt={mat.label} className="h-full w-full object-cover" />
                        </div>
                        <div className="px-2 py-1.5 text-center">
                          <p className="text-[11px] font-bold text-ink">{mat.label}</p>
                          <p className="text-[10px] font-semibold text-leaf tabular-nums">{mat.weight}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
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
          className="grid shrink-0 grid-cols-4 gap-2.5"
        >
          {TRANSACTIONS.outcomes.map((item, index) => {
            const Icon = OUTCOME_ICONS[index]
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.25, ease }}
                className="flex items-center gap-3 rounded-2xl border border-[#cfe8c0] bg-mint-soft/80 px-3.5 py-3 shadow-[0_4px_12px_rgba(10,61,46,0.05)]"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-leaf shadow-sm ring-1 ring-[#c6e3b4]">
                  <Icon weight="duotone" className="size-6" />
                </span>
                <div className="min-w-0">
                  <p className="text-[16px] font-bold tracking-tight text-ink tabular-nums">{item.value}</p>
                  <p className="mt-0.5 text-[10px] font-medium text-muted">{item.label}</p>
                </div>
              </motion.article>
            )
          })}
        </motion.section>
      ) : step >= 1 ? (
        <div className="h-[64px] shrink-0 rounded-2xl border border-dashed border-line/70 bg-white/40" aria-hidden />
      ) : null}
    </ScreenShell>
  )
}
