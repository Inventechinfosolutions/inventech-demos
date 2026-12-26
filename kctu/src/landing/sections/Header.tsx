import { useEffect, useRef, useState } from "react"
import emblem from "../assets/ka-emblem.webp"
import logo from "../assets/kctu-logo.webp"
import { services } from "../content/services"
import { useLanding } from "../engine/context"
import { Icon } from "../ui"

export type Prefs = { size: number; contrast: boolean; kn: boolean; motionOn: boolean }
type Props = Prefs & { set: (p: Partial<Prefs>) => void; onDrawer: (open: boolean) => void }

// The service catalogue, grouped by what a business is trying to do.
const groups: [string, number[]][] = [
  ["Registration & Facilitation|ನೋಂದಣಿ ಮತ್ತು ನೆರವು", [10, 7, 6]],
  ["Schemes & Credit|ಯೋಜನೆ ಮತ್ತು ಸಾಲ", [0, 1, 3]],
  ["Market Linkages|ಮಾರುಕಟ್ಟೆ ಸಂಪರ್ಕ", [2, 8, 5]],
  ["Capacity Building|ಸಾಮರ್ಥ್ಯ ವೃದ್ಧಿ", [9, 4]],
  ["Monitoring & Grievances|ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ದೂರು", [11, 12]],
]

const links: [string, string][] = [
  ["Schemes|ಯೋಜನೆಗಳು", "#schemes"],
  ["Finance|ಹಣಕಾಸು", "#finance"],
  ["Market Linkages|ಮಾರುಕಟ್ಟೆ ಸಂಪರ್ಕ", "#connect"],
  ["RAMP|ರ‍್ಯಾಂಪ್", "#ramp"],
  ["Events|ಕಾರ್ಯಕ್ರಮಗಳು", "#events"],
]

