export const ORG = {
  short: "KCTU",
  name: "Karnataka Council for Technological Upgradation",
  nameKn: "ಕರ್ನಾಟಕ ತಾಂತ್ರಿಕ ಉನ್ನತೀಕರಣ ಪರಿಷತ್ತು",
  parent: "Department of Industries & Commerce · Government of Karnataka",
  client: "Inventech Info Solutions Pvt. Ltd.",
  portal: "Karnataka MSME Portal",
  portalSub: "A Unified Digital Ecosystem for MSME Growth",
} as const

export const TITLE_LEFT = [
  { id: "kctu", label: "KCTU", tone: "gold" },
  { id: "depts", label: "Government Departments", tone: "blue" },
  { id: "dic", label: "District Industries Centres (DICs)", tone: "green" },
] as const

export const TITLE_RIGHT = [
  {
    id: "msme",
    label: "MSMEs",
    sub: "(Micro, Small & Medium Enterprises)",
    tone: "violet",
  },
  { id: "fi", label: "Financial Institutions", tone: "blue" },
  {
    id: "bdsp",
    label: "Business Development Service Providers (BDSPs)",
    tone: "amber",
  },
  { id: "partners", label: "Industry Partners", tone: "violet" },
] as const

export const TITLE_VISION = [
  { id: "platform", text: "Empower MSMEs through a unified digital platform.", tone: "rose" },
  { id: "schemes", text: "Improve access to government schemes and business support.", tone: "amber" },
  { id: "markets", text: "Strengthen financial and market linkages.", tone: "green" },
  { id: "collab", text: "Enable collaboration across Karnataka’s MSME ecosystem.", tone: "blue" },
  { id: "ramp", text: "Support effective implementation of RAMP initiatives.", tone: "violet" },
] as const

export const ASSESSMENT = {
  titleLeft: "Current-State Assessment:",
  titleRight: "Gaps and Opportunities",
  subtitle:
    "As per RFP: Assess the existing MSME portal, identify potential gaps, benchmark with leading portals, and recommend improvements.",
  approach: "Our Assessment Approach",
  focus: "Focus Areas for Assessment & Improvement",
  outcomes: "Expected Outcomes",
} as const

export const ASSESSMENT_STEPS = [
  {
    n: 1,
    id: "study",
    icon: "study",
    title: "Study Existing Portal",
    body: "Review current portal, modules, services and workflows.",
    tone: "blue",
  },
  {
    n: 2,
    id: "consult",
    icon: "consult",
    title: "Stakeholder Consultation",
    body: "Understand requirements from KCTU, Departments, DICs and MSMEs.",
    tone: "blue",
  },
  {
    n: 3,
    id: "benchmark",
    icon: "benchmark",
    title: "Benchmarking",
    body: "Study at least five comparable MSME portals (national and state level).",
    tone: "blue",
  },
  {
    n: 4,
    id: "gap",
    icon: "gap",
    title: "Gap & Opportunity Analysis",
    body: "Compare existing capabilities against RFP requirements and stakeholder needs.",
    tone: "blue",
  },
  {
    n: 5,
    id: "recommend",
    icon: "recommend",
    title: "Recommended Improvements",
    body: "Document findings, opportunities and proposed enhancements for KCTU review and approval.",
    tone: "green",
  },
] as const

export const FOCUS_AREAS = [
  { id: "delivery", label: "Digital Service Delivery" },
  { id: "schemes", label: "Information & Scheme Access" },
  { id: "connectivity", label: "Stakeholder Connectivity" },
  { id: "experience", label: "User Experience & Multilingual Access" },
  { id: "integrations", label: "Integrations (Udyam & Other Portals)" },
  { id: "security", label: "Security, Monitoring & Reporting" },
] as const

export const ASSESSMENT_OUTCOMES = [
  { id: "capabilities", label: "Clear view of current capabilities" },
  { id: "gaps", label: "Validated gaps and improvement areas" },
  { id: "practices", label: "Best practices from leading MSME portals" },
  { id: "recommendations", label: "Actionable recommendations for a future-ready MSME portal" },
] as const

