import { createContext, useContext } from "react"

export type LandingContext = {
  /** Picks the English or Kannada half of an "English|ಕನ್ನಡ" string. */
  t: (s: string) => string
  /** Runs a named action: opens a guide ("svc3"), a dialog ("login") or scrolls to a section ("#finance").
   *  "ramp4" and "doc2" open a side drawer. "find:Quality|…" filters the workshops by category and goes there. */
  run: (action: string) => void
  kn: boolean
  motionOn: boolean
}

export const Ctx = createContext<LandingContext>({ t: (s) => s, run: () => {}, kn: false, motionOn: true })
export const useLanding = () => useContext(Ctx)
