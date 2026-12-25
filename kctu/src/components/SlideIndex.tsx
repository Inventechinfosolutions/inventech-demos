/** One scrolling row under the stage for jumping straight to a slide: separator slides show their section name, the rest are dots. Sits outside the 1440×810 stage. */
import { useEffect, useLayoutEffect, useRef } from "react"
import { SLIDES, type DividerId, type SlideId } from "@/content/facts"
import { cn } from "@/lib/utils"

/** Short names, so the bar stays compact. */
const SECTIONS: Record<DividerId, string> = {
  "topic-about": "About",
  "topic-benefits": "Benefits",
  "topic-cms": "Content",
  "topic-registration": "Registration",
  "topic-profile": "Profile",
  "topic-services": "Service Hub",
  "topic-schemes": "Schemes",
  "topic-finance": "Finance",
  "topic-linkages": "BDSP",
  "topic-connect": "SME Connect",
  "topic-directories": "Directories",
  "topic-circular": "Circular Economy",
  "topic-awards": "Awards",
  "topic-brand": "Brand Karnataka",
  "topic-ramp": "RAMP",
  "topic-events": "RAMP Events",
  "topic-funds": "RAMP Funds",
  "topic-tools": "Forms",
  "topic-grievance": "Grievance",
  "topic-dpr": "DPR",
  "topic-assistant": "AI Assistant",
  "topic-integrations": "Integrations",
  "topic-notifications": "Notifications",
  "topic-admin": "Admin",
  "topic-security": "Security",
  "topic-plan": "Plan",
  "topic-appendix": "Appendix",
}

/** `onHeight` reports how tall the bar is once wrapped, so the stage can make room for it. */
export function SlideIndex({ current, onHeight, onSelect }: { current: SlideId; onHeight: (height: number) => void; onSelect: (id: SlideId) => void }) {
  const bar = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const node = bar.current
    if (!node) return
    const observer = new ResizeObserver(() => onHeight(node.offsetHeight))
    observer.observe(node)
    return () => observer.disconnect()
  }, [onHeight])

  // Keep the current slide in the middle of the row
  useEffect(() => {
    const node = bar.current
    const active = node?.querySelector<HTMLElement>("[aria-current]")
    if (!node || !active) return
    node.scrollTo({ left: active.offsetLeft - node.clientWidth / 2 + active.offsetWidth / 2, behavior: "smooth" })
  }, [current])

  // Let an ordinary mouse wheel scroll the row sideways
  useEffect(() => {
    const node = bar.current
    if (!node) return
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
      e.preventDefault()
      node.scrollLeft += e.deltaY
    }
    node.addEventListener("wheel", onWheel, { passive: false })
    return () => node.removeEventListener("wheel", onWheel)
  }, [])

  return (
    <nav ref={bar} aria-label="Slide index" className="absolute inset-x-0 bottom-0 overflow-x-auto py-2 [scrollbar-color:rgba(255,255,255,0.35)_transparent] [scrollbar-width:thin]">
      <div className="mx-auto flex w-max items-center px-3">
        {SLIDES.map((item, i) => {
          const section = (SECTIONS as Partial<Record<SlideId, string>>)[item.id]
          const active = item.id === current
          return (
            <button
              key={item.id}
              type="button"
              title={`${i + 1} · ${item.label}`}
              aria-label={`Slide ${i + 1}: ${item.label}`}
              aria-current={active ? "page" : undefined}
              onClick={(e) => {
                // Drop focus so Space and Enter keep advancing the deck.
                e.currentTarget.blur()
                onSelect(item.id)
              }}
              className={cn(
                "group flex h-[26px] shrink-0 cursor-pointer items-center justify-center",
                section
                  ? cn("mx-1.5 rounded px-2.5 text-[12px] font-semibold whitespace-nowrap ring-1 ring-[#f4b400]/70", active ? "bg-[#f4b400] text-[#2a1614]" : "bg-white/12 text-white/85 hover:bg-white/30 hover:text-white")
                  : "w-[18px]",
              )}
            >
              {section ?? <span className={cn("rounded-full", active ? "size-[13px] bg-[#f4b400] ring-2 ring-white" : "size-[8px] bg-white/45 group-hover:size-[12px] group-hover:bg-white")} />}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
