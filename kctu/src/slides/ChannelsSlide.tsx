import { CHANNELS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { Banner, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, ChatCircleDots, Envelope, WhatsappLogo } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const ICONS = [ChatCircleDots, WhatsappLogo, Envelope]
const TONES = ["#0a4296", "#0b6b50", "#4f1d9e"]

export function ChannelsSlide({ beat }: { beat: number }) {
  const screens = [
    <p className="m-0 self-start rounded-[20px] bg-[#e9eef7] px-5 py-4 text-[22px] leading-[30px] font-bold text-[#10192f]">{CHANNELS.sms}</p>,
    <div className="flex flex-col gap-2 self-start rounded-[20px] bg-white p-4 shadow-[0_4px_12px_rgba(11,31,85,0.14)]">
      <p className="m-0 text-[22px] leading-[30px] font-bold text-[#10192f]">{CHANNELS.chat}</p>
      <span className="border-t-2 border-[#e3ecf9] pt-2 text-center text-[21px] font-extrabold text-[#0a52d6]">{CHANNELS.chatButton}</span>
    </div>,
    <div className="flex flex-col gap-2 rounded-xl bg-white p-4 ring-2 ring-[#dbe7f8]">
      <p className="m-0 border-b-2 border-[#e3ecf9] pb-2 text-[22px] font-extrabold text-[#0b1f55]">{CHANNELS.subject}</p>
      <p className="m-0 text-[20px] leading-[28px] font-semibold text-[#10192f]">{CHANNELS.mail}</p>
    </div>,
  ]
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={CHANNELS.titleRight} subtitle={CHANNELS.subtitle} highlight={CHANNELS.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className="flex items-center justify-center gap-4 text-[25px] font-extrabold text-[#0b1f55]" style={at(60, 238, 1552, 46)}>
          <RolePill role={CHANNELS.from} />
          {CHANNELS.fromText}
          <ArrowRight size={32} weight="bold" className="text-[#8aa6d1]" />
          <RolePill role={CHANNELS.to} />
          {CHANNELS.toText}
        </div>
        {CHANNELS.cards.map((card, i) => {
          const Icon = ICONS[i]
          return (
            <div key={card.title} className="flex flex-col overflow-hidden rounded-[28px] bg-[#f6f9fe] shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={at(60 + i * 534, 298, 484, 496)}>
              <div className="flex items-center gap-4 px-6 py-4 text-white" style={{ background: TONES[i] }}>
                <Icon size={46} weight="fill" />
                <span>
                  <span className="block text-[30px] leading-[36px] font-extrabold">{card.title}</span>
                  <span className="block text-[17px] font-bold">{card.note.replace(/\n/g, " ")}</span>
                </span>
              </div>
              <span className="px-6 pt-4 text-[19px] font-extrabold text-[#4a5a78]">{CHANNELS.sender}</span>
              <FinanceReveal show={beat >= 2}>
                <div className="flex flex-col px-6 pt-3">{screens[i]}</div>
              </FinanceReveal>
            </div>
          )
        })}
        <span className="flex items-center justify-end" style={at(1212, 798, 400, 26)}>
          <span className="text-[18px] font-extrabold text-[#b23f00]">{CHANNELS.sample}</span>
        </span>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <Banner text={CHANNELS.banner} y={826} />
      </FinanceReveal>
    </RefSlide>
  )
}
