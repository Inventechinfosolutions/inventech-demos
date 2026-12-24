import { ADMIN } from "@/content/facts"
import {
  AdminConsole,
  AdminDashboard,
  AdminHierarchy,
  AdminOutcomes,
  AdminRequirements,
  AdminSteps,
  AdminVaptTimeline,
} from "@/components/admin"
import { FinanceReveal } from "@/components/finance"
import { RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 30, titleY: 68, titleSize: 29, subtitleSize: 19.8 }

export function AdminSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft={ADMIN.titleLeft} titleRight={ADMIN.titleRight} subtitle={ADMIN.subtitle} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <AdminSteps from={0} to={2} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <AdminSteps from={3} to={5} />
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <AdminHierarchy />
        <AdminConsole />
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <AdminDashboard />
        <AdminVaptTimeline />
        <AdminRequirements />
        <AdminOutcomes />
      </FinanceReveal>
    </RefSlide>
  )
}
