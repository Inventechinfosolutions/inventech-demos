/** The strip that follows one illustrative business across a topic. Laid out in `RefSlide` space. */
import { at } from "@/components/refSlide"

export function StoryStrip({ step, steps }: { step: number; steps: readonly string[] }) {
  return (
    <div className="flex items-center gap-5 rounded-full bg-[#f3effc] px-3 ring-2 ring-[#d5c8f4]" style={at(60, 878, 1552, 54)}>
      <span className="rounded-full bg-[#4f1d9e] px-5 py-1 text-[19px] font-extrabold whitespace-nowrap text-white">Illustrative story</span>
      <span className="flex items-center gap-2">
        {steps.map((text, i) => (
          <span key={text} className={`flex size-[34px] items-center justify-center rounded-full text-[18px] font-extrabold ${i + 1 === step ? "bg-[#4f1d9e] text-white" : i + 1 < step ? "bg-[#cbb9f2] text-[#2f1065]" : "bg-white text-[#8a7bb5] ring-2 ring-[#d5c8f4]"}`}>
            {i + 1}
          </span>
        ))}
      </span>
      <span className="text-[25px] font-extrabold whitespace-nowrap text-[#2f1065]">{steps[step - 1]}</span>
    </div>
  )
}