export const GOVERNANCE = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Ecosystem & Governance",
  subtitle: "A collaborative, role-based and centrally managed platform to drive MSME growth in Karnataka.",
  governmentUsers: "Government Users",
  governmentUsersSub: "(Role-based Access)",
  stakeholders: "External Stakeholders",
} as const

export const GOV_CHAIN = [
  {
    id: "gok",
    title: "Government of Karnataka",
    subtitle: "Department of Industries and Commerce",
    tone: "blue",
    mark: "emblem",
  },
  {
    id: "kctu",
    title: "KCTU – Nodal Agency",
    subtitle: "Portal Governance and RAMP Coordination",
    tone: "gold",
    mark: "kctu",
  },
] as const

export const GOV_ROLES = [
  {
    id: "dept",
    title: "Department Admin",
    body: "(State level – policy, configuration, monitoring)",
  },
  {
    id: "regional",
    title: "Regional Office Admin",
    body: "(Regional coordination, programme oversight)",
  },
  {
    id: "dic",
    title: "DIC Admin",
    body: "(District level operations, verification and support)",
  },
  {
    id: "site",
    title: "Site Admin",
    body: "(Portal content and service management)",
  },
  {
    id: "viewer",
    title: "Viewer",
    body: "(Read-only access to dashboards and reports)",
  },
] as const

export const GOV_STAKEHOLDERS = [
  { id: "msme", title: "MSMEs", body: "(Micro, Small & Medium Enterprises)" },
  { id: "ia", title: "Implementation Agencies (IAs)", body: "(Programme and project execution)" },
  {
    id: "bdsp",
    title: "Business Development Service Providers (BDSPs)",
    body: "(Business advisory, technical and market support)",
  },
  {
    id: "bank",
    title: "Banks & Financial Institutions",
    body: "(Credit, loans and financial support)",
  },
  {
    id: "anchor",
    title: "Anchor Units / Large Industries",
    body: "(Market linkages, supply chain opportunities)",
  },
  { id: "recycler", title: "Recyclers", body: "(Recycling and circular economy initiatives)" },
  { id: "association", title: "Industry Associations", body: "(Industry engagement and outreach)" },
] as const

export const GOV_OM = {
  title: "Implementation and O&M Agency",
  body: "Design, development, testing, deployment, operations and maintenance (O&M)",
} as const

export const GOV_HIGHLIGHTS = [
  { id: "nodal", text: "Institutional governance with KCTU as nodal agency" },
  { id: "platform", text: "Centralised digital platform for all services" },
  { id: "levels", text: "State, regional and district-level administration" },
  { id: "security", text: "Role-based and secure access" },
  { id: "partners", text: "Participation from MSMEs and partner organizations" },
  { id: "delivery", text: "End-to-end delivery: build, deploy, operate and maintain" },
] as const

export const BENEFITS = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Benefits for MSMEs",
  subtitle: "A single digital destination to get support, find opportunities and grow your business",
  empower: "Empower MSMEs to Grow and Thrive",
  canGet: "What an MSME Can Get?",
  stayInformed: "Stay Informed",
  stayInformedBody: "Get updates on schemes, tenders and news",
  journey: "Simple Visitor Journey",
  value: "The Overall Value",
  valueFooter: "One Portal. Multiple Business Benefits.",
} as const

