/** Marks a slide whose scope the RFP places in a later release. Sits in the free space between the two header logos. */
import { RELEASE_TAGS, type SlideId } from "@/content/facts"
import { CalendarBlank } from "@/lib/icons"

export function ReleaseTag({ slide }: { slide: SlideId }) {
  const label = (RELEASE_TAGS as Partial<Record<SlideId, string>>)[slide]
  if (!label) return null
  return (
    <div className="pointer-events-none absolute top-[14px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#4f1d9e] px-4 py-1.5 text-[15px] font-extrabold whitespace-nowrap text-white shadow-sm">
      <CalendarBlank size={18} weight="fill" />
      {label}
    </div>
  )
}
