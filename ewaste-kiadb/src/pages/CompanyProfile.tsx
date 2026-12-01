import type { ReactNode } from "react"
import { motion } from "motion/react"
import {
  Buildings,
  CheckCircle,
  ClipboardText,
  Coins,
  Cube,
  Factory,
  GearSix,
  Laptop,
  Leaf,
  Recycle,
  Target,
  Truck,
  UsersThree,
  Wrench,
} from "@/lib/icons"
import type { CessIcon } from "@/lib/icons"
import { COMPANY } from "@/content/facts"
import { FlowArrow, PhotoFrame, ScreenShell } from "@/components/graphics"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

const FOCUS_ICONS: CessIcon[] = [Truck, Cube, Wrench, Recycle, Laptop]
const BENEFIT_ICONS: CessIcon[] = [Leaf, Coins, UsersThree, Factory]
const ease = [0.22, 1, 0.36, 1] as const

function Card({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line bg-card shadow-[0_6px_18px_rgba(10,61,46,0.06)]", className)}>
      {children}
    </div>
  )
}

function CardTitle({
  title,
  Icon,
  bar,
}: {
  title: string
  Icon?: CessIcon
  bar?: boolean
}) {
  return (
    <div className="mb-2.5 flex items-center gap-2">
      {bar ? <span className="h-4 w-1 rounded-full bg-leaf" /> : null}
      {Icon ? (
        <span className="inline-flex size-6 items-center justify-center rounded-md bg-mint-soft text-leaf">
          <Icon weight="bold" className="size-3.5" />
        </span>
      ) : null}
      <h3 className="text-[13px] font-bold text-forest">{title}</h3>
    </div>
  )
}

export function CompanyProfile({ step }: { step: number }) {
  return (
    <ScreenShell className="gap-3 px-5 pt-4 pb-4">
      <div className="flex shrink-0 items-center gap-2">
        <span className="inline-flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-mint-soft to-[#cfeec0] text-leaf shadow-sm ring-1 ring-[#c6e3b4]">
          <Buildings weight="bold" className="size-5" />
        </span>
        <h2 className="text-[18px] font-bold tracking-tight text-ink">Company Profile</h2>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-12 grid-rows-[minmax(0,1.05fr)_minmax(0,1.15fr)] gap-3 overflow-hidden">
        {/* About */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
          className="col-span-7 row-start-1 min-h-0"
        >
          <Card className="flex h-full flex-col p-3.5">
            <CardTitle title={COMPANY.aboutTitle} bar />
            <div className="grid min-h-0 flex-1 grid-cols-[1.15fr_1fr] gap-3.5">
              <PhotoFrame
                src={asset("/ref/company-building.jpg", 2)}
                alt="Inventech facility"
                className="min-h-0 rounded-xl"
                imgClassName="object-center"
                overlay
              />
              <p className="self-center text-[12px] leading-[1.6] text-muted">{COMPANY.about}</p>
            </div>
          </Card>
        </motion.div>

        {/* Key Details */}
        {step >= 1 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="col-span-5 row-start-1 min-h-0"
          >
            <Card className="flex h-full flex-col p-3.5">
              <CardTitle title="Key Details" Icon={ClipboardText} />
              <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-line">
                <table className="h-full w-full border-collapse text-left text-[12px]">
                  <tbody>
                    {COMPANY.details.map((row, index) => (
                      <tr key={row.label} className={cn(index % 2 === 0 ? "bg-canvas/70" : "bg-white")}>
                        <th className="w-[42%] border-b border-line px-3 py-2 font-semibold text-ink">{row.label}</th>
                        <td className="border-b border-line px-3 py-2 text-muted">
                          {"href" in row && row.href ? (
                            <a href={row.href} className="font-medium text-[#2b6cb0] underline" onClick={(e) => e.stopPropagation()}>
                              {row.value}
                            </a>
                          ) : (
                            row.value
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
        ) : (
          <div className="col-span-5 row-start-1 rounded-2xl border border-dashed border-line/70 bg-white/40" aria-hidden />
        )}

        {/* Objectives */}
        {step >= 2 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="col-span-5 row-start-2 min-h-0"
          >
            <Card className="flex h-full flex-col p-3.5">
              <CardTitle title="Project Objectives" Icon={Target} />
              <ul className="flex min-h-0 flex-1 flex-col justify-center gap-2.5">
                {COMPANY.objectives.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.25, ease }}
                    className="flex gap-2.5"
                  >
                    <CheckCircle weight="fill" className="mt-0.5 size-4 shrink-0 text-leaf" />
                    <p className="text-[12px] leading-[1.4] text-ink">{item}</p>
                  </motion.li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ) : (
          <div className="col-span-5 row-start-2 rounded-2xl border border-dashed border-line/70 bg-white/40" aria-hidden />
        )}

        {/* Focus + Benefits */}
        <div className="col-span-7 row-start-2 grid min-h-0 grid-rows-[1fr_auto] gap-3">
          {step >= 3 ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }} className="min-h-0">
              <Card className="flex h-full flex-col p-3.5">
                <CardTitle title="Focus Activities" Icon={GearSix} />
                <div className="flex min-h-0 flex-1 items-center px-1">
                  {COMPANY.focusActivities.map((activity, index) => {
                    const Icon = FOCUS_ICONS[index]
                    return (
                      <div key={activity.id} className="flex min-w-0 flex-1 items-center">
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05, duration: 0.25, ease }}
                          className="flex min-w-0 flex-1 flex-col items-center px-1 text-center"
                        >
                          <span className="inline-flex size-11 items-center justify-center rounded-full bg-linear-to-br from-mint-soft to-[#cfeec0] text-forest shadow-[0_5px_12px_rgba(47,122,69,0.14)] ring-1 ring-[#c6e3b4]">
                            <Icon weight="duotone" className="size-5" />
                          </span>
                          <p className="mt-2 text-[12px] font-bold text-forest">{activity.title}</p>
                          <p className="mt-0.5 text-[9px] leading-3 text-muted">{activity.body}</p>
                        </motion.div>
                        {index < COMPANY.focusActivities.length - 1 ? (
                          <FlowArrow size="md" delay={index * 0.16} className="mb-4 text-forest" />
                        ) : null}
                      </div>
                    )
                  })}
                </div>
              </Card>
            </motion.div>
          ) : (
            <div className="rounded-2xl border border-dashed border-line/70 bg-white/40" aria-hidden />
          )}

          {step >= 4 ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>
              <Card className="grid grid-cols-[9.5rem_1fr] overflow-hidden shadow-[0_8px_22px_rgba(10,61,46,0.1)]">
                <div className="relative min-h-[108px] overflow-hidden">
                  <img src={asset("/ref/company-earth-hands.jpg", 2)} alt="E-waste to resources" className="h-full w-full object-cover object-center" />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent to-forest/20" />
                </div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-2 bg-forest px-4 py-3 text-white">
                  {COMPANY.benefits.map((benefit, index) => {
                    const Icon = BENEFIT_ICONS[index]
                    return (
                      <motion.div
                        key={benefit}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.05, duration: 0.25 }}
                        className="flex items-center gap-2"
                      >
                        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-mint/20 text-mint">
                          <Icon weight="bold" className="size-3.5" />
                        </span>
                        <p className="text-[11px] leading-tight font-medium">{benefit}</p>
                      </motion.div>
                    )
                  })}
                </div>
              </Card>
            </motion.div>
          ) : (
            <div className="h-[108px] rounded-2xl border border-dashed border-line/70 bg-white/40" aria-hidden />
          )}
        </div>
      </div>
    </ScreenShell>
  )
}
