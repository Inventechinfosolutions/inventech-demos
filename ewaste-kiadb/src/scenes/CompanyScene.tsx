import { APPLICANT, COMPANY_CLIENT_SLOTS, COMPANY_HIGHLIGHT_SLOTS, COMPANY_OVERVIEW } from "@/content/facts"
import { QualifierChip, Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { Buildings, Handshake, IdentificationCard, MapPin, UsersThree } from "@/lib/icons"
import { cn } from "@/lib/utils"

const SLOT_TONES = [
  "border-teal/30 bg-teal-soft/70",
  "border-green/30 bg-green-soft/70",
  "border-sky/30 bg-sky-soft/70",
  "border-violet/30 bg-violet-soft/70",
  "border-coral/30 bg-coral-soft/70",
  "border-amber/35 bg-amber-soft/80",
] as const

export function CompanyScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <SlideHeader number={slideLabel(1)} title="Company & Clients" kicker="About Inventech · placeholder slide" />

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <Reveal beat={beat} at={0} className="lg:col-span-5">
          <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy/20 bg-linear-to-br from-navy-deep via-navy to-navy-mid p-5 text-white shadow-[0_18px_40px_rgba(7,24,38,0.28)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(380px_200px_at_100%_0%,rgba(18,181,196,0.35),transparent_55%)]" />
            <div className="relative flex h-full flex-col">
              <p className="inline-flex items-center gap-2 rounded-full bg-teal-bright/15 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-teal-bright uppercase ring-1 ring-teal-bright/30">
                <IdentificationCard weight="bold" className="size-3.5" />
                Company
              </p>
              <h2 className="mt-4 font-display text-2xl leading-tight font-bold">{APPLICANT.name}</h2>
              <p className="mt-2 text-sm leading-6 text-white/80">{COMPANY_OVERVIEW.tagline}</p>

              <dl className="mt-5 grid gap-2.5 text-sm">
                <div className="rounded-xl bg-white/8 px-3 py-2.5 ring-1 ring-white/10">
                  <dt className="text-[10px] font-bold tracking-wide text-teal-bright uppercase">Incorporated</dt>
                  <dd className="mt-1">{APPLICANT.incorporated}</dd>
                </div>
                <div className="rounded-xl bg-white/8 px-3 py-2.5 ring-1 ring-white/10">
                  <dt className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-teal-bright uppercase">
                    <MapPin weight="bold" className="size-3" />
                    Registered office
                  </dt>
                  <dd className="mt-1 text-[12px] leading-5 text-white/90">{APPLICANT.registeredOffice}</dd>
                </div>
                <div className="rounded-xl bg-white/8 px-3 py-2.5 ring-1 ring-white/10">
                  <dt className="text-[10px] font-bold tracking-wide text-teal-bright uppercase">Current lines of business</dt>
                  <dd className="mt-1 text-[12px] leading-5 text-white/90">{APPLICANT.mainBusiness}</dd>
                </div>
              </dl>

              <div className="mt-auto pt-4">
                <div className="rounded-xl border border-dashed border-white/25 bg-white/5 px-3 py-3">
                  <p className="text-[10px] font-bold tracking-wide text-gold uppercase">Placeholder</p>
                  <p className="mt-1 text-xs leading-5 text-white/70">{COMPANY_OVERVIEW.aboutPlaceholder}</p>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="flex min-h-0 flex-col gap-3 lg:col-span-7">
          <Reveal beat={beat} at={1}>
            <section className="rounded-3xl border border-teal/20 bg-linear-to-br from-white via-teal-soft/30 to-sky-soft/40 p-4 shadow-[0_12px_28px_rgba(8,126,139,0.08)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                  <Buildings weight="bold" className="size-4 text-teal" />
                  Company highlights
                </p>
                <QualifierChip value="to-verify" />
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {COMPANY_HIGHLIGHT_SLOTS.map((slot, index) => (
                  <div
                    key={slot.id}
                    className={cn(
                      "rounded-2xl border border-dashed px-3 py-3",
                      SLOT_TONES[index % SLOT_TONES.length],
                    )}
                  >
                    <p className="text-[10px] font-bold tracking-[0.12em] text-slate uppercase">{slot.label}</p>
                    <p className="mt-2 text-sm font-semibold text-navy/55">{slot.placeholder}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal beat={beat} at={2} className="min-h-0 flex-1">
            <section className="flex h-full min-h-0 flex-col rounded-3xl border border-amber/30 bg-linear-to-br from-amber-soft/60 via-white to-coral-soft/40 p-4 shadow-[0_12px_28px_rgba(227,162,26,0.08)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                  <Handshake weight="bold" className="size-4 text-[#9a6a08]" />
                  Clients & engagements
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#8a6210] uppercase">
                  <UsersThree weight="bold" className="size-3" />
                  Details to follow
                </span>
              </div>
              <div className="mt-3 grid min-h-0 flex-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                {COMPANY_CLIENT_SLOTS.map((slot, index) => (
                  <article
                    key={slot.id}
                    className={cn(
                      "flex min-h-[6.5rem] flex-col rounded-2xl border border-dashed bg-white/80 px-3 py-3",
                      SLOT_TONES[index % SLOT_TONES.length],
                    )}
                  >
                    <p className="text-[10px] font-bold tracking-[0.12em] text-slate uppercase">{slot.label}</p>
                    <p className="mt-2 text-sm font-bold text-navy/45">{slot.placeholder}</p>
                    <p className="mt-auto pt-2 text-[10px] leading-4 text-slate">{slot.hint}</p>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </div>

      <SourceNote>
        Company identity from the project report (p.10–12). Narrative, sector focus, client names and logos are placeholders — replace when detailed content is provided. Do not invent client lists.
      </SourceNote>
    </div>
  )
}
