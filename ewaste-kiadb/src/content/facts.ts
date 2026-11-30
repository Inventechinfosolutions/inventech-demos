/**
 * Auditable slide facts for the KIADB land-allotment deck.
 * Every value is copied from EWaste_Project_Report_Final.pdf.
 * Do not invent figures, calculate new ratios, or upgrade assumptions into commitments.
 */

export type Qualifier = "as-stated" | "assumption" | "projection" | "indicative" | "estimate" | "to-verify"

export type Fact = {
  label: string
  value: string
  unit?: string
  qualifier?: Qualifier
  note?: string
  source?: string
}

export const QUALIFIER_LABEL: Record<Qualifier, string> = {
  "as-stated": "As stated in project report",
  assumption: "Assumption",
  projection: "Projection",
  indicative: "Indicative",
  estimate: "Estimate",
  "to-verify": "To be verified",
}

export const APPLICANT = {
  name: "Inventech Info Solutions Private Limited",
  short: "Inventech Info Solutions",
  cin: "U72200KA2010PTC052372",
  pan: "AACCI2564A",
  incorporated: "05 February 2010",
  registeredOffice: "#296/D/2/56, 2nd Floor, 9th Main Road, 5th Block, Jayanagar, Bangalore, Karnataka – 560011",
  authorisedCapital: "₹1,00,000",
  paidUpCapital: "₹1,00,000",
  mainBusiness: "Distribution of software, internet and web-based services, BPO, manpower and business consultancy, advisory and training",
  auditor: "Vinuth Hegde & Co., Chartered Accountants (FRN 016907S)",
  taxRegime: "Section 115BAA (domestic company, 25.17% effective rate)",
  registeredCharge: "HDFC Bank Ltd – ₹4,97,67,000",
} as const

/** Slide 02 placeholders — replace when company / client pack is supplied. Do not invent names. */
export const COMPANY_OVERVIEW = {
  tagline: "Technology and services company · Bangalore",
  aboutPlaceholder: "Company narrative, vision and sector focus — to be provided",
} as const

export const COMPANY_HIGHLIGHT_SLOTS = [
  { id: "years", label: "Years in operation", placeholder: "Detail to follow" },
  { id: "team", label: "Team / capability", placeholder: "Detail to follow" },
  { id: "sectors", label: "Sectors served", placeholder: "Detail to follow" },
  { id: "presence", label: "Geographic presence", placeholder: "Detail to follow" },
] as const

export const COMPANY_CLIENT_SLOTS = [
  { id: "c1", label: "Client / account 1", placeholder: "Name & logo pending", hint: "Logo · sector · engagement type" },
  { id: "c2", label: "Client / account 2", placeholder: "Name & logo pending", hint: "Logo · sector · engagement type" },
  { id: "c3", label: "Client / account 3", placeholder: "Name & logo pending", hint: "Logo · sector · engagement type" },
  { id: "c4", label: "Client / account 4", placeholder: "Name & logo pending", hint: "Logo · sector · engagement type" },
  { id: "c5", label: "Client / account 5", placeholder: "Name & logo pending", hint: "Logo · sector · engagement type" },
  { id: "c6", label: "Client / account 6", placeholder: "Name & logo pending", hint: "Logo · sector · engagement type" },
] as const

export const DIRECTORS = [
  { name: "Kempegowda Yachenahalli Siddegowda", din: "02908914", since: "05/02/2010", shares: "7,400 (74%)", remLakh: "57.70" },
  { name: "Ashwini Kempegowda", din: "07435952", since: "20/02/2016", shares: "2,500 (25%)", remLakh: "47.53" },
  { name: "Jyothi Kodana Koppalu Puttaswamy", din: "02908945", since: "05/02/2010", shares: "100 (1%)", remLakh: "8.78" },
] as const