export const BENEFIT_GETS = [
  {
    id: "schemes",
    title: "Government Schemes and Subsidies",
    body: "Know eligibility and apply easily",
    tone: "amber",
  },
  {
    id: "regulations",
    title: "Business Regulations",
    body: "Get info on GST, taxes, labour laws",
    tone: "blue",
  },
  {
    id: "support",
    title: "Government Support",
    body: "Find your nearest DIC and support",
    tone: "green",
  },
  {
    id: "finance",
    title: "Finance and Loans",
    body: "Explore options from banks and financial institutions",
    tone: "violet",
  },
  {
    id: "opportunities",
    title: "Business Opportunities",
    body: "Connect with large industries and buyers",
    tone: "green",
  },
  {
    id: "service",
    title: "Business Service Providers",
    body: "Find consultants and experts",
    tone: "blue",
  },
  {
    id: "training",
    title: "Training and Events",
    body: "Enroll for workshops and programmes",
    tone: "teal",
  },
  {
    id: "promote",
    title: "Promote Your Business",
    body: "Get visibility through directories and awards",
    tone: "amber",
  },
  {
    id: "ai",
    title: "AI Assistance",
    body: "Prepare DPR and get guidance",
    tone: "violet",
  },
] as const

export const BENEFIT_JOURNEY = [
  { id: "visit", n: 1, title: "Visit the Portal", body: "Open the Karnataka MSME Portal", tone: "blue" },
  { id: "explore", n: 2, title: "Explore & Navigate", body: "Use menus, links and announcements", tone: "green" },
  { id: "search", n: 3, title: "Search Information", body: "Find schemes, services and resources", tone: "violet" },
  { id: "view", n: 4, title: "View Resources", body: "Access documents, FAQs and reports", tone: "teal" },
  { id: "action", n: 5, title: "Take Next Action", body: "Apply, contact or register where needed", tone: "green" },
] as const

export const BENEFIT_VALUES = [
  { id: "support", label: "Government Support" },
  { id: "growth", label: "Business Growth" },
  { id: "partners", label: "New Partnerships" },
  { id: "knowledge", label: "Knowledge & Guidance" },
] as const

export const CMS = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Content Management & Microsites",
  subtitle:
    "A role-based Content Management System (CMS) to create, approve, publish and maintain portal content and dedicated microsites",
  contentTypes: "Content Types",
  microsites: "Microsites",
  micrositesBody: "Dedicated web pages for specific programmes and initiatives",
  capabilities: "Key Capabilities",
  lifecycle: "Content Publishing Lifecycle",
  roles: "Role-Based Access",
} as const

export const CMS_CONTENT_TYPES = [
  { id: "schemes", label: "Schemes & Incentives", tone: "green" },
  { id: "news", label: "Announcements & News", tone: "amber" },
  { id: "orders", label: "Government Orders (GOs) & Policies", tone: "blue" },
  { id: "events", label: "Events & Training", tone: "violet" },
  { id: "images", label: "Images & Banners", tone: "blue" },
  { id: "videos", label: "Videos", tone: "violet" },
  { id: "docs", label: "Documents & Resources (PDF, Guidelines, Forms)", tone: "red" },
] as const

export const CMS_MICROSITES = [
  { id: "workshops", label: "Workshops & Training" },
  { id: "investment", label: "Investment Meets" },
  { id: "awards", label: "Competitions & Awards" },
  { id: "industry", label: "Industry Meets" },
  { id: "campaigns", label: "Special Campaigns (e.g., RAMP, ESG, Circular Economy)" },
] as const

export const CMS_CAPABILITIES = [
  { id: "language", title: "English & Kannada", body: "Multilingual content" },
  { id: "versioning", title: "Content Versioning", body: "Track changes and restore earlier versions" },
  { id: "scheduling", title: "Publication Scheduling", body: "Publish now or at a future date, and auto-expire" },
  { id: "media", title: "Media Repository", body: "Manage images, videos and documents" },
  { id: "analytics", title: "Content Analytics", body: "View page usage and engagement" },
  { id: "responsive", title: "Responsive Preview", body: "Preview on desktop, tablet and mobile" },
] as const

