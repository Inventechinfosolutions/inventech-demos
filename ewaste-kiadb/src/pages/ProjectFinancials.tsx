import { motion } from "motion/react"
import { Bank, Coins, Factory, Info, Stack } from "@/lib/icons"
import { FINANCIALS } from "@/content/facts"
import { LeafDecor, ScreenShell } from "@/components/graphics"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const
const TOTAL = FINANCIALS.costItems.reduce((sum, item) => sum + item.amount, 0)

function pct(amount: number) {
  return ((amount / TOTAL) * 100).toFixed(1)
}

function formatCr(amount: number) {
  return `₹${amount.toFixed(2)} Cr`
}

function DonutChart({ compact = false }: { compact?: boolean }) {
  const size = compact ? 140 : 168
  const stroke = compact ? 24 : 28
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        {FINANCIALS.costItems.map((item) => {
          const len = (item.amount / TOTAL) * circumference
          const dashoffset = -offset
          offset += len
          return (
            <circle
              key={item.id}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={item.color}
              strokeWidth={stroke}
              strokeDasharray={`${len} ${circumference - len}`}
              strokeDashoffset={dashoffset}
            />
          )
        })}
      </svg>
      <div
        className="absolute inset-0 m-auto flex flex-col items-center justify-center rounded-full bg-white shadow-inner"
        style={{ width: size - stroke * 2, height: size - stroke * 2 }}
      >
        <Coins weight="duotone" className="mb-0.5 size-4 text-leaf" />
        <p className={cn("font-bold text-forest", compact ? "text-[12px]" : "text-[14px]")}>{FINANCIALS.totalCost}</p>
        <p className="text-[9px] font-medium text-muted">Project Cost</p>
      </div>
    </div>
  )
}

