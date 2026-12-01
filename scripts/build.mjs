import { execSync } from "node:child_process"
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs"
import { DEMOS, resolveDemos } from "./demos.config.mjs"

const run = (cmd, cwd, env = {}) =>
  execSync(cmd, { cwd, stdio: "inherit", env: { ...process.env, ...env } })

const selected = resolveDemos()
const skipped = DEMOS.filter((d) => !selected.some((s) => s.id === d.id))

console.log(`Building ${selected.length} demo(s): ${selected.map((d) => d.id).join(", ") || "(none)"}`)
if (skipped.length) {
  console.log(`Skipping ${skipped.length} disabled demo(s): ${skipped.map((d) => d.id).join(", ")}`)
  console.log("Tip: set enabled:true in scripts/demos.config.mjs, or DEMOS_ENABLED=all / DEMOS_ENABLED=id1,id2")
}

rmSync("dist", { recursive: true, force: true })
mkdirSync("dist")
cpSync("home", "dist", { recursive: true })

writeFileSync(
  "dist/demos.json",
  JSON.stringify(
    selected.map((d) => ({
      client: d.client,
      title: d.title,
      summary: d.summary,
      href: `${d.distPath}/`,
      image: d.image,
    })),
    null,
    2,
  ),
)

for (const app of selected.filter((d) => d.kind === "vite")) {
  if (!existsSync(`${app.folder}/node_modules`)) run("npm ci", app.folder)
  run("npm run build", app.folder, { DEMO_BASE: `/${app.distPath}/` })
  cpSync(`${app.folder}/dist`, `dist/${app.distPath}`, { recursive: true })
}

for (const site of selected.filter((d) => d.kind === "static")) {
  cpSync(site.folder, `dist/${site.distPath}`, { recursive: true })
}

console.log(`\nBuilt ${selected.length} demo(s) into dist/`)
