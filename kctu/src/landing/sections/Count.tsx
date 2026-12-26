import { useEffect, useState } from "react"
import { useLanding } from "../engine/context"

/** Counts from 0 to `n` once `on` is true. Screen readers get the final number straight away. */
export function Count({ n, on }: { n: number; on: boolean }) {
  const { motionOn } = useLanding()
  const [k, setK] = useState(0)
  useEffect(() => {
    if (!on || !motionOn) return
    let id = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / 1000))
      setK(1 - (1 - p) ** 3)
      if (p < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [n, on, motionOn])
  return (
    <>
      <span aria-hidden="true">{motionOn ? Math.round(n * k) : n}</span>
      <span className="gone">{n}</span>
    </>
  )
}
