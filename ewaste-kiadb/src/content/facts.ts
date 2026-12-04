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
  title: "Semi-Automatic E-Waste Dismantling Process",
  description: "Process Flow – From Receipt to Material Segregation",
  stages: [
    {
      id: "receipt",
      title: "Receipt & Inspection",
      points: [
        "Receive e-waste from authorized sources",
        "Verify and record details",
        "Weigh and store in designated area",
      ],
      image: "/ref/process-stage-1.jpg",
    },
    {
      id: "depollution",
      title: "Depollution (Hazardous Removal)",
      points: [
        "Remove hazardous components (batteries, capacitors, etc.)",
        "Segregate for authorised recyclers",
      ],
      image: "/ref/process-stage-2.jpg",
    },
    {
      id: "manual",
      title: "Manual Dismantling",
      points: [
        "Open equipment (PCs, laptops, printers, etc.)",
        "Separate key components (PCBs, cables, metals, plastics, etc.)",
      ],
      image: "/ref/process-stage-3.jpg",
    },
    {
      id: "cable",
      title: "Cable Stripping",
      points: [
        "Open cables to recover copper and aluminium",
        "Segregate metal and plastic fractions",
      ],
      image: "/ref/process-stage-4.jpg",
    },
    {
      id: "shredding",
      title: "Shredding (Suitable Materials)",
      points: [
        "Size reduction of pre-processed materials (e.g., plastics, non-ferrous fractions)",
      ],
      image: "/ref/process-stage-5.jpg",
    },
    {
      id: "magnetic",
      title: "Magnetic Separation",
      points: [
        "Recover ferrous metals (iron, steel)",
        "Remove ferrous fraction from the material stream",
      ],
      image: "/ref/process-stage-6.jpg",
    },
    {
      id: "eddy",
      title: "Eddy-Current Separation",
      points: ["Separate non-ferrous metals (e.g., aluminium, copper, etc.)"],
      image: "/ref/process-stage-7.jpg",
    },
    {
      id: "screening",
      title: "Screening & Segregation",
      points: [
        "Classify materials by size and type",
        "Segregate metals, plastics and other recyclable fractions",
      ],
      image: "/ref/process-stage-8.jpg",
    },
  ],
  outcomes: [
    {
      id: "metals",
      title: "Recovered Metals",
      body: "(Copper, Aluminium, Iron, Steel)",
    },
    {
      id: "plastics",
      title: "Plastics",
      body: "(Various grades)",
    },
    {
      id: "components",
      title: "Electronic Components",
      body: "(PCBs, etc.)",
    },
    {
      id: "recyclers",
      title: "Segregated Materials",
      body: "for Authorised Recyclers",
    },
  ],
} as const

