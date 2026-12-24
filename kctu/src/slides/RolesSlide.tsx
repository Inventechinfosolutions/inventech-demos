import { ROLES } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards, TakeawayRow } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { Buildings, Crown, MapPin, Monitor, UsersThree } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [Crown, Buildings, MapPin, Monitor, UsersThree]

export function RolesSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={ROLES.titleRight} subtitle={ROLES.subtitle} highlight={ROLES.highlight} layout={LAYOUT}>
      <FlowCards arrows={false} apart cards={ROLES.cards} icons={ICONS} beat={beat} y={255} h={400} stairs={40} />
      <FinanceReveal show={beat >= 6}>
        <TakeawayRow items={ROLES.takeaways} y={842} />
      </FinanceReveal>
    </RefSlide>
  )
}
