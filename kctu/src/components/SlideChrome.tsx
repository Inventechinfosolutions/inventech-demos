import type { ReactNode } from "react"
import { ASSETS } from "@/content/registry"
import { ORG } from "@/content/facts"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"
import { FlagRibbon, KaEmblem, KctuMark, LandmarkWash } from "@/components/graphics"

export function DeckHeader({ className }: { className?: string }) {
  return (
    <header className={cn("relative z-10 flex h-[96px] shrink-0 items-center px-8", className)}>
      <FlagRibbon className="h-[112px] w-[248px]" />
      <div className="relative z-10 flex items-center gap-3">
        <KctuMark className="h-[72px] w-[72px]" />
        <div className="flex items-center gap-2.5">
          <span className="text-[26px] font-extrabold tracking-tight text-[#e07a1f]">KCTU</span>
          <span className="h-9 w-px bg-[#c5d0dc]" />
          <p className="max-w-[228px] text-[14px] leading-[1.15] font-bold text-[#143a72]">
            Karnataka Council for
            <br />
            Technological Upgradation
          </p>
        </div>
      </div>
      <div className="relative z-10 mr-[308px] ml-auto flex items-center gap-3">
        <KaEmblem className="h-[72px]" />
        <span className="h-9 w-px bg-[#c5d0dc]" />
        <p className="max-w-[128px] text-[15px] leading-tight font-bold text-[#143a72]">Government of Karnataka</p>
      </div>
      <LandmarkWash
        src={asset(ASSETS.vidhanaHeader, 1)}
        alt=""
        fade="none"
        className="top-0 right-0 h-[156px] w-[338px] opacity-95"
      />
    </header>
  )
}

export function SlideHeader({
  kicker,
  title,
  className,
}: {
  kicker?: string
  title: string
  className?: string
}) {
  return (
    <header className={cn("flex shrink-0 items-center justify-between gap-4", className)}>
      <div className="flex min-w-0 items-center gap-3">
        <KctuMark className="size-11" />
        <div className="min-w-0">
          {kicker ? (
            <p className="text-[11px] font-semibold tracking-[0.14em] text-navy-mid uppercase">{kicker}</p>
          ) : null}
          <h1 className="truncate text-[22px] font-bold tracking-tight text-navy">{title}</h1>
        </div>
      </div>
      <p className="max-w-[280px] text-right text-[11px] leading-tight font-medium text-muted">{ORG.parent}</p>
    </header>
  )
}

export function SlideFooter({
  index,
  total,
  label,
}: {
  index: number
  total: number
  label: string
}) {
  return (
    <footer className="flex shrink-0 items-center justify-between gap-4 pt-3">
      <img src={asset(ASSETS.inventechLogo, 1)} alt={ORG.client} className="h-7 w-auto object-contain" />
      <span className="rounded-md bg-white/80 px-2 py-0.5 text-[11px] font-medium tracking-wide text-muted">
        {index}/{total} · {label}
      </span>
    </footer>
  )
}

export function SlideStage({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex h-full flex-col bg-canvas px-8 pt-6 pb-5", className)}>
      {children}
    </div>
  )
}