export const TRACK_RECORD = [
  { fy: "2022-23", revenue: "4,630.42", pbt: "115.99", pat: "85.27", netWorth: "1,277.02" },
  { fy: "2023-24", revenue: "3,861.56", pbt: "166.83", pat: "121.03", netWorth: "1,398.05" },
  { fy: "2024-25", revenue: "4,726.72", pbt: "143.41", pat: "106.48", netWorth: "1,504.53" },
  { fy: "2025-26", revenue: "4,234.81", pbt: "132.02", pat: "96.75", netWorth: "1,601.28" },
] as const

export const PROJECT = {
  title: "E-Waste Dismantling & Recycling Facility",
  proposal: "KIADB Land-Allotment Proposal",
  scope: "Collection, dismantling, segregation and pre-processing of e-waste",
  capacityMtPa: "6,000",
  capacityNote: "About 20 MT per day × 300 working days",
  landAcres: "1.95",
  landSqm: "7,891",
  landSqft: "84,942",
  landGuntas: "1 acre 38 guntas",
  landHectares: "0.79",
  landPlotAssumed: "110 m × 71.7 m",
  landCostCr: "8.00",
  projectCostCr: "25.81",
  fixedCapitalCr: "23.81",
  wcMarginCr: "2.00",
  promoterEquityCr: "8.00",
  termLoanCr: "17.81",
  equityShare: "31%",
  loanShare: "69%",
  loanRate: "10% p.a.",
  loanMoratorium: "1-year moratorium",
  loanRepayment: "8 equal annual instalments (Years 2–9)",
  utilisationY1: "40%",
  utilisationY5: "90%",
  year1: "FY 2027-28",
  reportLabel: "Project Report",
  sourceDocument: "EWaste_Project_Report_Final.pdf",
  lawAsOn: "23 October 2026",
} as const

export const COVER_KPIS: Fact[] = [
  { label: "Installed capacity", value: PROJECT.capacityMtPa, unit: "MT per annum", source: "p.3" },
  { label: "Project cost", value: `₹${PROJECT.projectCostCr}`, unit: "crore", source: "p.3" },
  { label: "Term loan", value: `₹${PROJECT.termLoanCr}`, unit: "crore", source: "p.3" },
]

export const GLANCE_KPIS: Fact[] = [
  { label: "Installed capacity", value: PROJECT.capacityMtPa, unit: "MT / year", note: PROJECT.capacityNote, source: "p.3" },
  { label: "Land area", value: PROJECT.landAcres, unit: `acres (~${PROJECT.landSqm} sq.m)`, source: "p.3" },
  {
    label: "Capacity utilisation",
    value: `${PROJECT.utilisationY1} → ${PROJECT.utilisationY5}`,
    unit: "Year 1 to Year 5+",
    qualifier: "projection",
    source: "p.3 / p.5",
  },
  { label: "Total project cost", value: `₹${PROJECT.projectCostCr}`, unit: "crore", source: "p.3 / p.23" },
  {
    label: "Promoter equity",
    value: `₹${PROJECT.promoterEquityCr}`,
    unit: "crore · 31%",
    qualifier: "as-stated",
    note: "Land in kind, as stated in the project report",
    source: "p.3 / p.23",
  },
  { label: "Term loan", value: `₹${PROJECT.termLoanCr}`, unit: "crore · 69%", note: `${PROJECT.loanRate}; ${PROJECT.loanMoratorium}`, source: "p.3 / p.23" },
]

export const INDIA_EWASTE = [
  { fy: "2021-22", tonnes: "16,01,155" },
  { fy: "2022-23", tonnes: "16,09,117" },
  { fy: "2023-24", tonnes: "17,78,400" },
] as const

export const NATIONAL_RECYCLING = [
  { label: "Procured by registered recyclers", y1: "8,08,528 t", y2: "10,34,334 t", period: "FY 2023-24 / 2024-25" },
  { label: "Recycled", y1: "7,72,013 t", y2: "9,83,189 t", period: "FY 2023-24 / 2024-25" },
  { label: "Registered recyclers (cumulative)", y1: "381", y2: "—", period: "as reported" },
  { label: "Registered capacity", y1: "33,02,923 tpa", y2: "—", period: "cumulative" },
] as const

