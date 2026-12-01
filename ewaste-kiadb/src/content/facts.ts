/** Facts aligned to the reference overview slide. */

export const BRAND = {
  name: "INVENTECH",
  legal: "Info Solutions Pvt. Ltd.",
  tagline: "E-Waste to Resources",
} as const

export const PROJECT = {
  title: "E-Waste Dismantling & Recycling Facility",
  overviewLabel: "Project Overview",
  locationShort: "Koorgally Industrial Area, Mysore",
  description:
    "This project proposes an integrated e-waste facility focused on collection, segregation, dismantling and recycling of electronic waste — converting discarded electronics into recoverable resources through an organised, environmentally responsible process.",
  addressTitle: "2 Acres of KIADB Land",
  addressBody: "Koorgally Sub Layout, Industrial Area, Mysore District",
  landModeTitle: "Mode of Land",
  landModeBody: "To be allotted from KIADB on lease cum sale basis",
  permittedTitle: "Permitted Use",
  permittedBody: "As per KIADB zoning regulations (General Category)",
} as const

export const STATS = [
  { id: "investment", label: "Investment", value: "₹ 26 Crores", tone: "green" },
  { id: "land", label: "Land Extent", value: "2 Acres", tone: "blue" },
  { id: "employment", label: "Employment", value: "60 Nos", tone: "orange" },
  { id: "timeline", label: "Implementation", value: "24 Months", tone: "purple" },
  { id: "power", label: "Power Required", value: "250 KVA", tone: "teal" },
  { id: "water", label: "Water Requirement", value: "5,000 LPD", tone: "sky" },
] as const

export const ACTIVITIES = [
  { id: "collection", title: "Collection", body: "(from industries, IT companies, institutions, etc.)" },
  { id: "segregation", title: "Segregation", body: "(by category and type)" },
  { id: "dismantling", title: "Dismantling", body: "(safe & organized)" },
  { id: "recycling", title: "Recycling", body: "(recovery of reusable materials)" },
  { id: "refurbishment", title: "Refurbishment", body: "(extend life of usable equipment)" },
] as const

export const COMPANY = {
  aboutTitle: "About the Company",
  about:
    "M/s. INVENTECH INFO SOLUTIONS PRIVATE LIMITED proposes to establish an E-Waste Dismantling and Recycling Facility to provide systematic, scientific and environmentally responsible solutions for the collection, dismantling, segregation, processing and recycling of electronic waste.",
  details: [
    { label: "Constitution", value: "Proprietorship" },
    { label: "Proprietor", value: "Mr. Kempegowda Y S" },
    { label: "Date of Birth", value: "10/02/1975" },
    { label: "Email", value: "gowda@inventechinfo.com", href: "mailto:gowda@inventechinfo.com" },
    { label: "Mobile", value: "9538883635", href: "tel:9538883635" },
  ],
  objectives: [
    "Provide organized e-waste management services.",
    "Recover and reuse valuable materials from e-waste (copper, aluminium, iron, steel, plastics, etc.).",
    "Extend the life of electronic equipment through refurbishment.",
    "Ensure environmentally responsible processing as per applicable regulations.",
    "Contribute to resource conservation and employment generation.",
  ],
  focusActivities: [
    { id: "collection", title: "Collection", body: "(of electronic waste)" },
    { id: "segregation", title: "Segregation", body: "(by category)" },
    { id: "dismantling", title: "Dismantling", body: "(safe & organized)" },
    { id: "recycling", title: "Recycling", body: "(recovery of materials)" },
    { id: "refurbishment", title: "Refurbishment", body: "(extend life of equipment)" },
  ],
  benefits: [
    "Environmental Protection",
    "Resource Conservation",
    "Employment Generation",
    "Development of Organized Recycling Industry",
  ],
} as const