export const RECOVERY = {
  title: "E-Waste Components & Recovered Materials",
  description: "Component-level view of typical e-waste inputs and the materials recovered through dismantling and segregation.",
  inputImage: "/ref/recovery-input-ewaste.jpg",
  examples: [
    "Desktop computers & laptops",
    "Servers & networking equipment",
    "Printers, scanners & photocopiers",
    "Mobile phones & devices",
    "Cables, adapters & power supplies",
    "Hard disks & electronic boards",
    "Other electrical & electronic accessories",
  ],
  rows: [
    {
      id: "pcb",
      component: "Motherboards / PCBs",
      detail: "Printed Circuit Boards",
      image: "/ref/recovery-comp-pcb.jpg",
      materials: ["copper", "gold", "silver", "palladium", "aluminium", "tin"] as const,
    },
    {
      id: "cables",
      component: "Cables and Wiring",
      detail: "",
      image: "/ref/recovery-comp-cables.jpg",
      materials: ["copper", "aluminium", "plastics"] as const,
    },
    {
      id: "casing",
      component: "Computer Casing",
      detail: "CPU cabinet, enclosures",
      image: "/ref/recovery-comp-casing.jpg",
      materials: ["steel", "aluminium", "plastics"] as const,
    },
    {
      id: "hdd",
      component: "Hard Disks",
      detail: "",
      image: "/ref/recovery-comp-hdd.jpg",
      materials: ["aluminium", "steel", "neodymium", "copper"] as const,
    },
    {
      id: "psu",
      component: "Power Supply Units",
      detail: "PSU",
      image: "/ref/recovery-comp-psu.jpg",
      materials: ["copper", "aluminium", "steel", "plastics", "pcb-fractions"] as const,
    },
    {
      id: "batteries",
      component: "Batteries",
      detail: "removed and segregated",
      image: "/ref/recovery-comp-batteries.jpg",
      materials: ["lithium", "cobalt", "nickel", "lead"] as const,
    },
    {
      id: "mobile",
      component: "Mobile Phones",
      detail: "and similar devices",
      image: "/ref/recovery-comp-mobile.jpg",
      materials: ["copper", "gold", "silver", "palladium", "aluminium", "lithium"] as const,
    },
    {
      id: "fans",
      component: "Cooling Fans and Motors",
      detail: "",
      image: "/ref/recovery-comp-fans.jpg",
      materials: ["copper", "steel", "aluminium"] as const,
    },
    {
      id: "printers",
      component: "Printers",
      detail: "and similar office equipment",
      image: "/ref/recovery-comp-printers.jpg",
      materials: ["steel", "aluminium", "plastics", "copper", "boards"] as const,
    },
    {
      id: "optical",
      component: "Optical Drives",
      detail: "CD/DVD drives",
      image: "/ref/recovery-comp-optical.jpg",
      materials: ["aluminium", "steel", "copper", "boards"] as const,
    },
    {
      id: "heatsink",
      component: "Heat Sinks",
      detail: "",
      image: "/ref/recovery-comp-heatsink.jpg",
      materials: ["aluminium", "copper"] as const,
    },
    {
      id: "displays",
      component: "Displays",
      detail: "monitors, LCD screens, etc.",
      image: "/ref/recovery-comp-displays.jpg",
      materials: ["glass", "plastics", "selected-metals"] as const,
    },
  ],
  materialMeta: {
    copper: { label: "Copper", color: "#c8722a", tint: "#fde8d4" },
    gold: { label: "Gold", color: "#d4a017", tint: "#fff3cc" },
    silver: { label: "Silver", color: "#8a93a0", tint: "#eef1f4" },
    palladium: { label: "Palladium", color: "#6b7280", tint: "#e8eaed" },
    aluminium: { label: "Aluminium", color: "#7d8b98", tint: "#e9eef2" },
    tin: { label: "Tin", color: "#9aa3ad", tint: "#f0f2f4" },
    plastics: { label: "Plastics", color: "#3b82c4", tint: "#dbeafe" },
    steel: { label: "Steel", color: "#4b5563", tint: "#e5e7eb" },
    neodymium: { label: "Neo Magnets", color: "#5b6b8c", tint: "#e4e8f0" },
    "pcb-fractions": { label: "PCB Parts", color: "#2f7a45", tint: "#e4f5e8" },
    lithium: { label: "Lithium", color: "#67a88b", tint: "#ddf2e8" },
    cobalt: { label: "Cobalt", color: "#3b5bdb", tint: "#dbe4ff" },
    nickel: { label: "Nickel", color: "#6f7c87", tint: "#e8ecef" },
    lead: { label: "Lead", color: "#5c6670", tint: "#e6e9ec" },
    boards: { label: "Boards", color: "#1f7a3f", tint: "#dff3e6" },
    glass: { label: "Glass", color: "#5aa6c7", tint: "#dff3fb" },
    "selected-metals": { label: "Metals", color: "#8b7355", tint: "#f0e8dc" },
  },
  takeaways: [
    "Component-level dismantling and segregation.",
    "Recovery of valuable metals (e.g., copper, aluminium, gold, silver, palladium).",
    "Batteries and other hazardous components are removed and sent to authorised recyclers.",
    "Precious metal recovery (gold, silver, palladium) is through specialised downstream PCB recycling.",
  ],
  outputs: [
    {
      id: "metals",
      title: "Recovered Metals",
      body: "(Copper, Aluminium, Iron, Steel, etc.)",
      image: "/ref/recovery-out-metals.jpg",
    },
    {
      id: "plastics",
      title: "Plastics",
      body: "(Various grades)",
      image: "/ref/recovery-out-plastics.jpg",
    },
    {
      id: "components",
      title: "Electronic Components",
      body: "(PCBs, other reusable parts)",
      image: "/ref/recovery-out-pcb.jpg",
    },
    {
      id: "hazardous",
      title: "Segregated Hazardous Items",
      body: "(Batteries, etc. – to authorised recyclers)",
      image: "/ref/recovery-out-battery.jpg",
    },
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
  { id: "process", label: "Dismantling Process" },
  { id: "recovery", label: "Components & Materials" },
  { id: "financials", label: "Project Financials" },
  { id: "implementation", label: "Implementation" },
  { id: "thanks", label: "Thank You" },
] as const

export type NavId = (typeof NAV)[number]["id"]
