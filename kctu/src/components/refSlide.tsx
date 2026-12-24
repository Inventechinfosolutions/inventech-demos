/** Shared pieces for slides laid out in 1672×941 reference-image pixels. */
/* eslint-disable react/only-export-components */
import type { CSSProperties, ReactNode } from "react"
import { ASSETS } from "@/content/registry"
import { FlagRibbon, KaEmblem, KctuMark, LandmarkWash } from "@/components/graphics"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

export const at = (x: number, y: number, w: number, h: number): CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h })

export function Art({ src, x, y, w, h }: { src: string; x: number; y: number; w: number; h: number }) {
  return <img src={asset(src)} alt="" className="object-contain" style={at(x, y, w, h)} />
}

export function Lines({ text, x, y, w, size, leading, className }: { text: string; x: number; y: number; w: number; size: number; leading: number; className?: string }) {
  return (
    <p className={cn("absolute whitespace-nowrap", className)} style={{ left: x, top: y, width: w, fontSize: size, lineHeight: `${leading}px` }}>
      {text.split("\n").map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </p>
  )
}

export function Pill({ x, y, w, h, children, className }: { x: number; y: number; w: number; h: number; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3 rounded-full bg-[linear-gradient(180deg,#0b4a9e,#062a66)] font-extrabold whitespace-nowrap text-white", className)} style={{ ...at(x, y, w, h), fontSize: 23 }}>
      {children}
    </div>
  )
}

const REF_W = 1672
const REF_H = 941

type Props = {
  titleLeft: string
  titleRight: string
  subtitle: string
  /** Shows the sub-heading as a large band, with this key figure picked out ahead of it. */
  highlight?: string
  /** Header offsets measured from the slide's reference image. */
  layout: { logoX: number; emblemX: number; titleX: number; titleY: number; titleSize: number; subtitleSize: number; ribbon?: boolean }
  children: ReactNode
}

/** White 1440×810 slide with the KCTU / Government header, title and subtitle. */
export function RefSlide({ titleLeft, titleRight, subtitle, highlight, layout, children }: Props) {
  const { logoX, emblemX, titleX, titleY, titleSize, subtitleSize, ribbon = true } = layout
  return (
    <div className="relative h-full overflow-hidden bg-white">
      <div className="absolute top-0 left-0 origin-top-left" style={{ width: REF_W, height: REF_H, transform: `scale(${1440 / REF_W})` }}>
        {ribbon && <FlagRibbon className="h-[100px] w-[150px]" />}
        <LandmarkWash src={asset(ASSETS.vidhanaHeader, 1)} alt="" fade="none" className="top-0 -right-6 h-[166px] w-[340px]" />

        <header>
          <div className="absolute top-0 h-[70px] w-[440px]" style={{ left: logoX }}>
            <KctuMark className="absolute top-[3px] left-0 h-[62px] w-[62px]" />
            <span className="absolute top-[12px] left-[68px] text-[32px] font-extrabold tracking-tight text-[#e8661a]">KCTU</span>
            <span className="absolute top-[11px] left-[154px] h-[46px] w-[1.5px] bg-[#8fa3c4]" />
            <p className="absolute top-[6px] left-[166px] text-[17px] leading-[25px] font-extrabold whitespace-nowrap text-[#0b2a66]">
              Karnataka Council for
              <br />
              Technological Upgradation
            </p>
          </div>
          <div className="absolute top-0 h-[76px] w-[300px]" style={{ left: emblemX }}>
            <KaEmblem className="absolute top-[4px] left-0 h-[68px]" />
            <span className="absolute top-[14px] left-[99px] h-[50px] w-[1.5px] bg-[#8fa3c4]" />
            <p className="absolute top-[11px] left-[114px] text-[20px] leading-[27px] font-extrabold whitespace-nowrap text-[#0b2a66]">
              Government of
              <br />
              Karnataka
            </p>
          </div>
          <h1 className="absolute font-extrabold whitespace-nowrap text-[#0b2a66]" style={{ left: titleX, top: titleY, fontSize: titleSize, lineHeight: "48px" }}>
            {titleLeft} <span className="text-[#c4121a]">{titleRight}</span>
          </h1>
          {highlight ? (
            <p className="absolute flex items-center justify-center gap-5 rounded-[20px] bg-[linear-gradient(180deg,#0b4a9e,#062a66)] font-extrabold whitespace-nowrap text-white" style={{ left: 60, top: titleY + 60, width: 1552, height: 88, fontSize: 36 }}>
              <span className="text-[52px] text-[#f9bc0b] uppercase">{highlight}</span>
              {subtitle}
            </p>
          ) : (
            <>
              <p className="absolute font-semibold whitespace-nowrap text-[#1f3a6b]" style={{ left: titleX + 1, top: titleY + 48, fontSize: subtitleSize, lineHeight: "28px" }}>
                {subtitle}
              </p>
              <span className="absolute h-[6px] w-[72px] rounded-full bg-[#f9bc0b]" style={{ left: titleX + 1, top: titleY + 84 }} />
            </>
          )}
        </header>

        {children}
      </div>
    </div>
  )
}