export const CLIENTS = {
  title: "Client Network",
  description:
    "The facility will provide e-waste management services to a wide range of waste-generating organizations, as outlined in the project report.",
  categories: [
    {
      id: "it",
      title: "IT Companies",
      body: "Offices & campuses generating IT hardware scrap",
      image: "/ref/client-cat-0.jpg",
    },
    {
      id: "industries",
      title: "Industries",
      body: "Manufacturing units with electronic equipment",
      image: "/ref/client-cat-1.jpg",
    },
    {
      id: "government",
      title: "Government Departments",
      body: "Public offices & departmental IT assets",
      image: "/ref/client-cat-2.jpg",
    },
    {
      id: "commercial",
      title: "Commercial Establishments",
      body: "Offices, malls & business complexes",
      image: "/ref/client-cat-3.jpg",
    },
    {
      id: "education",
      title: "Educational Institutions",
      body: "Schools, colleges & training centres",
      image: "/ref/client-cat-4.jpg",
    },
    {
      id: "dealers",
      title: "Electronic Equipment Dealers",
      body: "Retailers & authorised service centres",
      image: "/ref/client-cat-5.jpg",
    },
  ],
  supplyFlow: [
    { id: "source", title: "E-Waste from Clients", body: "PC, monitors, printers & devices" },
    { id: "collect", title: "Collection & Transportation", body: "Scheduled pickup to facility" },
    { id: "weigh", title: "Receipt & Weighing", body: "Category-wise recording at gate" },
    { id: "facility", title: "Recycling Facility", body: "Koorgally, Mysore" },
  ],
  engagement: [
    "Scheduled collection of e-waste from client locations.",
    "Safe transportation to the Mysore facility.",
    "Receiving, weighing and category-wise recording.",
    "Dismantling, recycling and material recovery.",
    "Environmentally responsible disposal of residual waste as per applicable regulations.",
  ],
  value: [
    { id: "compliant", title: "Compliant & Responsible Disposal" },
    { id: "recovery", title: "Resource Recovery & Reuse" },
    { id: "risk", title: "Environmental Risk Mitigation" },
    { id: "sustain", title: "Support to Sustainability Goals" },
  ],
} as const

export const TRANSACTIONS = {
  title: "Company Transactions",
  description:
    "End-to-end transaction lifecycle from client request through collection, processing and material recovery — tracked with weights, status and recovered outputs.",
  period: "Jun 2025",
  flow: [
    { id: "request", title: "1. Client Request", body: "(service booking)", image: "/ref/txn-flow-1.jpg" },
    { id: "collect", title: "2. Collection", body: "(pickup & transport)", image: "/ref/txn-flow-2.jpg" },
    { id: "weigh", title: "3. Receiving & Weighing", body: "(gate recording)", image: "/ref/txn-flow-3.jpg", badge: "1,250 kg" },
    { id: "dismantle", title: "4. Dismantling", body: "(safe & organized)", image: "/ref/txn-flow-4.jpg" },
    { id: "recycle", title: "5. Recycling", body: "(process & sort)", image: "/ref/txn-flow-5.jpg" },
    { id: "recover", title: "6. Material Recovery", body: "(reusable outputs)", image: "/ref/txn-flow-6.jpg" },
    { id: "refurbish", title: "7. Refurbishment", body: "(extend device life)", image: "/ref/txn-flow-7.jpg" },
  ],
  register: [
    { id: "EW-000184", client: "Infosys Mysore", category: "IT Company", date: "12 Jun 2025", weight: "1,250 kg", status: "Completed" },
    { id: "EW-000183", client: "KIADB Admin", category: "Government", date: "10 Jun 2025", weight: "860 kg", status: "Completed" },
    { id: "EW-000182", client: "NIE College", category: "Education", date: "08 Jun 2025", weight: "420 kg", status: "Completed" },
    { id: "EW-000181", client: "Metro Mart", category: "Commercial", date: "05 Jun 2025", weight: "310 kg", status: "Completed" },
    { id: "EW-000180", client: "Bharat Heavy", category: "Industry", date: "02 Jun 2025", weight: "1,980 kg", status: "Completed" },
  ],
  detail: {
    id: "EW-000184",
    status: "Completed",
    fields: [
      { label: "Client Category", value: "IT Company" },
      { label: "Collection Date", value: "12 Jun 2025" },
      { label: "Received Weight", value: "1,250 kg" },
      { label: "Facility", value: "Koorgally, Mysore" },
      { label: "Mode", value: "Scheduled pickup" },
      { label: "Handler", value: "Ops Team A" },
    ],
    materials: [
      { id: "copper", label: "Copper", weight: "186 kg", image: "/ref/txn-mat-copper.jpg" },
      { id: "aluminum", label: "Aluminum", weight: "142 kg", image: "/ref/txn-mat-aluminum.jpg" },
      { id: "steel", label: "Steel", weight: "295 kg", image: "/ref/txn-mat-steel.jpg" },
      { id: "plastic", label: "Plastic", weight: "210 kg", image: "/ref/txn-mat-plastic.jpg" },
    ],
  },
  outcomes: [
    { id: "received", label: "Received", value: "1,250 kg" },
    { id: "recovered", label: "Recovered Materials", value: "833 kg" },
    { id: "residual", label: "Residual / Disposal", value: "180 kg" },
    { id: "refurbished", label: "Refurbished Units", value: "48 Nos" },
  ],
} as const

