import { CinematicScene } from "../engine/CinematicScene"
import { scenes } from "../engine/scenes"
import { Awards } from "./Awards"
import { Connect } from "./Connect"
import { Businesses, Experts } from "./Network"
import { Waste } from "./Waste"

export function Linkages() {
  return (
    <>
      <Connect />
      <Experts />
      <Businesses />
      <Waste />
      <Awards />
      <CinematicScene id="brand" config={scenes.brand} />
    </>
  )
}
