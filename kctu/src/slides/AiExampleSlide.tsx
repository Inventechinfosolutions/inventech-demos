import { AI_EXAMPLE, ASSISTANT, ASSISTANT_CHAT, ASSISTANT_SCHEMES } from "@/content/facts"
import { ChatBubble, SchemeCard } from "@/components/chat"
import { FinanceReveal } from "@/components/finance"
import { at, RefSlide } from "@/components/refSlide"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const BUBBLES = [
  { y: 250, h: 132 },
  { y: 402, h: 165 },
  { y: 587, h: 100 },
  { y: 707, h: 165 },
]

export function AiExampleSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={AI_EXAMPLE.titleRight} subtitle={AI_EXAMPLE.subtitle} highlight={AI_EXAMPLE.highlight} layout={LAYOUT}>
      {ASSISTANT_CHAT.map((message, i) => (
        <FinanceReveal key={message.id} show={beat >= i + 1}>
          <ChatBubble from={message.from} name={message.name} text={message.text} {...BUBBLES[i]} />
        </FinanceReveal>
      ))}
      {ASSISTANT_SCHEMES.map((scheme, i) => (
        <FinanceReveal key={scheme.id} show={beat >= i + 5}>
          <SchemeCard name={scheme.name} points={scheme.points} lead={scheme.lead} link={scheme.link} y={250 + i * 214} />
        </FinanceReveal>
      ))}
      <p className="m-0 text-center text-[21px] font-semibold text-[#4a5a78] italic" style={at(60, 890, 1552, 30)}>
        {ASSISTANT.footnote}
      </p>
    </RefSlide>
  )
}