export const KARNATAKA_CONTEXT = {
  generation: "About 3–4 lakh tonnes per annum from the organised sector (SPCB estimate)",
  recyclers: "About 49 registered recyclers in nine districts",
  capacity: "Aggregate registered capacity of the order of 1.5 lakh tonnes per annum (indicative)",
  projectShare: "Proposed 6,000 tpa is about 1.5%–2.0% of the SPCB generation estimate",
  qualifier: "indicative" as Qualifier,
}

export const EPR_TARGETS = [
  { period: "FY 2023-24 & 2024-25", target: "60%" },
  { period: "FY 2025-26 & 2026-27", target: "70%" },
  { period: "From FY 2027-28", target: "80%" },
] as const

export const INCOMING_GROUPS = [
  { title: "Fit for reuse / refurbishment", body: "Screened at receipt, data-wiped where applicable, routed to authorised refurbishers." },
  { title: "End-of-life for dismantling", body: "IT equipment, appliances and consumer electronics — dismantled manually, then processed mechanically." },
  { title: "Hazardous components", body: "Require segregation, special storage and disposal through authorised agencies." },
] as const

export const SOURCING_CHANNELS = [
  { id: "pro", title: "Producers / PROs", share: "50%", how: "Producers or PROs appoint the Company against EPR obligation", docs: "Agreement; EPR obligation channelised" },
  { id: "bulk", title: "Bulk consumers", share: "25%", how: "Corporate / institutional end-of-life IT equipment against weighment and asset list", docs: "Rate contracts, buy-back or tender" },
  { id: "centres", title: "Collection centres / dealers", share: "20%", how: "Material aggregated from collection points, dealers and authorised dismantlers", docs: "Purchase from registered entities; weighbridge slip" },
  { id: "gov", title: "Govt / PSU auctions", share: "5%", how: "Condemned electronics through e-auction or tender", docs: "Tender / auction terms, inventory list" },
] as const

export const RAMP = [
  { year: "Y1", util: "40%", mt: "2,400", pro: "1,200", bulk: "600", centres: "480", gov: "120" },
  { year: "Y2", util: "60%", mt: "3,600", pro: "1,800", bulk: "900", centres: "720", gov: "180" },
  { year: "Y3", util: "75%", mt: "4,500", pro: "2,250", bulk: "1,125", centres: "900", gov: "225" },
  { year: "Y4", util: "85%", mt: "5,100", pro: "2,550", bulk: "1,275", centres: "1,020", gov: "255" },
  { year: "Y5+", util: "90%", mt: "5,400", pro: "2,700", bulk: "1,350", centres: "1,080", gov: "270" },
] as const

export const PROCESS_STEPS = [
  { id: "receipt", title: "Receipt & sorting", body: "Gate weighment; material logged, categorised and moved to covered sorting yard. Reusable equipment separated." },
  { id: "data", title: "Data destruction", body: "Storage media wiped or physically destroyed; certificates issued to the generator." },
  { id: "dismantle", title: "Manual dismantling", body: "Hazardous or valuable components removed and segregated — batteries, lamps, capacitors, toner, PCBs, cables, motors." },
  { id: "size", title: "Size reduction & separation", body: "Shredders and granulators; magnetic, eddy-current and density / air separation." },
  { id: "pcb", title: "PCB line", body: "Boards depopulated and segregated by grade for sale to authorised refiners." },
  { id: "dispatch", title: "Baling, storage & dispatch", body: "Fractions baled and packed; residues to authorised TSDF under manifest; EPR quantities recorded." },
] as const

export const DOWNSTREAM = [
  { id: "refining", title: "Final refining", body: "Smelting or hydrometallurgical recovery by authorised downstream refiners to whom pre-processed fractions are sold." },
  { id: "tsdf", title: "Hazardous residues", body: "Sent to authorised treatment, storage and disposal facilities (TSDF)." },
] as const

