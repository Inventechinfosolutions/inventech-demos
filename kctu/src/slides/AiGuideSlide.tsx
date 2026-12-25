import { AI_GUIDE } from "@/content/facts"
import { Said, ScreenPanel } from "@/components/chat"
import { FinanceReveal } from "@/components/finance"
import { Banner } from "@/components/flow"
import { RefSlide } from "@/components/refSlide"
import { ArrowRight, FilePdf, Link, PlayCircle, Star } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const FILE_ICONS = [FilePdf, Link, PlayCircle]
const NOTE = "m-0 mt-auto text-center text-[19px] leading-[25px] font-extrabold text-[#4a5a78]"

export function AiGuideSlide({ beat }: { beat: number }) {
  const { understand, guide, resume } = AI_GUIDE
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={AI_GUIDE.titleRight} subtitle={AI_GUIDE.subtitle} highlight={AI_GUIDE.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <ScreenPanel x={60} title={understand.title} tone="#0a4296">
          <Said me>{understand.ask}</Said>
          <Said>{understand.answer}</Said>
          {understand.files.map((file, i) => {
            const Icon = FILE_ICONS[i]
            return (
            <span key={file} className="flex items-center gap-3 rounded-xl bg-white px-4 py-2 text-[21px] font-extrabold text-[#0a4296] ring-2 ring-[#c4dbf5]">
              <Icon size={30} weight="duotone" />
              {file}
            </span>
            )
          })}
          <p className={NOTE}>{understand.note}</p>
        </ScreenPanel>
      </FinanceReveal>
      <FinanceReveal show={beat >= 2}>
        <ScreenPanel x={594} title={guide.title} tone="#4f1d9e">
          <Said me>{guide.ask}</Said>
          {guide.steps.map((step, i) => (
            <span key={step} className="flex items-center gap-4 rounded-xl bg-white px-4 py-3 text-[22px] font-extrabold text-[#0b1f55] shadow-[0_4px_12px_rgba(11,31,85,0.10)]">
              <span className="flex size-[38px] shrink-0 items-center justify-center rounded-full bg-[#4f1d9e] text-white">{i + 1}</span>
              {step}
            </span>
          ))}
          <span className="mt-auto text-[20px] font-extrabold text-[#4a5a78]">{guide.also}</span>
          <div className="flex flex-wrap gap-2">
            {guide.topics.map((topic) => (
              <span key={topic} className="rounded-full px-4 py-1 text-[19px] font-extrabold text-[#4f1d9e] ring-2 ring-[#4f1d9e]">{topic}</span>
            ))}
          </div>
        </ScreenPanel>
      </FinanceReveal>
      <FinanceReveal show={beat >= 3}>
        <ScreenPanel x={1128} title={resume.title} tone="#15700d">
          <Said>{resume.welcome}</Said>
          <Said me>{resume.reply}</Said>
          <div className="mt-4 flex flex-col items-center gap-2 rounded-xl bg-white py-4 ring-2 ring-[#c4dbf5]">
            <span className="text-[21px] font-extrabold text-[#0b1f55]">{resume.rate}</span>
            <span className="flex gap-2 text-[#d99a0b]">
              {[0, 1, 2, 3, 4].map((n) => <Star key={n} size={38} weight={n < 4 ? "fill" : "regular"} />)}
            </span>
          </div>
          <p className={NOTE}>{resume.note}</p>
        </ScreenPanel>
      </FinanceReveal>
      {[2, 3].map((from) => (
        <FinanceReveal key={from} show={beat >= from}>
          <ArrowRight size={44} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: 60 + (from - 1) * 534 - 47, top: 498 }} />
        </FinanceReveal>
      ))}
      <FinanceReveal show={beat >= 4}>
        <Banner text={AI_GUIDE.banner} y={822} />
      </FinanceReveal>
    </RefSlide>
  )
}