export const CMS_LIFECYCLE = [
  { id: "create", n: 1, title: "Create Content", body: "Author adds or updates content", tone: "blue" },
  { id: "organize", n: 2, title: "Organize & Enrich", body: "Categorize, add tags, upload media and set metadata", tone: "violet" },
  { id: "review", n: 3, title: "Review & Approve", body: "Authorized reviewer checks and approves/rejects", tone: "amber" },
  { id: "publish", n: 4, title: "Publish or Schedule", body: "Publish immediately or schedule for a future date", tone: "blue" },
  { id: "maintain", n: 5, title: "Maintain & Update", body: "Revise, update, archive or restore previous versions", tone: "green" },
] as const

export const CMS_ROLES = [
  { id: "creator", title: "Content Creator", body: "(Add / Edit content)" },
  { id: "reviewer", title: "Reviewer", body: "(Check and verify content)" },
  { id: "approver", title: "Approver", body: "(Approve for publication)" },
  { id: "publisher", title: "Publisher", body: "(Publish / Schedule / Unpublish)" },
  { id: "admin", title: "Portal Admin", body: "(Manage users, roles, workflows and settings)" },
] as const

export const ACCESS = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Registration & Secure Access",
  subtitle:
    "Onboarding of MSMEs, partner organizations and government officers with verification, secure login and role-based access",
  category: "Select User Category to Register / Login",
  integrations: "Key Integrations & Data Flow",
  enablers: "Other Enablers",
  auth: "Secure Authentication and Access Control",
  portal: "Portal Access Granted",
  portalBody: "Access relevant modules, profiles, services and dashboards as per user category and permissions.",
  qr: "Digital QR Identity",
  qrBody: "Generate a unique QR code for registered MSMEs and other stakeholders.",
  outcomes: "Outcomes",
} as const

export const ACCESS_INTEGRATIONS = [
  { id: "api", label: "Two-way API integration with Udyam" },
  { id: "validate", label: "Validate Udyam registration (real-time)" },
  { id: "migrate", label: "Migrate and onboard existing Udyam MSMEs (after mapping and validation)" },
  { id: "login", label: "Use Udyam number for login with OTP" },
] as const

export const ACCESS_ENABLERS = [
  { id: "category", label: "Category-based stakeholder registration" },
  { id: "users", label: "User management (create, update, activate / deactivate)" },
  { id: "password", label: "Password recovery and account security" },
  { id: "rbac", label: "Role-based access to modules and services" },
  { id: "sync", label: "Profile update and data sync (with Udyam, as applicable)" },
] as const

export const ACCESS_CATEGORIES = [
  {
    id: "msme",
    title: "MSME",
    subtitle: "(Udyam Registered)",
    tone: "green",
    steps: [
      "Enter Udyam Registration Number",
      "System validates with Udyam (API)",
      "Receive OTP on registered mobile",
      "Verify OTP and log in",
    ],
    note: "If not registered, redirect to Udyam registration (Govt. of India).",
  },
  {
    id: "stakeholder",
    title: "Other Stakeholder",
    subtitle: "(Partner Organizations)",
    tone: "purple",
    steps: [
      "Select stakeholder category",
      "Complete registration form",
      "Provide category-specific details",
      "Verify mobile / email OTP",
      "Access the portal",
    ],
    note: "Examples: Implementation Agency (IA), Business Development Service Provider (BDSP), Bank, Anchor Unit, Recycler, Industry Association, Academic Institution.",
  },
  {
    id: "officer",
    title: "Government Officer",
    subtitle: "(Department / DIC / KCTU)",
    tone: "orange",
    steps: [
      "Officer login (username)",
      "Enter password",
      "Complete OTP / 2FA verification",
      "Access authorized dashboard",
    ],
    note: "Access is based on the officer’s assigned hierarchy and permissions (e.g., Department, DIC, Regional Office).",
  },
] as const

export const ACCESS_AUTH = [
  { id: "otp", label: "OTP Verification" },
  { id: "twofa", label: "Two-Factor Authentication" },
  { id: "recovery", label: "Password Recovery" },
  { id: "rbac", label: "Role-Based Access (RBAC)" },
] as const