export const EQUIPMENT_GROUPS = [
  { title: "Plant & machinery", body: "Shredders, granulators, separators, balers, PCB line", amountLakh: "700.00", amountCr: "7.00" },
  { title: "Pollution control", body: "ETP, scrubbers, bag filters, online monitoring", amountLakh: "150.00", amountCr: "1.50" },
  { title: "Electricals & fire safety", body: "Electricals, DG set and fire-safety systems", amountLakh: "80.00", amountCr: "0.80" },
  { title: "Vehicles & handling", body: "Vehicles and material handling", amountLakh: "60.00", amountCr: "0.60" },
  { title: "IT & data destruction", body: "IT, tracking and data-destruction systems", amountLakh: "20.00", amountCr: "0.20" },
] as const

export const EQUIPMENT_NOTE =
  "Equipment makes, capacities and specifications will be finalised on the basis of supplier quotations. Plant & machinery cost remains as provided in the project cost."

export const RECOVERED_FRACTIONS = [
  { fraction: "Ferrous scrap", buyers: "Steel mills, re-rollers, authorised scrap processors" },
  { fraction: "Aluminium", buyers: "Secondary aluminium smelters and ingot manufacturers" },
  { fraction: "Copper fractions", buyers: "Copper smelters, wire-rod and brass manufacturers" },
  { fraction: "Plastics", buyers: "Authorised plastic recyclers and compounders" },
  { fraction: "PCB fractions", buyers: "Authorised precious-metal refiners / integrated recyclers" },
  { fraction: "EPR certificates", buyers: "Producers and PROs through the CPCB portal" },
] as const

export const MATERIAL_BALANCE = {
  residueShare: "15% of input",
  residueQualifier: "assumption" as Qualifier,
  recoveredShare: "85% of input",
  recoveredNote: "Used in finished-goods store design check",
  realisationMaterials: "₹54,000 per MT processed (Year-1 prices)",
  realisationEpr: "₹12,000 per MT (estimate; regulated and volatile)",
  procurement: "₹32,000 per MT (Year-1 prices)",
}

export const RESIDUE_ROWS = [
  { year: "Y1", processed: "2,400", residue: "360", budgetLakh: "36.0" },
  { year: "Y2", processed: "3,600", residue: "540", budgetLakh: "54.0" },
  { year: "Y3", processed: "4,500", residue: "675", budgetLakh: "67.5" },
  { year: "Y4", processed: "5,100", residue: "765", budgetLakh: "76.5" },
  { year: "Y5+", processed: "5,400", residue: "810", budgetLakh: "81.0" },
] as const

export const AREA_BUILDINGS = [
  { component: "Gate house / security", area: "20", remarks: "Access control" },
  { component: "Weighbridge with kiosk", area: "60", remarks: "60 MT pit-less" },
  { component: "Admin, lab & records", area: "180", remarks: "Compliance / EPR docs" },
  { component: "Workers amenities", area: "60", remarks: "PPE / first-aid" },
  { component: "Receiving & storage shed", area: "420", remarks: "Raw e-waste" },
  { component: "Manual dismantling hall", area: "480", remarks: "Segregation" },
  { component: "Mechanical processing hall", area: "560", remarks: "Shredding / separators" },
  { component: "PCB & metal recovery", area: "200", remarks: "Pre-processing" },
  { component: "DG / transformer room", area: "70", remarks: "Acoustic enclosure" },
  { component: "Fire pump / water / RWH", area: "160", remarks: "Safety & water" },
  { component: "Hazardous waste shed", area: "120", remarks: "CRT, batteries, lamps" },
  { component: "Data-destruction room", area: "100", remarks: "Secure room" },
  { component: "Finished goods store", area: "300", remarks: "Metals / plastics / PCB" },
  { component: "ETP & scrubber area", area: "208", remarks: "Treated-water reuse" },
] as const

export const AREA_SUMMARY = {
  coveredBuildings: "2,550 sq.m · 32% of plot",
  otherStructures: "388 sq.m · 5% of plot",
  groundCoverage: "2,938 sq.m · 37% of plot",
  greenBelt: "2,604 sq.m · 33% siting norm (KSPCB consent governs)",
  totalPlot: "7,891 sq.m · 100%",
  schematicNote: "Assumed plot 110 m × 71.7 m; schematic — fit to survey sketch and sanctioned plan",
}