export const LAYOUT = {
  title: "Proposed Facility Layout",
  description: "Area-wise site plan for the Koorgally facility — color-coded blocks with dedicated process zones for receiving through dispatch.",
  mapImage: "/ref/facility-layout-map.jpg",
  areas: [
    { id: "workspace", label: "Work Space Block", area: "4,000 sq. m", color: "#9b7ed9" },
    { id: "commercial", label: "Commercial Space", area: "1,000 sq. m", color: "#7eb8e8" },
    { id: "godown", label: "Godown", area: "500 sq. m", color: "#e89bb8" },
    { id: "generator", label: "Generator Room", area: "200 sq. m", color: "#9aa3ad" },
    { id: "canteen", label: "Canteen", area: "100 sq. m", color: "#e8c85a" },
    { id: "water", label: "Water Supply", area: "100 sq. m", color: "#5aa8d4" },
    { id: "green", label: "Green Space", area: "1,500 sq. m", color: "#8fd18a" },
  ],
  zones: [
    { id: "receiving", title: "Receiving & Weighing" },
    { id: "inspection", title: "Inspection & Segregation" },
    { id: "dismantling", title: "Dismantling & Processing" },
    { id: "storage", title: "Recovered Material Storage" },
    { id: "hazardous", title: "Hazardous Fraction Storage" },
    { id: "battery", title: "Battery / Sensitive Storage" },
    { id: "dispatch", title: "Finished Material Dispatch" },
    { id: "office", title: "Office & Worker Facilities" },
  ],
} as const

export const COLLECTION = {
  title: "E-Waste Collection",
  description:
    "Systematic collection, receiving and inspection of e-waste from identified sources as per applicable regulations.",
  sources: [
    "IT companies and offices",
    "Industrial establishments",
    "Government departments",
    "Commercial establishments",
    "Educational institutions",
    "Electronic equipment dealers",
    "Other authorized e-waste suppliers",
  ],
  categories: [
    { id: "computers", label: "Computers & Laptops", image: "/ref/collection-cat-0.jpg" },
    { id: "servers", label: "Servers & IT Equipment", image: "/ref/collection-cat-1.jpg" },
    { id: "printers", label: "Printers & Peripherals", image: "/ref/collection-cat-2.jpg" },
    { id: "mobile", label: "Mobile Phones & Tablets", image: "/ref/collection-cat-3.jpg" },
    { id: "tv", label: "Televisions & Displays", image: "/ref/collection-cat-4.jpg" },
    { id: "network", label: "Networking Equipment", image: "/ref/collection-cat-5.jpg" },
    { id: "pcb", label: "Circuit Boards & Components", image: "/ref/collection-cat-6.jpg" },
    { id: "cables", label: "Cables & Accessories", image: "/ref/collection-cat-7.jpg" },
    { id: "devices", label: "Electrical & Electronic Devices", image: "/ref/collection-cat-8.jpg" },
    { id: "other", label: "Other EEE Products", image: "/ref/collection-cat-9.jpg" },
  ],
  process: [
    { id: "receipt", title: "Receipt of E-Waste", body: "from authorized sources", image: "/ref/collection-step-1.jpg" },
    { id: "weigh", title: "Weighing & Recording", body: "capture weight and category", image: "/ref/collection-step-2.jpg" },
    { id: "inspect", title: "Inspection & Assessment", body: "condition and reusability", image: "/ref/collection-step-3.jpg" },
    { id: "route", title: "Segregation & Routing", body: "to dismantling / recycling / refurbishment", image: "/ref/collection-step-4.jpg" },
  ],
  outcomes: [
    { id: "compliant", title: "Organized & compliant collection" },
    { id: "trace", title: "Proper recording and traceability" },
    { id: "reuse", title: "Identification of reusable equipment" },
    { id: "safe", title: "Safe handling of hazardous components" },
    { id: "route", title: "Routing to recycling & recovery" },
  ],
} as const

