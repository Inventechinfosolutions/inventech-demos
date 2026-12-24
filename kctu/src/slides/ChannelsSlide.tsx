import { CHANNELS, NOTIFY } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, SystemCard } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ChatCircleDots, Envelope, WhatsappLogo } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const ICONS = [ChatCircleDots, WhatsappLogo, Envelope]

export function ChannelsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={CHANNELS.titleRight} subtitle={CHANNELS.subtitle} highlight={CHANNELS.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        {CHANNELS.cards.map((card, i) => (
          <SystemCard key={card.title} x={60 + i * 296} y={260} w={272} h={500} tone={[0, 2, 1][i]} icon={ICONS[i]} {...card} />
        ))}
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <div className="flex flex-col justify-center gap-5 rounded-[28px] bg-[#e8f2fd] px-9 ring-2 ring-[#c4dbf5]" style={at(970, 260, 642, 500)}>
          <p className="m-0 text-[22px] font-semibold text-[#4a5a78] italic">{NOTIFY.illustrative}</p>
          <p className="m-0 text-[30px] leading-[38px] font-extrabold text-[#0b1f55]">{NOTIFY.messageTitle}</p>
          <p className="m-0 text-[24px] leading-[34px] font-semibold whitespace-pre-line text-[#10192f]">{NOTIFY.messageFirst}</p>
          <p className="m-0 text-[24px] leading-[34px] font-semibold whitespace-pre-line text-[#10192f]">{NOTIFY.messageSecond}</p>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <Banner text={CHANNELS.banner} y={790} />
      </FinanceReveal>
    </RefSlide>
  )
}
