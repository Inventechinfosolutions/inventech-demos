import { NAV, type NavId } from "@/content/facts"

export function PlaceholderPage({ id }: { id: NavId }) {
  const label = NAV.find((item) => item.id === id)?.label ?? id
  return (
    <div className="flex min-h-0 flex-1 items-center justify-center p-8">
      <div className="max-w-md rounded-3xl border border-dashed border-leaf/30 bg-card px-8 py-10 text-center shadow-[0_12px_28px_rgba(10,61,46,0.06)]">
        <p className="text-[11px] font-bold tracking-[0.16em] text-leaf uppercase">Coming next</p>
        <h2 className="mt-3 text-2xl font-bold text-ink">{label}</h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          Layout matches the overview design system. Detailed content for this section will be filled when the simplified pack is provided.
        </p>
      </div>
    </div>
  )
}