export const PROCESS = {
  title: "Recycling Process",
  description:
    "Seven-stage process for the systematic and environmentally responsible recycling of electronic waste.",
  stages: [
    {
      id: "collection",
      title: "Collection & Receiving",
      body: "Receive e-waste from authorized sources (IT, industries, institutions, etc.).",
      image: "/ref/process-stage-1.jpg",
    },
    {
      id: "inspection",
      title: "Inspection & Segregation",
      body: "Inspect, classify and segregate by type, composition and condition.",
      image: "/ref/process-stage-2.jpg",
    },
    {
      id: "dismantling",
      title: "Dismantling",
      body: "Safely dismantle equipment to separate reusable components and material fractions.",
      image: "/ref/process-stage-3.jpg",
    },
    {
      id: "processing",
      title: "Processing",
      body: "Process segregated materials (size reduction, separation and further refinement).",
      image: "/ref/process-stage-4.jpg",
    },
    {
      id: "recovery",
      title: "Material Recovery",
      body: "Recover valuable materials such as copper, aluminium, iron, steel, plastics and other components.",
      image: "/ref/process-stage-5.jpg",
    },
    {
      id: "dispatch",
      title: "Storage & Dispatch",
      body: "Store recovered materials and dispatch to authorized recyclers / processing industries.",
      image: "/ref/process-stage-6.jpg",
    },
    {
      id: "hazardous",
      title: "Residual & Hazardous Handling",
      body: "Safely store and hand over hazardous and non-recyclable fractions to authorized treatment / disposal facilities.",
      image: "/ref/process-stage-7.jpg",
    },
  ],
  flow: [
    { id: "collection", label: "Collection" },
    { id: "weighing", label: "Weighing" },
    { id: "segregation", label: "Segregation" },
    { id: "dismantling", label: "Dismantling" },
    { id: "processing", label: "Processing" },
    { id: "recovery", label: "Recovery" },
    { id: "dispatch", label: "Dispatch" },
  ],
  outcomes: [
    "Resource recovery and material reuse",
    "Environmentally compliant processing",
    "Safe handling of hazardous components",
    "Reduced e-waste to landfill",
    "Support to circular economy",
  ],
} as const

export const RECOVERY = {
  title: "Material Recovery",
  description:
    "Recovery of valuable materials from dismantled e-waste through systematic segregation, packing and dispatch to authorized recyclers.",
  materials: [
    { id: "copper", title: "Copper", body: "(wires, windings & conductors)", image: "/ref/recovery-mat-1.jpg" },
    { id: "aluminium", title: "Aluminium", body: "(frames, heat sinks & housings)", image: "/ref/recovery-mat-2.jpg" },
    { id: "steel", title: "Iron / Steel", body: "(chassis, fasteners & structural)", image: "/ref/recovery-mat-3.jpg" },
    { id: "plastics", title: "Plastics", body: "(casings, panels & mouldings)", image: "/ref/recovery-mat-4.jpg" },
    { id: "pcb", title: "Circuit Boards & Components", body: "(PCBs, ICs & modules)", image: "/ref/recovery-mat-5.jpg" },
    { id: "cables", title: "Cables & Wires", body: "(power, data & harnesses)", image: "/ref/recovery-mat-6.jpg" },
    { id: "batteries", title: "Batteries", body: "(lead-acid & lithium packs)", image: "/ref/recovery-mat-7.jpg" },
  ],
  flow: [
    { id: "dismantled", title: "Dismantled Components", image: "/ref/recovery-flow-1.jpg" },
    { id: "segregation", title: "Segregation by Material Type", image: "/ref/recovery-flow-2.jpg" },
    { id: "recovered", title: "Recovered Materials", image: "/ref/recovery-flow-3.jpg" },
    { id: "storage", title: "Storage & Packing", image: "/ref/recovery-flow-4.jpg" },
    { id: "dispatch", title: "Dispatch to Authorized Recyclers", image: "/ref/recovery-flow-5.jpg" },
  ],
  residuals: [
    {
      id: "hazardous",
      title: "Hazardous fractions",
      body: "Stored safely and handed over to authorized treatment / disposal facilities.",
    },
    {
      id: "nonrecyclable",
      title: "Non-recyclable fractions",
      body: "Disposed of through authorized channels as per applicable regulations.",
    },
  ],
  outcomes: [
    { id: "valuable", title: "Recovery of valuable materials" },
    { id: "conserve", title: "Resource conservation" },
    { id: "impact", title: "Reduced environmental impact" },
    { id: "reuse", title: "Higher material reuse and recycling" },
    { id: "compliance", title: "Compliance with environmental regulations" },
  ],
} as const

