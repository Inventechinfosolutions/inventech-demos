export type SceneMeta = {
  id: string
  title: string
  kicker: string
  nav: string
  beats: number
  notes?: string
  source?: string
}

export const SCENES: SceneMeta[] = [
  {
    id: "cover",
    title: "KIADB Land-Allotment Proposal",
    kicker: "E-Waste Dismantling & Recycling Facility",
    nav: "Cover",
    beats: 2,
    source: "Cover / project summary · p.1–3",
  },
  {
    id: "company",
    title: "Company & Clients",
    kicker: "About Inventech · client placeholders pending detail",
    nav: "Company",
    beats: 3,
    source: "Company pack · placeholders pending",
  },
  {
    id: "glance",
    title: "Project at a Glance",
    kicker: "Principal parameters from the project report",
    nav: "Glance",
    beats: 3,
    source: "Project summary · p.3",
  },
  {
    id: "applicant",
    title: "Applicant Profile",
    kicker: "Inventech Info Solutions Private Limited",
    nav: "Applicant",
    beats: 3,
    source: "Promoter’s Background · p.10–12",
  },
  {
    id: "context",
    title: "Project Context & Regulatory Framework",
    kicker: "India · Karnataka · EPR targets",
    nav: "Context",
    beats: 3,
    source: "Introduction & Karnataka requirement · p.3–4",
  },
  {
    id: "sourcing",
    title: "E-Waste Categories & Proposed Sourcing",
    kicker: "Incoming groups and indicative supply mix",
    nav: "Sourcing",
    beats: 3,
    source: "Categories & sourcing · p.4–8",
  },
  {
    id: "ramp",
    title: "Feedstock Ramp-Up",
    kicker: "Utilisation and annual procurement plan",
    nav: "Ramp-up",
    beats: 3,
    source: "Economic size & sourcing · p.5 / p.8",
  },
  {
    id: "process",
    title: "Process Flow & Operating Boundary",
    kicker: "In-scope pre-processing · Downstream refining outside",
    nav: "Process",
    beats: 4,
    source: "Technology · p.6",
  },
  {
    id: "machinery",
    title: "Plant & Machinery",
    kicker: "Equipment groups and report-stated budgets",
    nav: "Machinery",
    beats: 3,
    source: "Technology · p.6–7",
  },
  {
    id: "balance",
    title: "Material Balance & Recovered Fractions",
    kicker: "Assumption-led residue share and offtake destinations",
    nav: "Balance",
    beats: 3,
    source: "Sourcing / buyers / residues · p.8–10",
  },
  {
    id: "land",
    title: "Land Requirement & Area Statement",
    kicker: "1.95 acres · schematic layout",
    nav: "Land",
    beats: 3,
    source: "Layout · p.13–14",
  },
  {
    id: "environment",
    title: "Environmental Safeguards & Residue Handling",
    kicker: "On-site provisions and authorised destinations",
    nav: "Environment",
    beats: 3,
    source: "Technology & residue handling · p.7 / p.9–10",
  },
  {
    id: "manpower",
    title: "Manpower & Utilities",
    kicker: "Staffing · power · water",
    nav: "Manpower",
    beats: 3,
    source: "Section 10 · p.16–17",
  },
  {
    id: "schedule",
    title: "Regulatory Approvals & Implementation Schedule",
    kicker: "Required sequence · ~16 months to commencement",
    nav: "Schedule",
    beats: 3,
    source: "Sections 11 & 22 · p.18–19 / p.33",
  },
  {
    id: "cost",
    title: "Project Cost & Means of Finance",
    kicker: "₹25.81 crore · equity and term loan",
    nav: "Cost",
    beats: 3,
    source: "Section 13 · p.23",
  },
  {
    id: "finance",
    title: "Financial Projections & Sensitivities",
    kicker: "Report projections · not guaranteed results",
    nav: "Finance",
    beats: 3,
    source: "P&L, ratios, BEP, sensitivities · p.28–31",
  },
  {
    id: "summary",
    title: "Proposal Summary",
    kicker: "Project particulars as submitted in the project report",
    nav: "Close",
    beats: 2,
    source: "Project summary",
  },
]

export const THANKS_INDEX = SCENES.length - 1
export const BACKUP_START = SCENES.length

export function slideLabel(index: number) {
  return String(index + 1).padStart(2, "0")
}
