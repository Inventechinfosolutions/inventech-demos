import { useCallback, useEffect, useState } from "react"
import { Sidebar } from "@/components/Sidebar"
import { TopBar } from "@/components/TopBar"
import { NAV, type NavId } from "@/content/facts"
import { ProjectOverview } from "@/pages/ProjectOverview"
import { CompanyProfile } from "@/pages/CompanyProfile"
import { ClientNetwork } from "@/pages/ClientNetwork"
import { Transactions } from "@/pages/Transactions"
import { FacilityLayout } from "@/pages/FacilityLayout"
import { EWasteCollection } from "@/pages/EWasteCollection"
import { RecyclingProcess } from "@/pages/RecyclingProcess"
import { MaterialRecovery } from "@/pages/MaterialRecovery"
import { ProjectFinancials } from "@/pages/ProjectFinancials"
import { Implementation } from "@/pages/Implementation"
import { ThankYou } from "@/pages/ThankYou"
import { PlaceholderPage } from "@/pages/PlaceholderPage"

/** Beats within each content screen (Thank You has none) */
const SCREEN_BEATS: Partial<Record<NavId, number>> = {
  overview: 4,
  company: 5,
  clients: 4,
  transactions: 4,
  layout: 3,
  collection: 3,
  process: 2,
  recovery: 2,
  financials: 3,
  implementation: 3,
  thanks: 0,
}

const STAGE_W = 1440
const STAGE_H = 810
const CONTENT_SCREENS = NAV.filter((item) => item.id !== "thanks")

function beatsFor(id: NavId) {
  return SCREEN_BEATS[id] ?? 0
}

function syncUrl(screen: NavId, beat: number) {
  const params = new URLSearchParams()
  params.set("section", screen)
  if (beatsFor(screen) > 0) params.set("beat", String(beat))
  const next = `?${params.toString()}`
  if (`${window.location.search}` !== next) {
    window.history.replaceState(null, "", next)
  }
}

function initialScreen(): NavId {
  const raw = new URLSearchParams(window.location.search).get("section") as NavId | null
  if (raw && NAV.some((item) => item.id === raw)) return raw
  return "overview"
}

function initialBeat(screen: NavId) {
  const total = beatsFor(screen)
  if (total <= 0) return 0
  const params = new URLSearchParams(window.location.search)
  const raw = params.get("beat") ?? params.get("step")
  const n = raw == null ? 0 : Number(raw)
  return Number.isFinite(n) ? Math.min(Math.max(Math.trunc(n), 0), total - 1) : 0
}

export default function App() {
  const [screen, setScreen] = useState<NavId>(initialScreen)
  const [beat, setBeat] = useState(() => initialBeat(initialScreen()))
  const [scale, setScale] = useState(1)

  const totalBeats = beatsFor(screen)
  const hasBeats = totalBeats > 0
  const isThanks = screen === "thanks"
  const screenLabel = NAV.find((item) => item.id === screen)?.label ?? screen
  const screenNumber = NAV.findIndex((item) => item.id === screen) + 1

  useEffect(() => {
    syncUrl(screen, beat)
  }, [screen, beat])

  const goToScreen = useCallback((id: NavId, nextBeatIndex = 0) => {
    setScreen(id)
    const max = Math.max(beatsFor(id) - 1, 0)
    setBeat(Math.min(Math.max(nextBeatIndex, 0), max))
  }, [])

  const nextBeat = useCallback(() => {
    const idx = NAV.findIndex((item) => item.id === screen)
    if (idx < 0) return

    if (hasBeats && beat < totalBeats - 1) {
      setBeat(beat + 1)
      return
    }

    // Last beat (or no beats) → next screen
    if (idx < NAV.length - 1) {
      goToScreen(NAV[idx + 1].id, 0)
    }
  }, [screen, hasBeats, beat, totalBeats, goToScreen])

  const prevBeat = useCallback(() => {
    const idx = NAV.findIndex((item) => item.id === screen)
    if (idx < 0) return

    if (hasBeats && beat > 0) {
      setBeat(beat - 1)
      return
    }

    // First beat → previous screen (land on its last beat)
    if (idx > 0) {
      const prev = NAV[idx - 1].id
      const prevTotal = beatsFor(prev)
      goToScreen(prev, Math.max(prevTotal - 1, 0))
    }
  }, [screen, hasBeats, beat, goToScreen])

  useEffect(() => {
    const fit = () => {
      const s = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H)
      setScale(s)
    }
    fit()
    window.addEventListener("resize", fit)
    return () => window.removeEventListener("resize", fit)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return

      if (e.key === "ArrowRight") {
        e.preventDefault()
        nextBeat()
        return
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault()
        prevBeat()
        return
      }
      if (e.key === " " || e.key === "Enter") {
        if (target?.closest("button, a")) return
        e.preventDefault()
        nextBeat()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [nextBeat, prevBeat])

  const selectScreen = (id: NavId) => {
    goToScreen(id, 0)
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-canvas">
      <div
        className="absolute top-1/2 left-1/2 shrink-0 origin-center overflow-hidden"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {isThanks ? (
          <main className="relative flex h-full flex-col">
            <ThankYou onBack={() => selectScreen("implementation")} />
            <div className="pointer-events-none absolute right-4 bottom-3">
              <span className="rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-medium tracking-wide text-mint/90">
                {screenNumber}/{NAV.length} · {screenLabel}
              </span>
            </div>
          </main>
        ) : (
          <div className="flex h-full overflow-hidden bg-canvas">
            <Sidebar active={screen} onSelect={selectScreen} />
            <div className="flex min-w-0 flex-1 flex-col bg-canvas">
              <TopBar />
              <main
                className="relative flex min-h-0 flex-1 flex-col"
                onClick={() => {
                  nextBeat()
                }}
              >
                {screen === "overview" ? (
                  <ProjectOverview step={beat} />
                ) : screen === "company" ? (
                  <CompanyProfile step={beat} />
                ) : screen === "clients" ? (
                  <ClientNetwork step={beat} />
                ) : screen === "transactions" ? (
                  <Transactions step={beat} />
                ) : screen === "layout" ? (
                  <FacilityLayout step={beat} />
                ) : screen === "collection" ? (
                  <EWasteCollection step={beat} />
                ) : screen === "process" ? (
                  <RecyclingProcess step={beat} />
                ) : screen === "recovery" ? (
                  <MaterialRecovery step={beat} />
                ) : screen === "financials" ? (
                  <ProjectFinancials step={beat} />
                ) : screen === "implementation" ? (
                  <Implementation step={beat} />
                ) : (
                  <PlaceholderPage id={screen} />
                )}

                <div className="pointer-events-none absolute right-4 bottom-3 flex items-center gap-2">
                  <span className="rounded-md bg-white/85 px-2 py-0.5 text-[10px] font-medium tracking-wide text-muted">
                    {screenNumber}/{CONTENT_SCREENS.length} · {screenLabel}
                  </span>
                  {hasBeats ? (
                    <span className="rounded-md bg-forest/80 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-mint">
                      {beat + 1}/{totalBeats}
                    </span>
                  ) : null}
                </div>
              </main>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
