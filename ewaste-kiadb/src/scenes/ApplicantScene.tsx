import { APPLICANT, DIRECTORS, TRACK_RECORD } from "@/content/facts"
import { Reveal, SlideHeader, SourceNote } from "@/components/SlideKit"
import { slideLabel } from "@/lib/deck"
import { IdentificationCard, TrendUp, UsersThree } from "@/lib/icons"
import { cn } from "@/lib/utils"

const SHARE_WIDTH = ["w-[74%]", "w-[25%]", "w-[1%]"] as const
const SHARE_TONE = [
  "bg-teal text-white",
  "bg-sky text-white",
  "bg-violet text-white",
] as const
const DIR_CARD = [
  "border-teal/25 bg-linear-to-br from-teal-soft to-white",
  "border-sky/25 bg-linear-to-br from-sky-soft to-white",
  "border-violet/25 bg-linear-to-br from-violet-soft to-white",
] as const

const maxRevenue = Math.max(...TRACK_RECORD.map((r) => Number(r.revenue.replace(/,/g, ""))))
const maxNetWorth = Math.max(...TRACK_RECORD.map((r) => Number(r.netWorth.replace(/,/g, ""))))

export function ApplicantScene({ beat }: { beat: number }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <SlideHeader number={slideLabel(3)} title="Applicant Profile" kicker="Promoter’s Background" />

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <Reveal beat={beat} at={0} className="lg:col-span-4">
          <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy/20 bg-linear-to-br from-navy-deep via-navy to-navy-mid p-5 text-white shadow-[0_18px_40px_rgba(7,24,38,0.28)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(380px_200px_at_100%_0%,rgba(18,181,196,0.35),transparent_55%)]" />
            <div className="relative">
              <p className="inline-flex items-center gap-2 rounded-full bg-teal-bright/15 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-teal-bright uppercase ring-1 ring-teal-bright/30">
                <IdentificationCard weight="bold" className="size-3.5" />
                Applicant
              </p>
              <h2 className="mt-4 font-display text-2xl leading-tight font-bold">{APPLICANT.name}</h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="rounded-xl bg-white/8 px-3 py-2.5 ring-1 ring-white/10">
                  <dt className="text-[10px] font-bold tracking-wide text-teal-bright uppercase">CIN / PAN</dt>
                  <dd className="mt-1 font-mono text-[12px] leading-5">
                    {APPLICANT.cin}
                    <br />
                    {APPLICANT.pan}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-white/8 px-3 py-2.5 ring-1 ring-white/10">
                    <dt className="text-[10px] font-bold tracking-wide text-teal-bright uppercase">Incorporated</dt>
                    <dd className="mt-1 text-[13px]">{APPLICANT.incorporated}</dd>
                  </div>
                  <div className="rounded-xl bg-white/8 px-3 py-2.5 ring-1 ring-white/10">
                    <dt className="text-[10px] font-bold tracking-wide text-teal-bright uppercase">Capital</dt>
                    <dd className="mt-1 text-[13px]">
                      {APPLICANT.authorisedCapital}
                      <span className="text-white/50"> / </span>
                      {APPLICANT.paidUpCapital}
                    </dd>
                  </div>
                </div>
                <div className="rounded-xl bg-white/8 px-3 py-2.5 ring-1 ring-white/10">
                  <dt className="text-[10px] font-bold tracking-wide text-teal-bright uppercase">Registered office</dt>
                  <dd className="mt-1 text-[12px] leading-5 text-white/90">{APPLICANT.registeredOffice}</dd>
                </div>
              </dl>
            </div>
          </article>
        </Reveal>

        <div className="flex min-h-0 flex-col gap-3 lg:col-span-8">
          <Reveal beat={beat} at={1}>
            <section className="rounded-3xl border border-teal/20 bg-linear-to-br from-white to-teal-soft/40 p-4 shadow-[0_12px_28px_rgba(8,126,139,0.08)]">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                  <UsersThree weight="bold" className="size-4 text-teal" />
                  Directors & shareholding
                </p>
                <p className="text-[10px] font-bold tracking-wide text-slate uppercase">Remuneration FY 2025-26 · ₹ lakh</p>
              </div>

              <div className="mt-3 flex h-4 overflow-hidden rounded-full ring-1 ring-teal/15">
                <div className="w-[74%] bg-teal" title="74%" />
                <div className="w-[25%] bg-sky" title="25%" />
                <div className="w-[1%] bg-violet" title="1%" />
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {DIRECTORS.map((d, index) => (
                  <article key={d.din} className={cn("rounded-2xl border p-3", DIR_CARD[index])}>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[12px] leading-4 font-bold text-navy">{d.name}</p>
                      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold", SHARE_TONE[index])}>
                        {d.shares.split(" ")[1]}
                      </span>
                    </div>
                    <p className="mt-2 text-[10px] text-slate">
                      DIN {d.din} · since {d.since}
                    </p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/80">
                      <div className={cn("h-full rounded-full", SHARE_TONE[index].split(" ")[0], SHARE_WIDTH[index])} />
                    </div>
                    <p className="mt-2 text-sm font-bold text-navy tabular-nums">₹{d.remLakh} lakh</p>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal beat={beat} at={2} className="min-h-0 flex-1">
            <section className="flex h-full flex-col rounded-3xl border border-green/20 bg-linear-to-br from-green-soft/50 to-white p-4 shadow-[0_12px_28px_rgba(47,158,107,0.08)]">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                  <TrendUp weight="bold" className="size-4 text-green" />
                  Track record — audited (₹ lakh)
                </p>
                <p className="text-[10px] font-bold tracking-wide text-slate uppercase">Revenue · PAT · Net worth</p>
              </div>
              <div className="mt-3 grid min-h-0 flex-1 gap-2 sm:grid-cols-4">
                {TRACK_RECORD.map((row) => {
                  const rev = Number(row.revenue.replace(/,/g, ""))
                  const nw = Number(row.netWorth.replace(/,/g, ""))
                  return (
                    <article key={row.fy} className="flex flex-col rounded-2xl border border-green/20 bg-white/90 p-3">
                      <p className="text-[10px] font-bold tracking-wide text-green uppercase">FY {row.fy}</p>
                      <p className="mt-2 text-[11px] text-slate">Revenue</p>
                      <p className="font-display text-xl font-bold text-navy tabular-nums">{row.revenue}</p>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface">
                        <div className="h-full rounded-full bg-linear-to-r from-teal to-green" style={{ width: `${Math.round((rev / maxRevenue) * 100)}%` }} />
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                        <div>
                          <p className="text-slate">PAT</p>
                          <p className="font-bold text-navy tabular-nums">{row.pat}</p>
                        </div>
                        <div>
                          <p className="text-slate">Net worth</p>
                          <p className="font-bold text-navy tabular-nums">{row.netWorth}</p>
                        </div>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface">
                        <div className="h-full rounded-full bg-violet" style={{ width: `${Math.round((nw / maxNetWorth) * 100)}%` }} />
                      </div>
                    </article>
                  )
                })}
              </div>
              <p className="mt-3 text-[11px] leading-5 text-slate">
                Main business per audited accounts: {APPLICANT.mainBusiness}. Auditor: {APPLICANT.auditor}.
              </p>
            </section>
          </Reveal>
        </div>
      </div>

      <SourceNote>Source: Promoter’s Background (p.10–12). Period labels retained as in the audited extract.</SourceNote>
    </div>
  )
}