export function Header({ size, contrast, kn, motionOn, set, onDrawer }: Props) {
  const { t, run } = useLanding()
  const [mega, setMega] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [solid, setSolid] = useState(false)
  const root = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const hero = document.getElementById("top")!
    // Solid once the opening scene starts to scroll away, so its text never runs behind the menu.
    // With reduced motion that is at once, but the display options still show at the top of the page.
    const onScroll = () => setSolid(scrollY > (motionOn ? hero.offsetHeight - innerHeight : 0) + 8)
    onScroll()
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onScroll)
    return () => {
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
    }
  }, [motionOn])

  useEffect(() => onDrawer(drawer), [drawer, onDrawer])

  useEffect(() => {
    if (!mega && !drawer) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setMega(false)
      setDrawer(false)
      if (mega) trigger.current?.focus()
    }
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setMega(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [mega, drawer])

  const act = (a: string) => {
    setMega(false)
    setDrawer(false)
    run(a)
  }

  const tools = (
    <>
      <span className="sizes" role="group" aria-label={t("Text size|ಅಕ್ಷರ ಗಾತ್ರ")}>
        <button type="button" aria-label={t("Decrease text size|ಅಕ್ಷರ ಚಿಕ್ಕದು")} onClick={() => set({ size: Math.max(90, size - 5) })}>A−</button>
        <button type="button" aria-label={t("Default text size|ಸಾಮಾನ್ಯ ಗಾತ್ರ")} onClick={() => set({ size: 100 })}>A</button>
        <button type="button" aria-label={t("Increase text size|ಅಕ್ಷರ ದೊಡ್ಡದು")} onClick={() => set({ size: Math.min(125, size + 5) })}>A+</button>
      </span>
      <button type="button" aria-pressed={contrast} onClick={() => set({ contrast: !contrast })}>
        <Icon name="contrast" />
        {t("High contrast|ಹೆಚ್ಚು ವ್ಯತಿರಿಕ್ತತೆ")}
      </button>
      <button type="button" aria-pressed={!motionOn} onClick={() => set({ motionOn: !motionOn })}>
        <Icon name={motionOn ? "pause" : "play"} />
        {t("Reduce motion|ಚಲನೆ ಕಡಿಮೆ")}
      </button>
      <span className="langs" role="group" aria-label={t("Language|ಭಾಷೆ")}>
        <button type="button" lang="en" aria-pressed={!kn} onClick={() => set({ kn: false })}>English</button>
        <button type="button" lang="kn" aria-pressed={kn} onClick={() => set({ kn: true })}>ಕನ್ನಡ</button>
      </span>
    </>
  )

  return (
    <header ref={root} className={`site-head ${solid || mega ? "solid" : ""} ${drawer ? "drawer-open" : ""}`}>
      <div className="utility">
        <span className="gok">
          <img src={emblem} alt="" width={36} height={33} />
          {t("Government of Karnataka|ಕರ್ನಾಟಕ ಸರ್ಕಾರ")}
        </span>
        <a className="skip" href="#story">{t("Skip to main content|ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ")}</a>
        <div className="tools">
          {tools}
          <a className="deck-link" href="?slide=title">{t("Presentation|ಪ್ರಸ್ತುತಿ")}</a>
        </div>
      </div>
      <div className="mainbar">
        <a href="#top" className="brand">
          <img src={logo} alt="KCTU" width={44} height={48} />
          <span>
            <b>{t("Karnataka MSME Portal|ಕರ್ನಾಟಕ ಎಂಎಸ್‌ಎಂಇ ಪೋರ್ಟಲ್")}</b>
            <small>{t("Department of Industries & Commerce|ಕೈಗಾರಿಕೆ ಮತ್ತು ವಾಣಿಜ್ಯ ಇಲಾಖೆ")}</small>
          </span>
        </a>
        <nav aria-label={t("Main|ಮುಖ್ಯ")}>
          <button type="button" onClick={() => act("#story")}>{t("About|ಪರಿಚಯ")}</button>
          <button type="button" ref={trigger} aria-expanded={mega} aria-controls="mega" onClick={() => setMega(!mega)}>
            {t("Services|ಸೇವೆಗಳು")}
            <Icon name="chevron-right" />
          </button>
          {links.map(([label, to]) => (
            <button type="button" key={to} onClick={() => act(to)}>
              {t(label)}
            </button>
          ))}
        </nav>
        <div className="entry">
          <button type="button" className="round" aria-label={t("Search services|ಸೇವೆ ಹುಡುಕಿ")} onClick={() => act("all")}>
            <Icon name="search" />
          </button>
          <button type="button" className="login" onClick={() => act("login")}>{t("Login|ಪ್ರವೇಶ")}</button>
          <button type="button" className="btn" onClick={() => act("access0")}>{t("Register with Udyam|ಉದ್ಯಮ್ ನೋಂದಣಿ")}</button>
          <button type="button" className="round burger" aria-expanded={drawer} aria-controls="drawer" aria-label={t("Menu|ಮೆನು")} onClick={() => setDrawer(!drawer)}>
            <Icon name={drawer ? "x" : "menu"} />
          </button>
        </div>
      </div>
      {mega && (
        <div className="mega" id="mega">
          {groups.map(([title, ids]) => (
            <div key={title}>
              <h2>{t(title)}</h2>
              {ids.map((i) => (
                <button type="button" key={i} onClick={() => act(`svc${i}`)}>
                  <b>{t(services[i][0])}</b>
                  <span>{t(services[i][1])}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
      {drawer && (
        <div className="drawer" id="drawer">
          <nav aria-label={t("Menu|ಮೆನು")}>
            {([["About|ಪರಿಚಯ", "#story"], ["All services|ಎಲ್ಲಾ ಸೇವೆಗಳು", "all"], ...links, ["FAQs|ಪ್ರಶ್ನೆಗಳು", "#faq"], ["Contact KCTU|ಕೆಸಿಟಿಯು ಸಂಪರ್ಕ", "#contact"]] as [string, string][]).map(([label, to]) => (
              <button type="button" key={to} onClick={() => act(to)}>
                {t(label)}
                <Icon name="chevron-right" />
              </button>
            ))}
          </nav>
          <div className="drawer-entry">
            <button type="button" className="btn" onClick={() => act("access0")}>{t("Register with Udyam|ಉದ್ಯಮ್ ನೋಂದಣಿ")}</button>
            <button type="button" className="btn quiet" onClick={() => act("login")}>{t("Login|ಪ್ರವೇಶ")}</button>
          </div>
          <div className="tools">{tools}</div>
          <a className="deck-link" href="?slide=title">{t("Open the presentation|ಪ್ರಸ್ತುತಿ ತೆರೆಯಿರಿ")}</a>
        </div>
      )}
    </header>
  )
}

