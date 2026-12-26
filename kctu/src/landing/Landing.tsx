import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Ctx } from "./engine/context"
import type { Pop } from "./sections/Dialogs"
import { Ecosystem } from "./sections/Ecosystem"
import { Resources } from "./sections/Resources"
import { Finance } from "./sections/Finance"
import { Footer } from "./sections/Footer"
import { Header, type Prefs } from "./sections/Header"
import { Hero } from "./sections/Hero"
import { Linkages } from "./sections/Linkages"
import { Connected } from "./sections/Connected"
import { Faq } from "./sections/Faq"
import { Ramp } from "./sections/Ramp"
import { Registration } from "./sections/Registration"
import { RoleDashboard } from "./sections/RoleDashboard"
import { Schemes } from "./sections/Schemes"
import { Tools } from "./sections/Tools"
import "./styles/base.css"
import "./styles/scenes.css"
import "./styles/sections.css"
import "./styles/awards.css"
import "./styles/network.css"
import "./styles/ramp.css"
import "./styles/journey.css"
import "./styles/connected.css"
import "./styles/dashboard.css"
import "./styles/support.css"
import "./styles/forms.css"
import "./styles/assistant.css"
import "./styles/report.css"
import "./styles/goals.css"
import "./styles/finance.css"
import "./styles/theme.css"

const Dialog = lazy(() => import("./sections/Dialogs").then(
    (m) => ({ default: m.Dialog }),
    // The file is gone after a new release or a dropped connection. Fetch the page again.
    () => {
      location.reload()
      return new Promise<never>(() => {})
    },
  ),
)

/** Film scenes need steady decoding, so data-saving and very low-memory devices start with still pictures. */
function startsWithMotion() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  return !matchMedia("(prefers-reduced-motion: reduce)").matches && !nav.connection?.saveData && (nav.deviceMemory ?? 8) >= 2
}

/** Display choices only, kept on this device. Browsers that block storage simply start fresh. */
const KEY = "msme-display"
function saved(): Partial<Prefs> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}")
  } catch {
    return {}
  }
}

export default function Landing() {
  const [prefs, setPrefs] = useState<Prefs>(() => ({ size: 100, contrast: false, kn: false, motionOn: startsWithMotion(), ...saved() }))
  const [pop, setPop] = useState<Pop | null>(null)
  const [drawer, setDrawer] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const { size, contrast, kn, motionOn } = prefs

  const t = useCallback(
    (s: string) => {
      const [en, kannada] = s.split("|")
      return kn && kannada ? kannada : en
    },
    [kn],
  )

  const goTo = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    // Pinned sections start at the very top of the screen; the rest clear the fixed header.
    const pinned = el.matches(".scene, .pinned")
    scrollTo(0, Math.max(0, el.getBoundingClientRect().top + scrollY - (pinned ? 0 : 64)))
    if (el.tabIndex < 0) el.tabIndex = -1
    el.focus({ preventScroll: true })
  }, [])

  const run = useCallback(
    (a: string) => {
      const n = Number(a.replace(/\D/g, ""))
      if (a.startsWith("#")) {
        setPop(null)
        // Let the dialog close first, because it returns focus to the button that opened it.
        requestAnimationFrame(() => goTo(a.slice(1)))
      } else if (a === "all") setPop({ kind: "search", q: "" })
      else if (a.startsWith("search:")) setPop({ kind: "search", q: a.slice(7) })
      else if (a.startsWith("svc")) setPop({ kind: "guide", i: n })
      else if (a.startsWith("prog")) setPop({ kind: "scheme", i: n })
      else if (a.startsWith("access")) setPop({ kind: "access", i: n })
      else if (a.startsWith("find:")) {
        setPop(null)
        dispatchEvent(new CustomEvent("msme-find", { detail: a.slice(5) }))
        requestAnimationFrame(() => goTo("events"))
      } else if (a === "ramp-all") setPop({ kind: a })
      else if (a.startsWith("ramp")) setPop({ kind: "programme", i: n })
      else if (a.startsWith("doc")) setPop({ kind: "document", i: n })
      else if (a === "workshops") setPop({ kind: a })
      else if (a.startsWith("event")) setPop({ kind: "event", i: n })
      else if (a === "login" || a === "news" || a === "about" || a === "policies") setPop({ kind: a })
    },
    [goTo],
  )

  const set = useCallback((p: Partial<Prefs>) => {
    setPrefs((old) => ({ ...old, ...p }))
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...saved(), ...p }))
    } catch {
      // Storage is blocked: the choice still applies until the page closes.
    }
  }, [])
  const context = useMemo(() => ({ t, run, kn, motionOn }), [t, run, kn, motionOn])

  // The page is drawn after the browser looks for the #section in the address, so go there once it exists.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (!id) return
    const timer = setTimeout(() => goTo(id), 300)
    return () => clearTimeout(timer)
  }, [goTo])

  useEffect(() => {
    document.documentElement.lang = kn ? "kn" : "en"
  }, [kn])

  useEffect(() => {
    document.documentElement.style.fontSize = `${size}%`
    return () => {
      document.documentElement.style.fontSize = ""
    }
  }, [size])

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => set({ motionOn: !media.matches })
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [set])

  // Content height changes with language, text size, fonts and opened details, so measure again.
  useEffect(() => {
    let timer = 0
    const observer = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 120)
    })
    observer.observe(root.current!)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  // Switching motion on or off changes every section's height, so keep the reader's place.
  const place = useRef<string | null>(null)
  const setKeepingPlace = useCallback(
    (p: Partial<Prefs>) => {
      if (p.motionOn !== undefined && scrollY > 100) {
        const sections = [...root.current!.querySelectorAll<HTMLElement>("section[id]")]
        place.current = sections.filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.4).at(-1)?.id ?? null
      }
      set(p)
    },
    [set],
  )
  useEffect(() => {
    if (!place.current) return
    const id = place.current
    place.current = null
    const el = document.getElementById(id)
    if (el) scrollTo(0, el.getBoundingClientRect().top + scrollY - 64)
  }, [motionOn])

  const locked = pop !== null || drawer
  useEffect(() => {
    document.documentElement.classList.toggle("msme-locked", locked)
    return () => document.documentElement.classList.remove("msme-locked")
  }, [locked])

  const onClick = (e: MouseEvent) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
    if (!link) return
    e.preventDefault()
    goTo(link.hash.slice(1))
  }

  return (
    <Ctx.Provider value={context}>
      <div ref={root} className={`msme ${size > 105 ? "large" : ""} ${contrast ? "contrast" : ""} ${motionOn ? "" : "calm"} ${kn ? "kn" : ""}`} onClick={onClick}>
        <Header {...prefs} set={setKeepingPlace} onDrawer={setDrawer} />
        <main inert={drawer}>
          <Hero />
          <Ecosystem />
          <Registration />
          <Schemes />
          <Finance />
          <Linkages />
          <Ramp />
          <Resources />
          <Tools />
          <RoleDashboard />
          <Connected />
          <Faq />
        </main>
        <Footer blocked={drawer} />
        {pop && (
          <Suspense fallback={null}>
            <Dialog pop={pop} onClose={() => setPop(null)} />
          </Suspense>
        )}
      </div>
    </Ctx.Provider>
  )
}