export const ENV_ONSITE = [
  "Dust extraction and bag filters for shredding and separation areas",
  "Scrubbers for process emissions",
  "Effluent treatment plant for wash-water and floor drainage",
  "Online monitoring as required by consent conditions",
  "Noise limited through enclosures and layout",
  "Roofed hazardous shed with impervious floor, spill containment and leachate collection",
  "Fire detection, extinguishers, hydrant network and fire-water storage",
] as const

export const ENV_DESTINATIONS = [
  { item: "CRT glass and dust", route: "Authorised TSDF / authorised recycler" },
  { item: "Bag-filter dust, scrubber sludge", route: "Secure landfill through TSDF membership" },
  { item: "ETP sludge", route: "Authorised TSDF" },
  { item: "Mercury lamps / backlights", route: "Authorised mercury-recovery recycler or TSDF" },
  { item: "Batteries", route: "Authorised battery recyclers (Battery Waste Management Rules, 2022)" },
  { item: "Capacitors, oils, other HW", route: "Authorised hazardous-waste recycler / TSDF" },
] as const

export const MANPOWER = [
  { role: "Plant head / GM", y1: "1", y5: "1", kind: "Fixed" },
  { role: "Operations manager", y1: "1", y5: "1", kind: "Fixed" },
  { role: "EHS / compliance / EPR", y1: "1", y5: "1", kind: "Fixed" },
  { role: "Accounts & admin", y1: "2", y5: "2", kind: "Fixed" },
  { role: "Procurement & marketing", y1: "2", y5: "2", kind: "Fixed" },
  { role: "Stores / weighbridge / dispatch", y1: "2", y5: "2", kind: "Fixed" },
  { role: "Quality / lab technician", y1: "1", y5: "1", kind: "Fixed" },
  { role: "Maintenance / electricians", y1: "3", y5: "3", kind: "Fixed" },
  { role: "Security / housekeeping / drivers", y1: "9", y5: "9", kind: "Fixed" },
  { role: "Dismantling workers", y1: "16", y5: "36", kind: "Variable" },
  { role: "Mechanical line operators", y1: "4", y5: "6", kind: "Variable" },
  { role: "Helpers / loaders", y1: "4", y5: "6", kind: "Variable" },
] as const

export const MANPOWER_TOTALS = [
  { year: "Y1", total: "46", managerial: "11", skilled: "35" },
  { year: "Y2", total: "54", managerial: "11", skilled: "43" },
  { year: "Y3", total: "63", managerial: "11", skilled: "52" },
  { year: "Y4", total: "68", managerial: "11", skilled: "57" },
  { year: "Y5–Y9", total: "70", managerial: "11", skilled: "59" },
] as const

export const UTILITIES = {
  connectedKw: "456",
  runningKw: "426",
  maxDemandKva: "331",
  contractDemandKva: "340",
  transformerKva: "500",
  dgKva: "250",
  freshWaterY1: "about 11 KLD",
  freshWaterY5: "about 14 KLD",
  totalDemandY1: "15.88 KLD",
  totalDemandY5: "24.46 KLD",
  powerY1LakhKwh: "6.12",
  powerY5LakhKwh: "12.33",
}

export const APPROVALS = [
  { stage: "Before construction", item: "Land-use / zoning; building plan approval", authority: "Local planning authority / industrial area board" },
  { stage: "Before construction", item: "Consent for Establishment (CFE / CTE)", authority: "KSPCB · Water Act / Air Act" },
  { stage: "Before construction / operation", item: "Fire safety; HT power; electrical inspectorate", authority: "Fire & Emergency Services; supply company; CEI" },
  { stage: "After commissioning", item: "Consent for Operation (CFO / CTO)", authority: "KSPCB" },
  { stage: "With CFO", item: "Hazardous-waste authorisation", authority: "KSPCB · HOWM Rules, 2016" },
  { stage: "After CFO & authorisation", item: "CPCB recycler registration (EPR portal)", authority: "CPCB · E-Waste Rules, 2022" },
  { stage: "After registration", item: "TSDF membership; battery / lamp / buyer agreements", authority: "Authorised TSDF and recyclers" },
] as const

