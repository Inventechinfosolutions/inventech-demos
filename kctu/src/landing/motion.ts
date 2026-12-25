import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { chapters } from "./journey"
import { makeScrubber, reel } from "./scrub"

gsap.registerPlugin(ScrollTrigger)

const clamp = (x: number) => Math.max(0, Math.min(1, x))
const mix = (a: number, b: number, q: number) => a + (b - a) * q
const ramp = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x))

type Point = [number, number]
type Shot = [file: string, start: number, note: number, side: "left" | "right", keys: Point[]]

const walk = 9.6
const stops = [0.138, 0.211, 0.3, 0.363, 0.455, 0.512, 0.589, 0.663, 0.809, 0.889]
// Source-space points, interpolated across each shot. The crop and the SVG
// share the same transform, including on very narrow phone screens.
const shots: Shot[] = [
  ["robots", 0.1, 0, "left", [[0.72, 0.58], [0.71, 0.41], [0.68, 0.31], [0.66, 0.26]]],
  ["welding", 0.175, 1, "left", [[0.83, 0.29], [0.86, 0.38], [0.81, 0.48]]],
  ["tailor", 0.25, 2, "right", [[0.32, 0.67], [0.33, 0.67]]],
  ["sewing", 0.274, 2, "right", [[0.36, 0.55], [0.354, 0.54], [0.348, 0.54]]],
  ["clothes", 0.325, 3, "left", [[0.58, 0.69], [0.58, 0.62], [0.62, 0.63], [0.65, 0.6]]],
  ["produce", 0.4, 4, "right", [[0.64, 0.43], [0.61, 0.28], [0.57, 0.6], [0.57, 0.49]]],
  ["filling", 0.431, 4, "right", [[0.38, 0.4], [0.38, 0.49], [0.38, 0.59]]],
  ["waste", 0.475, 5, "right", [[0.42, 0.43], [0.44, 0.55], [0.49, 0.27], [0.55, 0.37], [0.49, 0.51]]],
  ["circuits", 0.55, 6, "right", [[0.45, 0.47], [0.46, 0.47], [0.47, 0.48]]],
  ["hands", 0.625, 7, "right", [[0.31, 0.51], [0.33, 0.49], [0.29, 0.54]]],
  ["report", 0.7, 8, "left", [[0.67, 0.4], [0.66, 0.37], [0.69, 0.34]]],
  ["partners", 0.85, 9, "left", [[0.65, 0.53], [0.56, 0.54], [0.58, 0.56], [0.58, 0.49]]],
  ["handshake", 0.923, -1, "left", [[0.47, 0.42], [0.4, 0.32], [0.41, 0.29], [0.4, 0.34]]],
]
const cover: [string, number][] = [
  ["welding", 0.799],
  ["sewing", 0.37],
  ["fruit", 0.592],
  ["circuits", 0.56],
]

const trackPoint = (keys: Point[], q: number): Point => {
  const m = q * (keys.length - 1)
  const k = Math.min(keys.length - 2, Math.floor(m))
  return [mix(keys[k][0], keys[k + 1][0], m - k), mix(keys[k][1], keys[k + 1][1], m - k)]
}

export type Motion = {
  go: (id: string) => void
  lock: (stop: boolean) => void
  scene: (i: number) => boolean
  refresh: () => void
  toggle: () => void
  enabled: () => boolean
  destroy: () => void
}

