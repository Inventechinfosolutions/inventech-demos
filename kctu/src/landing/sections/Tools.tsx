import { Assistant } from "./Assistant"
import { FormBuilder } from "./FormBuilder"
import { ProjectReport } from "./ProjectReport"
import { Support } from "./Support"

export function Tools() {
  return (
    <>
      <ProjectReport />
      <Assistant />
      <FormBuilder />
      <Support />
    </>
  )
}
