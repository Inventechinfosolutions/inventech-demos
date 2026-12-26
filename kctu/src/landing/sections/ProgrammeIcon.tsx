import type { ReactNode } from "react"

/**
 * One line drawing per programme. Classes name the small movement a part makes when its card is hovered or focused:
 * draw, spin, back (spin the other way), tilt, glow, grow, pop, slide. The rest of the time the drawing is still.
 */
const L = ({ d, c, o }: { d: string; c?: string; o?: number }) => <path d={d} className={c} pathLength={c?.includes("draw") ? 1 : undefined} style={o ? { animationDelay: `${o}s` } : undefined} />
const gear = "M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"

const drawings: ReactNode[] = [
  <><L c="draw" d="M12 2.500a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13" /><L d="M8.500 14.500 7 22l5-2.800L17 22l-1.500-7.500" /><L c="draw" o={0.4} d="m9.300 9 2 2 3.600-3.800" /></>,
  <><g transform="translate(-2.500 1.500) scale(.82)"><g className="spin"><circle cx="12" cy="12" r="5.500" /><L d={gear} /></g></g><g transform="translate(14 1) scale(.38)"><g className="back"><circle cx="12" cy="12" r="5.500" strokeWidth="4" /><path d={gear} strokeWidth="4" /></g></g></>,
  <><L c="tilt" d="M14.700 6.300a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.500-3.500a5.500 5.500 0 0 1-7.300 7.300l-6.500 6.500a2 2 0 0 1-2.900-2.900l6.500-6.500a5.500 5.500 0 0 1 7.300-7.300z" /><L c="extra" d="M3 4.500h3" /><L c="extra" o={0.12} d="M3 8h4.500" /><L c="extra" o={0.24} d="M17 20h4" /></>,
  <><L c="glow" d="M9 17.500c0-1.800-3-3.300-3-7.200a6 6 0 0 1 12 0c0 3.900-3 5.400-3 7.200zM9.500 21h5" /><L c="extra" d="M12 .8v1.500M3 4l1.200 1M21 4l-1.200 1" /></>,
  <><L c="slide" d="M12 15l-3-3c1-4 4-8.500 10.500-9C19 9.500 15 13.500 12 15zM9 12H5l2.500-4 3.500.5M12 15v4l4-2.500-.5-3.500" /><L c="extra" d="M5 16c-1.500 1-2 5-2 5s4-.5 5-2" /></>,
  <><L d="m11 17 2 2a1.400 1.400 0 0 0 2-2M14 14l2.500 2.500a1.400 1.400 0 0 0 2-2L14.700 10.800a2 2 0 0 0-2.800 0l-.9.900a1.400 1.400 0 0 1-2-2l2.800-2.800a4 4 0 0 1 4.700-.7l1.500.8H22M2 5h4l2 1M2 15h2l5 5a1.400 1.400 0 0 0 2-2" /><L c="extra" d="M9 2.500l.8 1.500M12 1.500v2M15 2.500 14.200 4" /></>,
  <><L d="M4 11v9h16v-9M3 8l2-5h14l2 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z" /><L c="draw" d="M9.500 20v-5h5v5" /></>,
  <><g className="tilt"><circle cx="12" cy="12" r="8.500" /><L d="M3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17" /></g><path className="route" d="M5 15.500C8 6.500 15 5.500 19 9" strokeDasharray="1.500 2" /></>,
  <><L d="M2.500 6h19v12h-19z" /><circle cx="12" cy="12" r="2.500" className="pop" /><L c="extra" d="M6 9.500v5" /><L c="extra" o={0.12} d="M18 9.500v5" /></>,
  <><circle cx="9" cy="8" r="3.500" /><L d="M2.500 20a6.500 6.500 0 0 1 13 0" /><L c="slide" d="M16 4.800a3.500 3.500 0 0 1 0 6.400M18.500 14.500A6.500 6.500 0 0 1 21.500 20" /></>,
  <><L d="M12 2.500 20 5v6.500c0 5-3.500 8-8 10-4.500-2-8-5-8-10V5z" /><L c="draw" d="m8.500 12 2.500 2.500 4.500-5" /></>,
  <><L d="M4 4h16v12H11l-5 4.500V16H4z" /><L c="extra" d="M8 10h.01" /><L c="extra" o={0.12} d="M12 10h.01" /><L c="extra" o={0.24} d="M16 10h.01" /></>,
  <><L c="slide" d="m12 4 10.500 5L12 14 1.500 9z" /><L d="M6 11.500V16c3 3 9 3 12 0v-4.500" /><L c="draw" d="M22.500 9v6" /></>,
  <><L d="M3 21V10l6 4v-4l6 4V3h5l1 18z" /><L c="extra" d="M7 17.500h2" /><L c="extra" o={0.12} d="M12 17.500h2" /><L c="extra" o={0.24} d="M17 17.500h1" /></>,
  <><circle cx="12" cy="8" r="4.500" /><L d="M4 21.500a8 8 0 0 1 16 0" /><L c="glow" d="m12 15.500.9 1.800 2 .3-1.500 1.400.4 2-1.800-1-1.800 1 .4-2-1.500-1.400 2-.3z" /></>,
  <><L d="M3 21h18" /><L c="grow" d="M6 21v-5" /><L c="grow" o={0.1} d="M10.500 21v-8" /><L c="grow" o={0.2} d="M15 21V9.500" /><L c="grow" o={0.3} d="M19.500 21V6" /><L c="draw" o={0.3} d="M4 10.500 9 7l4 1.500L20 2.500" /></>,
  <><L c="unfold" d="M20.500 3.500c1 9.500-3 15-9.500 15a6 6 0 0 1-6-6c0-6 6.500-9 15.500-9z" /><L c="draw" d="M3 21c2-5.500 6-9 11-11" /></>,
]

export const ProgrammeIcon = ({ i }: { i: number }) => (
  <svg className="p-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {drawings[i]}
  </svg>
)
