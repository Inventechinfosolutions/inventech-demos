import { CornersOut, Question, SquaresFour } from "@/lib/icons"
import { DeckFooter } from "@/components/DeckFooter"
import { SlideViewport } from "@/components/SlideViewport"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { usePresenter } from "@/hooks/usePresenter"
import { SCENES, slideLabel } from "@/lib/deck"
import { cn } from "@/lib/utils"
import { CoverScene } from "@/scenes/CoverScene"
import { CompanyScene } from "@/scenes/CompanyScene"
import { GlanceScene } from "@/scenes/GlanceScene"
import { ApplicantScene } from "@/scenes/ApplicantScene"
import { ContextScene } from "@/scenes/ContextScene"
import { SourcingScene } from "@/scenes/SourcingScene"
import { RampScene } from "@/scenes/RampScene"
import { ProcessScene } from "@/scenes/ProcessScene"
import { MachineryScene } from "@/scenes/MachineryScene"
import { BalanceScene } from "@/scenes/BalanceScene"
import { LandScene } from "@/scenes/LandScene"
import { EnvironmentScene } from "@/scenes/EnvironmentScene"
import { ManpowerScene } from "@/scenes/ManpowerScene"
import { ScheduleScene } from "@/scenes/ScheduleScene"
import { CostScene } from "@/scenes/CostScene"
import { FinanceScene } from "@/scenes/FinanceScene"
import { SummaryScene } from "@/scenes/SummaryScene"

const toggleFullscreen = () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {})
  else document.exitFullscreen().catch(() => {})
}

function SceneBody({ id, beat }: { id: string; beat: number }) {
  switch (id) {
    case "cover":
      return <CoverScene beat={beat} />
    case "company":
      return <CompanyScene beat={beat} />
    case "glance":
      return <GlanceScene beat={beat} />
    case "applicant":
      return <ApplicantScene beat={beat} />
    case "context":
      return <ContextScene beat={beat} />
    case "sourcing":
      return <SourcingScene beat={beat} />
    case "ramp":
      return <RampScene beat={beat} />
    case "process":
      return <ProcessScene beat={beat} />
    case "machinery":
      return <MachineryScene beat={beat} />
    case "balance":
      return <BalanceScene beat={beat} />
    case "land":
      return <LandScene beat={beat} />
    case "environment":
      return <EnvironmentScene beat={beat} />
    case "manpower":
      return <ManpowerScene beat={beat} />
    case "schedule":
      return <ScheduleScene beat={beat} />
    case "cost":
      return <CostScene beat={beat} />
    case "finance":
      return <FinanceScene beat={beat} />
    case "summary":
      return <SummaryScene beat={beat} />
    default:
      return null
  }
}

export default function App() {
  const p = usePresenter()
  const scene = SCENES[p.slide]

  return (
    <div
      className="flex h-full flex-col bg-background"
      onClick={() => p.next()}
      onDoubleClick={(e) => {
        e.preventDefault()
        toggleFullscreen()
      }}
    >
      {scene.id !== "cover" && scene.id !== "summary" ? (
        <header
          className="no-print relative isolate z-20 flex h-12 shrink-0 items-center gap-2 overflow-hidden bg-linear-to-r from-navy-deep via-navy to-navy-mid px-2.5 text-white sm:h-14 sm:gap-3 sm:px-4"
          onClick={(e) => e.stopPropagation()}
          onDoubleClick={(e) => e.stopPropagation()}
        >
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-linear-to-r from-teal-bright via-gold to-coral" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-bold tracking-[0.16em] text-teal-bright uppercase">{scene.kicker}</p>
            <p className="truncate font-display text-sm font-bold sm:text-base">{scene.title}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <Button type="button" variant="ghost" size="icon" className="size-8 text-white hover:bg-white/10" onClick={() => p.setOverview(true)} aria-label="Overview">
              <SquaresFour weight="bold" className="size-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon" className="size-8 text-white hover:bg-white/10" onClick={() => p.setHelp(true)} aria-label="Help">
              <Question weight="bold" className="size-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon" className="size-8 text-white hover:bg-white/10" onClick={toggleFullscreen} aria-label="Fullscreen">
              <CornersOut weight="bold" className="size-4" />
            </Button>
          </div>
        </header>
      ) : null}

      <main className="min-h-0 flex-1">
        <SlideViewport>
          <div
            className={cn(
              "h-full",
              scene.id === "cover" || scene.id === "summary"
                ? ""
                : "rounded-3xl border border-teal/20 bg-linear-to-br from-white via-[#f7fcfd] to-teal-soft/40 p-5 shadow-[0_18px_40px_rgba(8,126,139,0.12)] sm:p-6",
            )}
          >
            <SceneBody id={scene.id} beat={p.beat} />
          </div>
        </SlideViewport>
      </main>

      <DeckFooter slide={p.slide} beat={p.beat} scene={scene} onGoTo={p.goTo} onPrev={p.prev} onNext={p.next} />

      <Dialog open={p.overview} onOpenChange={p.setOverview}>
        <DialogContent className="max-h-[85vh] max-w-3xl overflow-auto" onClick={(e) => e.stopPropagation()}>
          <DialogTitle>Slide overview</DialogTitle>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {SCENES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={cn(
                  "rounded-xl border px-3 py-3 text-left transition",
                  index === p.slide ? "border-teal bg-secondary" : "border-line hover:border-teal/40",
                )}
                onClick={() => p.goTo(index, 0)}
              >
                <span className="text-[11px] font-bold tracking-wide text-slate uppercase">{slideLabel(index)}</span>
                <p className="mt-1 text-sm font-semibold text-navy">{item.title}</p>
                <p className="mt-1 text-[11px] text-slate">{item.source}</p>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={p.help} onOpenChange={p.setHelp}>
        <DialogContent className="max-w-lg" onClick={(e) => e.stopPropagation()}>
          <DialogTitle>Presenter controls</DialogTitle>
          <ul className="mt-3 space-y-2 text-sm text-ink">
            <li>
              <kbd className="rounded bg-surface px-1.5 py-0.5 text-xs">→</kbd> / click — next beat or slide
            </li>
            <li>
              <kbd className="rounded bg-surface px-1.5 py-0.5 text-xs">←</kbd> — previous
            </li>
            <li>
              <kbd className="rounded bg-surface px-1.5 py-0.5 text-xs">O</kbd> / Esc — overview
            </li>
            <li>
              <kbd className="rounded bg-surface px-1.5 py-0.5 text-xs">F</kbd> — fullscreen
            </li>
            <li>
              <kbd className="rounded bg-surface px-1.5 py-0.5 text-xs">?</kbd> — help
            </li>
          </ul>
        </DialogContent>
      </Dialog>
    </div>
  )
}
