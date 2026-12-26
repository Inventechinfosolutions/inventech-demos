import { useLayoutEffect, useRef, type ReactNode } from "react"
import {
  Activity, ArrowRight, Clock, Award, Eye, Banknote, Check, ChevronLeft, Download, ExternalLink, Monitor, RotateCcw, Info, Leaf, Lightbulb, List, LocateFixed, QrCode, Rocket, Target, Wrench, BadgeCheck, Bell, BookOpen, Bot, Building2, CalendarDays, ChartNoAxesCombined, ChevronRight, CircleCheck, ClipboardList, Compass, Contrast, Factory, FileText,
  Globe, GraduationCap, Handshake, Landmark, LayoutGrid, Mail, MapPin, Megaphone, Menu, MessageCircleMore, MessagesSquare, Minus, Pause, Phone, Play, Plus, Recycle, Search, Send,
  Settings, ShieldCheck, SlidersHorizontal, Smartphone, Sparkles, Store, Upload, UserRound, UsersRound, Wallet, X, type LucideIcon,
} from "lucide-react"
import { useLanding } from "./engine/context"

const icons: Record<string, LucideIcon> = {
  activity: Activity, clock: Clock, eye: Eye, banknote: Banknote, check: Check, "chevron-left": ChevronLeft, download: Download, external: ExternalLink, monitor: Monitor, replay: RotateCcw, info: Info, list: List, locate: LocateFixed, leaf: Leaf, lightbulb: Lightbulb, qr: QrCode, rocket: Rocket, target: Target, wrench: Wrench,
  arrow: ArrowRight, award: Award, "badge-check": BadgeCheck, bell: Bell, "book-open": BookOpen, bot: Bot, building: Building2, calendar: CalendarDays, "chart-no-axes-combined": ChartNoAxesCombined,
  "chevron-right": ChevronRight, "circle-check": CircleCheck, "clipboard-list": ClipboardList, compass: Compass, contrast: Contrast, factory: Factory, "file-text": FileText, globe: Globe,
  "graduation-cap": GraduationCap, handshake: Handshake, landmark: Landmark, "layout-grid": LayoutGrid, mail: Mail, "map-pin": MapPin, megaphone: Megaphone, menu: Menu, "message-circle-more": MessageCircleMore,
  "messages-square": MessagesSquare, minus: Minus, pause: Pause, phone: Phone, play: Play, plus: Plus, recycle: Recycle, search: Search, send: Send, shield: ShieldCheck, smartphone: Smartphone, sparkles: Sparkles, store: Store,
  settings: Settings, sliders: SlidersHorizontal, upload: Upload, "user-round": UserRound, "users-round": UsersRound, wallet: Wallet, x: X,
}

export function Icon({ name }: { name: string }) {
  const Shape = icons[name] ?? CircleCheck
  return <Shape aria-hidden="true" strokeWidth={1.75} />
}

/** A button that runs a named landing action. */
export function Btn({ a, className, children, ...rest }: { a: string; className?: string; children: ReactNode; "aria-label"?: string }) {
  const { run } = useLanding()
  return (
    <button type="button" className={className} onClick={() => run(a)} {...rest}>
      {children}
    </button>
  )
}

export function Ext({ href, className = "btn", children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a target="_blank" rel="noopener noreferrer" href={href} className={className}>
      {children}
    </a>
  )
}

/** A small label that says what kind of example is on show, such as a draft or an unconfirmed date. */
export function Sample({ children }: { children: ReactNode }) {
  return <span className="sample">{children}</span>
}

/** Shows the part of a heading after "*" in the accent colour. */
export function hl(text: string): ReactNode {
  const [plain, accent] = text.split("*")
  return accent ? <>{plain}<em>{accent}</em></> : plain
}

export function Head({ title, text, kicker, children, level = 2 }: { title: string; text?: string; kicker?: string; children?: ReactNode; level?: 2 | 3 }) {
  const { t } = useLanding()
  const H = level === 2 ? "h2" : "h3"
  return (
    <header className={`head l${level}`}>
      <div>
        {kicker && <p className="kicker">{t(kicker)}</p>}
        <H>{hl(t(title))}</H>
      </div>
      {text && <p>{t(text)}</p>}
      {children}
    </header>
  )
}

/** The browser-style frame shared by every portal demo. */
export function PortalWindow({ path, children, className = "" }: { path: string; children: ReactNode; className?: string }) {
  const { t } = useLanding()
  return (
    <div className={`window ${className}`}>
      <div className="window-bar">
        <i />
        <i />
        <i />
        <span>{t("Karnataka MSME Portal|ಕರ್ನಾಟಕ ಎಂಎಸ್‌ಎಂಇ ಪೋರ್ಟಲ್")} / {t(path)}</span>
      </div>
      <div className="window-body">{children}</div>
    </div>
  )
}

/** `glide` draws one underline that moves to the chosen tab and keeps that tab in view on narrow screens. */
export function Tabs({ items, value, onChange, label, idBase, glide }: { items: string[]; value: number; onChange: (i: number) => void; label: string; idBase: string; glide?: boolean }) {
  const { t, kn, motionOn } = useLanding()
  const list = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = list.current
    if (!glide || !el) return
    const place = () => {
      const tab = el.querySelectorAll("button")[value]
      el.style.setProperty("--x", `${tab.offsetLeft}px`)
      el.style.setProperty("--w", String(tab.offsetWidth))
    }
    place()
    const tab = el.querySelectorAll("button")[value]
    if (el.scrollWidth > el.clientWidth) el.scrollTo({ left: tab.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2, behavior: motionOn ? "smooth" : "auto" })
    const resize = new ResizeObserver(place)
    resize.observe(tab)
    return () => resize.disconnect()
  }, [glide, value, kn, motionOn])
  return (
    <div
      ref={list}
      className={glide ? "tabs glide" : "tabs"}
      role="tablist"
      aria-label={t(label)}
      onKeyDown={(e) => {
        const move = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
        if (!move) return
        e.preventDefault()
        const next = (value + move + items.length) % items.length
        onChange(next)
        e.currentTarget.querySelectorAll("button")[next].focus()
      }}
    >
      {items.map((item, i) => (
        <button key={item} type="button" role="tab" id={`${idBase}-tab-${i}`} aria-controls={`${idBase}-panel`} aria-selected={i === value} tabIndex={i === value ? 0 : -1} onClick={() => onChange(i)}>
          {t(item)}
        </button>
      ))}
      {glide && <i className="tab-line" role="presentation" />}
    </div>
  )
}

export function Select({ label, value, onChange, options, any }: { label: string; value: string; onChange: (v: string) => void; options: string[]; any?: string }) {
  const { t } = useLanding()
  return (
    <label className="field">
      <span>{t(label)}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {any && <option value="">{t(any)}</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {t(o)}
          </option>
        ))}
      </select>
    </label>
  )
}

/** One measure against its limit: a single-hue fill on a lighter track, always with its value in text. */
export function Meter({ label, value, max, text, grow = 1 }: { label: string; value: number; max: number; text: string; grow?: number }) {
  const { t } = useLanding()
  return (
    <div className="meter" title={`${t(label)}: ${t(text)}`}>
      <span>{t(label)}</span>
      <b>{t(text)}</b>
      <div role="img" aria-label={`${t(label)}: ${t(text)}`}>
        <i style={{ width: `${(value / max) * 100 * grow}%` }} />
      </div>
    </div>
  )
}