export const ACCESS_OUTCOMES = [
  { id: "onboarding", label: "Quick and Secure Onboarding" },
  { id: "data", label: "Trusted MSME Data (from Udyam)" },
  { id: "access", label: "Role-based & Controlled Access" },
  { id: "login", label: "Single, Unified Login for All Users" },
  { id: "identity", label: "Digital Identity (QR) for MSMEs & Partners" },
  { id: "growth", label: "Ready for Service Access & Business Growth" },
] as const

export const HUB = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "MSME Central Service Hub",
  subtitle:
    "A single access point for government support, policies, resources, learning and business ecosystem information",
  access: "MSME Accesses the Required Support",
  how: "How it Works",
  howSub: "(for MSME)",
} as const

export const HUB_SERVICES = [
  {
    id: "support",
    n: 1,
    title: "Government Support",
    tone: "green",
    icon: "bank",
    image: "gov",
    side: "left",
    bullets: [
      "DIC information and contacts",
      "Business Facilitation Desk",
      "Government organizations\n(KCTU, KIADB, KSSIDC, etc.)",
    ],
  },
  {
    id: "policies",
    n: 2,
    title: "Policies and Regulations",
    tone: "purple",
    icon: "book",
    image: "clipboard",
    side: "right",
    bullets: [
      "GST and tax guidance",
      "Labour and employment regulations",
      "Environmental and statutory compliance",
      "Compliance checklists and calendars",
    ],
  },
  {
    id: "industry",
    n: 3,
    title: "Industrial Ecosystem",
    tone: "orange",
    icon: "factory",
    image: "industry",
    side: "left",
    bullets: [
      "MSME clusters and industrial parks",
      "District-wise industry information",
      "Infrastructure and common facilities",
      "Industry statistics and trends",
    ],
  },
  {
    id: "quality",
    n: 4,
    title: "Quality and Certification",
    tone: "blue",
    icon: "medal",
    image: "certs",
    side: "right",
    bullets: [
      "ZED (Zero Defect, Zero Effect)",
      "LEAN manufacturing",
      "ISO, BIS and FSSAI certifications",
      "Testing laboratories and recognized agencies",
    ],
  },
  {
    id: "learning",
    n: 5,
    title: "Learning and Skilling",
    tone: "pink",
    icon: "cap",
    image: "learning",
    side: "left",
    bullets: [
      "E-learning resources and courses",
      "Skill development programmes",
      "Training manuals, toolkits and guides",
      "Webinars and knowledge sessions",
    ],
  },
  {
    id: "resources",
    n: 6,
    title: "Business Resources",
    tone: "mint",
    icon: "folder",
    image: "download",
    side: "right",
    bullets: [
      "Policies and government orders (GOs)",
      "Application forms and templates",
      "Guidelines, manuals and best practices",
      "Useful government portal links\n(e.g., Udyam, GST, GeM, etc.)",
    ],
  },
] as const

export const HUB_STEPS = [
  { id: "search", title: "Search", body: "(scheme, policy, resource or service)", icon: "search", tone: "blue" },
  { id: "view", title: "View Information", body: "(details, eligibility, process and contacts)", icon: "view", tone: "blue" },
  { id: "download", title: "Download Resources", body: "(GOs, forms, guidelines, checklists, manuals)", icon: "download", tone: "green" },
  { id: "contact", title: "Contact / Take Action", body: "(reach the relevant agency or follow the service link)", icon: "contact", tone: "blue" },
] as const

