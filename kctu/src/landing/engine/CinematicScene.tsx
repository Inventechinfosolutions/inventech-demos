import { useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { useLanding } from "./context"
import { ease, mix, seek, span, useScrollFrame } from "./progress"
import { makeScrubber, reel } from "./scrub"
import type { Point, SceneConfig, Shot } from "./scenes"

const DARK = "#071521"
const WIPE = 0.035
const RATIO = 16 / 9

type Box = { x: number; y: number; w: number; h: number }

/** Position on the tracked object at `k` through the shot, in fractions of the source frame. */
function track(keys: Point[], k: number): Point {
  if (keys.length === 1) return keys[0]
  const m = k * (keys.length - 1)
  const i = Math.min(keys.length - 2, Math.floor(m))
  return [mix(keys[i][0], keys[i + 1][0], m - i), mix(keys[i][1], keys[i + 1][1], m - i)]
}

/**
 * A pinned film scene. Scroll picks the frame, forwards and backwards; nothing plays by itself.
 * Notes sit beside the object they describe, joined to it by a line that follows the object.
 */
export function CinematicScene({ config, id, children, onProgress }: { config: SceneConfig; id?: string; children?: ReactNode; onProgress?: (p: number) => void }) {
  const { t, run, motionOn } = useLanding()
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const wire = useRef<SVGSVGElement>(null)
  const bar = useRef<HTMLElement>(null)
  const notes = useRef<(HTMLElement | null)[]>([])
  const paint = useRef<(p?: number) => void>(() => {})
  const { shots } = config

  useEffect(() => {
    const section = root.current
    const el = stage.current
    const surface = canvas.current
    const lineArt = wire.current
    const ctx = surface?.getContext("2d", { alpha: false })
    if (!motionOn || !section || !el || !surface || !lineArt || !ctx) return

    let film: ReturnType<typeof makeScrubber> | null = null
    let W = 0
    let H = 0
    let last = 0
    let drawn = ""
    let queued = 0
    let layer: HTMLCanvasElement | null = null
    const posters = new Map<string, HTMLImageElement>()

    const request = () => {
      if (!queued)
        queued = requestAnimationFrame(() => {
          queued = 0
          render(last)
        })
    }
    const poster = (clip: string) => {
      let img = posters.get(clip)
      if (!img) {
        img = new Image()
        img.onload = request
        img.src = reel(clip, "webp")
        posters.set(clip, img)
      }
      return img.naturalWidth ? img : null
    }

    function frame(shot: Shot, k: number, phone: boolean): { region: Box; film: Box } {
      const wide = shot.span ?? 0.8
      const region: Box = phone ? { x: 0, y: 0, w: W, h: H * 0.56 } : { x: shot.side === "left" ? W * (1 - wide) : 0, y: 0, w: W * wide, h: H }
      const zoom = 1.02 + 0.05 * k
      const w = Math.max(region.w, region.h * RATIO) * zoom
      const h = w / RATIO
      // The camera frames the object's mean position, so tracking moves the line and not the picture.
      const [fx, fy] = track(shot.keys, 0.5)
      const [px, py] = phone ? [0.5, 0.55] : (shot.place ?? [shot.side === "left" ? 0.56 : 0.44, 0.52])
      const x = region.x + Math.max(region.w - w, Math.min(0, region.w * px - fx * w))
      const y = region.y + Math.max(region.h - h, Math.min(0, region.h * py - fy * h))
      return { region, film: { x, y, w, h } }
    }

    function draw(image: CanvasImageSource, shot: Shot, k: number, phone: boolean, reveal = 1, g2d = ctx!) {
      const { region, film: f } = frame(shot, k, phone)
      const bg = shot.light ?? DARK
      const fromRight = shot.side === "left"
      g2d.save()
      if (reveal < 1) {
        g2d.beginPath()
        g2d.rect(fromRight ? W * (1 - reveal) : 0, 0, W * reveal, H)
        g2d.clip()
      }
      g2d.fillStyle = bg
      g2d.fillRect(0, 0, W, H)
      g2d.beginPath()
      g2d.rect(region.x, region.y, region.w, region.h)
      g2d.clip()
      g2d.drawImage(image, f.x, f.y, f.w, f.h)
      // Blend the picture into the space kept for text.
      if (phone || region.w < W) {
        const g = phone
          ? g2d.createLinearGradient(0, region.h * 0.72, 0, region.h - 3)
          : fromRight
            ? g2d.createLinearGradient(region.x + region.w * 0.34, 0, region.x + 3, 0)
            : g2d.createLinearGradient(region.w * 0.66, 0, region.w - 3, 0)
        g.addColorStop(0, `${bg}00`)
        g.addColorStop(1, bg)
        g2d.fillStyle = g
        g2d.fillRect(region.x, region.y, region.w, region.h + 1)
      }
      g2d.restore()
    }

    /** Cross-fade: the next shot is composed on its own surface first, so its layers fade as one picture. */
    function fadeIn(image: CanvasImageSource, shot: Shot, phone: boolean, alpha: number) {
      layer ??= document.createElement("canvas")
      if (layer.width !== surface!.width || layer.height !== surface!.height) {
        layer.width = surface!.width
        layer.height = surface!.height
      }
      const g = layer.getContext("2d", { alpha: false })!
      g.setTransform(ctx!.getTransform())
      draw(image, shot, 0, phone, 1, g)
      ctx!.save()
      ctx!.globalAlpha = alpha
      ctx!.drawImage(layer, 0, 0, W, H)
      ctx!.restore()
    }

    function render(p: number) {
      last = p
      if (!W || !H) return
      const phone = W < 760 || W / H < 0.95
      let i = shots.length - 1
      while (i > 0 && shots[i].at > p) i--
      const shot = shots[i]
      const next = shots[i + 1]
      const end = next?.at ?? shot.until ?? 1
      const k = span(p, shot.at, end)

      // Film
      film ??= makeScrubber(request)
      const shown = film.frameAt(shot.clip, mix(shot.from ?? 0, shot.to ?? 1, k))
      if (next) film.preload(next.clip)
      // While a far frame decodes, keep the last picture instead of flashing the poster.
      const image = shown.actual < 0 && drawn === shot.clip ? null : shown.image
      if (image) {
        draw(image, shot, k, phone)
        drawn = shown.actual < 0 ? "" : shot.clip
      } else if (!drawn) {
        ctx!.fillStyle = shot.light ?? DARK
        ctx!.fillRect(0, 0, W, H)
      }
      if (next) {
        const still = poster(next.clip)
        const reveal = ease(span(p, end - (config.fade ?? WIPE), end))
        if (still && reveal > 0) {
          if (config.fade) fadeIn(still, next, phone, reveal)
          else draw(still, next, 0, phone, reveal)
          drawn = ""
        }
      }
      surface!.dataset.clip = shot.clip
      surface!.dataset.frame = String(shown.actual)
      surface!.dataset.target = String(shown.n)

      // Notes and their connecting line
      el!.classList.toggle("is-phone", phone)
      el!.classList.toggle("is-light", Boolean(shot.light))
      const { film: f } = frame(shot, k, phone)
      const [ax, ay] = track(shot.keys, k)
      const X = f.x + ax * f.w
      const Y = f.y + ay * f.h
      let line = 0
      config.notes.forEach((note, n) => {
        const node = notes.current[n]
        if (!node) return
        // The first card is readable at rest; every other card fades in and out around its range.
        const show = (note.from <= 0 ? 1 : ease(span(p, note.from, note.from + 0.045))) * (note.to >= 1 ? 1 : 1 - ease(span(p, note.to - 0.04, note.to)))
        node.style.opacity = show.toFixed(3)
        node.style.transform = `translate3d(0,${((1 - show) * 22).toFixed(1)}px,0)`
        node.style.pointerEvents = show > 0.4 ? "auto" : "none"
        node.style.visibility = show > 0 ? "visible" : "hidden"
        if (show > 0 && !note.lead) {
          line = show
          const right = shot.side === "right"
          const top = node.offsetTop
          const edge = phone ? node.offsetLeft + 24 : right ? node.offsetLeft - 14 : node.offsetLeft + node.offsetWidth + 14
          const level = phone ? top - 10 : top + 34
          const d = phone ? `M${X} ${Y}V${mix(Y, level, 0.72)}L${edge} ${level}` : `M${X} ${Y}L${mix(X, edge, 0.42)} ${level}H${edge}`
          const path = lineArt!.querySelector("path")!
          path.setAttribute("d", d)
          path.style.strokeDashoffset = String(1 - show)
          lineArt!.querySelector("g")!.setAttribute("transform", `translate(${X} ${Y}) scale(${ease(show * 1.6)})`)
        }
      })
      lineArt!.style.opacity = String(line)
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
      onProgress?.(p)
    }
    paint.current = (p) => render(p ?? last)

    const size = () => {
      W = el.clientWidth
      H = el.clientHeight
      const dpr = Math.min(devicePixelRatio || 1, 1.75, 2200 / Math.max(W, H, 1))
      surface!.width = Math.round(W * dpr)
      surface!.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      drawn = ""
      if (film) render(last)
    }
    const resize = new ResizeObserver(size)
    resize.observe(el)
    size()

    // Films load just before they are needed and free their decoded frames once far away.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) render(last)
        else if (film) {
          film.destroy()
          film = null
          drawn = ""
        }
      },
      { rootMargin: "90% 0px" },
    )
    near.observe(section)

    return () => {
      W = 0 // stops any render already queued
      near.disconnect()
      resize.disconnect()
      cancelAnimationFrame(queued)
      film?.destroy()
      film = null
      paint.current = () => {}
    }
  }, [config, motionOn, onProgress, shots])

  const armed = useNear(root)
  useScrollFrame(root, (p) => paint.current(p), motionOn && armed)

  const skip = () => {
    const after = root.current!.nextElementSibling as HTMLElement | null
    scrollTo(0, root.current!.getBoundingClientRect().bottom + scrollY - 64)
    after?.setAttribute("tabindex", "-1")
    after?.focus({ preventScroll: true })
  }

  const card = (n: number) => {
    const note = config.notes[n]
    return (
      <>
        {note.tag && <span className="tag">{t(note.tag)}</span>}
        {note.lead ? <h2>{t(note.title)}</h2> : <h3>{t(note.title)}</h3>}
        <p>{t(note.text)}</p>
        {note.action && (
          <button type="button" className="textlink" onFocus={(e) => motionOn && e.target.matches(":focus-visible") && seek(root.current!, (note.from + note.to) / 2)} onClick={() => run(note.action!)}>
            {t(note.label ?? "Explore|ನೋಡಿ")}
            <ArrowRight aria-hidden="true" />
          </button>
        )}
      </>
    )
  }

  const sideAt = (p: number) => [...shots].reverse().find((s) => s.at <= p)?.side ?? shots[0].side

  // Reduced motion: every shot as a still picture with its notes beside it.
  if (!motionOn)
    return (
      <section ref={root} id={id} className="scene stills" tabIndex={-1}>
        {children && <div className="still-hero" style={{ backgroundImage: `linear-gradient(90deg,#071521f0 34%,#0715214d),url(${reel(shots[0].clip, "webp")})` }}>{children}</div>}
        {shots.map((shot, i) => {
          const end = shots[i + 1]?.at ?? 1.01
          const own = config.notes.flatMap((n, j) => ((n.from + n.to) / 2 >= shot.at && (n.from + n.to) / 2 < end ? [j] : []))
          if (!own.length) return null
          return (
            <div className="still-row" key={shot.clip + shot.at}>
              <img src={reel(shot.clip, "webp")} alt={t(shot.alt)} loading="lazy" width={1280} height={720} />
              <div>
                {own.map((j) => (
                  <article key={j}>{card(j)}</article>
                ))}
              </div>
            </div>
          )
        })}
      </section>
    )

  return (
    <section ref={root} id={id} className="scene" style={{ height: `${config.length * 100}vh` }} tabIndex={-1}>
      <div className="stage" ref={stage}>
        <canvas ref={canvas} role="img" aria-label={shots.map((s) => t(s.alt)).join(". ")} />
        <svg className="wire" ref={wire} aria-hidden="true">
          <path pathLength={1} />
          <g>
            <circle r="15" className="halo" />
            <circle r="5" />
          </g>
        </svg>
        {config.notes.map((note, n) => (
          <article key={n} ref={(node) => void (notes.current[n] = node)} className={`note ${sideAt((note.from + note.to) / 2)} ${note.lead ? "lead" : ""}`}>
            {card(n)}
          </article>
        ))}
        {children}
        <button type="button" className="skip-scene" onClick={skip}>
          {t("Skip scene|ದೃಶ್ಯ ಬಿಟ್ಟು ಮುಂದೆ")}
          <ArrowDown aria-hidden="true" />
        </button>
        <i className="scene-bar" ref={bar} />
      </div>
    </section>
  )
}

/** True once the element has come within a screen and a half of the viewport. */
function useNear(ref: React.RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (near || !ref.current) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "150% 0px" })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [near, ref])
  return near
}
