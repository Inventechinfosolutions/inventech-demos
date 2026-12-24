/** Numbered bar under the stage for jumping straight to a slide. Separator slides show their section name. Sits outside the 1440×810 stage. */
import { useLayoutEffect, useRef } from "react"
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

  return (
    <nav ref={bar} aria-label="Slide index" className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-1 px-2 py-2">
      {SLIDES.map((item, i) => {
        const section = (SECTIONS as Partial<Record<SlideId, string>>)[item.id]
        return (
        <button
          key={item.id}
          type="button"
          title={item.label}
          aria-label={`Slide ${i + 1}: ${item.label}`}
          aria-current={item.id === current ? "page" : undefined}
          onClick={(e) => {
            // Drop focus so Space and Enter keep advancing the deck.
            e.currentTarget.blur()
            onSelect(item.id)
          }}
          className={cn(
            "h-[22px] min-w-[22px] cursor-pointer rounded px-1 text-[11px] font-semibold tabular-nums",
            section && "ml-1.5 px-2 ring-1 ring-[#f4b400]/70",
            item.id === current ? "bg-[#f4b400] text-[#2a1614]" : "bg-white/12 text-white/80 hover:bg-white/30 hover:text-white",
          )}
        >
          {section ? `${i + 1} · ${section}` : i + 1}
        </button>
        )
      })}
    </nav>
  )
}
