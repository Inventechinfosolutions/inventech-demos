import { useEffect, useRef } from "react"
import { CaretLeft, CaretRight } from "@/lib/icons"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { SCENES, slideLabel, type SceneMeta } from "@/lib/deck"
import { cn } from "@/lib/utils"

type Props = {
  slide: number
  beat: number
  scene: SceneMeta
  onGoTo: (slide: number, beat?: number) => void
  onPrev: () => void
  onNext: () => void
}

export function DeckFooter({ slide, beat, scene, onGoTo, onPrev, onNext }: Props) {
  const beatPct = ((beat + 1) / scene.beats) * 100
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    navRef.current?.querySelector<HTMLElement>('[aria-current="step"]')?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "smooth",
    })
  }, [slide])

  return (
    <footer
      className="no-print relative z-20 flex h-12 shrink-0 items-center gap-2 bg-linear-to-r from-navy-deep via-navy to-navy-mid px-2 text-white/80 sm:h-14 sm:gap-3 sm:px-3"
      style={{ paddingBottom: "max(0px, env(safe-area-inset-bottom))" }}
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-teal-bright via-gold to-coral" />
      <nav
        ref={navRef}
        aria-label="Scenes"
        className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SCENES.map((s, i) => {
          const current = i === slide
          return (
            <button
              key={s.id}
              type="button"
              title={s.title}
              aria-current={current ? "step" : undefined}
              onClick={() => onGoTo(i, 0)}
              className={cn(
                "flex h-8 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold tracking-wide transition-all",
                current
                  ? "bg-gold px-2.5 text-navy-deep shadow-[0_0_0_4px_rgba(240,193,74,0.22)] sm:px-3"
                  : i < slide
                    ? "size-7 bg-teal-bright/30 text-teal-bright hover:bg-teal-bright/45 sm:size-8"
                    : "size-7 bg-white/10 text-white/45 hover:bg-white/18 hover:text-white/80 sm:size-8",
              )}
            >
              {current ? (
                <span className="flex items-center gap-1 sm:gap-1.5">
                  <span className="opacity-70">{slideLabel(i)}</span>
                  <span className="whitespace-nowrap">{s.nav}</span>
                </span>
              ) : (
                slideLabel(i)
              )}
            </button>
          )
        })}
      </nav>

      <div className="w-[4.25rem] shrink-0 sm:w-36">
        <div className="mb-1 flex items-center justify-between text-[9px] font-bold tracking-[0.12em] text-white/50 uppercase">
          <span className="hidden sm:inline">Beat</span>
          <span className="text-teal-bright">
            {beat + 1}/{scene.beats}
          </span>
        </div>
        <Progress value={beatPct} className="h-1.5 bg-white/15" />
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
        <Button type="button" variant="ghost" size="icon" className="size-8 text-white hover:bg-white/10 hover:text-white" onClick={onPrev} aria-label="Previous">
          <CaretLeft weight="bold" className="size-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" className="size-8 text-white hover:bg-white/10 hover:text-white" onClick={onNext} aria-label="Next">
          <CaretRight weight="bold" className="size-4" />
        </Button>
      </div>
    </footer>
  )
}
