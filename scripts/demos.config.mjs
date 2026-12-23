/**
 * Demo inventory for the inventech-demos site.
 *
 * Flip `enabled: false` to skip a project in Cloudflare / `npm run build`.
 * That is the main way to cut build time when many old demos are unused.
 *
 * Overrides (CI / local):
 *   DEMOS_ENABLED=all                         → build every demo
 *   DEMOS_ENABLED=ewaste-kiadb,KBOCW,dpir      → build only these folder names
 *   DEMOS_ENABLED=ewaste-kiadb                 → single-demo fast build
 */

/** @typedef {{ id: string, kind: "vite" | "static", folder: string, distPath: string, enabled: boolean, client: string, title: string, summary: string, image: string }} Demo */

/** @type {Demo[]} */
export const DEMOS = [
  {
    id: "KBOCW",
    kind: "vite",
    folder: "KBOCW",
    distPath: "KBOCW",
    enabled: true,
    client: "Government of Karnataka",
    title: "Integrated Monitoring Portal",
    summary:
      "State portal shell for department dashboards, a Secretary overview, and a separate interactive analytics workspace.",
    image: "previews/KBOCW.jpg",
  },
  {
    id: "labour-cess",
    kind: "vite",
    folder: "labour-cess",
    distPath: "labour-cess",
    enabled: true,
    client: "Government of Karnataka · KBOCWWB",
    title: "Labour CESS Tracking & Monitoring System",
    summary: "Animated presenter deck for the Board committee. Use Space to move through each scene.",
    image: "previews/labour-cess.jpg",
  },
  {
    id: "ewaste-kiadb",
    kind: "vite",
    folder: "ewaste-kiadb",
    distPath: "ewaste-kiadb",
    enabled: true,
    client: "Inventech · KIADB land allotment",
    title: "E-Waste Facility · KIADB Proposal Deck",
    summary:
      "Visual-first presenter deck for the e-waste dismantling and recycling facility proposal — capacity, process, land, cost and finance from the project report.",
    image: "previews/ewaste-kiadb.jpg",
  },
  {
    id: "kctu",
    kind: "vite",
    folder: "kctu",
    distPath: "kctu",
    enabled: true,
    client: "Government of Karnataka · KCTU",
    title: "KCTU · Presenter Deck",
    summary:
      "Visual-first presenter deck for the Karnataka Council for Technological Upgradation — schemes, technology support and MSME programmes.",
    image: "previews/kctu.jpg",
  },
  {
    id: "dpir",
    kind: "vite",
    folder: "dpir",
    distPath: "dpir",
    enabled: true,
    client: "Government of Karnataka · DIPR",
    title: "DPIR · Advertisement Monitoring Tool",
    summary:
      "Interactive presentation of the advertisement lifecycle, from campaign creation, approval and assets to multi-channel execution, vendor tracking, verification and reports.",
    image: "previews/dpir.jpg",
  },

  // --- temporarily disabled to keep Cloudflare builds fast ---
  {
    id: "global-connect",
    kind: "vite",
    folder: "global-connect",
    distPath: "global-connect",
    enabled: false,
    client: "Global Connect",
    title: "Global Connect",
    summary: "Multi-page portal demo for investors, talent and partners, with themes and page transitions.",
    image: "previews/global-connect.jpg",
  },
  {
    id: "ksic",
    kind: "static",
    folder: "KSIC",
    distPath: "ksic",
    enabled: false,
    client: "Karnataka Silk Industries Corporation",
    title: "KSIC · Design Gallery",
    summary: "Eight home page concepts for Mysore Silk, with simple and pleasant animation.",
    image: "previews/ksic.jpg",
  },
  {
    id: "bda",
    kind: "vite",
    folder: "bda",
    distPath: "bda",
    enabled: false,
    client: "Bangalore Development Authority",
    title: "BDA · Main Web App",
    summary:
      "Nine interactive home page designs for BDA, from photo and illustrated to showcase, modern, geometric, orbit, a citizen portal with a new sitemap, a citizen services portal and a watercolour portal, with live content from bdakarnataka.in.",
    image: "previews/bda.jpg",
  },
  {
    id: "fms",
    kind: "vite",
    folder: "fms",
    distPath: "fms",
    enabled: false,
    client: "Rajiv Gandhi University of Health Sciences",
    title: "RGUHS FMS · Finance Management System",
    summary: "Finance management for bills, receipts, budgets, payments and bank reconciliation, with a dashboard for each role.",
    image: "previews/fms.jpg",
  },
  {
    id: "solar",
    kind: "vite",
    folder: "solar",
    distPath: "solar",
    enabled: false,
    client: "Renewable energy · Solar and wind",
    title: "Solar PMIS · Project Management",
    summary:
      "Approvals portal for solar and wind projects, from developer applications to officer review, approval and milestones, with dashboards for each role.",
    image: "previews/solar.jpg",
  },
  {
    id: "guest-house",
    kind: "vite",
    folder: "guest-house",
    distPath: "guest-house",
    enabled: false,
    client: "Government guest houses",
    title: "Guest House Booking",
    summary: "Book guest house rooms by city, building and floor, with payment, digital room access and an admin console.",
    image: "previews/guest-house.jpg",
  },
  {
    id: "ocss",
    kind: "vite",
    folder: "ocss",
    distPath: "ocss",
    enabled: false,
    client: "Government of Karnataka · KPID Competent Authority",
    title: "CSMS · Claim Settlement Management System",
    summary:
      "Executive dashboard for settling investor claims, with victims, eligibility, payments, settlement and audit reports and a Karnataka district map.",
    image: "previews/ocss.jpg",
  },
  {
    id: "pension",
    kind: "vite",
    folder: "pension",
    distPath: "pension",
    enabled: true,
    client: "Pension departments",
    title: "PensionFlow AI · Pension Recovery Management",
    summary:
      "Pensioner records, life verification, documents and recovery of excess pension in instalments, with a dashboard for each role.",
    image: "previews/pension.jpg",
  },
]

export function resolveDemos() {
  const raw = (process.env.DEMOS_ENABLED || "").trim()
  if (!raw) return DEMOS.filter((d) => d.enabled)

  if (raw.toLowerCase() === "all") return [...DEMOS]

  const wanted = new Set(
    raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  )
  const selected = DEMOS.filter((d) => wanted.has(d.id) || wanted.has(d.folder) || wanted.has(d.distPath))
  if (selected.length === 0) {
    throw new Error(
      `DEMOS_ENABLED=${JSON.stringify(raw)} matched no demos. Use ids like: ${DEMOS.map((d) => d.id).join(", ")}`,
    )
  }
  return selected
}