function FinanceBar() {
  return (
    <div className="space-y-2">
      <div className="flex h-8 w-full overflow-hidden rounded-lg">
        {FINANCIALS.financeItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-center text-[11px] font-bold text-white"
            style={{ width: `${(item.amount / TOTAL) * 100}%`, backgroundColor: item.color }}
          >
            {pct(item.amount)}%
          </div>
        ))}
      </div>
      <div className="space-y-1.5">
        {FINANCIALS.financeItems.map((item) => (
          <div key={item.id} className="flex items-center gap-2 text-[11px] text-ink">
            <span className="size-2.5 shrink-0 rounded-sm" style={{ backgroundColor: item.color }} />
            <span className="font-medium">
              {item.label} – {formatCr(item.amount)} ({pct(item.amount)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Beats: 0 cost breakdown → 1 means of finance → 2 note */
export function ProjectFinancials({ step }: { step: number }) {
  const compact = step >= 2

  return (
    <ScreenShell className="h-full gap-3 px-5 pt-3.5 pb-3.5" leaves={false}>
      <LeafDecor corner="br" className="z-0 w-[150px] opacity-45" />
      <LeafDecor corner="tr" className="z-0 w-[110px] opacity-35" />
      <div className="flex shrink-0 items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-mint-soft to-[#cfeec0] text-leaf ring-1 ring-[#c6e3b4] shadow-sm">
          <Coins weight="bold" className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-[18px] font-bold tracking-tight text-ink">{FINANCIALS.title}</h2>
          <p className="mt-0.5 max-w-3xl text-[12px] leading-5 text-muted">{FINANCIALS.description}</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease }}
        className="flex shrink-0 items-center gap-4 overflow-hidden rounded-xl border border-[#c6e3b4] bg-linear-to-r from-[#e8f6df] via-[#f4fbf6] to-[#dff3e4] px-4 py-3"
      >
        <span className="inline-flex size-11 items-center justify-center rounded-xl bg-forest text-mint shadow">
          <Factory weight="fill" className="size-6" />
        </span>
        <p className="text-[15px] font-bold text-ink">Total Project Cost</p>
        <span className="h-8 w-px shrink-0 bg-[#c6e3b4]" />
        <span className="rounded-lg bg-forest px-4 py-1.5 text-[15px] font-bold text-mint shadow-sm">
          {FINANCIALS.totalCost}
        </span>
      </motion.div>

      <div
        className={cn(
          "grid min-h-0 flex-1 gap-3 overflow-hidden",
          step === 0 && "grid-cols-1",
          step >= 1 && "grid-cols-[1.35fr_1fr]",
        )}
      >
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
          className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white"
        >
          <div className="flex shrink-0 items-center gap-2 border-b border-[#c6e3b4] bg-mint-soft px-3.5 py-2.5">
            <Stack weight="bold" className="size-4 text-leaf" />
            <h3 className="text-[13px] font-bold text-forest">Project Cost Breakdown (₹ crore)</h3>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1.05fr_0.95fr] gap-3 overflow-hidden p-3">
            <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-line">
              <div className="grid grid-cols-[1fr_auto] gap-2 bg-forest px-3 py-2 text-[11px] font-bold text-mint">
                <span>Particulars</span>
                <span>Amount (₹ Cr)</span>
              </div>
              <ul className="min-h-0 flex-1 overflow-auto">
                {FINANCIALS.costItems.map((item, index) => (
                  <li
                    key={item.id}
                    className={cn(
                      "grid grid-cols-[1fr_auto] gap-2 border-b border-line/70 px-3 py-2 text-[12px] last:border-0",
                      index % 2 === 1 ? "bg-mint-soft/50" : "bg-white",
                    )}
                  >
                    <span className="font-medium text-ink">{item.label}</span>
                    <span className="font-bold text-forest tabular-nums">{item.amount.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-[1fr_auto] gap-2 bg-[#d2f9ba] px-3 py-2.5 text-[12px] font-bold text-ink">
                <span>Total</span>
                <span className="tabular-nums">{TOTAL.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex min-h-0 flex-col items-center justify-center gap-2.5 overflow-hidden rounded-lg border border-line bg-[#f7fcf8] p-3">
              <DonutChart compact={compact} />
              <div className="grid w-full gap-1">
                {FINANCIALS.costItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-2 text-[10px] leading-tight text-ink">
                    <span className="size-2.5 shrink-0 rounded-sm" style={{ backgroundColor: item.color }} />
                    <span className="min-w-0 truncate font-medium">
                      {item.label} – {formatCr(item.amount)} ({pct(item.amount)}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {step >= 1 ? (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#c6e3b4] bg-white"
          >
            <div className="flex shrink-0 items-center gap-2 border-b border-[#c6e3b4] bg-mint-soft px-3.5 py-2.5">
              <Bank weight="bold" className="size-4 text-leaf" />
              <h3 className="text-[13px] font-bold text-forest">Means of Finance (₹ crore)</h3>
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-3">
              <div className="overflow-hidden rounded-lg border border-line">
                <div className="grid grid-cols-[44px_1fr_auto] gap-2 bg-forest px-3 py-2 text-[11px] font-bold text-mint">
                  <span>Sl.</span>
                  <span>Particulars</span>
                  <span>Amount (₹ Cr)</span>
                </div>
                <ul>
                  {FINANCIALS.financeItems.map((item, index) => (
                    <li
                      key={item.id}
                      className={cn(
                        "grid grid-cols-[44px_1fr_auto] gap-2 border-b border-line/70 px-3 py-2.5 text-[12px]",
                        index % 2 === 1 ? "bg-mint-soft/50" : "bg-white",
                      )}
                    >
                      <span className="font-semibold text-muted">{index + 1}</span>
                      <span className="font-medium text-ink">{item.label}</span>
                      <span className="font-bold text-forest tabular-nums">{item.amount.toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
                <div className="grid grid-cols-[44px_1fr_auto] gap-2 bg-[#d2f9ba] px-3 py-2.5 text-[12px] font-bold text-ink">
                  <span />
                  <span>Total</span>
                  <span className="tabular-nums">{TOTAL.toFixed(2)}</span>
                </div>
              </div>
              <FinanceBar />
            </div>
          </motion.section>
        ) : null}
      </div>

      {step >= 2 ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease }}
          className="flex shrink-0 items-center gap-3 rounded-xl border border-[#c6e3b4] bg-linear-to-r from-[#e8f6df] to-[#f4fbf6] px-4 py-3"
        >
          <Info weight="bold" className="size-5 shrink-0 text-leaf" />
          <span className="h-5 w-px shrink-0 bg-[#c6e3b4]" />
          <p className="text-[12px] font-medium text-ink">{FINANCIALS.note}</p>
        </motion.div>
      ) : null}
    </ScreenShell>
  )
}
