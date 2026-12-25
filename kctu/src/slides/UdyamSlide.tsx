import { UDYAM_SIGNIN } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { CheckCircle, Database, DeviceMobile, Laptop, PlugsConnected } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 26 }
const ICONS = [Laptop, PlugsConnected, DeviceMobile, Database]
const PANEL = "flex flex-col justify-center gap-3 rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] px-6 shadow-[0_14px_34px_rgba(11,31,85,0.12)]"
const HEAD = "text-center text-[25px] font-extrabold text-[#0b1f55]"
const BUTTON = "self-center rounded-xl bg-[#15700d] px-10 py-2 text-[22px] font-extrabold text-white"

export function UdyamSlide({ beat }: { beat: number }) {
  const { screens } = UDYAM_SIGNIN
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={UDYAM_SIGNIN.titleRight} subtitle={UDYAM_SIGNIN.subtitle} highlight={UDYAM_SIGNIN.highlight} layout={LAYOUT}>
      <FlowCards cards={UDYAM_SIGNIN.cards} icons={ICONS} beat={beat} y={236} h={364} noteSize={22} />
      <span className="flex items-center justify-end" style={at(1212, 612, 400, 34)}>
        <span className="rounded-full bg-[#fff0e5] px-4 text-[18px] leading-[30px] font-extrabold text-[#b23f00] ring-2 ring-[#d9540a]">{screens.sample}</span>
      </span>
      <FinanceReveal show={beat >= 1}>
        <div className={PANEL} style={at(60, 656, 500, 244)}>
          <span className={HEAD}>{screens.login[0]}</span>
          <span className="rounded-xl bg-white px-4 py-2 text-[24px] font-bold text-[#4a5a78] ring-2 ring-[#c4dbf5]">{screens.login[1]}</span>
          <span className={BUTTON}>{screens.login[2]}</span>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <div className={PANEL} style={at(586, 656, 500, 244)}>
          <span className={HEAD}>{screens.otp[0]}</span>
          <div className="flex justify-center gap-3">
            {[0, 1, 2, 3, 4, 5].map((n) => <span key={n} className="flex h-[52px] w-[50px] items-center justify-center rounded-lg bg-white text-[30px] font-extrabold text-[#0b1f55] ring-2 ring-[#c4dbf5]">•</span>)}
          </div>
          <span className="text-center text-[17px] font-bold text-[#4a5a78]">{screens.otp[1]}</span>
          <span className={BUTTON}>{screens.otp[2]}</span>
        </div>
      </FinanceReveal>
      <FinanceReveal show={beat >= 4}>
        <div className={PANEL} style={at(1112, 656, 500, 244)}>
          <span className="flex items-center justify-center gap-2 text-[25px] font-extrabold text-[#15700d]">
            <CheckCircle size={30} weight="fill" />
            {screens.profile.title}
          </span>
          {screens.profile.rows.map(([label, value]) => (
            <span key={label} className="flex justify-between rounded-xl bg-white px-4 py-2 text-[22px] font-extrabold text-[#0b1f55] ring-2 ring-[#dbe7f8]">
              <span className="text-[#4a5a78]">{label}</span>
              {value}
            </span>
          ))}
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
