/** Numbered bar under the stage for jumping straight to a slide. Sits outside the 1440×810 stage. */
import { SLIDES, type SlideId } from "@/content/facts"
import { cn } from "@/lib/utils"

export function SlideIndex({ current, height, onSelect }: { current: SlideId; height: number; onSelect: (id: SlideId) => void }) {
  return (
    <nav aria-label="Slide index" className="absolute inset-x-0 bottom-0 flex flex-wrap content-center items-center justify-center gap-1 px-2" style={{ height }}>
      {SLIDES.map((item, i) => (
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
            "h-7 min-w-7 cursor-pointer rounded-md px-1 text-[13px] font-bold tabular-nums",
            item.id === current ? "bg-[#f4b400] text-[#2a1614]" : "bg-white/12 text-white/80 hover:bg-white/30 hover:text-white",
          )}
        >
          {i + 1}
        </button>
      ))}
    </nav>
  )
}
