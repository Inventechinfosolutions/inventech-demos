import { AI_ASK } from "@/content/facts"
import { Said, ScreenPanel } from "@/components/chat"
import { FinanceReveal } from "@/components/finance"
import { at, RefSlide } from "@/components/refSlide"
import { ArrowRight, ChatCircleDots, Robot, WhatsappLogo } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }

export function AiAskSlide({ beat }: { beat: number }) {
  const { open, language, ask } = AI_ASK
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={AI_ASK.titleRight} subtitle={AI_ASK.subtitle} highlight={AI_ASK.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <ScreenPanel x={60} title={open.title} tone="#0a4296">
          <div className="flex flex-1 flex-col overflow-hidden rounded-2xl bg-white ring-2 ring-[#c4dbf5]">
            <span className="bg-[#0a4296] px-4 py-2 text-[20px] font-extrabold text-white">{open.web}</span>
            <span className="m-4 h-[14px] w-3/4 rounded-full bg-[#e3ecf9]" />
            <span className="mx-4 h-[14px] w-1/2 rounded-full bg-[#e3ecf9]" />
            <span className="m-4 mt-auto flex items-center gap-2 self-end rounded-full bg-[#4f1d9e] px-5 py-3 text-[20px] font-extrabold text-white">
              <ChatCircleDots size={28} weight="fill" />
              {open.webAsk}
            </span>
          </div>
          <div className="flex flex-1 flex-col overflow-hidden rounded-2xl bg-[#efeae2] ring-2 ring-[#c4dbf5]">
            <span className="flex items-center gap-2 bg-[#0b6b50] px-4 py-2 text-[20px] font-extrabold text-white">
              <WhatsappLogo size={28} weight="fill" />
              {open.whatsapp}
            </span>
            <div className="flex flex-1 flex-col justify-center p-4">
              <Said>{open.hello}</Said>
            </div>
          </div>
        </ScreenPanel>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <ScreenPanel x={594} title={language.title} tone="#4f1d9e">
          <div className="flex flex-1 flex-col justify-center gap-5">
            <span className="flex size-[120px] items-center justify-center self-center rounded-full bg-[#4f1d9e] text-white">
              <Robot size={70} weight="fill" />
            </span>
            <span className="text-center text-[26px] font-extrabold text-[#4a5a78]">{language.prompt}</span>
            {language.options.map((option, i) => (
              <span key={option} className={`rounded-2xl py-5 text-center text-[30px] font-extrabold ${i === 0 ? "bg-[#4f1d9e] text-white" : "bg-white text-[#4f1d9e] ring-[3px] ring-[#4f1d9e]"}`}>{option}</span>
            ))}
          </div>
        </ScreenPanel>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <ScreenPanel x={1128} title={ask.title} tone="#15700d">
          <span className="text-[22px] font-extrabold text-[#4a5a78]">{ask.prompt}</span>
          {ask.topics.map((topic) => (
            <span key={topic} className="flex flex-1 items-center rounded-full bg-white px-6 text-[23px] font-extrabold text-[#15700d] ring-2 ring-[#15700d]">{topic}</span>
          ))}
          <span className="mt-2 rounded-xl bg-white px-5 py-3 text-[21px] font-semibold text-[#4a5a78] ring-2 ring-[#c4dbf5]">{ask.input}</span>
        </ScreenPanel>
      </FinanceReveal>
      {[2, 3].map((from) => (
        <FinanceReveal key={from} show={beat >= from}>
          <ArrowRight size={44} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 60 + (from - 1) * 534 - 47, top: 498 }} />
        </FinanceReveal>
      ))}
      <p className="m-0 flex items-center justify-center text-[22px] font-extrabold text-[#b23f00]" style={at(60, 830, 1552, 40)}>{AI_ASK.sample}</p>
    </RefSlide>
  )
}
