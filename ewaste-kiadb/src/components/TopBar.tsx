import { MapPin } from "@/lib/icons"
import { PROJECT } from "@/content/facts"
import { asset } from "@/lib/asset"

export function TopBar() {
  return (
    <header className="relative flex h-[52px] shrink-0 items-center gap-4 overflow-hidden border-b border-[#d5e8dc] bg-linear-to-r from-[#dff3e4] via-[#f4fbf6] to-[#eaf7ee] px-5">
      <h1 className="relative z-10 shrink-0 text-[15px] font-bold tracking-tight text-[#1f6b3a]">{PROJECT.title}</h1>

      <div className="relative z-10 ml-auto mr-20 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-ink shadow-[0_4px_14px_rgba(15,60,40,0.12)]">
        <MapPin weight="fill" className="size-3.5 shrink-0 text-leaf" />
        <span>{PROJECT.locationShort}</span>
      </div>

      <img
        src={asset("/ref/header-decor.png", 2)}
        alt=""
        className="pointer-events-none absolute top-1/2 right-1 h-11 w-auto -translate-y-1/2 object-contain"
      />
    </header>
  )
}
