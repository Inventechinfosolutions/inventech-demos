import { movieIndex, type MovieIndex } from "./samples"

const urls = import.meta.glob<string>("../reels/*.{mp4,webp}", { eager: true, query: "?url", import: "default" })
export const reel = (name: string, ext: "mp4" | "webp") => urls[`../reels/${name}.${ext}`]

type Source = {
  name: string
  path: string
  index: MovieIndex
  wanted: number
  direction?: number
  poster: HTMLImageElement
  video?: HTMLVideoElement
  buffer?: ArrayBuffer
  config?: VideoDecoderConfig
}

export type Frame = { image: CanvasImageSource | null; actual: number; n: number }

// Each reel is a muted H.264 MP4 with no B-frames. The small sample index
// lets us seek directly to an IDR without parsing the entire film in JS.
// Only the scroll handler selects frames. Decoding never advances the timeline.
export function makeScrubber(requestPaint: () => void) {
  const sources = new Map<string, Source>()
  const frames = new Map<string, HTMLCanvasElement>()
  const limit = matchMedia("(max-width: 800px)").matches ? 16 : 32
  let selected: Source | null = null
  let codec: VideoDecoder | null = null
  let decoding = false
  let task: Source | null = null
  let alive = true

  function store(key: string, canvas: HTMLCanvasElement) {
    frames.set(key, canvas)
    while (frames.size > limit) {
      const oldest = frames.keys().next().value!
      const surface = frames.get(oldest)!
      frames.delete(oldest)
      surface.width = surface.height = 0
    }
  }

  function videoFallback(s: Source) {
    if (s.video) return
    const v = (s.video = document.createElement("video"))
    v.muted = true
    v.playsInline = true
    v.preload = "auto"
    v.onloadeddata = v.onseeked = () => {
      if (s === selected) requestPaint()
    }
    v.src = s.path
    v.load()
  }

  function source(name: string) {
    const known = sources.get(name)
    if (known) return known
    const poster = new Image()
    const s: Source = { name, path: reel(name, "mp4"), index: movieIndex[name], wanted: 0, poster }
    sources.set(name, s)
    poster.onload = () => {
      if (s === selected) requestPaint()
    }
    poster.src = reel(name, "webp")
    if (!window.VideoDecoder || !window.EncodedVideoChunk) {
      videoFallback(s)
    } else {
      fetch(s.path)
        .then((res) => {
          if (!res.ok) throw Error("Unable to load reel")
          return res.arrayBuffer()
        })
        .then((buffer) => {
          if (!alive) return
          const { avcc, length, codec } = s.index
          const description = new Uint8Array(buffer, avcc, length)
          s.config = { codec, description, optimizeForLatency: true, hardwareAcceleration: "prefer-software" }
          s.buffer = buffer
          if (s === selected) requestPaint()
        })
        .catch(() => videoFallback(s))
    }
    return s
  }

  function fail() {
    if (task) videoFallback(task)
    codec = null
    task = null
    decoding = false
    requestPaint()
  }

  function output(frame: VideoFrame) {
    const number = Math.round((frame.timestamp * 30) / 1000000)
    try {
      if (!task || task !== selected) return
      const key = `${task.name}/${number}`
      if (frames.has(key)) return
      const surface = document.createElement("canvas")
      surface.width = frame.displayWidth
      surface.height = frame.displayHeight
      surface.getContext("2d", { alpha: false })!.drawImage(frame, 0, 0)
      store(key, surface)
      if (number === task.wanted) requestPaint()
    } finally {
      frame.close()
    }
  }

  async function decode(s: Source, group: number) {
    if (decoding || s.video || !s.buffer || !s.config || group < 0 || group >= s.index.pos.length - 1) return
    decoding = true
    task = s
    try {
      const { pos, interval } = s.index
      if (!codec) codec = new VideoDecoder({ output, error: fail })
      codec.configure(s.config)
      for (let i = group; i < Math.min(pos.length - 1, group + interval); i++) {
        codec.decode(
          new EncodedVideoChunk({
            type: i === group ? "key" : "delta",
            timestamp: Math.round((i * 1000000) / 30),
            data: new Uint8Array(s.buffer, pos[i], pos[i + 1] - pos[i]),
          }),
        )
      }
      await codec.flush()
      decoding = false
      task = null
      if (selected && !selected.video && !frames.has(`${selected.name}/${selected.wanted}`)) requestPaint()
    } catch {
      if (decoding) fail()
    }
  }

  function frameAt(name: string, progress: number): Frame {
    const s = (selected = source(name))
    const { pos, interval } = s.index
    const n = Math.round(progress * (pos.length - 2))
    const direction = Math.sign(n - s.wanted) || s.direction || 1
    s.direction = direction
    s.wanted = n
    let image: CanvasImageSource | null = null
    let actual = -1
    if (s.video) {
      const v = s.video
      const time = (n + 0.35) / 30
      if (v.readyState >= 1 && !v.seeking && Math.abs(v.currentTime - time) > 0.01) v.currentTime = time
      if (!v.seeking && v.readyState >= 2) {
        image = v
        actual = n
      }
    } else if (s.buffer) {
      const group = n - (n % interval)
      const key = `${name}/${n}`
      const hit = frames.get(key)
      if (hit) {
        image = hit
        actual = n
        const next = group + interval * direction
        if (!frames.has(`${name}/${next}`)) decode(s, next)
      } else {
        decode(s, group)
        for (let d = 1; d <= interval && !image; d++)
          for (const index of [n - d * direction, n + d * direction]) {
            const near = frames.get(`${name}/${index}`)
            if (near) {
              image = near
              actual = index
              break
            }
          }
      }
    }
    if (!image && s.poster.naturalWidth) image = s.poster
    return { image, actual, n }
  }

  function destroy() {
    alive = false
    if (codec && codec.state !== "closed") codec.close()
    for (const s of sources.values()) s.video?.removeAttribute("src")
    for (const surface of frames.values()) surface.width = surface.height = 0
    frames.clear()
  }

  return { frameAt, preload: source, destroy }
}
