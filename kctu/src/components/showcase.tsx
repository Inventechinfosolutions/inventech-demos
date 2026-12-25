/** Animated pieces for showcase slides. They render their final state in capture mode. */
/* eslint-disable react/only-export-components */
import { animate, motion } from "motion/react"
import { useEffect, useState, type CSSProperties, type ReactNode } from "react"

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")
export const t = (duration: number, delay = 0) => ({ duration: capture ? 0 : duration, delay: capture ? 0 : delay, ease: "easeOut" as const })

export function Rise({ show, delay = 0, className, children, style }: { show: boolean; delay?: number; className?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} initial={false} animate={{ opacity: show ? 1 : 0, y: show ? 0 : 26, scale: show ? 1 : 0.97 }} transition={t(0.5, show ? delay : 0)}>
      {children}
    </motion.div>
  )
}

/** A number that counts up when it first shows. */
export function Count({ to, show }: { to: number; show: boolean }) {
  const [value, setValue] = useState(capture ? to : 0)
  useEffect(() => {
    if (capture || !show) return
    const run = animate(0, to, { duration: 1.2, ease: "easeOut", onUpdate: (n) => setValue(Math.round(n)) })
    return () => run.stop()
  }, [to, show])
  return <>{value.toLocaleString("en-IN")}</>
}
