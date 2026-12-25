import { RECORDS } from "@/content/facts"
import { FinanceReveal } from "@/components/finance"
import { FlowCards } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { MagnifyingGlass, Megaphone, Stack, UploadSimple, UsersThree } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 36, subtitleSize: 25 }
const ICONS = [UploadSimple, Megaphone, MagnifyingGlass, Stack]

export function RecordsSlide({ beat }: { beat: number }) {
  return (
    <RefSlide titleLeft="Karnataka MSME Portal –" titleRight={RECORDS.titleRight} subtitle={RECORDS.subtitle} highlight={RECORDS.highlight} layout={LAYOUT}>
      <FlowCards cards={RECORDS.cards} icons={ICONS} beat={beat} y={240} h={420} />
      <FinanceReveal show={beat >= 5}>
        <p className="m-0 flex items-center justify-center gap-4 text-[27px] font-extrabold text-[#0b1f55]" style={at(60, 682, 1552, 44)}>
          {RECORDS.groupsTitle}
          <span className="rounded-full bg-[#fff0e5] px-4 text-[18px] leading-[30px] text-[#b23f00] ring-2 ring-[#d9540a]">{RECORDS.sample}</span>
        </p>
        {RECORDS.groups.map(([kind, name], i) => (
          <div key={kind} className="flex items-center gap-5 rounded-[22px] bg-white px-6 shadow-[0_10px_26px_rgba(11,31,85,0.12)]" style={at(60 + i * 524, 740, 504, 140)}>
            <UsersThree size={60} weight="duotone" className="shrink-0 text-[#15700d]" />
            <span className="min-w-0 flex-1">
              <span className="block text-[18px] font-extrabold text-[#4a5a78]">{kind}</span>
              <span className="block text-[24px] leading-[30px] font-extrabold text-[#0b1f55]">{name}</span>
            </span>
            <span className="rounded-xl bg-[#15700d] px-5 py-2 text-[20px] font-extrabold text-white">{RECORDS.join}</span>
          </div>
        ))}
      </FinanceReveal>
    </RefSlide>
  )
}
