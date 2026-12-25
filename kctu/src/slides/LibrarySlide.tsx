import { LIBRARY } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { at, RefSlide } from "@/components/refSlide"
import { FileText, Gavel, ImageSquare, Lock, MagnifyingGlass, Stack, Video } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const ICONS = [FileText, Gavel, Lock, Stack, ImageSquare, Video]

export function LibrarySlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={LIBRARY.titleRight} subtitle={LIBRARY.subtitle} highlight={LIBRARY.highlight} layout={LAYOUT}>
      <FinanceReveal show={beat >= 1}>
        <div className="flex flex-col gap-4 rounded-[24px] border-2 border-[#c4dbf5] bg-[#f6f9fe] px-8 py-5 shadow-[0_14px_34px_rgba(11,31,85,0.12)]" style={at(60, 240, 1552, 666)}>
          <div className="flex items-center gap-4">
            <span className="flex flex-1 items-center gap-3 rounded-xl bg-white px-5 py-3 text-[23px] font-semibold text-[#4a5a78] ring-2 ring-[#c4dbf5]">
              <MagnifyingGlass size={28} weight="bold" />
              {LIBRARY.search}
            </span>
            <span className="rounded-full bg-[#fff0e5] px-4 py-1 text-[18px] font-extrabold text-[#b23f00] ring-2 ring-[#d9540a]">{LIBRARY.sample}</span>
          </div>
          <div className="flex justify-between">
            {LIBRARY.tabs.map((tab, i) => (
              <span key={tab} className={`rounded-full px-5 py-2 text-[21px] font-extrabold whitespace-nowrap ${i === 0 ? "bg-[#0a4296] text-white" : "bg-white text-[#0a4296] ring-2 ring-[#c4dbf5]"}`}>{tab}</span>
            ))}
          </div>
          <FinanceReveal show={beat >= 2}>
            <div className="grid grid-cols-2 gap-4">
              {LIBRARY.files.map((file, i) => {
                const Icon = ICONS[i]
                const locked = i === 2
                return (
                  <div key={file.name} className={`flex h-[124px] items-center gap-4 rounded-2xl px-5 ${locked ? "bg-[#fff6ef] ring-2 ring-[#d9540a]" : "bg-white shadow-[0_6px_18px_rgba(11,31,85,0.10)]"}`}>
                    <Icon size={56} weight="duotone" className={`shrink-0 ${locked ? "text-[#b23f00]" : "text-[#0a4296]"}`} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[24px] font-extrabold text-[#0b1f55]">{file.name}</span>
                      <span className={`block text-[18px] font-bold ${locked ? "text-[#b23f00]" : "text-[#4a5a78]"}`}>{file.type}</span>
                    </span>
                    <span className={`rounded-full px-3 py-1 text-[17px] font-extrabold whitespace-nowrap ${locked ? "bg-[#d9540a] text-white" : "bg-[#eef5fe] text-[#0a4296]"}`}>{file.tag}</span>
                  </div>
                )
              })}
            </div>
          </FinanceReveal>
          <p className="m-0 mt-auto text-center text-[23px] font-extrabold text-[#0b1f55]">{LIBRARY.note}</p>
        </div>
      </FinanceReveal>
    </RefSlide>
  )
}