export const PROFILE = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "MSME Business Profile Creation, Verification & Activation",
  subtitle:
    "Onboard your MSME, create a verified business profile and get discoverable for opportunities, schemes and partnerships",
  integrations: "Key Integrations for MSME Validation",
  capabilities: "Additional MSME Profile Capabilities",
  outcomes: "Outcome for MSME",
  loginBody: "MSME representative logs in using the Udyam-registered account (Udyam Number + OTP).",
  createLead: "Enter and complete your MSME enterprise details",
  verifyLead: "System validates your enterprise details through secure integrations",
  successTitle: "Successful Validation",
  successBody: "MSME business profile is activated.",
  failTitle: "Validation Unsuccessful",
  failBody: "Correct the details (e.g., Udyam, GSTIN, PAN) and retry.",
  activateBody:
    "Manage your MSME profile, improve completeness and become discoverable for relevant searches, matchmaking and buyer enquiries.",
} as const

export const PROFILE_DETAILS = [
  "Enterprise Information",
  "Sector & Sub-sector",
  "Products / Services",
  "Turnover & Employee Count",
  "Location (Plant / Office)",
  "Export Status",
  "Certifications (e.g., ISO, BIS)",
] as const

export const PROFILE_CHECKS = [
  { id: "udyam", mark: "udyam", title: "Udyam Registration", note: "(Mandatory for MSMEs)" },
  { id: "gst", mark: "gst", title: "GSTIN", note: "(Validation)" },
  { id: "pan", mark: "pan", title: "PAN", note: "(Validation)" },
  { id: "cin", mark: "cin", title: "CIN", note: "(if applicable)" },
  { id: "email", mark: "email", title: "Official Email", note: "(Domain/Validation)" },
] as const

export const PROFILE_INTEGRATIONS = [
  { id: "udyam", name: "UDYAM", note: "(MSME, GoI)", emblem: "udyam", accent: true },
  { id: "gst", name: "GST", note: "(GSTN)", emblem: "gst", accent: false },
  { id: "pan", name: "PAN", note: "(ITD)", emblem: "pan", accent: false },
  { id: "cin", name: "CIN", note: "(MCA)", emblem: "cin", accent: false },
] as const

export const PROFILE_CAPABILITIES = [
  { id: "complete", title: "Profile\nCompleteness", note: "(with reminders)", icon: "ring" },
  { id: "remind", title: "Automated\nReminders", note: "(for incomplete profiles)", icon: "bell" },
  { id: "fields", title: "Configurable\nFields", note: "(mandatory/optional)", icon: "sliders" },
  { id: "history", title: "Profile Update\n& History", note: "", icon: "history" },
  { id: "search", title: "Search &\nDiscoverability", note: "(by sector, location, etc.)", icon: "search" },
  { id: "rating", title: "Feedback\nRating", note: "(by partners/buyers)", icon: "star" },
  { id: "toggle", title: "Activate /\nDeactivate Profile", note: "", icon: "toggle" },
] as const

export const PROFILE_OUTCOMES = [
  { id: "identity", label: "A Verified MSME Identity", icon: "identity" },
  { id: "visibility", label: "Higher Visibility to Buyers & Partners", icon: "visibility" },
  { id: "schemes", label: "Access to Relevant Schemes & Opportunities", icon: "schemes" },
  { id: "match", label: "Business Matchmaking", icon: "match" },
  { id: "growth", label: "Greater Business Growth", icon: "growth" },
] as const

export type SlideId = "title" | "assessment" | "ecosystem" | "benefits" | "cms" | "access" | "profile" | "hub" | "thanks"

export const SLIDES: { id: SlideId; label: string; beats: number }[] = [
  { id: "title", label: "Karnataka MSME Portal", beats: 3 },
  { id: "assessment", label: "Current-State Assessment", beats: 3 },
  { id: "ecosystem", label: "Ecosystem & Governance", beats: 4 },
  { id: "benefits", label: "Benefits for MSMEs", beats: 4 },
  { id: "cms", label: "Content Management & Microsites", beats: 4 },
  { id: "access", label: "Registration & Secure Access", beats: 4 },
  { id: "profile", label: "MSME Business Profile", beats: 4 },
  { id: "hub", label: "MSME Central Service Hub", beats: 4 },
  { id: "thanks", label: "Thank You", beats: 1 },
]
