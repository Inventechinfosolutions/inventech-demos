import type { ReactNode } from "react"
import { motion } from "motion/react"
import { CaretRight } from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

/** Sliding/pulsing flow arrow between process steps */
export function FlowArrow({
  className,
  size = "md",
  delay = 0,
}: {
  className?: string
  size?: "sm" | "md" | "lg"
  delay?: number
}) {
  const dim = size === "sm" ? "size-3.5" : size === "lg" ? "size-5" : "size-4"

  return (
    <motion.span
      aria-hidden
      className={cn("relative inline-flex shrink-0 items-center justify-center text-leaf", className)}
      animate={{ x: [0, 5, 0], opacity: [0.45, 1, 0.45] }}
      transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <CaretRight weight="bold" className={dim} />
      <motion.span
        className="pointer-events-none absolute inset-y-0 -left-1 w-3 rounded-full bg-leaf/25 blur-[3px]"
        animate={{ opacity: [0.15, 0.55, 0.15], x: [0, 6, 0] }}
        transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut", delay }}
      />
    </motion.span>
  )
}

/** Soft bouncing chevron in a pill (collection-style connectors) */
export function FlowChip({
  className,
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  return (
    <motion.span
      aria-hidden
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-leaf text-white shadow-md ring-2 ring-white",
        className,
      )}
      animate={{ x: [0, 4, 0], scale: [1, 1.06, 1] }}
      transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <CaretRight weight="bold" className="size-3.5" />
    </motion.span>
  )
}

/** Gentle floating / breathing motion wrapper */
export function Floaty({
  children,
  className,
  amp = 6,
  duration = 4,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  amp?: number
  duration?: number
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amp, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  )
}

/** Slow pulse ring (map pin / highlight) */
export function PulseRing({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex size-3", className)} aria-hidden>
      <motion.span
        className="absolute inset-0 rounded-full bg-leaf/40"
        animate={{ scale: [1, 2.4], opacity: [0.55, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
      />
      <span className="relative size-3 rounded-full bg-leaf shadow-[0_0_0_2px_rgba(255,255,255,0.85)]" />
    </span>
  )
}

/** Soft drifting particles for ambient life */
export function DriftDots({ className }: { className?: string }) {
  const dots = [
    { left: "12%", top: "28%", size: 5, delay: 0 },
    { left: "78%", top: "18%", size: 4, delay: 0.6 },
    { left: "62%", top: "72%", size: 6, delay: 1.1 },
    { left: "24%", top: "68%", size: 3, delay: 1.7 },
  ]

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {dots.map((dot, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-leaf/25"
          style={{ left: dot.left, top: dot.top, width: dot.size, height: dot.size }}
          animate={{ y: [0, -18, 0], opacity: [0.2, 0.55, 0.2] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: dot.delay }}
        />
      ))}
    </div>
  )
}

/** Soft ambient wash behind screen content */
export function SoftWash({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div className="absolute -top-24 -right-16 size-[340px] rounded-full bg-[radial-gradient(circle,rgba(210,249,186,0.45),transparent_68%)]" />
      <div className="absolute -bottom-28 -left-20 size-[380px] rounded-full bg-[radial-gradient(circle,rgba(47,122,69,0.08),transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.35)_0%,transparent_28%,transparent_72%,rgba(232,248,216,0.4)_100%)]" />
    </div>
  )
}

/** Corner botanical flourishes */
export function LeafDecor({
  corner = "br",
  className,
}: {
  corner?: "br" | "tr" | "bl"
  className?: string
}) {
  const pos =
    corner === "br"
      ? "right-0 bottom-0 origin-bottom-right"
      : corner === "tr"
        ? "top-0 right-0 origin-top-right"
        : "bottom-0 left-0 origin-bottom-left -scale-x-100"

  return (
    <motion.img
      src={asset("/ref/decor-leaves.png")}
      alt=""
      aria-hidden
      className={cn(
        "pointer-events-none absolute w-[140px] opacity-[0.55] select-none",
        pos,
        className,
      )}
      animate={{ y: [0, -5, 0], rotate: [0, 1.5, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
  )
}

export function SkylineDecor({ className }: { className?: string }) {
  return (
    <img
      src={asset("/ref/decor-skyline.png")}
      alt=""
      aria-hidden
      className={cn(
        "pointer-events-none absolute right-2 bottom-0 h-[72px] w-auto object-contain opacity-70 select-none",
        className,
      )}
    />
  )
}

/** Pleasant photo frame with soft edge and shadow */
export function PhotoFrame({
  src,
  alt,
  className,
  imgClassName,
  overlay,
  children,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  overlay?: boolean
  children?: ReactNode
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-[#dfe8d8] shadow-[0_10px_28px_rgba(10,61,46,0.12)] ring-1 ring-[#c6e3b4]/70",
        className,
      )}
    >
      <img src={src} alt={alt} className={cn("h-full w-full object-cover", imgClassName)} />
      {overlay ? (
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest/25 via-transparent to-white/10" />
      ) : null}
      {children}
    </div>
  )
}

/** Wrap a screen body with ambient wash + optional leaf corners */
export function ScreenShell({
  children,
  className,
  leaves = true,
}: {
  children: ReactNode
  className?: string
  leaves?: boolean
}) {
  return (
    <div className={cn("relative flex min-h-0 flex-1 flex-col overflow-hidden", className)}>
      <SoftWash />
      <DriftDots className="z-0" />
      {leaves ? <LeafDecor corner="br" className="z-0 w-[120px] opacity-40" /> : null}
      {leaves ? <LeafDecor corner="tr" className="z-0 w-[100px] opacity-30" /> : null}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  )
}
