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

/** Springs into place from small, for icons and nodes. */
export function Pop({ show, delay = 0, className, children, style }: { show: boolean; delay?: number; className?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} initial={false} animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.4 }} transition={capture ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 18, delay: show ? delay : 0 }}>
      {children}
    </motion.div>
  )
}

type Keyframes = { x?: number[]; y?: number[]; scale?: number[]; opacity?: number[]; rotate?: number[] }

/** Repeats a gentle movement while the slide is on screen. Still in capture mode. */
export function Loop({ to, duration, delay = 0, ease = "easeInOut", className, style, children }: { to: Keyframes; duration: number; delay?: number; ease?: "easeInOut" | "linear" | "easeOut"; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <motion.div className={className} style={style} animate={capture ? undefined : to} transition={{ duration, delay, ease, repeat: Infinity }}>
      {children}
    </motion.div>
  )
}