export const IMPLEMENTATION = [
  { months: "0–1", activity: "Project report, certification and scheme approval" },
  { months: "1–3", activity: "Term-loan sanction; land title / zoning; land-in-kind share allotment" },
  { months: "2–4", activity: "KSPCB CFE application" },
  { months: "2–5", activity: "Building plan, power sanction, fire-safety design" },
  { months: "4–6", activity: "Orders for plant & machinery and pollution-control equipment" },
  { months: "4–12", activity: "Construction of halls, storage, hazardous shed, ETP civil and office" },
  { months: "9–14", activity: "Power connection; delivery and installation of equipment" },
  { months: "12–15", activity: "Fire NOC, factory licence and local approvals" },
  { months: "14–16", activity: "Trial run; CFO, HW authorisation and CPCB registration" },
  { months: "16", activity: "Commencement of commercial operations (projection date)" },
] as const

export const COST_HEADS = [
  { head: "Land (freehold / leased)", lakh: "800.00", crore: "8.00", pct: "31.0%" },
  { head: "Buildings & civil works", lakh: "400.00", crore: "4.00", pct: "15.5%" },
  { head: "Plant & machinery", lakh: "700.00", crore: "7.00", pct: "27.1%" },
  { head: "Pollution control equipment", lakh: "150.00", crore: "1.50", pct: "5.8%" },
  { head: "Electricals, DG & fire safety", lakh: "80.00", crore: "0.80", pct: "3.1%" },
  { head: "Vehicles & material handling", lakh: "60.00", crore: "0.60", pct: "2.3%" },
  { head: "IT, tracking & data destruction", lakh: "20.00", crore: "0.20", pct: "0.8%" },
  { head: "Pre-operative & licensing", lakh: "40.00", crore: "0.40", pct: "1.5%" },
  { head: "Contingency", lakh: "50.00", crore: "0.50", pct: "1.9%" },
  { head: "Interest during construction", lakh: "81.25", crore: "0.81", pct: "3.1%" },
  { head: "Working-capital margin", lakh: "200.00", crore: "2.00", pct: "7.7%" },
] as const

export const FINANCE_MEANS = [
  { head: "Promoter equity (land in kind)", lakh: "800.00", crore: "8.00", pct: "31.0%" },
  { head: "Term loan", lakh: "1,781.25", crore: "17.81", pct: "69.0%" },
] as const

export const PL_HIGHLIGHTS = [
  { year: "Y1", fy: "2027-28", revenue: "1,584.00", pat: "20.86", dscr: "1.71x" },
  { year: "Y5", fy: "2031-32", revenue: "4,671.68", pat: "884.32", dscr: "3.28x" },
  { year: "Y9", fy: "2035-36", revenue: "6,123.62", pat: "1,286.63", dscr: "5.68x" },
] as const

export const RATIO_SUMMARY = {
  avgDscr: "3.51x",
  minDscr: "1.41x",
  minDscrYear: "Year 2",
  breakevenY1Pct: "95.9%",
  breakevenY5Pct: "40.4%",
  breakevenY1Util: "38.3%",
  breakevenY5Util: "36.3%",
}

export const SENSITIVITIES = [
  { scenario: "Base case", y1PbtCr: "0.28", y2PbtCr: "3.77", minDscr: "1.41x", lowCashCr: "0.95" },
  { scenario: "Realisation 10% lower", y1PbtCr: "(1.31)", y2PbtCr: "1.23", minDscr: "0.94x", lowCashCr: "(1.88)" },
  { scenario: "Procurement 10% costlier", y1PbtCr: "(0.49)", y2PbtCr: "2.54", minDscr: "1.18x", lowCashCr: "(0.48)" },
  { scenario: "Both together", y1PbtCr: "(2.07)", y2PbtCr: "—", minDscr: "0.71x", lowCashCr: "(4.49)" },
] as const

export const POLICY_NOTE =
  "Karnataka Industrial Policy 2025-30 incentives are described in the report but are not included in project cost, means of finance or projected cash flows."
