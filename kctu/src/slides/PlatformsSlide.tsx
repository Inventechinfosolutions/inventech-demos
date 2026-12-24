import { PLATFORMS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, SystemCard } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { Bank, Buildings, ChartBar, Laptop, Link } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [Bank, Buildings, Link, ChartBar]

export function PlatformsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={PLATFORMS.titleRight} subtitle={PLATFORMS.subtitle} highlight={PLATFORMS.highlight} layout={LAYOUT}>
      <div className="flex items-center justify-center gap-4 rounded-full bg-[linear-gradient(180deg,#0b4a9e,#062a66)] text-[30px] font-extrabold text-white" style={at(586, 248, 500, 80)}>
        <Laptop size={46} weight="fill" />
        {PLATFORMS.hub}
      </div>
      {PLATFORMS.targets.map((target, i) => {
        const x = 60 + i * 398
        return (
          <FinanceReveal key={target.title} show={beat >= i + 1}>
            <svg className="absolute" style={at(0, 326, 1672, 80)} viewBox="0 0 1672 80" fill="none" stroke="#1266d6" strokeWidth="4">
              <path d={`M836 0V40H${x + 179}V78`} />
              <path d={`M${x + 167} 62l12 17 12-17z`} fill="#1266d6" stroke="none" />
            </svg>
            <SystemCard x={x} y={405} w={358} h={355} tone={i} icon={ICONS[i]} {...target} />
          </FinanceReveal>
        )
      })}
      <FinanceReveal show={beat >= 5}>
        <Banner text={PLATFORMS.banner} y={800} />
      </FinanceReveal>
    </RefSlide>
  )
}
