import { ROLES } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { TakeawayRow } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Binoculars, Buildings, Crown, Factory, Handshake, MapPin, Monitor } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [[Crown, Buildings, MapPin, Monitor], [Factory, Handshake, Binoculars]]
const TONES = ["#4f1d9e", "#15700d"]

export function RolesSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={ROLES.titleRight} subtitle={ROLES.subtitle} highlight={ROLES.highlight} layout={LAYOUT}>
      {ROLES.groups.map((group, g) => {
        const y = 244 + g * 292
        const gap = 28
        const w = (1552 - gap * (group.cards.length - 1)) / group.cards.length
        return group.cards.map((card, i) => {
          const Icon = ICONS[g][i]
          return (
            <FinanceReveal key={card.title} show={beat >= g * 4 + i + 1}>
              {i === 0 && (
                <span className="text-[28px] font-extrabold" style={{ ...at(60, y, 500, 40), color: TONES[g] }}>{group.head}</span>
              )}
              <div className="flex flex-col items-center rounded-[26px] bg-white px-4 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(60 + i * (w + gap), y + 50, w, 226), borderTop: `10px solid ${TONES[g]}` }}>
                <Icon size={64} weight="duotone" className="mt-4" style={{ color: TONES[g] }} />
                <p className="m-0 mt-2 text-[29px] font-extrabold whitespace-nowrap text-[#0b1f55]">{card.title}</p>
                <p className="m-0 mt-2 text-[21px] leading-[27px] font-semibold text-[#4a5a78]">{card.note}</p>
              </div>
            </FinanceReveal>
          )
        })
      })}
      <FinanceReveal show={beat >= 8}>
        <TakeawayRow items={ROLES.takeaways} y={848} />
      </FinanceReveal>
    </RefSlide>
  )
}
