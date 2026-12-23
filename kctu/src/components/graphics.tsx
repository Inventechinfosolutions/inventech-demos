import type { ReactNode } from "react"
import { motion } from "motion/react"
import { ASSETS } from "@/content/registry"
import { ArrowRight } from "@/lib/icons"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

export function KctuMark({ className }: { className?: string }) {
  return (
    <img
      src={asset(ASSETS.kctuLogo)}
      alt="Karnataka Council for Technological Upgradation"
      className={cn("h-14 w-14 object-contain", className)}
    />
  )
}

export function KaEmblem({ className }: { className?: string }) {
  return (
    <img
      src={asset(ASSETS.kaEmblem)}
      alt="Government of Karnataka"
      className={cn("h-16 w-auto object-contain", className)}
    />
  )
}

export function FlagRibbon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 280 130"
      className={cn("pointer-events-none absolute top-0 left-0 h-[118px] w-[260px]", className)}
    >
      <path d="M0 0h248c-38 18-86 14-148 46C62 64 28 86 0 92Z" fill="#c81d2c" />
      <path d="M0 0h214c-42 22-92 18-150 52C40 66 18 80 0 86Z" fill="#a31422" />
      <path d="M0 28h168c-36 22-78 20-124 50C28 86 12 96 0 102Z" fill="#f0c43a" />
      <path d="M0 46h118c-28 18-58 18-90 40C16 92 8 98 0 102Z" fill="#e8b01e" />
    </svg>
  )
}

export function LandmarkWash({
  src,
  alt,
  className,
  fade = "left",
}: {
  src: string
  alt: string
  className?: string
  fade?: "left" | "right" | "bottom" | "none"
}) {
  const mask =
    fade === "left"
      ? "radial-gradient(ellipse at 78% 42%, #000 42%, transparent 78%)"
      : fade === "right"
        ? "radial-gradient(ellipse at 22% 58%, #000 42%, transparent 78%)"
        : fade === "bottom"
          ? "linear-gradient(180deg, #000 55%, transparent 100%)"
          : undefined

  return (
    <img
      src={src}
      alt={alt}
      className={cn("pointer-events-none absolute object-contain", className)}
      style={mask ? { maskImage: mask, WebkitMaskImage: mask } : undefined}
    />
  )
}

export function PhotoFrame({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl bg-[#d9e4ef] ring-1 ring-line", className)}>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  )
}

export function IconStamp({
  children,
  label,
  className,
}: {
  children: ReactNode
  label: string
  className?: string
}) {
  return (
    <div className={cn("flex flex-col items-center gap-2 text-center", className)}>
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-white text-navy shadow-[0_8px_18px_rgba(11,58,110,0.12)] ring-1 ring-line">
        {children}
      </span>
      <p className="text-[13px] font-semibold text-ink">{label}</p>
    </div>
  )
}

const capture = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("capture")

export function FlowArrow({ className }: { className?: string }) {
  return (
    <motion.span
      aria-hidden
      className={cn("inline-flex text-navy-mid", className)}
      animate={capture ? { x: 0, opacity: 1 } : { x: [0, 5, 0], opacity: [0.5, 1, 0.5] }}
      transition={capture ? { duration: 0 } : { duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
    >
      <ArrowRight weight="bold" className="size-5" />
    </motion.span>
  )
}

export function Chip({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-navy ring-1 ring-line",
        className,
      )}
    >
      {children}
    </span>
  )
}
