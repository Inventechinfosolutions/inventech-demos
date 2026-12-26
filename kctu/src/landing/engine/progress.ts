import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLanding } from "./context"

gsap.registerPlugin(ScrollTrigger)

export const clamp = (x: number) => Math.max(0, Math.min(1, x))
export const mix = (a: number, b: number, k: number) => a + (b - a) * k
export const ease = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x))
/** 0 before `a`, 1 after `b`, linear in between. */
export const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a))

/** Scroll position at which a tall section with a sticky stage reaches progress `p`. */
export function seek(section: HTMLElement, p: number) {
  const top = section.getBoundingClientRect().top + scrollY
  scrollTo(0, top + p * (section.offsetHeight - innerHeight))
}

/**
 * Calls `onFrame` with the section's scroll progress (0 to 1). The value eases towards the scroll
 * position over a few frames so a mouse wheel does not step, then stops when scrolling stops.
 */
export function useScrollFrame(ref: RefObject<HTMLElement | null>, onFrame: (p: number) => void, enabled = true) {
  const callback = useRef(onFrame)
  useEffect(() => {
    callback.current = onFrame
  })
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    let shown = -1
    let ticking = false
    // GSAP can run a tick while the trigger is still being created, so `st` may not exist yet.
    let st: ScrollTrigger | undefined
    const context = gsap.context(() => {
      st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: wake, onRefresh: wake })
      function tick() {
        if (!st) return
        const target = st.progress
        const gap = target - shown
        // Jump on first paint and on large moves such as anchor links.
        shown = shown < 0 || Math.abs(gap) < 0.0004 || Math.abs(gap) > 0.35 ? target : shown + gap * 0.24
        callback.current(shown)
        if (shown === st.progress) {
          gsap.ticker.remove(tick)
          ticking = false
        }
      }
      function wake() {
        if (ticking) return
        ticking = true
        gsap.ticker.add(tick)
      }
      wake()
      return () => gsap.ticker.remove(tick)
    })
    return () => context.revert()
  }, [ref, enabled])
}

export function useMedia(query: string) {
  const subscribe = useCallback(
    (changed: () => void) => {
      const m = matchMedia(query)
      m.addEventListener("change", changed)
      return () => m.removeEventListener("change", changed)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => matchMedia(query).matches)
}

/** Large enough to pin a section and play it with scroll. */
export const useRoomy = () => useMedia("(min-width: 1000px) and (min-height: 640px)")

/**
 * Drives an interface demo made of named steps. On a large screen the section is pinned and scroll
 * moves through the steps. On small screens, or with reduced motion, the step buttons do.
 */
export function useSteps(ref: RefObject<HTMLElement | null>, stops: number[]) {
  const { motionOn } = useLanding()
  const big = useRoomy()
  const [p, setP] = useState(0)
  const pinned = motionOn && big

  // Steps of 1/200 keep React renders low while staying smooth.
  useScrollFrame(ref, (x) => setP(Math.round(x * 200) / 200), pinned)

  // Each stop is the progress at which that step has finished playing.
  let step = stops.findIndex((s) => p <= s)
  if (step < 0) step = stops.length - 1

  const go = useCallback(
    (i: number) => {
      const at = stops[Math.max(0, Math.min(stops.length - 1, i))]
      if (pinned && ref.current) seek(ref.current, at)
      else setP(at)
    },
    [pinned, ref, stops],
  )

  // Unpinned demos open on their first finished step, not an empty screen.
  const value = pinned || p > 0 ? p : stops[0]
  return { p: value, step, go, pinned }
}

/**
 * Counts from 0 to `n` as an unpinned block scrolls through the viewport, and back when scrolling up.
 * `take` hands control to the visitor, after which scrolling no longer changes it.
 */
export function useReveal(ref: RefObject<HTMLElement | null>, n: number) {
  const { motionOn } = useLanding()
  const [count, setCount] = useState(0)
  const [taken, setTaken] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !motionOn || taken) return
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 82%",
      end: "top 12%",
      onUpdate: (s) => setCount(Math.round(s.progress * n)),
      onRefresh: (s) => setCount(Math.round(s.progress * n)),
    })
    return () => st.kill()
  }, [ref, n, motionOn, taken])
  const take = useCallback(() => setTaken(true), [])
  return { count: motionOn && !taken ? count : n, take, taken }
}

/** For sections that are not pinned: adds "wait" to each matching element until it reaches the screen, and again on the way back up. */
export function useArrive(ref: RefObject<HTMLElement | null>, selector: string, enabled: boolean) {
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    const items = el.querySelectorAll(selector)
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("wait", !e.isIntersecting && e.boundingClientRect.top > 0)), { rootMargin: "0px 0px -12% 0px" })
    items.forEach((item) => io.observe(item))
    return () => {
      io.disconnect()
      items.forEach((item) => item.classList.remove("wait"))
    }
  }, [ref, selector, enabled])
}

/** Pixel size of an element, for diagrams whose lines must match the layout exactly. */
export function useSize(ref: RefObject<Element | null>): [w: number, h: number] {
  const [size, setSize] = useState<[number, number]>([100, 100])
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setSize([Math.max(1, e.contentRect.width), Math.max(1, e.contentRect.height)]))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [ref])
  return size
}

/** Scales the coordinates of a path written on a 100 by 100 grid. */
export const scalePath = (d: string, [w, h]: [number, number]) => {
  let i = 0
  return d.replace(/-?[\d.]+/g, (n) => ((Number(n) / 100) * (i++ % 2 ? h : w)).toFixed(1))
}
