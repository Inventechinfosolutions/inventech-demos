import { AREA_BUILDINGS, AREA_SUMMARY, PROJECT } from "@/content/facts"
import { Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { MapPin, TreeStructure } from "@/lib/icons"

export function LandScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(10)} title="Land Requirement & Area Statement" kicker="Layout of the project" />

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <Reveal beat={beat} at={0} className="space-y-3 lg:col-span-4">
          <article className="relative overflow-hidden rounded-3xl border border-navy/20 bg-linear-to-br from-navy-deep via-navy to-navy-mid p-5 text-white shadow-[0_18px_40px_rgba(7,24,38,0.28)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(360px_200px_at_100%_0%,rgba(47,158,107,0.3),transparent_55%)]" />
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-teal-bright uppercase">
              <MapPin weight="bold" className="size-3.5" />
              Land area
            </p>
            <p className="mt-3 font-display text-5xl font-bold tabular-nums">{PROJECT.landAcres}</p>
            <p className="mt-1 text-lg text-white/75">acres · {PROJECT.landSqm} sq.m</p>
            <p className="mt-3 text-sm text-white/70">
              {PROJECT.landGuntas} · {PROJECT.landSqft} sq.ft · {PROJECT.landHectares} ha
            </p>
            <p className="mt-4 rounded-xl bg-amber/20 px-3 py-2 text-xs leading-5 text-gold ring-1 ring-amber/30">
              Land value ₹{PROJECT.landCostCr} crore contributed in kind (31% of project cost).
            </p>
          </article>

          <article className="rounded-3xl border border-amber/30 bg-linear-to-br from-amber-soft to-white p-4">
            <p className="text-sm font-bold text-navy">Coverage summary</p>
            <div className="mt-3 space-y-2">
              {[
                { label: "Covered buildings", value: AREA_SUMMARY.coveredBuildings, tone: "bg-teal" },
                { label: "Other structures", value: AREA_SUMMARY.otherStructures, tone: "bg-sky" },
                { label: "Ground coverage", value: AREA_SUMMARY.groundCoverage, tone: "bg-coral" },
                { label: "Green belt", value: AREA_SUMMARY.greenBelt, tone: "bg-green" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-2 rounded-xl bg-white/80 px-3 py-2 ring-1 ring-amber/15">
                  <span className={`mt-1.5 size-2 shrink-0 rounded-full ${item.tone}`} />
                  <div>
                    <p className="text-[10px] font-bold tracking-wide text-slate uppercase">{item.label}</p>
                    <p className="text-sm font-semibold text-navy">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </Reveal>

        <div className="flex min-h-0 flex-col gap-3 lg:col-span-8">
          <Reveal beat={beat} at={1}>
            <section className="relative overflow-hidden rounded-3xl border border-teal/20 bg-linear-to-br from-teal-soft/70 via-white to-green-soft/60 p-4 shadow-[0_12px_28px_rgba(8,126,139,0.08)]">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                  <TreeStructure weight="bold" className="size-4 text-teal" />
                  Schematic layout
                </p>
                <p className="text-[10px] font-bold tracking-wide text-slate uppercase">{AREA_SUMMARY.schematicNote}</p>
              </div>
              <div className="mt-3 grid grid-cols-6 gap-2">
                <div className="col-span-2 rounded-xl border border-teal/30 bg-teal-soft p-2.5 text-[11px] font-bold text-teal">Receiving 420</div>
                <div className="col-span-2 rounded-xl border border-sky/30 bg-sky-soft p-2.5 text-[11px] font-bold text-sky">Dismantling 480</div>
                <div className="col-span-2 rounded-xl border border-violet/30 bg-violet-soft p-2.5 text-[11px] font-bold text-violet">Mechanical 560</div>
                <div className="col-span-2 rounded-xl border border-coral/30 bg-coral-soft p-2.5 text-[11px] font-bold text-coral">PCB 200</div>
                <div className="col-span-2 rounded-xl border border-green/30 bg-green-soft p-2.5 text-[11px] font-bold text-green">Finished goods 300</div>
                <div className="col-span-2 rounded-xl border border-amber/40 bg-amber-soft p-2.5 text-[11px] font-bold text-[#8a6210]">Hazardous shed 120</div>
                <div className="col-span-3 rounded-xl border border-green/40 bg-green p-2.5 text-[11px] font-bold text-white">Green belt 2,604 · 33% norm</div>
                <div className="col-span-3 rounded-xl border border-navy/20 bg-navy/5 p-2.5 text-[11px] font-bold text-navy">Yard / roads / setbacks</div>
              </div>
            </section>
          </Reveal>

          <Reveal beat={beat} at={2} className="min-h-0 flex-1">
            <section className="flex h-full flex-col overflow-hidden rounded-3xl border border-sky/20 bg-white p-4 shadow-[0_12px_28px_rgba(47,125,209,0.07)]">
              <p className="text-sm font-bold text-navy">Area statement — covered components (sq.m)</p>
              <div className="mt-3 grid min-h-0 flex-1 gap-1.5 overflow-auto sm:grid-cols-2">
                {AREA_BUILDINGS.map((row) => (
                  <div key={row.component} className="flex items-center justify-between gap-2 rounded-xl bg-mist/80 px-3 py-2 ring-1 ring-line/60">
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-bold text-navy">{row.component}</p>
                      <p className="text-[10px] text-slate">{row.remarks}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-navy px-2 py-0.5 text-[11px] font-bold text-gold tabular-nums">{row.area}</span>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </div>

      <SourceNote>Source: Layout (p.13–14). Plot dimensions are assumed/schematic; fit to survey sketch and sanctioned plan. Not a surveyed site plan.</SourceNote>
    </div>
  )
}