export const FINANCIALS = {
  title: "Project Financials",
  description: "Indicative project cost structure and means of finance for the proposed facility.",
  totalCost: "₹26.00 Cr",
  costItems: [
    { id: "land", label: "Industrial Land", amount: 4, color: "#0d352c" },
    { id: "building", label: "Construction of Building", amount: 5, color: "#3d9b4a" },
    { id: "equipment", label: "Equipment", amount: 6, color: "#2aa8a0" },
    { id: "wc", label: "Working Capital Margin", amount: 4, color: "#e6b422" },
    { id: "contingency", label: "Contingency", amount: 4, color: "#e88a3c" },
    { id: "others", label: "Others", amount: 3, color: "#7c5cbf" },
  ],
  financeItems: [
    { id: "promoter", label: "Promoter's Contribution", amount: 5, color: "#0d352c" },
    { id: "loan", label: "Term Loan from Bank", amount: 15, color: "#2f7a45" },
    { id: "others", label: "Others", amount: 6, color: "#8bc34a" },
  ],
  note: "Detailed projected profit and loss and cash-flow analysis to be prepared separately.",
} as const

export const IMPLEMENTATION = {
  title: "Implementation & Employment",
  description: "Indicative implementation timeline, sequential key activities and proposed workforce for the facility.",
  periodLabel: "Estimated implementation period",
  periodValue: "24 Months",
  employmentLabel: "Employment",
  employmentValue: "60 proposed employees",
  activities: [
    { id: "slswcc", title: "Application for SLSWCC" },
    { id: "report", title: "Preparation of Project Report" },
    { id: "land", title: "Land Development" },
    { id: "civil", title: "Civil Planning & Execution" },
    { id: "building", title: "Construction of Building" },
    { id: "machinery", title: "Machinery & Equipment Installation" },
    { id: "trial", title: "Trial Operation" },
    { id: "commercial", title: "Commercial and Regular Operation" },
  ],
  roles: [
    { id: "manager", title: "Manager / Plant Supervisor" },
    { id: "technical", title: "Technical and Maintenance Staff" },
    { id: "operators", title: "E-Waste Dismantling Operators" },
    { id: "sorting", title: "Sorting and Segregation Workers" },
    { id: "handling", title: "Material Handling Personnel" },
    { id: "quality", title: "Quality and Inventory Assistants" },
    { id: "admin", title: "Administrative and Accounts Staff" },
    { id: "security", title: "Security and Housekeeping Personnel" },
  ],
  note: "Actual manpower depends on installed capacity, working shifts, machinery configuration, and operational requirements.",
} as const

export const NAV = [
  { id: "overview", label: "Project Overview" },
  { id: "company", label: "Company Profile" },
  { id: "clients", label: "Client Network" },
  { id: "transactions", label: "Transactions" },
  { id: "layout", label: "Facility Layout" },
  { id: "collection", label: "E-Waste Collection" },
  { id: "process", label: "Recycling Process" },
  { id: "recovery", label: "Material Recovery" },
  { id: "financials", label: "Project Financials" },
  { id: "implementation", label: "Implementation" },
  { id: "thanks", label: "Thank You" },
] as const

export type NavId = (typeof NAV)[number]["id"]