export function createMotion(root: HTMLElement, onChange: (motion: boolean) => void): Motion {
  const media = matchMedia("(prefers-reduced-motion: reduce)")
  const html = document.documentElement
  const cache: Record<string, HTMLImageElement> = {}
  const q = <T extends Element>(selector: string) => root.querySelector(selector) as T
  const all = <T extends Element>(selector: string) => [...root.querySelectorAll<T>(selector)]
  const ui = {
    walk: q<HTMLElement>(".walk"),
    stage: q<HTMLElement>(".stage"),
    nav: q<HTMLElement>(".mast"),
    cue: q<HTMLElement>(".cue"),
    payoff: q<HTMLElement>(".ending"),
    sheet: q<HTMLElement>(".sheet"),
    strip: q<HTMLElement>(".track"),
    opening: q<HTMLElement>(".opening"),
    industries: q<HTMLElement>(".industries"),
    wire: q<SVGSVGElement>(".wire"),
    line: q<SVGPathElement>(".wire path"),
    dot: q<SVGGElement>(".wire g"),
    demo: q<HTMLElement>(".report-demo"),
    captions: all<HTMLElement>(".story-note"),
    controls: all<HTMLElement>(".track button"),
    cards: all<HTMLElement>(".holder"),
  }
  const ctx = q<HTMLCanvasElement>(".film").getContext("2d")!
  let motion = !media.matches
  let W = 0
  let H = 0
  let dirty = true
  let frame = 0

  history.scrollRestoration = "manual"

  function asset(key: string) {
    if (!cache[key]) {
      const img = new Image()
      img.onload = () => {
        dirty = true
      }
      img.src = reel(key, "webp")
      cache[key] = img
    }
    return cache[key]
  }

  const film = makeScrubber(() => {
    dirty = true
  })

  function lock(stop: boolean) {
    html.classList.toggle("blocked", stop)
  }

  function applyPreference() {
    root.classList.toggle("calm", !motion)
    onChange(motion)
    layout()
    tracker?.refresh()
  }

  function go(id: string) {
    const enter = id === "enter"
    const el = enter ? (motion ? ui.captions[0].querySelector("button") : ui.sheet) : root.querySelector<HTMLElement>(id)
    if (!el) return
    let y = el.getBoundingClientRect().top + scrollY
    if (enter && motion) y = H * walk * stops[0]
    else if (["#events", "#faq", "#contact"].includes(id)) y -= ui.nav.offsetHeight
    window.scrollTo(0, Math.max(0, y))
    if (el.tabIndex < 0) el.setAttribute("tabindex", "-1")
    el.focus({ preventScroll: true })
  }

  function layout() {
    W = ui.stage.clientWidth
    H = ui.stage.clientHeight
    if (!W || !H) return
    const ratio = Math.min(devicePixelRatio || 1, 2, 2304 / Math.max(W, H))
    const vw = Math.round(W * ratio)
    const vh = Math.round(H * ratio)
    if (ctx.canvas.width !== vw || ctx.canvas.height !== vh) {
      ctx.canvas.width = vw
      ctx.canvas.height = vh
    }
    ctx.setTransform(vw / W, 0, 0, vh / H, 0, 0)
    for (const [key] of cover) asset(key)
    dirty = true
  }

  function region(image: CanvasImageSource | null, x: number, y: number, w: number, h: number, fx: number, fy: number, dx: number, dy: number, zoom = 1): Point {
    const width = Math.max(w, (h * 16) / 9) * zoom
    const height = (width * 9) / 16
    const left = x + Math.max(w - width, Math.min(0, w * dx - width * fx))
    const top = y + Math.max(h - height, Math.min(0, h * dy - height * fy))
    if (image) {
      ctx.save()
      ctx.beginPath()
      ctx.rect(x, y, w + 0.7, h)
      ctx.clip()
      ctx.drawImage(image, left, top, width, height)
      ctx.restore()
    }
    return [left + fx * width, top + fy * height]
  }

  function intro(p: number) {
    const k = ramp(p / 0.1)
    const width = W * (0.25 + 0.75 * k)
    const small = (W - width) / 3
    const shot = motion ? film.frameAt("welding", p * 5) : null
    if (motion && p > 0.006) film.preload("robots")
    cover.forEach(([id, center], i) => {
      const still = asset(id)
      const source = i === 0 && shot?.image ? shot.image : still.naturalWidth ? still : null
      const x = i ? width + small * (i - 1) : 0
      if (i && small < 0.1) return
      region(source, x, 0, i ? small : width, H, center, 0.5, 0.5, 0.5, 1 + k * (i ? 0.13 : 0.055))
      if (i) {
        ctx.fillStyle = "rgba(255,236,195,.32)"
        ctx.fillRect(x, 0, 1, H)
      }
    })
    ctx.canvas.dataset.shot = "industries"
    ctx.canvas.dataset.frame = String(shot?.actual ?? 0)
    ctx.canvas.dataset.target = String(shot?.n ?? 0)
  }

  function placeWire(x: number, y: number, note: HTMLElement, amount: number, phone: boolean, right: boolean) {
    const box = note.getBoundingClientRect()
    const edge = phone ? box.left + 20 : right ? box.left - 17 : box.right + 17
    const height = phone ? box.top - 13 : box.top + Math.min(76, box.height * 0.33)
    const route = phone ? ` L${x} ${height - 14} L${edge} ${height - 14} V${height}` : ` L${mix(x, edge, 0.34)} ${height} H${edge}`
    ui.dot.setAttribute("transform", `translate(${x} ${y}) scale(${ramp(amount * 2.5)})`)
    ui.line.setAttribute("d", `M${x} ${y}${route}`)
    ui.line.style.strokeDashoffset = String(1 - amount)
    ui.wire.style.opacity = String(amount)
  }

  function paint(p: number) {
    const onCover = p < 0.1
    const phone = (W < 760 && H > W * 0.94) || W / H < 0.92
    const final = ramp((p - 0.923) / 0.027)
    const opacity = 1 - ramp(p / 0.058)
    ui.stage.style.setProperty("--cover", String(opacity))
    ui.stage.style.setProperty("--final", String(final))
    ui.opening.inert = ui.industries.inert = ui.cue.inert = opacity < 0.3
    ui.payoff.inert = final < 0.3
    ui.strip.inert = onCover || p >= 0.923
    ui.stage.classList.toggle("portrait", phone)
    ui.stage.classList.toggle("finish", p >= 0.923)
    ui.stage.classList.toggle("start", onCover)
    ui.controls.forEach((button, i) => {
      const [, start, end] = chapters[i]
      button.style.setProperty("--fill", String(clamp((p - start) / (end - start))))
      button.setAttribute("aria-current", String(p >= start && p < end))
    })
    ctx.fillStyle = "#0c141b"
    ctx.fillRect(0, 0, W, H)
    let idx = shots.length - 1
    while (idx > 0 && shots[idx][1] > p) idx--
    const n = onCover ? -1 : shots[idx][2]
    ui.captions.forEach((el, i) => (el.hidden = i !== n))
    ui.wire.style.opacity = "0"
    ui.demo.hidden = n !== 8
    if (onCover) {
      intro(p)
      return
    }
    const [name, start, , side, keys] = shots[idx]
    const end = shots[idx + 1]?.[1] ?? 1
    const k = clamp((p - start) / (end - start))
    const shot = film.frameAt(name, k)
    const still = asset(name)
    if (!shot.image && still.naturalWidth) shot.image = still
    if (idx < shots.length - 1) film.preload(shots[idx + 1][0])
    if (idx && k < 0.25) film.preload(shots[idx - 1][0])
    ctx.canvas.dataset.shot = name
    ctx.canvas.dataset.target = String(shot.n)
    ctx.canvas.dataset.frame = String(shot.actual)
    const right = side === "right"
    ui.stage.classList.toggle("right", right)
    // Frame the work beside its explanation. Leave room below on phones.
    const [fx, fy] = trackPoint(keys, k)
    const [ax, ay] = trackPoint(keys, 0.5)
    const width = phone || n === -1 ? W : W * 0.79
    const height = phone ? H * (n === -1 ? 0.85 : 0.63) : H
    const origin = right ? 0 : W - width
    const zoom = 1.04 + 0.035 * k
    const [x, y] = region(shot.image, origin, 0, width, height, ax, ay, phone ? (n === 8 ? 0.745 : 0.5) : n === -1 ? 0.5 : right ? 0.365 : 0.635, phone ? 0.51 : 0.45, zoom)
    const targetX = x + (fx - ax) * Math.max(width, (height * 16) / 9) * zoom
    const targetY = y + (fy - ay) * Math.max(height, (width * 9) / 16) * zoom
    if (n === -1) return
    const caption = ui.captions[n]
    const reveal = ramp((p - start) / 0.011) * ramp((end - p) / 0.009)
    const begin = shots[idx - 1]?.[2] === n ? shots[idx - 1][1] : start
    const finish = shots[idx + 1]?.[2] === n ? (shots[idx + 2]?.[1] ?? 1) : end
    const visibility = ramp((p - begin - 0.003) / 0.011) * ramp((finish - p) / 0.008)
    caption.inert = visibility < 0.23
    caption.style.opacity = String(visibility)
    caption.style.transform = `translateY(${(1 - visibility) * 13}px)`
    placeWire(targetX, targetY, caption, reveal, phone, right)
    if (n === 8) {
      ui.demo.style.opacity = String(ramp((k - 0.08) / 0.13) * reveal)
      ui.demo.querySelectorAll<HTMLElement>("div,section").forEach((el, i) => {
        el.style.opacity = String(ramp((k - 0.1 - i * 0.093) / 0.11))
      })
      ui.demo.querySelector<SVGPathElement>("section path")!.style.strokeDashoffset = String(1 - ramp((k - 0.43) / 0.25))
    }
  }

  function update() {
    const vh = innerHeight
    const p = motion ? clamp(tracker ? tracker.progress : scrollY / (H * walk)) : 0
    const sheetTop = ui.sheet.getBoundingClientRect().top
    root.classList.toggle("light", sheetTop <= 40)
    if (sheetTop > 0) paint(p)
    if (sheetTop > vh + 80) return
    for (const [i, holder] of ui.cards.entries()) {
      const { top, height } = holder.getBoundingClientRect()
      const stagger = W > 1120 ? (i % 3) * 0.07 : (i % 2) * 0.08
      const rise = motion ? clamp((vh - top) / (0.6 * vh) - stagger) : 1
      const k = motion ? clamp((vh - top) / (vh + height)) : 0.5
      const button = holder.firstElementChild as HTMLElement
      button.style.transform = `translateY(${(1 - rise) ** 3 * Math.min(W * 0.13, 160)}px)`
      button.querySelector("img")!.style.transform = `translateY(${(0.5 - k) * 0.1 * height}px)`
    }
  }

  function loop() {
    if (dirty) {
      dirty = false
      update()
    }
    frame = requestAnimationFrame(loop)
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.classList.add("shown")
          observer.unobserve(e.target)
        }
    },
    { threshold: 0.18 },
  )
  for (const node of root.querySelectorAll<HTMLElement>(".intro>*,.dispatch,.title,#events>div,#faq details")) {
    node.classList.add("rise")
    node.style.setProperty("--delay", `${Math.min(4, Array.from(node.parentNode!.children).indexOf(node)) * 0.075}s`)
    observer.observe(node)
  }

  const resizeObserver = new ResizeObserver(layout)
  for (const node of [ui.stage, ui.sheet]) resizeObserver.observe(node)

  const onScroll = () => {
    dirty = true
  }
  const onMedia = () => {
    motion = !media.matches
    applyPreference()
  }
  let alive = true
  let tracker: ScrollTrigger | null = null

  applyPreference()
  if (motion) for (const [name] of shots) asset(name)
  tracker = ScrollTrigger.create({
    trigger: ui.walk,
    start: "top top",
    end: () => `+=${H * walk}`,
    onUpdate: onScroll,
    onRefresh: onScroll,
  })
  window.scrollTo(0, 0)
  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", layout)
  media.addEventListener("change", onMedia)
  document.fonts.ready.then(() => {
    if (alive) layout()
  })
  frame = requestAnimationFrame(loop)

  return {
    go,
    lock,
    enabled: () => motion,
    scene(i) {
      if (!motion) return false
      window.scrollTo(0, H * walk * stops[Math.min(9, 2 * i)])
      return true
    },
    refresh() {
      layout()
      tracker?.refresh()
    },
    toggle() {
      const start = ui.sheet.getBoundingClientRect().top
      motion = !motion
      applyPreference()
      if (start <= 0) window.scrollBy(0, ui.sheet.getBoundingClientRect().top - start)
      else window.scrollTo(0, 0)
    },
    destroy() {
      alive = false
      cancelAnimationFrame(frame)
      tracker?.kill()
      film.destroy()
      observer.disconnect()
      resizeObserver.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", layout)
      media.removeEventListener("change", onMedia)
      html.classList.remove("blocked")
    },
  }
}
