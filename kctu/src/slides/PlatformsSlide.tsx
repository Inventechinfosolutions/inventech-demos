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
      <div className="flex items-center justify-center gap-4 rounded-full bg-[linear-gradient(180deg,#0b4a9e,#062a66)] text-[30px] font-extrabold text-white" style={at(586, 236, 500, 72)}>
        <Laptop size={46} weight="fill" />
        {PLATFORMS.hub}
      </div>
      {PLATFORMS.targets.map((target, i) => {
        const x = 60 + i * 398
        return (
          <FinanceReveal key={target.title} show={beat >= i + 1}>
            <svg className="absolute" style={at(0, 306, 1672, 56)} viewBox="0 0 1672 56" fill="none" stroke="#1266d6" strokeWidth="4">
              <path d={`M836 0V24H${x + 179}V54`} />
              <path d={`M${x + 167} 38l12 17 12-17z`} fill="#1266d6" stroke="none" />
            </svg>
            <SystemCard x={x} y={362} w={358} h={316} tone={i} icon={ICONS[i]} {...target} />
          </FinanceReveal>
        )
      })}
      <FinanceReveal show={beat >= 5}>
        <div className="flex items-center justify-center gap-3 rounded-[20px] bg-[#eef5fe] ring-2 ring-[#c4dbf5]" style={at(60, 698, 1552, 94)}>
          <span className="mr-2 text-[23px] font-extrabold whitespace-nowrap text-[#0b1f55]">{PLATFORMS.servicesTitle}</span>
          {PLATFORMS.services.map((service) => (
            <span key={service} className="rounded-full bg-white px-4 py-2 text-[19px] font-extrabold whitespace-nowrap text-[#0a4296] ring-2 ring-[#c4dbf5]">{service}</span>
          ))}
        </div>
        <Banner text={PLATFORMS.banner} y={812} />
      </FinanceReveal>
    </RefSlide>
  )
}
