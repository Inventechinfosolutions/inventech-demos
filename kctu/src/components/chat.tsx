/** Presenter-size chat bubble and scheme result. Positions are in the 1672×941 space used by `RefSlide`. */
import { at } from "@/components/refSlide"
import { ArrowSquareOut, CheckCircle, Robot, User } from "@/lib/icons"

export function ChatBubble({ from, name, text, y, h }: { from: "user" | "bot"; name: string; text: string; y: number; h: number }) {
  const bot = from === "bot"
  const Icon = bot ? Robot : User
  return (
    <div className="flex items-center gap-4" style={at(60, y, 830, h)}>
      <span className="flex size-[68px] shrink-0 items-center justify-center rounded-full text-white" style={{ background: bot ? "#0a4296" : "#d9540a" }}>
        <Icon size={40} weight="fill" />
      </span>
      <p className="m-0 flex h-full flex-1 flex-col justify-center rounded-[22px] px-6 text-[23px] leading-[31px] font-semibold text-[#10192f]" style={{ background: bot ? "#e8f2fd" : "#fff3e6" }}>
        <strong className="font-extrabold text-[#0b1f55]">{name}</strong>
        <span className="whitespace-pre-line">{text.trim()}</span>
      </p>
    </div>
  )
}

export function SchemeCard({ name, points, lead, link, y }: { name: string; points: readonly string[]; lead: string; link: string; y: number }) {
  return (
    <div className="flex flex-col justify-center gap-1.5 rounded-[22px] border-l-[10px] border-[#15700d] bg-white px-7 shadow-[0_10px_28px_rgba(11,31,85,0.12)]" style={at(940, y, 672, 190)}>
      <p className="m-0 text-[30px] font-extrabold text-[#15700d]">{name}</p>
      {points.map((point) => (
        <p key={point} className="m-0 flex items-center gap-3 text-[22px] font-bold whitespace-nowrap text-[#10192f]">
          <CheckCircle size={26} weight="fill" className="text-[#15800d]" />
          {point}
        </p>
      ))}
      <p className="m-0 flex items-center gap-2 text-[21px] font-semibold whitespace-nowrap text-[#4a5a78]">
        {lead} <span className="font-extrabold text-[#0a4296] underline">{link}</span>
        <ArrowSquareOut size={24} className="text-[#0a4296]" />
      </p>
    </div>
  )
}
