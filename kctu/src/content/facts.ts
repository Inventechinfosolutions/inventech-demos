export const ORG = {
  short: "KCTU",
  name: "Karnataka Council for Technological Upgradation",
  nameKn: "ಕರ್ನಾಟಕ ತಾಂತ್ರಿಕ ಉನ್ನತೀಕರಣ ಪರಿಷತ್ತು",
  parent: "Department of Industries & Commerce · Government of Karnataka",
  client: "Inventech Info Solutions Pvt. Ltd.",
  portal: "Karnataka MSME Portal",
  portalSub: "A Unified Digital Ecosystem for MSME Growth",
  presentation: "Technical Presentation on Approach and Methodology",
  rfpNo: "RFP No. RAMP/2026-27/001/22052026",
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

export const ASSESSMENT_SPLIT = {
  needs: {
    titleRight: "What MSMEs Need Today",
    subtitle: "today, and how one portal answers them",
    highlight: "5 needs",
    needHead: "The need",
    answerHead: "What our portal does",
    source: "From a first look at the Industries Dept and RAMP websites",
    rows: [
      { who: "MSME", need: "Services are spread across separate sites", answer: "One place to start, linked to those systems" },
      { who: "MSME", need: "Schemes are mostly documents to read", answer: "Scheme search, eligibility and recommendations" },
      { who: "MSME", need: "Finding business partners is not easy", answer: "Directories, SME Connect and BDSP marketplace" },
      { who: "MSME", need: "Events need a clear way to join", answer: "Event calendar and online registration" },
      { who: "Officials", need: "RAMP progress needs one tracked view", answer: "RAMP targets and fund tracking" },
    ],
    note: "public pages only, to be confirmed during the assessment",
  },
  approach: {
    titleRight: "Our Assessment Approach",
    subtitle: "Assess, find gaps, benchmark and recommend",
    highlight: "As per RFP",
    steps: [
      { role: "Our team", title: "Study Existing\nPortal", note: "Review current portal, modules, services and workflows" },
      { role: "Our team", title: "Stakeholder\nConsultation", note: "Understand requirements from KCTU, Departments, DICs and MSMEs" },
      { role: "Our team", title: "Benchmarking", note: "Study at least five comparable MSME portals (national and state level)" },
      { role: "Our team", title: "Gap & Opportunity\nAnalysis", note: "Compare existing capabilities against RFP requirements and stakeholder needs" },
      { role: "Our team + KCTU", title: "Recommended\nImprovements", note: "Document findings and proposed enhancements for KCTU review and approval" },
    ],
    focusHead: "Focus areas",
    outcomesHead: "Expected outcomes",
  },
  leading: {
    titleRight: "What Leading Portals Offer",
    subtitle: "Ideas from other states that we can adopt",
    highlight: "Early benchmarking",
    cards: [
      { role: "MSME", title: "Incentive\nCalculator", note: "Estimate the incentives a business may be eligible for\n\nSeen in: Maharashtra,\nUttar Pradesh" },
      { role: "Stakeholders", title: "Certificate and\nPermission Check", note: "Confirm online that a certificate or approval is genuine\n\nSeen in: Maharashtra,\nRajasthan" },
      { role: "Officials", title: "Public Dashboards\nand Scheme Figures", note: "Show applications and progress at a glance\n\nSeen in: Maharashtra,\nUttar Pradesh" },
    ],
    note: "First look at public pages only – full benchmarking follows in the assessment",
  },
} as const

export const GOVERNANCE = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Ecosystem & Governance",
  subtitle: "A collaborative, role-based and centrally managed platform to drive MSME growth in Karnataka.",
  governmentUsers: "Government Users",
  governmentUsersSub: "(Role-based Access)",
  stakeholders: "External Stakeholders",
} as const

export const ECO_SPLIT = {
  map: {
    titleRight: "The Complete Ecosystem", highlight: "1 portal", subtitle: "connecting government, MSMEs, partners and systems",
    government: { title: "Government (governs)", chain: ["Dept of Industries", "KCTU – Nodal Agency", "Regional Offices and DICs"], link: "policy and verification" },
    msme: { title: "MSMEs", lines: ["Register and apply", "Find support", "Buy and sell"] },
    portal: { title: "Karnataka\nMSME Portal", note: "Unified digital platform" },
    partners: { title: "Partners", names: ["Implementation Agencies", "BDSPs", "Banks and FIs", "Anchor Units", "Recyclers", "Industry Associations", "Academic Institutions", "R&D Institutions"] },
    connected: { title: "Connected systems", links: ["Udyam (two-way data)", "Single Window (link)", "iPGRS (link)", "Udyam MSME Dashboard (data)", "Central Govt portals (link)", "State Govt portals (link)", "Micro-scheme portals (link)", "SMS, email and WhatsApp (alerts)"], guide: "GeM, ONDC, Amazon Saheli (guidance)" },
    builder: "Built and run by the Implementation and O&M Agency",
  },
  government: {
    titleRight: "Who Runs It", highlight: "5 access levels", subtitle: "under KCTU as the nodal agency",
    agency: "Builds and operates",
    roles: [
      { title: "Super\nAdmin", note: "Full access: configure modules and manage users" },
      { title: "Department\nAdmin", note: "State level: policy, configuration, monitoring" },
      { title: "DIC\nAdmin", note: "District level operations, verification and support" },
      { title: "Site\nAdmin", note: "Portal content and service management" },
      { title: "Viewer", note: "Read-only access to dashboards and reports" },
    ],
    highlights: ["Institutional governance with KCTU as nodal agency", "Access reaches state, region and district offices", "Role-based and secure access", "End-to-end delivery: build, deploy, operate and maintain"],
  },
  people: {
    titleRight: "Who Takes Part", highlight: "Give and get", subtitle: "what each group brings and receives",
    heads: ["Who", "Gives", "Gets"],
    rows: [
      ["MSMEs", "Business profile and needs", "Schemes, finance and market links"],
      ["Implementation Agencies", "Proposals and programme delivery", "Work orders and fund tracking"],
      ["BDSPs", "Advisory, technical and market support", "Enquiries from MSMEs"],
      ["Banks and Financial Institutions", "Credit, loans and financial support", "Loan requests from MSMEs"],
      ["Anchor Units / Large Industries", "Buying needs and supply chain openings", "Suppliers and partners"],
      ["Recyclers", "Recycling capacity", "Waste listings from MSMEs"],
      ["Industry Associations", "Industry engagement and outreach", "Programme information and events"],
      ["Academic Institutions", "Skills and research links", "Industry collaboration"],
      ["R&D Institutions", "Technology and innovation support", "MSMEs that need it"],
    ],
    highlights: ["Centralised digital platform for all services", "Participation from MSMEs and partner organisations"],
    // positions in `rows`; MSMEs (0) sit above the three groups
    groups: [
      { title: "Money and markets", members: [3, 4, 5] },
      { title: "Guidance and delivery", members: [1, 2, 6] },
      { title: "Knowledge and innovation", members: [7, 8] },
    ],
  },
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

/** The benefits slide split for presenting, plus the end-to-end MSME journey. */
export const BENEFIT_SPLIT = {
  gets: { titleRight: "Benefits: What an MSME Can Get", highlight: "9 ways", subtitle: "the portal helps MSMEs grow and thrive" },
  journey: {
    titleRight: "MSME Journey: From Sign-Up to Support",
    highlight: "One login",
    subtitle: "takes an MSME from registration to schemes and events",
    cards: [
      { role: "MSME", title: "Register", note: "With the Udyam\nnumber and OTP\n(Release 2)" },
      { role: "MSME", title: "Complete\nProfile", note: "Add business\ndetails to the\nUdyam data" },
      { role: "MSME", title: "Find a\nScheme", note: "Search and filter\nby eligibility\n(Release 2)" },
      { role: "MSME", title: "Apply", note: "On the scheme’s\nofficial portal" },
      { role: "Portal", title: "Send\nAlerts", note: "Updates and\ndeadlines by email\nand WhatsApp" },
      { role: "MSME", title: "Join\nEvents", note: "Enrol for\nworkshops and\ntraining (Release 2)" },
    ],
    banner: "Final approval of any scheme happens on its official portal",
  },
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

/** The content management slide split for presenting. Lists reuse the CMS_ data. */
export const CMS_SPLIT = {
  flow: {
    titleRight: "Content Management: Who Publishes and How",
    highlight: "5 steps",
    subtitle: "from writing content to keeping it up to date",
    cards: [
      { role: "Creator", title: "Create\nContent", note: "Adds or updates\ncontent" },
      { role: "Creator", title: "Organise\nand Enrich", note: "Categorises, tags,\nuploads media and\nsets metadata" },
      { role: "Reviewer + Approver", title: "Review and\nApprove", note: "Checks, then\napproves or\nrejects" },
      { role: "Publisher", title: "Publish or\nSchedule", note: "Publishes now or\non a future date;\ncan unpublish" },
      { role: "Publisher", title: "Maintain", note: "Revises, updates,\narchives or restores\nearlier versions" },
    ],
    banner: "Site Admin manages users, roles, workflows and settings",
  },
  content: { titleRight: "Content Management: What Gets Published", highlight: "20 microsites", subtitle: "and seven types of content, managed in one system" },
  tools: { titleRight: "Content Management: Tools for the Editors", highlight: "9 tools", subtitle: "to create, publish and measure with confidence",
    groups: [
      { title: "Create", items: [["Media repository", "Manage images, videos, audio and documents"], ["English & Kannada", "Multilingual content"], ["Responsive preview", "Preview on desktop, tablet and mobile"]] },
      { title: "Publish", items: [["Publication scheduling", "Publish now or later, and auto-expire"], ["Content versioning", "Restore earlier versions; files kept at least two years"], ["Sharing", "Syndication to other platforms and social media"]] },
      { title: "Measure and comply", items: [["Content analytics", "View page usage and engagement"], ["SEO tools", "Meta tags, XML sitemaps and page addresses"], ["GIGW checks", "Automated checks against government website guidelines"]] },
    ],
  },
  write: { titleRight: "Content Management: Content We Write for You", highlight: "English & Kannada", subtitle: "content for every page and microsite",
    cards: [
      { role: "Our team", title: "Write", note: "Original pages,\narticles and blogs\non MSMEs, with\nphotos and video" },
      { role: "Our team + KCTU", title: "Review", note: "Edited, checked for\nplagiarism and\nfinalised in English" },
      { role: "Our team", title: "Translate", note: "Kannada in 5 working\ndays for 5,000 words,\n2 more days for each\nextra 5,000" },
      { role: "Publisher", title: "Publish and\nRefresh", note: "On the portal and\nsocial media, with\nregular updates" },
    ],
    banner: "Getting started: we move content from the previous website",
    takeaways: ["Training for content creators and administrators", "User manuals and documentation"],
  },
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
    note: "Examples: Implementation Agency (IA), Business Development Service Provider (BDSP), Bank, Anchor Unit, Recycler, Industry Association, Academic Institution, R&D Institution and others.",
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

/** The registration slide split for presenting. Lists reuse the ACCESS data above. */
export const REGISTRATION = {
  msme: {
    titleRight: "Registration: MSMEs Sign Up with Udyam",
    highlight: "Udyam",
    subtitle: "registered MSMEs sign up and log in with their Udyam number",
    cards: [
      { role: "MSME", title: "Enter Number", note: "Types the Udyam\nRegistration Number" },
      { role: "Portal + Udyam", title: "Check Number", note: "Validates it with\nUdyam (API)" },
      { role: "Portal", title: "Send OTP", note: "To the registered\nmobile number" },
      { role: "MSME", title: "Log In", note: "Enters the OTP\nand logs in" },
    ],
  },
  others: {
    titleRight: "Registration: Partner Organisations",
    highlight: "Partners",
    subtitle: "register once, then log in with mobile or email",
    returning: { title: "Already Registered", subtitle: "(Returning partners)", steps: ["Enter mobile number or email ID", "Receive OTP on mobile and email", "Verify OTP and log in"], note: "Partners then update their profile and see the dashboards and reports for their category." },
  },
  officers: {
    titleRight: "Registration: Government Officers",
    highlight: "Officers",
    subtitle: "log in securely and manage users",
    tasksHead: "What authorised officers can do",
    tasks: ["Add and update official profiles", "Reset passwords and set users active or inactive", "Create logins for other stakeholders"],
  },
  security: {
    titleRight: "Registration: One Login, Kept Safe",
    highlight: "One login",
    subtitle: "opens the portal, with a digital QR identity",
    takeaways: [["Quick and secure onboarding", "Single, unified login", "Trusted MSME data from Udyam"], ["User management: create, update, activate / deactivate", "Profile sync with Udyam"]],
    privacy: "User data is protected under data protection and privacy rules",
  },
} as const

export const HUB = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "MSME Central Service Hub",
  subtitle:
    "A single access point for government support, policies, resources, learning and business ecosystem information",
  access: "MSME Accesses the Required Support",
  how: "How it Works",
  howSub: "(for MSME)",
} as const

/** The service hub slide split for presenting. Lists reuse the HUB_ data. */
export const HUB_SPLIT = {
  first: {
    titleRight: "Service Hub: Policies and Rules",
    highlight: "Know the rules",
    subtitle: "state policies, regulations and forms",
    cards: [
      { role: "Department", title: "State Policies", uses: "Reads and downloads them", items: ["Industrial and MSME policies", "Textile and IT policies", "Other MSME Department policies", "Policy documents and government orders to download"] },
      { role: "Department", title: "Regulations", uses: "Checks what to file, and by when", items: ["GST and Income Tax", "PF, ESI and labour laws", "Environmental and statutory compliance", "Monthly and annual filing calendar", "SMS and email reminders to registered MSMEs"] },
      { role: "Department", title: "Documents and Links", uses: "Downloads forms and opens links", items: ["Application forms and templates", "Compliance checklists", "Guidelines, manuals and best practices", "Links to Udyam, GST, GeM and more"] },
    ],
  },
  second: {
    titleRight: "Service Hub: Government Help",
    highlight: "Get help",
    subtitle: "from districts, organisations and state systems",
    cards: [
      { role: "DIC", title: "District Industries Centres", uses: "Contacts its district desk for guidance", items: ["Details of all 31 centres", "Business Facilitation Desk team at each", "Contacts, services and support"] },
      { role: "Department", title: "Organisations", uses: "Finds the right body and visits its site", items: ["KCTU, KIADB, KSSIDC, NSIC and more", "Industry associations", "Technology and R&D institutions", "Search, filter and website links"] },
      { role: "Department", title: "Single Window and Investment", uses: "Applies for approvals and explores investment", items: ["Single Window link to apply for and track approvals", "Investment guides and FAQs", "Link to Invest Karnataka"] },
    ],
  },
  grow: {
    titleRight: "Service Hub: Grow Your Business",
    highlight: "Grow",
    subtitle: "industry, startups, quality and skills in one place",
    cards: [
      { role: "Department", title: "Industry", uses: "Finds clusters and facilities nearby", items: ["Clusters and industrial parks", "District-wise information", "Common facilities", "Statistics and trends"] },
      { role: "Department", title: "Startups", uses: "Finds an incubator or funding", items: ["Incubators and accelerators", "Seed funds and co-working spaces", "Startup India registration", "Patent and IP help"] },
      { role: "Department", title: "Quality", uses: "Picks a certification and an agency", items: ["ZED and LEAN", "ISO, BIS, ISI, FSSAI, Agmark", "Testing laboratories", "Certification agencies"] },
      { role: "Department", title: "Learning", uses: "Takes a course or a guide", items: ["E-learning and webinars", "NSDC, Tool Room and ITI courses", "Skill programmes", "Manuals, toolkits and guides"] },
    ],
  },
  use: {
    titleRight: "Service Hub: How an MSME Uses It",
    highlight: "4 steps",
    subtitle: "from a search to the right agency or service",
    story: "Illustrative example: a food business owner needs FSSAI certification",
    example: ["Types \u201cFSSAI\u201d in the search box", "Reads who needs it and how to apply", "Saves the guide and checklist", "Follows the link to apply, or calls a listed agency"],
  },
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

/** The business profile slide split for presenting. Lists reuse the PROFILE_ data. */
export const PROFILE_SPLIT = {
  create: { titleRight: "Business Profile: Create and Complete It", highlight: "4 steps", subtitle: "from the representative's login to a complete profile" },
  verify: { titleRight: "Business Profile: Verification and Activation", highlight: "5 checks", subtitle: "by the portal before a profile goes live" },
  manage: { titleRight: "Business Profile: Manage It and Get Discovered", highlight: "Get found", subtitle: "through search, matchmaking and buyer enquiries" },
  steps: [
    { role: "MSME", title: "Representative\nLogs In", note: "Registered business\nrepresentative uses\nUdyam number and OTP" },
    { role: "Portal + Udyam", title: "Udyam Data\nFills In", note: "Enterprise details\narrive from Udyam" },
    { role: "MSME", title: "Adds the\nRest", note: "Completes what Udyam\ndoes not provide" },
    { role: "Portal", title: "Shows\nProgress", note: "Completeness meter\nand reminders" },
  ],
  fromUdyam: { title: "Filled from Udyam", items: ["Enterprise Information", "Sector & Sub-sector", "Location (Plant / Office)", "Turnover & Employee Count"] },
  byMsme: { title: "Added by the MSME", items: ["Products / Services", "Export Status", "Certifications (e.g., ISO, BIS)"] },
  mappingNote: "Fields filled from Udyam are confirmed during data mapping",
  groups: [
    { role: "MSME", title: "Keep It Complete", items: ["Completeness meter with automated reminders", "Update details and see history", "Activate or deactivate it", "Admin sets required fields"] },
    { role: "Portal", title: "Get Discovered", items: ["Search by sector, location and more", "Matchmaking with buyers and partners", "Suggests relevant schemes and opportunities"] },
    { role: "Portal", title: "Build Trust", items: ["Feedback ratings from partners and buyers", "Average response time", "Last active date"] },
  ],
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

export const SCHEMES = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Government Schemes: Configuration, Eligibility & Discovery",
  subtitle: "Publish government schemes on the portal and help MSMEs discover, evaluate and access relevant schemes",
  govTitle: "Government Side – Scheme Management",
  govNote: "(by KCTU / Authorized Officials)",
  msmeTitle: "MSME Side – Scheme Discovery & Access",
  examples: "Examples of Schemes on the Portal",
  examplesMore: "and other Central & State Government Schemes",
  highlights: "Key Highlights",
  notes: "Important Note",
} as const

/** The schemes slide split for presenting. Lists reuse the SCHEME_ data. */
export const SCHEME_SPLIT = {
  publish: { titleRight: "Government Schemes: How the Department Publishes One", highlight: "3 steps", subtitle: "for KCTU and authorised officials to publish a scheme" },
  search: { titleRight: "Government Schemes: How MSMEs Search and Filter", highlight: "6 filters", subtitle: "narrow the search to the schemes that fit" },
  match: { titleRight: "Government Schemes: From Match to Application", highlight: "Match", subtitle: "then stay informed and apply on the official portal" },
  list: { titleRight: "Government Schemes: What MSMEs Will Find", highlight: "16 schemes", subtitle: "and more, grouped by the help they give" },
  publishRoles: ["KCTU / Dept", "KCTU / Dept", "Reviewer + Approver"],
  publishExtra: ["Use the standard scheme template", "Attach scheme documents and guidelines", ""],
  groups: [
    { title: "Finance and Growth", items: ["PMEGP", "CGTMSE", "MSME Champions", "RAMP"] },
    { title: "Clusters and Traditional", items: ["MSE-CDP (clusters)", "SFURTI", "ODOP", "PM Vishwakarma", "Coir Vikas Yojana", "Khadi Gramodyog Vikas"] },
    { title: "Skills and Enterprise", items: ["ESDP", "ASPIRE", "Tool Rooms and Technical Institutions", "Assistance to Training Institutions (ATI)"] },
    { title: "Markets and Inclusion", items: ["Procurement and Marketing Support (PMS)", "National SC-ST Hub"] },
  ],
  listAction: "Searches central and state schemes in one place and opens each official link",
  stateNote: "State schemes: KCTU will provide the list to be added",
} as const

export const SCHEME_GOV_STEPS = [
  {
    id: "create",
    title: "Create Scheme",
    icon: "create",
    items: [
      "Enter scheme name, description and objective",
      "Define benefits (e.g., subsidy, loan, training, support)",
      "Specify target beneficiaries (e.g., MSME, women-led, SC–ST, etc.)",
    ],
  },
  {
    id: "configure",
    title: "Configure Scheme Details",
    icon: "configure",
    items: [
      "Set registration / application dates",
      "Define eligibility rules and criteria",
      "Specify application procedure",
      "List supporting documents",
      "Add official website / portal link",
    ],
  },
  {
    id: "publish",
    title: "Publish Scheme",
    icon: "publish",
    items: [
      "Review and approve scheme details",
      "Publish to the MSME Portal",
      "Make it available for search and discovery by MSMEs",
    ],
  },
] as const

export const SCHEME_EXAMPLES = [
  { id: "pmegp", name: "PMEGP", note: "", logo: "pmegp" },
  { id: "cgtmse", name: "CGTMSE", note: "", logo: "cgtmse" },
  { id: "vishwakarma", name: "PM Vishwakarma", note: "", logo: "vishwakarma" },
  { id: "odop", name: "ODOP", note: "(One District One Product)", logo: "odop" },
  { id: "sfurti", name: "SFURTI", note: "", logo: "sfurti" },
  { id: "msecdp", name: "MSE-CDP", note: "(Cluster Development)", logo: "msecdp" },
] as const

export const SCHEME_HIGHLIGHTS = [
  "Central & State schemes in one place",
  "Search and filter based on enterprise profile",
  "Eligibility-based scheme recommendations (Release 2)",
  "Official website / application link for each scheme",
  "Timely notifications and updates",
] as const

export const SCHEME_MSME_STEPS = [
  {
    id: "search",
    title: "Search for Schemes",
    icon: "search",
    tone: "blue",
    mark: "dot",
    grow: "flex-[0.92]",
    lead: "Search using your business profile, sector, location and requirements.",
    items: [],
  },
  {
    id: "filters",
    title: "Apply Search Filters",
    icon: "filters",
    tone: "purple",
    mark: "check",
    grow: "flex-[1.38]",
    lead: "",
    items: [
      "Manufacturing / Services",
      "Micro / Small / Medium",
      "Business constitution (Proprietorship, Partnership, Company, etc.)",
      "Startup / Established",
      "General / Women-led / SC–ST / Export-oriented",
      "Subsidy / Loan / Training / Technology support",
    ],
  },
  {
    id: "view",
    title: "View Matching Schemes",
    icon: "view",
    tone: "purple",
    mark: "square",
    grow: "flex-[1.08]",
    lead: "See relevant schemes with:",
    items: [
      "Scheme title and description",
      "Eligibility highlights",
      "Benefits / assistance details",
      "Official website / application link",
    ],
  },
  {
    id: "notify",
    title: "Receive Recommendations & Notifications",
    icon: "notify",
    tone: "orange",
    mark: "dot",
    grow: "flex-[1.28]",
    lead: "",
    items: [
      "Get eligible scheme suggestions based on your profile (Release 2).",
      "Receive updates and deadline alerts through email and WhatsApp.",
    ],
  },
  {
    id: "apply",
    title: "Proceed to Application",
    icon: "apply",
    tone: "green",
    mark: "dot",
    grow: "flex-[1.05]",
    lead: "",
    items: [
      "Follow the scheme's official application procedure.",
      "Apply on the respective government scheme portal (where applicable).",
    ],
  },
] as const

export const SCHEME_NOTES = [
  { id: "info", text: "The portal provides scheme information, search and eligibility guidance.", icon: "monitor" },
  { id: "release", text: "Scheme eligibility search is planned under Release 2.", icon: "check" },
  { id: "limit", text: "The portal does not guarantee subsidy sanction or loan approval.", icon: "gear" },
  { id: "portal", text: "Final application and approval happen on the respective scheme's official portal.", icon: "link" },
] as const

export const FINANCE = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Access to Finance & Credit Facilitation",
  subtitle: "Discover financial institutions, explore loan options, submit a loan request and connect with partner banks",
  discover: "Discover Finance Options",
  partners: "Partner Financial Institutions",
  partnersNote: "(Examples)",
  partnersMore: "Other Banks, NBFCsand Financial Institutions",
  credit: "Credit Score Check",
  creditBody: "Access official credit bureau websites to view or download your credit report.",
  products: "Key Financial Products (Illustrative)",
  process: "MSME Loan Application Process",
  points: "Important Points",
} as const

/** The finance slide split for presenting. Lists reuse the FINANCE_ data. */
export const FINANCE_SPLIT = {
  find: { titleRight: "Finance: Find a Loan", highlight: "3 steps", subtitle: "to find a loan that suits the business" },
  credit: { titleRight: "Finance: Check Your Credit", highlight: "4 bureaus", subtitle: "where the MSME can check its credit before applying" },
  apply: {
    titleRight: "Finance: How an MSME Applies for a Loan",
    highlight: "5 steps",
    subtitle: "for the MSME to send one loan request to several banks",
    cards: [
      { role: "MSME", title: "Log In", note: "Selects\n“Apply for\nNew Loan”" },
      { role: "MSME", title: "Fill the\nApplication", note: "Loan type, amount,\npurpose, business,\npromoter, contact\nand collateral details" },
      { role: "MSME", title: "Upload\nDocuments", note: "PAN, Aadhaar, Udyam,\nbank statements,\nGST returns, project\nreports and others" },
      { role: "MSME", title: "Choose\nBanks", note: "One or more\npartner banks, and\nagrees to share\nits documents" },
      { role: "MSME", title: "Submit", note: "Sends the loan\nrequest" },
    ],
  },
  after: {
    titleRight: "Finance: What Happens After You Apply",
    highlight: "No re-filing",
    subtitle: "one submission reaches every bank the MSME chose",
    cards: [
      { role: "Portal", title: "Create\nthe PDF", note: "With all details\nand uploaded\ndocuments" },
      { role: "Portal", title: "Email the\nBanks", note: "Sends it to each\nselected bank" },
      { role: "Bank", title: "Contact\nthe MSME", note: "For further loan\nprocessing" },
      { role: "Portal", title: "Update\nthe MSME", note: "Shows real-time\nupdates on the\nloan request" },
    ],
    pending: "How banks send status back to the portal is to be agreed with them",
  },
  banks: "Banks and financial institutions log in to upload their products and services",
} as const

export const FINANCE_DISCOVER = [
  {
    id: "institutions",
    title: "Explore Financial Institutions",
    body: "View banks, NBFCs, digital lenders and government credit schemes.",
    icon: "bank",
  },
  {
    id: "products",
    title: "Explore Financial Products",
    body: "Browse loan types, credit facilities and other financial services for your business.",
    icon: "coins",
  },
] as const

export const FINANCE_PRODUCTS = [
  { id: "working", title: "Working Capital Loan", note: "(for day-to-day business needs)", icon: "coins" },
  { id: "term", title: "Term Loan", note: "(for expansion, modernization and infrastructure)", icon: "gear" },
  { id: "equip", title: "Equipment Finance", note: "(for machinery and technology)", icon: "equip" },
] as const

export const FINANCE_STEPS = [
  {
    id: "login",
    title: "MSME Logs In",
    body: 'Login to the portal and select "Apply for New Loan".',
    icon: "login",
    tone: "purple",
    items: [],
  },
  {
    id: "apply",
    title: "Complete Guided Loan Application",
    body: "",
    icon: "apply",
    tone: "purple",
    items: [
      "Select loan type – Working capital, Term loan, Equipment finance",
      "Enter required loan amount and purpose of loan",
      "Provide business and promoter details",
      "Enter collateral details, if applicable",
    ],
  },
  {
    id: "upload",
    title: "Upload Supporting Documents",
    body: "PAN, Aadhaar, Udyam certificate, bank statements, GST returns, project reports and other required documents.",
    icon: "upload",
    tone: "purple",
    items: [],
  },
  {
    id: "banks",
    title: "Select Partner Banks",
    body: "Choose one or more banks from the portal's financial institution directory.",
    icon: "bank",
    tone: "purple",
    items: [],
  },
  {
    id: "submit",
    title: "Submit Loan Request",
    body: "Submit the application. The portal generates a PDF application with all entered details and uploaded documents.",
    icon: "pdf",
    tone: "purple",
    items: [],
  },
  {
    id: "email",
    title: "Automatic Email to Selected Banks",
    body: "The application PDF and supporting documents are automatically emailed to each selected bank.",
    icon: "email",
    tone: "orange",
    items: [],
  },
  {
    id: "contact",
    title: "Bank Contacts MSME",
    body: "The respective banks contact the MSME for their further loan processing.",
    icon: "phone",
    tone: "green",
    items: [],
  },
] as const

export const FINANCE_POINTS = [
  { id: "facilitate", text: "Facilitates loan enquiries and connects MSMEs with banks.", icon: "check" },
  { id: "limit", text: "The portal does not sanction or disburse loans.", icon: "limit" },
  { id: "banks", text: "Bank assessment and loan processing happen through the respective financial institutions.", icon: "bank" },
  { id: "release", text: "Credit Facilitation is planned under Release 2.", icon: "release" },
] as const

export const BDSP = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "BDSP Empanelment & Service Marketplace",
  subtitle:
    "Empanel professional service providers with the MSME Department and enable MSMEs to discover, compare and access their services",
  process: "BDSP Empanelment Process",
  processSub: "(Department / KCTU)",
  marketplace: "MSME Service Marketplace",
  marketplaceSub: "(For Registered MSMEs)",
  services: "Types of BDSP Services (Illustrative)",
  ranking: "BDSP Ranking Mechanism (System-Calculated)",
  rankingLead: "BDSPs are ranked based on:",
  outcome: "Key Outcome",
} as const

/** The BDSP slide split for presenting. Lists reuse the BDSP_ data. */
export const BDSP_SPLIT = {
  empanel: {
    titleRight: "BDSP: How a Service Provider Gets Empanelled",
    highlight: "BDSP",
    subtitle: "means Business Development Service Provider: here is how one joins",
    cards: [
      { role: "BDSP", title: "Apply\nOnline", note: "Individual, firm\nor company sends\nan application" },
      { role: "BDSP", title: "Submit\nDetails", note: "Experience,\nservice details\nand documents\nfor validation" },
      { role: "Department", title: "Verify", note: "Checks documents\nand sector-based\nqualification" },
      { role: "Department", title: "Approve or\nReject", note: "Status shown as\nPending, Verified\nor Rejected" },
      { role: "Portal", title: "Issue\nCertificate", note: "Empanelment\ncertificate\nas a PDF" },
    ],
    banner: "After approval, the BDSP uploads fees, PAN, GSTIN and registration certificates",
  },
  use: { titleRight: "BDSP: How an MSME Finds and Uses a Provider", highlight: "6 services", subtitle: "from empanelled providers, for registered MSMEs",
    steps: [
      { role: "MSME", title: "Search", note: "Filters by location, sector, service type, charges and rank" },
      { role: "MSME", title: "Compare\nup to 5", note: "Sees services, fee range (minimum to maximum) and downloads rate cards" },
      { role: "MSME", title: "Request a\nService", note: "Sends an enquiry, service request or callback request" },
      { role: "BDSP", title: "Responds\nand Delivers", note: "Sees the lead, replies and completes the service" },
      { role: "MSME", title: "Rate the\nService", note: "Gives a rating and feedback on the portal" },
    ],
  },
  rank: {
    titleRight: "BDSP: Ranking and Outcomes",
    highlight: "4 factors",
    subtitle: "rank every provider, calculated by the portal",
    manage: [
      { role: "BDSP", text: "Edits profile, services and pricing; sees leads, feedback and rank" },
      { role: "Department", text: "Manages applications, ranking weights and reports; can deactivate providers" },
    ],
  },
} as const

export const BDSP_EMPANEL_STEPS = [
  {
    id: "apply",
    title: "BDSP Applies Online",
    body: "Individual, firm or company submits an empanelment application on the portal.",
    icon: "apply",
  },
  {
    id: "creds",
    title: "Submit Credentials",
    body: "Provide PAN, GSTIN, registration certificates, experience, qualifications and service details (e.g., GST, compliance, certification, etc.).",
    icon: "creds",
  },
  {
    id: "verify",
    title: "Department Verification",
    body: "Document validation and sector-based qualification assessment.",
    icon: "verify",
  },
] as const

export const BDSP_MARKET_STEPS = [
  {
    id: "search",
    title: "Search for BDSPs",
    body: "Find empanelled service providers using filters such as location, sector, service type, charges and rating.",
    icon: "search",
  },
  {
    id: "compare",
    title: "Compare Service Providers",
    body: "Compare up to five BDSPs, view detailed service offerings, charges and download rate cards.",
    icon: "compare",
  },
  {
    id: "request",
    title: "Request a Service",
    body: "Submit an enquiry, direct service request or callback request to the selected BDSP.",
    icon: "request",
  },
  {
    id: "feedback",
    title: "Service Delivery and Feedback",
    body: "Receive the service from the BDSP and provide rating and feedback on the portal.",
    icon: "feedback",
  },
] as const

export const BDSP_SERVICES = [
  { id: "gst", label: "GST &\nTaxation", icon: "gst" },
  { id: "compliance", label: "Compliance\n& Regulatory\nSupport", icon: "compliance" },
  { id: "planning", label: "Business\nPlanning &\nProcess Improvement", icon: "planning" },
  { id: "market", label: "Market\nStrategy &\nBusiness Growth", icon: "market" },
  { id: "quality", label: "Quality\nStandards &\nCertifications\n(ISO, ZED, etc.)", icon: "quality" },
  { id: "other", label: "Other\nSpecialised\nBusiness\nServices", icon: "other" },
] as const

export const BDSP_RANKING = [
  "Service charges (competitiveness)",
  "MSME ratings and feedback",
  "Task completion success rate",
  "Response time to service requests",
] as const

export const BDSP_OUTCOMES = [
  { id: "verified", text: "Verified and empanelled service providers", icon: "people" },
  { id: "discover", text: "Easier discovery and comparison for MSMEs", icon: "handshake" },
  { id: "quality", text: "Access to quality, reliable and cost-effective business services", icon: "gear" },
  { id: "compete", text: "Improved business competitiveness for MSMEs", icon: "chart" },
  { id: "release", text: "Planned under Release 2", icon: "release" },
] as const

export const CONNECT = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "SME Connect: Business Requirements & Collaboration",
  subtitle:
    "Connect business demand with the right suppliers, MSMEs and technology partners for supply, procurement, innovation and growth",
  demand: "Business Demand",
  demandSub: "(Publish Requirements)",
  capabilities: "Business Capabilities",
  capabilitiesSub: "(Respond & Collaborate)",
  match: "Automated Matchmaking Engine",
  matchBody:
    "Matches requirements with relevant business profiles based on sector, capabilities, location and configurable business criteria",
  how: "How It Works",
  howSub: "(SME Connect Process)",
  scenarios: "Example Scenarios",
  features: "Key Platform Features",
  outcome: "Key Outcome",
} as const

/** The SME Connect slide split for presenting. Lists reuse the CONNECT_ data. */
export const CONNECT_SPLIT = {
  who: { titleRight: "SME Connect: Who Needs and Who Offers", highlight: "Matched", subtitle: "buyers with needs meet the suppliers and partners who can deliver" },
  flow: {
    titleRight: "SME Connect: From Requirement to Collaboration",
    highlight: "6 steps",
    subtitle: "for buyers, suppliers and partners to work together",
    cards: [
      { role: "All users", title: "Get\nVerified", note: "Buyers, MSMEs,\nindustry, academic\nand R&D bodies\nare validated" },
      { role: "Buyer", title: "Publish a\nNeed", note: "RFI, RFQ / RFP\nor a problem\nstatement" },
      { role: "Portal", title: "Match\nProfiles", note: "By capability,\nsector, location\nand the need" },
      { role: "Portal", title: "Recommend\nMatches", note: "With relevance and\nmatch-confidence\nscores" },
      { role: "Supplier / Partner", title: "Respond", note: "Gets an in-app or\nemail alert, or\nsearches needs,\nthen responds" },
      { role: "Both sides", title: "Work and\nClose", note: "Messages, history,\nfeedback and\nclosure or archive" },
    ],
    needLead: "A posted need contains",
    example: ["The food unit registers and is verified", "A retail chain asks for quotes on packed snacks", "The portal finds that the food unit fits", "The retail chain sees it with a match score", "The food unit gets the alert and sends a quote", "They agree, close the need and give feedback"],
    need: ["Title", "Description", "Category", "Sector", "Tags", "Geography", "Budget (where relevant)", "Response deadline", "Attachments"],
  },
  results: {
    titleRight: "SME Connect: Examples and Outcomes",
    highlight: "19 sectors",
    subtitle: "for vendor development with OEMs and anchor buyers",
    links: [["Buyer", "Supplier"], ["MSME", "Buyer"], ["Buyer", "Partner"], ["R&D body", "Industry"]],
    sectors: ["Aerospace and Defence", "Electronic Components", "Core Manufacturing", "Textiles", "Electronics Manufacturing", "Future Mobility (EV)", "Industrial Robots", "Drones", "Semiconductor", "AR/VR/Smart Devices", "MedTech", "SpaceTech", "Biotechnology", "Pharmaceuticals", "Machine Tools", "Capital Goods", "Toys", "Automobile", "FMCG"],
  },
  rules: {
    titleRight: "SME Connect: Trust and Rules",
    highlight: "Trusted",
    subtitle: "only validated profiles take part, and every step is recorded",
    example: ["The food unit replies with its validated profile", "Its quote is logged and time-stamped", "The Department sees the need was answered"],
    columns: [
      { role: "All users", title: "Take Part", items: ["Post or respond only with a validated profile", "Choose public or targeted needs", "Set a deadline for responses", "Archive or close an inquiry"] },
      { role: "Portal", title: "Runs It", items: ["Matches on new inquiries and profile updates", "Logs and time-stamps every inquiry and response", "Escalates inquiries nobody answers", "Keeps match history and outcomes"] },
      { role: "Department", title: "Sets and Monitors", items: ["Matching rules and thresholds", "Response windows and visibility rules", "Inquiry volume and response rates", "Fulfilment success"] },
    ],
  },
} as const

export const CONNECT_DEMAND = [
  { id: "buyers", label: "Buyers / OEMs /\nAnchor Units", icon: "buyers" },
  { id: "gov", label: "Government\nDepartments / PSUs", icon: "gov" },
  { id: "academic", label: "Academic Institutions /\nR&D Organizations", icon: "academic" },
  { id: "industry", label: "Industry Associations /\nLarge Enterprises", icon: "industry" },
] as const

export const CONNECT_CAPABILITIES = [
  { id: "msme", label: "MSMEs\n(Manufacturing / Services)", icon: "msme" },
  { id: "supplier", label: "Component / Product Suppliers", icon: "supplier" },
  { id: "tech", label: "Technology & Solution Providers", icon: "tech" },
  { id: "rd", label: "R&D / Innovation Partners", icon: "rd" },
  { id: "other", label: "Other Verified Business Entities\n(Consultants, System Integrators, etc.)", icon: "other" },
] as const

export const CONNECT_STEPS = [
  {
    id: "verified",
    n: 1,
    title: "Verified\nBusiness Users",
    body: "Onboarded and validated buyers, MSMEs, industry units, academic & R&D bodies.",
    icon: "verified",
    tone: "navy",
  },
  {
    id: "publish",
    n: 2,
    title: "Publish\nBusiness Requirement",
    body: "",
    bullets: [
      "RFI – Request for Information",
      "RFQ / RFP – Request for Quotation / Proposal",
      "Problem Statement",
    ],
    icon: "publish",
    tone: "purple",
  },
  {
    id: "match",
    n: 3,
    title: "Automated\nMatchmaking",
    body: "System analyses business profiles, capabilities, sector, location and requirement details.",
    icon: "match",
    tone: "navy",
  },
  {
    id: "identify",
    n: 4,
    title: "Identify\nRelevant Matches",
    body: "Recommend suitable suppliers, buyers and collaboration partners with relevance indicators and match-confidence scores.",
    icon: "identify",
    tone: "orange",
  },
  {
    id: "notify",
    n: 5,
    title: "Notifications\nand Responses",
    body: "Relevant users receive in-app or email notifications. Verified users can respond, submit proposals and ask for clarification.",
    icon: "notify",
    tone: "purple",
  },
  {
    id: "collab",
    n: 6,
    title: "Collaboration\nand Tracking",
    body: "In-app messaging, response history, engagement tracking, feedback and inquiry closure (fulfillment / expiry / archive).",
    icon: "collab",
    tone: "green",
  },
] as const

export const CONNECT_SCENARIOS = [
  { id: "oem", label: "OEM Needs a\nComponent Supplier", icon: "oem" },
  { id: "buyer", label: "MSME Seeks\na Buyer", icon: "buyer" },
  { id: "problem", label: "Industry Publishes a\nTechnical Problem\nStatement", icon: "problem" },
  { id: "collab", label: "Academic / R&D Proposes\na Technical Collaboration", icon: "collab" },
] as const

export const CONNECT_FEATURES = [
  "Only validated profiles can publish or respond",
  "All inquiries and responses are logged & time-stamped",
  "Matchmaking on new inquiries & profile updates",
  "Configurable matching rules & thresholds",
  "Match history and engagement outcomes",
  "Inquiries can be archived or closed",
] as const

export const CONNECT_OUTCOMES = [
  { id: "collab", text: "Faster and targeted\nbusiness collaborations", icon: "link" },
  { id: "market", text: "New business and\nmarket opportunities", icon: "growth" },
  { id: "msme", text: "Better utilizations of\nMSME capabilities", icon: "gear" },
  { id: "academia", text: "Industry–academia\n& innovation linkages", icon: "academia" },
  { id: "ecosystem", text: "Stronger and\nself-reliant MSME ecosystem", icon: "handshake" },
  { id: "release", text: "Planned under\nRelease 2", icon: "release" },
] as const

export const DIRECTORIES = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Business Directories: Anchor, Ancillary and Exporters",
  subtitle:
    "Discover, connect and collaborate with large industries, MSMEs and global buyers through verified digital directories",
  capabilities: "Key Capabilities",
  filters: "Search & Filter Examples",
  process: "Overall Process",
  processSub: "(Directory Lifecycle)",
  notes: "Important Notes (RFP)",
  outcome: "The Outcome",
} as const

/** The directories slide split for presenting. Lists reuse the DIRECTORY_ data. */
export const DIRECTORY_SPLIT = {
  intro: { titleRight: "Business Directories: Three Directories, One Place", highlight: "25 lakh", subtitle: "MSMEs registered on Udyam in Karnataka, April 2026",
    listed: "Who is listed", searches: "Who searches",
    cards: [
      { title: "Anchor Unit Directory", what: "What large industries need to buy", listed: "Large industries", searches: "MSMEs looking for buyers" },
      { title: "Ancillary MSME Directory", what: "What MSMEs can make and do", listed: "MSMEs that supply components or services", searches: "Large industries looking for suppliers" },
      { title: "Exporters Directory", what: "What MSMEs sell abroad, and where", listed: "MSMEs that export", searches: "Buyers in India and abroad" },
    ],
    note: "Businesses keep their own profiles up to date." },
  pairs: { titleRight: "Business Directories: Buyers Meet Suppliers", highlight: "Buyers & suppliers", subtitle: "find each other across Karnataka",
    need: { role: "Large industry", ask: "“I need this”" },
    make: { role: "MSME", ask: "“I can make this”" },
    match: "SME Connect\nmatches\nthe two",
    note: "Matched pairs appear in the directory: faster local supply chains and stronger clusters" },
  join: { titleRight: "Business Directories: Becoming a Listed Exporter", highlight: "5 steps", subtitle: "from Udyam login to the Exporters Directory",
    steps: [
      { role: "MSME", title: "Log In", note: "With the Udyam\nRegistration Number" },
      { role: "MSME", title: "Tick\nExporter", note: "In the business profile;\nthe export fields\nthen appear" },
      { role: "MSME", title: "Add Export\nDetails", note: "Enterprise name\nIEC number\nProduct categories\nTarget countries\nTurnover range" },
      { role: "MSME", title: "Upload\nFiles", note: "IEC certificate\n(mandatory)\nUp to 5 product images\nPDF catalogue\n(optional)" },
      { role: "Portal", title: "Get\nListed", note: "The exporter shows in\nthe Exporters Directory" },
    ],
    warn: "Listed only after all required details are submitted, including the IEC certificate" },
  search: { titleRight: "Business Directories: Search, View and Download", highlight: "Public users", subtitle: "search, filter, view and download",
    sample: "Illustrative screen – sample data", iecNote: "IEC display to be confirmed, as it can reveal PAN", placeholder: "Search by business name or product keyword", download: "Download list", views: ["Grid", "List"],
    tabs: ["Anchor Units", "Ancillary MSMEs", "Exporters"],
    sidebar: ["Business name", "Product keyword", "District / Taluk", "Export country"],
    heading: ["Find a Karnataka", "exporter"], button: "Search", count: "3 sample exporters", profile: "View profile",
    results: [
      { name: "Sample Exporter A", district: "Mysuru", line: "Food products", products: ["Coffee", "Spice mixes", "Snacks"], markets: ["UAE", "Germany"] },
      { name: "Sample Exporter B", district: "Belagavi", line: "Machine parts", products: ["Gears", "Tooling", "Fasteners"], markets: ["USA", "Japan"] },
      { name: "Sample Exporter C", district: "Tumakuru", line: "Coconut products", products: ["Coir mats", "Coconut oil", "Cocopeat"], markets: ["UK", "Singapore"] },
    ],
    filters: [
      { title: "Anchor Units: filter by", text: "Name · Sector · District · Requirements" },
      { title: "Ancillary MSMEs: filter by", text: "Capability · Sector · Location · Certification (ISO, ZED)" },
      { title: "Exporters: filter by", text: "Name · Product · District / Taluk · Export country" },
    ] },
  admin: { titleRight: "Business Directories: Managing Listings and Reports", highlight: "Admin", subtitle: "keeps the listings reliable and reports on them",
    steps: [
      { role: "Admin", title: "Keep Listings\nReliable", note: "Exporters by district and sector,\nwith history and last update date.\nDeactivate a profile when needed." },
      { role: "Admin", title: "See the\nNumbers", note: "Exporters by district and category.\nMost exported product categories." },
      { role: "Admin", title: "Publish\nReports", note: "Excel, PDF or CSV.\nWeekly and monthly reports.\nAnnual export directory,\nready to print." },
    ] },
} as const

export const DIRECTORY_PANELS = [
  {
    id: "anchor",
    title: "Anchor Unit Directory",
    subtitle: "(Large Industries)",
    intro: "Large industries publish their business requirements.",
    tone: "navy",
    art: "anchor",
    bullets: [
      "Business name and sector",
      "Description of business and operations",
      "Ancillary / component requirements",
      "Contact details (masked where necessary)",
      "Website and supporting documents",
    ],
  },
  {
    id: "ancillary",
    title: "Ancillary MSME Directory",
    subtitle: "(Component & Service Suppliers)",
    intro: "MSMEs showcase their manufacturing and service capabilities.",
    tone: "purple",
    art: "ancillary",
    bullets: [
      "Products and capabilities",
      "Industry sector",
      "District / location",
      "Certifications (e.g., ISO, ZED, etc.)",
      "Searchable business profile",
    ],
  },
  {
    id: "exporters",
    title: "Exporters Digital Directory",
    subtitle: "(Export-Oriented MSMEs)",
    intro: "Export-oriented MSMEs showcase their products and international markets.",
    tone: "green",
    art: "export",
    bullets: [
      "MSME updates business profile and selects the Exporter option",
      "IEC (Import Export Code) number",
      "Exported product categories",
      "Export destination / target countries",
      "Export turnover range",
      "Up to five product images",
      "Mandatory IEC certificate",
      "Optional PDF product catalogue",
    ],
  },
] as const

export const DIRECTORY_CAPABILITIES = [
  { id: "search", label: "Advanced\nSearch & Filters", icon: "search" },
  { id: "grid", label: "Grid & List\nViews", icon: "grid" },
  { id: "download", label: "Download\nDirectory\n(List / Table)", icon: "download" },
  { id: "report", label: "Directory\nReports\n(Admin)", icon: "report" },
] as const

export const DIRECTORY_FILTERS = [
  { id: "name", label: "Business\nName", icon: "building" },
  { id: "sector", label: "Sector /\nIndustry", icon: "layers" },
  { id: "district", label: "District /\nLocation", icon: "pin" },
  { id: "capability", label: "Capability /\nProduct", icon: "gear" },
  { id: "cert", label: "Certification\n(ISO, ZED, etc.)", icon: "medal" },
  { id: "country", label: "Export\nCountry", icon: "globe" },
] as const

export const DIRECTORY_STEPS = [
  {
    id: "register",
    n: 1,
    title: "Business Profile\nRegistration / Update",
    body: "Anchor units, ancillary MSMEs and exporters provide their relevant details.",
    icon: "profile",
    tone: "blue",
  },
  {
    id: "manage",
    n: 2,
    title: "Directory\nData Management",
    body: "Maintain business details, requirements, capabilities and export information.",
    icon: "db",
    tone: "purple",
  },
  {
    id: "search",
    n: 3,
    title: "Search and Filter",
    body: "Search by business name, sector, district, capability, certification, product or export country.",
    icon: "find",
    tone: "blue",
  },
  {
    id: "discover",
    n: 4,
    title: "Discover Business\nOpportunities",
    body: "View profiles, requirements, products and relevant matched records.",
    icon: "discover",
    tone: "orange",
  },
  {
    id: "connect",
    n: 5,
    title: "Connect and Explore\nOpportunities",
    body: "Identify potential suppliers, buyers and export-market connections.",
    icon: "handshake",
    tone: "green",
  },
] as const

export const DIRECTORY_NOTES = [
  "Anchor and Ancillary directories showcase business profiles and matched records from SME Connect.",
  "Exporter profiles are updated by MSMEs through their portal login.",
  "Exporter directory information becomes visible after submission of the required profile details (including IEC certificate).",
  "Search results support grid view and downloadable list/table views.",
  "Admins can moderate / deactivate exporter profiles and generate directory reports.",
] as const

export const DIRECTORY_OUTCOMES = [
  { id: "linkages", text: "Stronger Industry–MSME\nlinkages (Anchor–Ancillary)", icon: "factory" },
  { id: "export", text: "Greater export\nmarket access for MSMEs", icon: "globe" },
  { id: "partners", text: "More business\nopportunities and partnerships", icon: "people" },
  { id: "visibility", text: "Better visibility of\nKarnataka MSMEs", icon: "chart" },
  { id: "release", text: "Part of\nRelease 2", icon: "calendar" },
] as const

export const CIRCULAR_SPLIT = {
  idea: { titleRight: "Circular Economy: Waste Becomes a Resource", highlight: "One MSME’s waste", subtitle: "becomes another business’s resource",
    centre: "Circular\neconomy",
    back: { role: "Business", title: "Back Into Use", note: "Recovered material\nbecomes another\nbusiness’s resource" },
    cards: [
      { role: "MSME", title: "List Waste", note: "Puts recyclable waste\non the portal instead\nof throwing it away" },
      { role: "Portal", title: "Waste\nExchange", note: "Shows the listings to\nrecyclers approved by\nthe Department" },
      { role: "Recycler", title: "Recover and\nReuse", note: "Contacts the MSME,\ncollects the waste and\nputs it back to use" },
    ] },
  list: { titleRight: "Circular Economy: Listing Your Waste", highlight: "MSME", subtitle: "lists waste, then updates it as it is cleared",
    sample: "Illustrative screen", formTitle: "Waste Exchange: new listing", login: "Log in with Udyam-linked credentials",
    fields: [
      ["Waste name / type", "Aluminium scrap (e.g. metal, plastic, e-waste)"],
      ["Unit of measurement", "Kilograms"],
      ["Quantity available", "500"],
      ["Location", "District / Taluk"],
      ["Recycle type", "Reuse / Recycle / Recover"],
      ["Contact information", "Name, phone and email"],
    ],
    publish: "Publish listing", statusTitle: "Then keep the status up to date",
    status: [["Cleared quantity", "300 kg"], ["Pending quantity", "200 kg"], ["Date of clearance", "DD / MM / YYYY"]],
    preview: { title: "What the recycler sees", name: "Aluminium scrap", place: "Peenya, Bengaluru", qty: "200 kg available", filters: ["Waste type", "Location", "Quantity"], contact: "Contact the MSME by", ways: ["SMS", "WhatsApp", "Email"] } },
  recycler: { titleRight: "Circular Economy: From Approval to Collection", highlight: "5 steps", subtitle: "for a recycler, with two Department checks",
    steps: [
      { role: "Recycler", title: "Register", note: "On the portal,\nas a recycler" },
      { role: "Department", title: "Approve", note: "First approval,\nso the recycler\ncan log in" },
      { role: "Recycler", title: "Upload\nDocuments", note: "Business registration,\nPCB licence, GST\nand other licences.\nProfile: waste types,\ncollection and transport,\ncertifications, linked\nMSMEs or clusters." },
      { role: "Department", title: "Verify and\nApprove", note: "Checks the\ncredentials and\ndocuments" },
      { role: "Recycler", title: "Find and\nContact", note: "Filter by waste type,\nlocation, quantity.\nContact the MSME by\nSMS, WhatsApp\nor email, and\narrange collection." },
    ],
    warn: "Waste listings open to a recycler only after Department verification and approval" },
  monitor: { titleRight: "Circular Economy: Department Monitoring", highlight: "Department", subtitle: "tracks every listing, recycler and clearance",
    tiles: ["Recycler registrations and approvals", "Waste listings across locations", "Cleared and pending quantities", "Recycler engagement and activity", "Waste clearance analytics and reports"],
    sample: "Illustrative screen – sample data", board: "Circular Economy dashboard",
    districts: [["Bengaluru", 62], ["Mysuru", 28], ["Belagavi", 19], ["Tumakuru", 15]],
    months: [["Jan", 6], ["Feb", 8], ["Mar", 9], ["Apr", 12], ["May", 15], ["Jun", 18]] },
} as const

export const CIRCULAR = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Circular Economy: Recycler & MSME Discovery",
  subtitle:
    "A digital platform to list industrial waste, connect with approved recyclers and enable resource reuse for a sustainable MSME ecosystem",
  flow: "End-to-End",
  flowSub: "Process Flow",
  outcome: "Key Outcomes",
} as const

export const CIRCULAR_STEPS = [
  {
    id: "list",
    n: 1,
    title: "List Waste\n(MSME)",
    body: "MSME logs in and adds waste details (type, quantity, location, recycling type, etc.).",
    icon: "list",
    tone: "blue",
  },
  {
    id: "register",
    n: 2,
    title: "Register Recycler",
    body: "Recycler registers with business, PCB licence, GST and other documents.",
    icon: "id",
    tone: "purple",
  },
  {
    id: "verify",
    n: 3,
    title: "Verification & Approval",
    body: "Department verifies the credentials and approves the recycler.",
    icon: "shield",
    tone: "orange",
  },
  {
    id: "discover",
    n: 4,
    title: "Discover Waste",
    body: "Approved recyclers search and filter waste listings (by type, location, quantity).",
    icon: "search",
    tone: "blue",
  },
  {
    id: "connect",
    n: 5,
    title: "Connect & Coordinate",
    body: "Recycler contacts MSME through SMS / WhatsApp / Email and coordinates collection.",
    icon: "chat",
    tone: "green",
  },
  {
    id: "clear",
    n: 6,
    title: "Clearance & Update",
    body: "MSME updates cleared quantity, pending quantity and clearance date.",
    icon: "clear",
    tone: "purple",
  },
] as const

export const CIRCULAR_CARDS = [
  {
    id: "waste",
    title: "MSME Waste Listing – Key Details",
    tone: "navy",
    icon: "waste",
    items: [
      "Waste name / type (e.g., metal, plastic, e-waste)",
      "Quantity available & unit (kg, tons, etc.)",
      "Location (district / taluk)",
      "Recycling type (reuse, recycle, recover)",
      "Contact information",
    ],
  },
  {
    id: "docs",
    title: "Recycler Registration – Required Documents",
    tone: "purple",
    icon: "docs",
    items: [
      "Business registration certificate",
      "Pollution Control Board (PCB) licence",
      "GST certificate",
      "Other applicable licences / details",
    ],
  },
  {
    id: "dash",
    title: "Department Monitoring (Admin Dashboard)",
    tone: "green",
    icon: "dash",
    items: [
      "Recycler registration & approval",
      "Waste listings across locations",
      "Cleared & pending quantities",
      "Recycler engagement and activity",
      "Waste clearance analytics & reports",
    ],
  },
] as const

export const CIRCULAR_OUTCOMES = [
  { id: "reuse", text: "Promotes reuse\nand resource recovery", icon: "reuse" },
  { id: "cost", text: "Reduces industrial\nwaste and disposal cost", icon: "factory" },
  { id: "cycle", text: "Enables a circular\neconomy for MSMEs", icon: "hand" },
  { id: "green", text: "Encourages green and\nsustainable manufacturing", icon: "chart" },
  { id: "release", text: "Planned under\nRelease 2", icon: "release" },
] as const

export const AWARDS_SPLIT = {
  setup: { titleRight: "MSME Awards: Setting Up the Award", highlight: "Department", subtitle: "sets the rules, then invites MSMEs to apply",
    panel: "Set up the award",
    items: ["Multiple award categories", "Eligibility for each category", "Evaluation criteria", "Budget for each category", "Application timeline", "Application forms, with new fields added as needed", "Certificate template upload"],
    invite: "Invite MSMEs", publish: "Publish the award notification on the portal", notify: "Notify eligible MSMEs by", channels: ["SMS", "Email", "WhatsApp"] },
  apply: { titleRight: "MSME Awards: Applying for an Award", highlight: "MSME", subtitle: "applies without typing the same details twice",
    existing: ["Registered MSME", "Logs in"], filled: ["Portal fills in", "Profile details from the central database"],
    fresh: ["New MSME", "Registers on the portal"], profile: ["Completes", "the basic profile"],
    submit: ["Submits", "Award-specific details and documents"],
    note: "Applying for several categories? Common details are asked only once",
    roles: { existing: "MSME", filled: "Portal", fresh: "MSME", profile: "MSME", submit: "MSME" } },
  judge: { titleRight: "MSME Awards: From Application to Winner", highlight: "5 steps", subtitle: "from a submitted application to an award certificate",
    steps: [
      { role: "Department", title: "Scrutinise", note: "Applications and\ndocuments checked\nagainst the criteria\nand eligibility" },
      { role: "Portal", title: "Score", note: "Scores calculated\nautomatically from\nthe application data" },
      { role: "Portal", title: "Rank", note: "MSMEs ranked in\neach award category,\nshowing the top\nperformers" },
      { role: "Department", title: "Decide", note: "Winners approved\nthrough the\nprescribed process" },
      { role: "Portal", title: "Recognise", note: "Results published,\ncertificates generated,\napplicants told by\nSMS, email or\nWhatsApp" },
    ],
    warn: "Automated scores support the evaluation; the Department makes the final award decision",
    sample: "Illustrative – sample data", podiumTitle: "Top performers: Manufacturing",
    podium: [["2", "Sample Foods", "86"], ["1", "Sample Engineering", "92"], ["3", "Sample Textiles", "81"]],
    certificate: { title: "Certificate of Excellence", lead: "presented to", name: "Sample Engineering Works", line: "MSME Awards · Manufacturing category" } },
  report: { titleRight: "MSME Awards: Dashboards, Reports and Impact", highlight: "Department & public", subtitle: "see how the awards are doing",
    tiles: [
      ["Dashboards", "Public and internal views, linked to the portal dashboard"],
      ["Drill-down reports", "By award category and applicant profile"],
      ["Custom charts", "Users pick the data and arrange their dashboard"],
      ["Scheduled reports", "Generated and shared with internal users"],
      ["Exports", "PDF, Excel, CSV and JSON"],
      ["Budget used", "Utilisation worked out for each category"],
      ["Feedback and surveys", "Admin builds forms with different question types"],
      ["Messages", "Single or bulk, with automatic notifications"],
    ],
    board: "MSME Awards dashboard", sample: "Illustrative screen – sample data", views: ["Public view", "Department view"],
    categories: [["Manufacturing", 96], ["Services", 64], ["Women-led", 52], ["Export", 36]],
    districts: [["BLR", 92], ["MYS", 54], ["BGM", 41], ["TMK", 33], ["HBL", 28]],
    schedule: [["Weekly summary", "Every Monday"], ["Monthly report", "1st of the month"]] },
} as const

export const AWARDS = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "MSME Awards: Application, Evaluation & Recognition",
  subtitle:
    "A digital platform to invite applications, evaluate MSMEs based on defined criteria and recognize outstanding enterprises",
  dept: "Department",
  deptSub: "(KCTU / Officials)",
  msme: "MSME",
  msmeSub: "(Applicant)",
  capabilities: "Key Capabilities",
  note: "Important Note (RFP)",
  release: "Planned under\nRelease 2",
  outcome: "The Outcome",
} as const

export const AWARDS_DEPT_STEPS = [
  {
    id: "configure",
    n: 1,
    title: "Configure Award Programme",
    icon: "clip",
    tone: "blue",
    items: [
      "Define award categories",
      "Set eligibility conditions",
      "Configure evaluation criteria",
      "Allocate category-wise budget",
      "Set application timeline",
    ],
  },
  {
    id: "invite",
    n: 2,
    title: "Invite MSMEs",
    icon: "mega",
    tone: "purple",
    items: ["Publish award notification on the portal", "Notify eligible MSMEs (SMS, Email, WhatsApp)"],
  },
  {
    id: "scrutiny",
    n: 4,
    title: "Application Scrutiny",
    icon: "scrut",
    tone: "orange",
    items: ["Scrutinize applications against predefined criteria", "Verify supporting documents and eligibility"],
  },
] as const

export const AWARDS_MSME_STEPS = [
  {
    id: "submit",
    n: 3,
    title: "Submit Application",
    icon: "upload",
    tone: "green",
    items: [
      "Login with registered MSME account",
      "Existing profile details auto-populated",
      "Provide award-specific information",
      "Upload required documents",
    ],
  },
  {
    id: "score",
    n: 5,
    title: "Automated Scoring & Ranking",
    icon: "score",
    tone: "purple",
    items: [
      "Calculate scores based on configured criteria",
      "Generate category-wise rankings",
      "Support evaluation and decision process",
    ],
  },
  {
    id: "recognize",
    n: 6,
    title: "Award Recognition",
    icon: "recog",
    tone: "green",
    items: [
      "Publish category-wise results",
      "Generate award certificates",
      "Communicate outcomes to applicants (SMS, Email, WhatsApp)",
    ],
  },
] as const

export const AWARDS_CAPABILITIES = [
  { id: "categories", text: "Multiple\nAward Categories", icon: "trophy" },
  { id: "forms", text: "Configurable\nApplication Forms", icon: "forms" },
  { id: "reuse", text: "Reuse Common\nInformation\n(Multiple Categories)", icon: "reuse" },
  { id: "timeline", text: "Application\nTimeline\nManagement", icon: "calendar" },
  { id: "scoring", text: "Automated\nScoring &\nRanking", icon: "chart" },
  { id: "budget", text: "Category-wise\nBudget\nTracking", icon: "coins" },
  { id: "dashboards", text: "Dashboards\n(Public &\nInternal)", icon: "dash" },
  { id: "feedback", text: "Feedback &\nSurveys", icon: "chat" },
  { id: "reports", text: "Dynamic\nReports", icon: "report" },
  { id: "exports", text: "Exports\n(PDF, Excel,\nCSV, JSON)", icon: "export" },
] as const

export const AWARDS_NOTES = [
  "Automated scoring and ranking support the evaluation process.",
  "Final award decision is based on the prescribed scrutiny and approval process by the Department.",
] as const

export const AWARDS_OUTCOMES = [
  { id: "recognize", text: "Recognize and\npromote high-performing MSMEs", icon: "medal" },
  { id: "innovate", text: "Encourage innovation,\nquality and competitiveness", icon: "ochart" },
  { id: "sustain", text: "Drive sustainability\nand responsible manufacturing", icon: "leaf" },
  { id: "visibility", text: "Enhance visibility and\ncredibility of Karnataka MSMEs", icon: "people" },
] as const

export const BRAND = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Brand Karnataka: Promotion & Marketing Activities",
  subtitle:
    "Showcase, promote and create market opportunities for Karnataka's MSMEs across national and global platforms",
  process: "End-to-End\nPromotion\nProcess",
  capabilities: "Key Capabilities",
  outcome: "The Outcome",
  release: "Planned under\nRelease 2",
} as const

export const BRAND_SPLIT = {
  why: { titleRight: "Brand Karnataka: One Brand for Karnataka’s MSMEs", highlight: "Made in Karnataka", subtitle: "one identity for national and global markets",
    badge: ["Made in", "Karnataka"], types: ["Silk", "Coffee", "Toys", "Sandalwood", "Spices", "Handicrafts", "Handlooms", "Food products"],
    microsite: "A Brand Karnataka microsite, linked to the MSME portal",
    support: "Directorate of MSME support: branding and promotion, market access, quality certification and a programme registration link" },
  cycle: { titleRight: "Brand Karnataka: The Promotion Cycle", highlight: "6 steps", subtitle: "take a Karnataka story to the market",
    steps: [
      { role: "Agency", title: "Plan", note: "With designated\nagencies: target\naudiences and\npriorities" },
      { role: "Agency", title: "Create", note: "Success stories,\narticles, videos,\nphotos, infographics\nand creatives" },
      { role: "KCTU / Dept", title: "Approve", note: "Reviews content;\nconsent and\nattribution for\ncontributions" },
      { role: "Agency", title: "Publish", note: "MSME portal,\nsocial media,\nlanding pages\nand campaigns" },
      { role: "MSME", title: "Engage", note: "Shares stories,\njoins in and\ncontributes\ncontent" },
      { role: "Agency", title: "Measure", note: "Portal traffic,\nreach, engagement\nand conversion" },
    ],
    loop: "What is measured shapes the next plan" },
  tools: { titleRight: "Brand Karnataka: Where and How We Promote", highlight: "8 tools", subtitle: "for the Agency to promote MSMEs, with KCTU",
    channels: "Where it reaches people", activities: "How content is built",
    where: [["Digital campaigns", "Campaign support"], ["Microsites", "And landing pages"], ["Social media", "Facebook, X, Instagram, LinkedIn, WhatsApp"], ["Search visibility", "SEO and portal improvements"]],
    how: [["Content library", "Shared repository"], ["Competitions", "MSME contests"], ["Contributions", "User content, moderated"], ["Monthly plan", "Promotional collateral, with KCTU"]] },
} as const

export const BRAND_PRODUCTS = {
  list: { titleRight: "Brand Karnataka: Getting a Product Listed", highlight: "31 ODOP", subtitle: "products (One District One Product) under one brand" },
  show: { titleRight: "Brand Karnataka: Showcasing the Product", highlight: "Public", subtitle: "can find approved units and their products" },
  listCards: [
    { role: "Department", title: "Identify", note: "Department users\nand invited external\nusers pick products" },
    { role: "Department", title: "Onboard", note: "Onboarding tasks,\nprogress updates\nand document\nuploads" },
    { role: "MSME", title: "Apply", note: "A form per product\ntype, open for set\ndates, with known\ndetails filled in" },
    { role: "Department", title: "Review and\nApprove", note: "Checks the\napplication against\nthe criteria before\nit is shown" },
  ],
  criteriaLead: "Selected for",
  criteria: ["Sustainable production", "Ethical practices", "Quality standards", "Certifications"],
  store: { sample: "Illustrative screen – sample units", title: ["Made in", "Karnataka"], search: "Search products or units", button: "Search", categories: ["All", "Textiles", "Toys and crafts", "Food and beverages"], approved: "Approved", scan: "Scan to view" },
  products: [
    { name: "Mysore Silk", unit: "Sample Silk Unit", place: "Mysuru" },
    { name: "Channapatna Toys", unit: "Sample Toy Cluster", place: "Channapatna" },
    { name: "Coorg Coffee", unit: "Sample Coffee Works", place: "Kodagu" },
  ],
  showSteps: [
    { role: "Portal", text: "Shows approved units and products by category" },
    { role: "Public", text: "Searches products or units, and scans the QR code" },
    { role: "Department", text: "Reviews feedback, surveys, dashboards and reports" },
  ],
  banner: "Traditional art, craft and culture products are included along with ODOP",
  listTakeaways: ["Automatic notifications", "SMS, email and WhatsApp"],
  showTakeaways: ["Export to PDF, Excel, CSV and JSON"],
} as const

export const BRAND_PILLARS = [
  {
    id: "visibility",
    title: "Build Visibility",
    text: "Showcase Karnataka MSMEs\nand their capabilities",
    icon: "vis",
    tone: "purple",
  },
  {
    id: "opportunities",
    title: "Create Opportunities",
    text: "Connect with markets, buyers\nand partners",
    icon: "opp",
    tone: "green",
  },
  {
    id: "excellence",
    title: "Recognize Excellence",
    text: "Promote innovations, quality\nand success stories",
    icon: "exc",
    tone: "orange",
  },
  {
    id: "global",
    title: "Go Global",
    text: "Position Karnataka MSMEs in\nnational and international markets",
    icon: "global",
    tone: "blue",
  },
] as const

export const BRAND_STEPS = [
  {
    id: "define",
    n: 1,
    title: "Define\nPromotion Strategy",
    text: "Coordinate with designated agencies to identify campaign target audiences and priorities.",
    icon: "target",
    tone: "blue",
  },
  {
    id: "create",
    n: 2,
    title: "Create\nPromotional Content",
    text: "Develop success stories, articles, videos, photos, infographics and creatives.",
    icon: "layers",
    tone: "purple",
  },
  {
    id: "review",
    n: 3,
    title: "Review &\nApprove Content",
    text: "Client reviews and approves content. Obtain consent and attribution for contributed content.",
    icon: "review",
    tone: "orange",
  },
  {
    id: "publish",
    n: 4,
    title: "Publish &\nPromote",
    text: "Publish on MSME portal, social media, landing pages and digital campaigns.",
    icon: "publish",
    tone: "blue",
  },
  {
    id: "engage",
    n: 5,
    title: "Engage\nMSME Ecosystem",
    text: "Share stories, invite participation and encourage content contributions and awareness.",
    icon: "engage",
    tone: "green",
  },
  {
    id: "measure",
    n: 6,
    title: "Measure\nPerformance",
    text: "Track portal traffic, reach, engagement and conversion indicators.",
    icon: "measure",
    tone: "purple",
  },
] as const

export const BRAND_CAPABILITIES = [
  { id: "campaign", text: "Digital\nCampaign Support", icon: "campaign" },
  { id: "microsites", text: "Microsites &\nLanding Pages", icon: "browser" },
  { id: "social", text: "Social Media Integration\n(FB, X, Instagram, LinkedIn, WhatsApp)", icon: "social" },
  { id: "repo", text: "Shared\nContent\nRepository", icon: "repo" },
  { id: "contest", text: "MSME\nCompetitions &\nContests", icon: "contest" },
  { id: "ugc", text: "User-generated\nContent\nModeration", icon: "ugc" },
  { id: "plan", text: "Monthly Promotional\nCollateral Planning\n(with Client)", icon: "plan" },
  { id: "seo", text: "SEO & Portal\nVisibility\nImprovement", icon: "seo" },
] as const

export const BRAND_OUTCOMES = [
  { id: "visibility", text: "Greater visibility\nfor Karnataka MSMEs", icon: "ochart" },
  { id: "markets", text: "Access to wider\nnational and global markets", icon: "world" },
  { id: "showcase", text: "Showcase innovation,\nproducts and capabilities", icon: "rocket" },
  { id: "identity", text: "Stronger brand identity\nfor Karnataka's MSME ecosystem", icon: "hands" },
] as const

export const RAMP_SPLIT = {
  all: { titleRight: "RAMP: All Interventions", highlight: "RAMP", subtitle: "Raising and Accelerating MSME Performance: 17 interventions",
    roles: [["Officials", "Publish the details of each intervention"], ["MSME", "Reads, checks eligibility and enrols"]],
    detailed: ["ZED", "LEAN", "Incubation", "Hackathon"],
    groups: [
      ["Quality and productivity", "ZED", "LEAN", "Technology Clinics"],
      ["Innovation", "Incubation", "Hackathon"],
      ["Markets", "Vendor Development", "Brand Karnataka", "Export Promotion", "TReDS"],
      ["Support services", "BDSP", "Existing Service Providers", "Enterprise Facilitation Desk"],
      ["People, finance and sustainability", "Capacity Building", "Skilling", "Women-headed MSMEs", "Funding Support to MSEs", "Environmental and Social Support"],
    ] },
  offer: { titleRight: "RAMP: What It Offers MSMEs", highlight: "4 examples", subtitle: "shown here; all 17 get their own page",
    roles: [["Officials", "Publish and update each page"], ["MSME", "Reads the page and signs up"]],
    cards: [
      { title: "ZED", note: "Zero Defect Zero Effect", items: ["Purpose and benefits", "Who is eligible", "Certification training agencies", "Awareness workshop sign-up", "Support and contacts"] },
      { title: "LEAN", note: "Lean Manufacturing Competitiveness", items: ["Purpose and benefits", "Who is eligible", "Certification training agencies", "Awareness workshop sign-up", "Support and contacts"] },
      { title: "Incubation", note: "Ministry of MSME scheme", items: ["Purpose and benefits", "Awareness workshops", "Online registration", "Support and contacts"] },
      { title: "Hackathon", note: "Under the RAMP programme", items: ["Overview", "Selection process", "Online enrolment", "Support and contacts"] },
    ] },
  build: { titleRight: "RAMP: Building the Programme", highlight: "Officials", subtitle: "organise RAMP into four levels",
    examples: "(e.g., ZED, LEAN, Incubation, Hackathon)",
    define: "For each intervention and subcomponent",
    points: [
      ["Master record", "Scheme summary, eligibility, benefits and how to apply"],
      ["Tags and labels", "To group and find interventions"],
      ["Data collection forms", "Any field type, conditions, sections and repeating blocks"],
      ["Ready for RAMP 2.0", "New interventions can be added when it is rolled out"],
    ] },
  targets: { titleRight: "RAMP: Setting and Allocating Targets", highlight: "Officials", subtitle: "set physical and financial targets for each subcomponent",
    columns: ["Intervention", "Physical target (output)", "Financial target"],
    rows: [["ZED awareness", "500 MSMEs", "₹50 lakh"], ["LEAN workshops", "300 MSMEs", "₹40 lakh"], ["Incubation support", "100 MSMEs", "₹1 crore"]],
    share: "Budgets include the Central and State share",
    where: "Allocated by", levels: ["State", "District", "Programme"],
    when: "Tracked", periods: ["Overall", "Monthly", "Quarterly", "Yearly"],
    disbursed: "Money is paid outside the portal; the portal tracks it",
    warn: "Illustrative figures only, not actual approved RAMP allocations" },
  setup: { titleRight: "RAMP: From Setup to a Working Programme", highlight: "6 steps", subtitle: "give officials a programme ready to run",
    steps: [
      { role: "Officials", title: "Open RAMP\nAdmin", note: "Authorised\nofficials only" },
      { role: "Officials", title: "Create\nInterventions", note: "The master record\nfor each one" },
      { role: "Officials", title: "Add\nComponents", note: "Subcomponents\nand data forms" },
      { role: "Officials", title: "Set\nTargets", note: "Physical and\nfinancial" },
      { role: "Officials", title: "Allocate", note: "State, district\nand by period" },
      { role: "Portal", title: "Ready", note: "For proposals,\nevents and\nmonitoring" },
    ],
    warn: "Setup only: IA proposals, DIC checks, work orders and monitoring come later" },
} as const

export const RAMP = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "RAMP Programme Setup",
  subtitle: "Define interventions, components and targets to create a structured programme for implementation and monitoring",
  process: "How it Works – Programme Setup Process",
  structure: "RAMP Programme Structure",
  targets: "Illustrative Targets (Example)",
  disclaimer: "Illustrative figures only, not actual approved RAMP allocations.",
  outcomesTitle: "Key Outcomes",
  notesTitle: "Important Notes (RFP)",
} as const

export const RAMP_STEPS = [
  { id: "configure", n: 1, title: "Configure\nRAMP Programme", text: "Access the RAMP\nadministration module\n(authorized officials).", tone: "blue" },
  { id: "master", n: 2, title: "Create\nIntervention Master", text: "Define each approved\nintervention with objective,\neligibility, benefits and details.", tone: "purple" },
  { id: "components", n: 3, title: "Define Components\n& Subcomponents", text: "Organize interventions into\ncomponents and subcomponents.\nConfigure relevant data forms.", tone: "green" },
  { id: "targets", n: 4, title: "Set Physical &\nFinancial Targets", text: "", tone: "orange" },
  { id: "allocate", n: 5, title: "Allocate Targets", text: "", tone: "violet" },
  { id: "ready", n: 6, title: "Programme\nFramework Ready", text: "Configured interventions,\ncomponents, budgets and\ntargets are ready for\nimplementation", tone: "leaf" },
] as const

export const RAMP_READY_EXAMPLE = "(e.g., proposals, events, monitoring)."
export const RAMP_INTERVENTIONS = ["ZED Awareness", "LEAN Workshops", "Technology Support"] as const
export const RAMP_ALLOCATIONS = ["State level", "District level", "Programme level", "Monthly", "Quarterly", "Yearly"] as const

export const RAMP_LEVELS = [
  { id: "programme", title: "RAMP Programme", text: "(Karnataka)" },
  { id: "interventions", title: "Interventions", text: "(e.g., ZED, LEAN, Technology)" },
  { id: "components", title: "Components", text: "(e.g., Awareness, Training, Support)" },
  { id: "sub", title: "Subcomponents", text: "(e.g., Workshops, Handholding, Certification)" },
] as const

export const RAMP_TARGET_ROWS = [
  { id: "zed", name: "ZED awareness", physical: "500 MSMEs", financial: "₹50 lakh" },
  { id: "lean", name: "LEAN workshops", physical: "300 MSMEs", financial: "₹40 lakh" },
  { id: "tech", name: "Technology support", physical: "100 MSMEs", financial: "₹1 crore" },
] as const

export const RAMP_OUTCOMES = [
  "Structured and configurable RAMP programme",
  "Clear interventions, components and subcomponents",
  "Defined physical and financial targets",
  "State and district level target allocation",
  "Time-based (monthly, quarterly, yearly) tracking",
  "Ready foundation for implementation and monitoring",
] as const

export const RAMP_NOTES = {
  covers: "Covers programme\nconfiguration and target setting only.",
  excludes: "Does not cover IA proposals, DIC verification,\nwork orders or actual fund disbursement.",
  separate: "Actual implementation, physical & financial\nprogress monitoring will be covered separately.",
} as const

export const PROPOSAL_SPLIT = {
  submit: { titleRight: "RAMP Proposals: Submitting a Proposal", highlight: "Implementation Agency", subtitle: "proposes a RAMP activity",
    steps: [
      { role: "IA", title: "Log In", note: "To the MSME Portal,\nRAMP module" },
      { role: "IA", title: "Choose\nIntervention", note: "The approved RAMP\nintervention (e.g.\nZED, LEAN) and its\ncomponent" },
      { role: "IA", title: "Submit\nProposal", note: "Activity details, schedule,\ntargets, budget and\nsupporting documents" },
    ],
    next: "The proposal then goes to DIC officials for verification",
    form: { title: "New Proposal", sample: "Illustrative screen", button: "Submit proposal",
      fields: [["Intervention", "ZED"], ["Component", "Awareness"], ["Activity", "ZED awareness workshop, Mysuru"], ["Targets", "100 MSMEs"], ["Budget", "₹10 lakh"], ["Documents", "2 files attached"]] } },
  verify: { titleRight: "RAMP Proposals: DIC Verification", highlight: "DIC officials", subtitle: "check every proposal before it moves on",
    submitted: ["Proposal submitted", "By the Implementation Agency"], review: ["DIC review", "Officials check the proposal"],
    yes: ["Verified", "Goes on to the work order"], no: ["Not verified", "Returned for correction"],
    rework: "Rework and resubmit",
    suggestion: "Our suggestion, not in the RFP",
    warn: "A proposal must be verified by DIC before it can proceed" },
  order: { titleRight: "RAMP Proposals: Work Order to Implementation", highlight: "3 steps", subtitle: "turn a verified proposal into action",
    steps: [
      { role: "Department", title: "Issue Work\nOrder", note: "Offline, by the\nDepartment or\nPrescribed Authority" },
      { role: "IA", title: "Upload\nWork Order", note: "Proposal and work order\nare recorded\nin the portal" },
      { role: "IA", title: "Schedule\nActivities", note: "Events, workshops,\nseminars and\ntraining" },
    ],
    status: { title: "Sample proposal: ZED awareness workshop, Mysuru", stages: ["Submitted", "Verified by DIC", "Work order uploaded", "Events scheduled"] },
    warn: "Events can be scheduled only for approved interventions and components" },
} as const

export const PROPOSAL = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "IA Proposal, DIC Verification & Work Order",
  subtitle: "Simple process from proposal submission to approved implementation of RAMP activities",
  rework: "Rework & Resubmit",
  rolesTitle: "Key Roles",
  pointsTitle: "Important Points",
  outcomeTitle: "Outcome",
} as const

export const PROPOSAL_STEPS = [
  { id: "login", title: "IA Login", text: "Implementation\nAgency (IA) logs into\nthe MSME Portal\n(RAMP Module)." },
  { id: "select", title: "Select\nIntervention &\nComponent", text: "Choose the approved\nRAMP intervention\n(e.g., ZED, LEAN) and\nits component." },
  { id: "submit", title: "Submit\nProposal", text: "Enter activity details,\nschedule, targets,\nbudget and upload\nsupporting documents." },
  { id: "verify", title: "DIC Verification", text: "DIC officials review\nthe proposal." },
  { id: "order", title: "Work Order\nIssued (Offline)", text: "After verification,\nthe work order is\nissued through the\nprescribed offline\nprocess." },
  { id: "upload", title: "Upload\nWork Order", text: "IA uploads the\nissued work order\ndocument in\nthe portal." },
  { id: "implement", title: "Proceed with\nImplementation", text: "Proposal and work\norder are recorded.\nIA can now schedule\nevents, workshops,\nseminars and training\nactivities." },
] as const

export const PROPOSAL_FIELDS = ["Intervention", "Component"] as const

export const PROPOSAL_DECISIONS = {
  yes: { title: "Verified", text: "(Proceed)" },
  no: { title: "Not Verified", text: "(Return for\ncorrection)" },
} as const

export const PROPOSAL_ROLES = [
  { id: "ia", name: "Implementation\nAgency (IA)", text: "Submits proposal and\nuploads the work order." },
  { id: "dic", name: "DIC Officials", text: "Verify the submitted proposal." },
  { id: "dept", name: "Department /\nPrescribed Authority", text: "Issue the work order\n(offline process)." },
] as const

export const PROPOSAL_POINTS = [
  "Proposal must be verified by DIC before proceeding.",
  "Work order is issued offline; the portal only records it.",
  "Event scheduling is allowed only for approved\ninterventions and components.",
] as const

export const PROPOSAL_OUTCOMES = [
  "Verified and approved proposals",
  "Work order recorded in the portal",
  "Authorized implementation of\nRAMP activities (events, workshops,\ntraining, etc.)",
] as const

export const EVENTS_SPLIT = {
  plan: { titleRight: "Events and Training: Planning the Calendar", highlight: "Officials", subtitle: "set categories and targets before events are run",
    steps: [
      { role: "Officials", title: "Set Event\nCategories", note: "By scheme and\nintervention, each with\nits own KPIs: workshops,\nseminars, training\nand awareness" },
      { role: "Officials", title: "Set\nTargets", note: "Events and participants;\nphysical and financial;\nstatewide and by district;\ntracked monthly,\nquarterly and yearly" },
      { role: "Officials", title: "Build the\nCalendar", note: "Events at state,\ndistrict and taluk level;\nby month, quarter\nand year" },
    ],
    trainingTitle: "Officials' own training is planned too",
    training: ["Set duration and targets", "Eligible officials register, or are bulk uploaded", "Certificates are shared"] },
  publish: { titleRight: "Events and Training: From Plan to Published Event", highlight: "3 steps", subtitle: "take an event live on the portal",
    steps: [
      { role: "IA", title: "Create the\nEvent", note: "Title and description\nDate, time and venue\nDistrict and capacity\nRegistration deadline" },
      { role: "DIC", title: "Approve", note: "Department officials\ncheck the event\nbefore publication" },
      { role: "Portal", title: "Publish", note: "Event details with\nbrochures, banners\nand other\nmarketing material" },
    ],
    warn: "Only approved interventions and components can have events",
    beforeTitle: "Before an event",
    before: ["Proposal verified by DIC", "Work order uploaded", "Event can be created"] },
  join: { titleRight: "Events and Training: Finding and Registering", highlight: "MSME", subtitle: "finds an event and registers in a few clicks",
    sample: "Illustrative screen", listTitle: "Upcoming Events", register: "Register",
    filters: ["Type: All", "District: All", "Online or offline"],
    events: [
      { name: "ZED Awareness Workshop", day: "15", month: "MAR", place: "Bengaluru", mode: "Offline", seats: "42 seats left" },
      { name: "LEAN Manufacturing Training", day: "22", month: "MAR", place: "Mysuru", mode: "Offline", seats: "18 seats left" },
      { name: "Technology Adoption Seminar", day: "28", month: "MAR", place: "Statewide", mode: "Online", seats: "65 seats left" },
    ],
    points: [
      ["Register", "Online within the registration timeline, or on the spot"],
      ["Get confirmed", "Registration recorded; confirmation and reminders by SMS, email or WhatsApp"],
      ["Get suggestions", "Events recommended from the MSME profile and past participation"],
    ] },
} as const

export const EVENTS = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Events, Workshops & Training: Scheduling and Enrolment",
  subtitle: "Plan, approve, publish and enable MSMEs to register for RAMP activities",
  capabilitiesTitle: "Key Capabilities",
  rolesTitle: "Who Does What?",
  releaseTitle: "Release",
  release: "Event / Workshop / Training\nManagement and Enrolment are\nplanned under Release 2.",
} as const

export const EVENTS_STEPS = [
  { id: "create", title: "IA Creates an\nEvent", text: "Implementation Agency\n(IA) creates an event\nunder the approved\nRAMP intervention\nand component." },
  { id: "details", title: "Enter\nEvent Details", text: "" },
  { id: "approval", title: "Department\nApproval", text: "Submit the event\nfor Department (DIC)\napproval before\npublication." },
  { id: "publish", title: "Publish Event\non Portal", text: "Publish the approved\nevent with details,\nbrochure and other\nmarketing material." },
  { id: "register", title: "MSME Discovers\nand Registers", text: "MSMEs view event\ndetails and enrol online\nwithin the registration\ntimeline. On-the-spot\nregistration is also supported." },
  { id: "confirmed", title: "Registration\nConfirmed", text: "Registration is recorded\nin the portal. Notifications\nand reminders are sent\nto participants\n(SMS / Email / WhatsApp)." },
] as const

export const EVENTS_DETAILS = ["Title & description", "Date, time & venue", "District", "Participant capacity", "Registration deadline"] as const

export const EVENTS_CAPABILITIES = [
  { id: "calendar", title: "Event Calendar", text: "(District / Month /\nQuarter / Year)" },
  { id: "target", title: "Event Targets", text: "(Physical &\nFinancial)" },
  { id: "collateral", title: "Event Marketing\nCollateral", text: "(Brochures, Banners, etc.)" },
  { id: "recommend", title: "Event\nRecommendations", text: "(based on MSME profile\nand history)" },
  { id: "bell", title: "Notifications &\nReminders", text: "(SMS / Email /\nWhatsApp)" },
  { id: "types", title: "Multiple Event Types", text: "(Workshops, Seminars,\nTraining, Awareness)" },
] as const

export const EVENTS_ROLES = [
  { id: "ia", name: "Implementation Agency (IA)", text: "Creates and schedules events." },
  { id: "dic", name: "Department Officials (DIC)", text: "Approves events before publication." },
  { id: "portal", name: "Portal (Karnataka MSME)", text: "Publishes approved events and\nmanages enrolment." },
  { id: "msme", name: "MSME", text: "Discovers and registers for events." },
] as const

export const EXECUTION_SPLIT = {
  attend: { titleRight: "Event Execution: Marking Attendance", highlight: "3 ways", subtitle: "for the Implementation Agency to record who attended",
    conduct: "Runs the approved event, then records attendance; officials' training works the same way",
    ways: [["Scan a QR code", "Each participant is marked on the spot"], ["Mark in the portal", "Tick participants in the back office"], ["Upload in bulk", "Using the Excel template"]],
    sheet: { title: "Attendance", event: "ZED Awareness Workshop · 15 Mar 2027", sample: "Illustrative screen",
      rows: [["Sample Engineering", "QR code"], ["Sample Foods", "QR code"], ["Sample Textiles", "Portal"], ["Sample Plastics", "Bulk upload"], ["Sample Tools", "QR code"]],
      total: "46 of 50 marked present", note: "Saved against the event" } },
  after: { titleRight: "Event Execution: Certificates and Feedback", highlight: "After the event", subtitle: "certificates go out and feedback comes in",
    certificate: { role: "Portal", title: "Certificate shared", programme: "RAMP", heading: "Certificate of Participation", note: "Issued to eligible participants; officials get one after training",
      intro: "This certifies that", name: "Sample Engineering", body: "attended the ZED Awareness Workshop", when: "Bengaluru · 15 March 2027" },
    feedback: { role: "MSME", title: "Feedback given", note: "Collected from different stakeholders; the admin builds the forms and surveys", question: "How was the programme?" },
    sample: "Illustrative sample",
    message: "Participants can be messaged by SMS, email or WhatsApp, one at a time or in bulk" },
  records: { titleRight: "Event Execution: Records and Reports", highlight: "Every event", subtitle: "stays on record for the MSME and the Department",
    steps: [
      { role: "Portal", title: "Update MSME\nProfile", note: "Events and training appear on completion; the MSME sees its history" },
      { role: "Officials", title: "Add Event\nDocuments", note: "Reports and other documents uploaded against each event" },
      { role: "DIC", title: "Review\nReports", note: "Attendance, certificates and feedback in dynamic reports and graphs" },
    ],
    report: { title: "Event Report", event: "ZED Awareness Workshop · Bengaluru", sample: "Illustrative screen", ratingsTitle: "Feedback ratings" } },
} as const

export const EXECUTION = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Event Execution: Attendance, Certificates & Feedback",
  subtitle: "From event conduct to participation records, certificates and feedback",
  screensTitle: "Key Screens & Outputs",
  rolesTitle: "Who Does What?",
  outcomesTitle: "Key Outcomes",
  qrTitle: "QR Attendance",
  qrMarked: "Attendance\nMarked",
  certificateTitle: "Certificate",
  feedbackTitle: "Feedback Form",
  feedbackQuestion: "How was the programme?",
} as const

export const EXECUTION_STEPS = [
  { id: "conduct", title: "Conduct\nthe Event", text: "IA conducts the\napproved workshop,\nseminar or training\nprogramme." },
  { id: "attendance", title: "Record\nAttendance", text: "" },
  { id: "records", title: "Update\nParticipation\nRecords", text: "Record participant\ndetails and attendance\nagainst the event." },
  { id: "certificates", title: "Generate &\nShare\nCertificates", text: "Issue certificates to\neligible participants\nafter programme\ncompletion." },
  { id: "feedback", title: "Collect\nFeedback", text: "Participants submit\nfeedback through\nconfigurable forms\nand surveys." },
  { id: "profile", title: "Update MSME\nProfile & Reports", text: "Event participation\nautomatically reflects in\nthe MSME profile. Officials\ncan view attendance,\ncertificates, feedback and\nevent reports." },
] as const

export const EXECUTION_ATTENDANCE = ["Scan QR code", "Mark attendance\nin portal", "or Upload\nbulk attendance\n(Excel template)"] as const
export const EXECUTION_RATINGS = ["Excellent", "Good", "Average", "Poor"] as const

export const EXECUTION_ROLES = [
  { id: "ia", name: "Implementation\nAgency (IA)", text: "Conducts the event\nand records attendance." },
  { id: "msme", name: "MSME\n(Participant)", text: "Participates in the event\nand submits feedback." },
  { id: "portal", name: "Portal\n(Karnataka MSME)", text: "Maintains attendance,\ncertificates and\nparticipation history." },
  { id: "dic", name: "Department\nOfficials (DIC)", text: "Monitor event completion\nand view reports." },
] as const

export const EXECUTION_OUTCOMES = [
  "Accurate and tamper-proof attendance\n(QR / portal / bulk upload)",
  "Digital certificates for participants",
  "Configurable feedback forms and surveys",
  "Participation history in the MSME profile",
  "Event completion reports and analytics\n(attendance, certificates, feedback)",
] as const

export const TRACKER_SPLIT = {
  release: { titleRight: "RAMP Funds: From Request to District", highlight: "4 steps", subtitle: "plan the money and release it to districts",
    steps: [
      { role: "Officials", title: "Set Targets\nand Budget", note: "Central and State share,\nby intervention and\nsubcomponent; overall,\nmonthly, quarterly,\nyearly and by district" },
      { role: "Officials", title: "Request\nFunds", note: "Raised in the\nportal against the\nintervention" },
      { role: "Officials", title: "Approve", note: "Through the\nprescribed approval\nhierarchy" },
      { role: "Officials", title: "Record the\nRelease", note: "Amount allotted and\ndisbursed to each\ndistrict office" },
    ],
    warn: "Money moves outside the portal; the portal only records and tracks it",
    example: "Following one sample: ZED awareness · illustrative figures",
    amounts: ["₹50 lakh budget", "₹40 lakh requested", "₹40 lakh approved", "₹40 lakh released"] },
  spend: { titleRight: "RAMP Funds: Spending and Approval", highlight: "District", subtitle: "reports what was done and spent, for approval",
    steps: [
      { role: "District", title: "Record\nProgress", note: "Activities completed\nand MSMEs covered,\nagainst targets" },
      { role: "District", title: "Submit\nExpenditure", note: "Against interventions\nand components, with\ninvoices and\ndocuments" },
      { role: "Directorate", title: "Review", note: "Checks expenditure\nand invoices" },
      { role: "Directorate", title: "Approve", note: "As per the\nprescribed hierarchy" },
    ],
    note: "Users are notified automatically by SMS, email or WhatsApp; balances show at district and Directorate level",
    example: "Following one sample: ZED awareness · ₹40 lakh released · illustrative figures",
    amounts: ["360 of 500 MSMEs", "₹25 lakh with invoices", "₹25 lakh checked", "₹15 lakh balance"] },
  view: { titleRight: "RAMP Funds: The Programme at a Glance", highlight: "Officials", subtitle: "see physical and financial progress together",
    sample: "Illustrative figures",
    table: { title: "By intervention", head: ["Intervention", "MSMEs covered", "Budget", "Spent"] },
    rows: [
      { name: "ZED awareness", done: 360, target: 500, budget: "₹50 lakh", spent: "₹25 lakh" },
      { name: "LEAN workshops", done: 150, target: 300, budget: "₹40 lakh", spent: "₹12 lakh" },
      { name: "Incubation support", done: 40, target: 100, budget: "₹1 crore", spent: "₹30 lakh" },
    ],
    moneyTitle: "ZED awareness: where the money is",
    money: [["Budget allocated", "₹50 lakh", 100], ["Funds disbursed", "₹40 lakh", 80], ["Expenditure recorded", "₹25 lakh", 50], ["Balance of disbursed funds", "₹15 lakh", 30]],
    periods: "Utilisation: overall, district-wise, monthly, quarterly and yearly",
    certificate: { title: "Utilisation Certificate", scope: "ZED awareness · all districts",
      lines: [["Funds released", "₹40 lakh"], ["Utilised", "₹25 lakh"], ["Balance", "₹15 lakh"]],
      button: "Generate certificate", note: "Utilisation and Expenditure Certificates: overall, by intervention or component, at District and Directorate levels" } },
} as const

export const TRACKER = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Physical & Financial Tracker",
  subtitle: "Track targets, fund allocation, expenditure and utilization under the RAMP programme",
  monitorTitle: "What Officials Can Monitor?",
  exampleTitle: "Illustrative Example",
  exampleNote: "Illustrative figures only. Actual fund transfers and\nexpenditure occur outside the portal; the portal\nrecords and tracks their details.",
  notesTitle: "Key Notes",
} as const

/** `points` are [check centre y, text top, text] in slide-21-reference.jpg pixels. */
export const TRACKER_STEPS = [
  { id: "targets", title: "Set Targets\nand Budget", points: [[431, 413, "Define physical targets\n(e.g., events, MSMEs)"], [480, 463, "Set financial targets\n(Central & State share)"], [524, 509, "For each intervention\nand subcomponent"]] },
  { id: "funds", title: "Allocate\nand Track Funds", points: [[470, 453, "Record funds allocated\nand disbursed to districts"], [521, 504, "Actual fund transfer\nhappens outside the portal"]] },
  { id: "progress", title: "Record\nPhysical Progress", points: [[446, 425, "Update activities completed\n(e.g., workshops, training)"], [494, 480, "Record MSMEs covered"], [524, 506, "Capture progress against\ntargets"]] },
  { id: "expenditure", title: "Submit\nExpenditure Details", points: [[461, 444, "Enter expenditure against\ninterventions/components"], [518, 501, "Upload supporting invoices\nand documents"]] },
  { id: "review", title: "Review and\nApprove Expenditure", points: [[469, 448, "Review submitted\nexpenditure and invoices"], [518, 501, "Approve as per\nprescribed hierarchy"]] },
  { id: "reports", title: "Generate\nUtilization Reports", points: [[445, 429, "Generate UC and EC at\nDistrict and Directorate levels"], [497, 483, "Track overall, district-wise,\nmonthly, quarterly and\nyearly utilization"]] },
] as const

export const TRACKER_HIERARCHY = [
  { id: "district", name: "District", action: "(Submit)" },
  { id: "directorate", name: "Directorate", action: "(Review)" },
] as const
export const TRACKER_APPROVE = "Approve"

export const TRACKER_CERTIFICATES = [
  { id: "uc", code: "UC", name: "(Utilization\nCertificate)" },
  { id: "ec", code: "EC", name: "(Expenditure\nCertificate)" },
] as const

export const TRACKER_MONITOR = [
  { id: "physical", title: "Physical Progress", items: ["Activities planned", "Events conducted", "MSMEs covered", "Targets achieved", "District-wise progress"] },
  { id: "financial", title: "Financial Progress", items: ["Budget allocated", "Funds disbursed", "Expenditure incurred", "Balance funds", "Fund utilization"] },
] as const

export const TRACKER_EXAMPLE = [
  ["Budget allocated", "₹ 50 Lakh"],
  ["Funds disbursed", "₹ 40 Lakh"],
  ["Expenditure recorded", "₹ 25 Lakh"],
  ["Balance of disbursed funds", "₹ 15 Lakh"],
] as const

export const TRACKER_NOTES = [
  "Portal records allocation,\ndisbursement and expenditure\ndetails.",
  "Actual fund transfer and expenditure\nhappen outside the portal.",
  "District offices submit invoices and\nexpenditure for approval.",
  "UC and EC generation is supported\nat district and Directorate levels.",
] as const

export const FORMS_SPLIT = {
  build: { titleRight: "Dynamic Forms: Building a Form", highlight: "Admin", subtitle: "builds any form without custom development",
    usedFor: "Used for", uses: ["Award applications", "Brand Karnataka products", "Event participants", "Feedback and surveys"],
    palette: "Add a field", fields: ["Text box", "Dropdown", "Date", "Number", "File upload", "Checkbox, etc."],
    canvas: "MSME Application Form (draft)",
    sections: [
      { title: "Business details", badge: "", fields: [["Business name", ""], ["Type of support", ""]] },
      { title: "Machine details", badge: "Repeats", fields: [["Machine name", ""], ["Estimated cost", "Only if Machinery Upgrade"]] },
    ],
    rules: ["Show or hide fields based on answers", "Ask conditional questions", "Organise into multiple sections", "Repeat sections when needed"] },
  adapt: { titleRight: "Dynamic Forms: A Form that Adapts", highlight: "MSME", subtitle: "sees only the questions that apply",
    sample: "Illustrative example", before: "Before choosing a support type", after: "After choosing “Machinery Upgrade”", selected: "Machinery Upgrade",
    note: "This shows the form capability; it is not a separate approval workflow",
    prefill: "Sample Engineering", prefillTag: "from your profile", addMore: "+ Add another machine", machine: "Machine Details" },
  collect: { titleRight: "Dynamic Forms: Publish, Collect and Analyse", highlight: "3 steps", subtitle: "from a finished form to a decision",
    steps: [
      { role: "Admin", title: "Publish or\nShare", note: "On the portal, or with\nchosen MSMEs,\ndepartments or districts;\nfor applications, with a\nregistration window" },
      { role: "Stakeholders", title: "Submit", note: "Filled in online or\nuploaded in bulk with\ntemplates; known details\nfilled in for applications" },
      { role: "Admin", title: "Analyse", note: "Dynamic reports,\ncharts and graphs;\ndifferent question types\nfor feedback and surveys" },
    ],
    results: { title: "Form Results", form: "Technology Upgradation Support – Application", sample: "Illustrative screen",
      chartTitle: "Submissions by district", districts: [["Bengaluru", 32], ["Mysuru", 21], ["Hubballi", 18], ["Belagavi", 15]],
      question: "Sample question: How easy was this form to fill?", answers: ["Very easy", "Easy", "Difficult"] } },
} as const

export const FORMS = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Dynamic Forms, Applications & Surveys",
  subtitle: "Create, configure, publish and analyse any form – without custom development",
  builderTitle: "Form Builder",
  builderRole: "(Admin)",
  exampleTitle: "Example – MSME Application Form",
  capabilitiesTitle: "Key Capabilities",
  benefitsTitle: "Key Benefits",
  footnote: "Illustrative example: MSME application for technology-upgradation support. This explains the dynamic form capability, not a separate approval workflow.",
} as const

export const FORMS_STEPS = [
  { id: "create", title: "Create a Form" },
  { id: "fields", title: "Configure Form\nFields" },
  { id: "conditions", title: "Add Conditions\nand Sections" },
  { id: "publish", title: "Publish and\nShare Form" },
  { id: "submit", title: "Stakeholders\nSubmit Responses" },
  { id: "analyse", title: "Analyse\nCollected Data" },
] as const

export const FORMS_CREATE_LEAD = "Admin creates a form for:"
export const FORMS_CREATE_USES = ["Application", "Registration", "Data collection", "Feedback / Survey"] as const

export const FORMS_FIELDS = [
  { id: "text", label: "Text Box" },
  { id: "dropdown", label: "Dropdown" },
  { id: "date", label: "Date" },
  { id: "number", label: "Number" },
  { id: "upload", label: "File Upload" },
  { id: "checkbox", label: "Checkbox, etc." },
] as const

/** `[check centre y, text top, text]` in slide-22-reference.jpg pixels, per step. */
export const FORMS_POINTS = {
  conditions: [[388, 372, "Show / hide fields based\non answers (conditional logic)"], [427, 416, "Create multiple sections"], [448, 437, "Repeat sections (as needed)"], [470, 458, "Configure conditional questions"]],
  publish: [[388, 376, "Publish the form on the\nKarnataka MSME Portal"], [432, 420, " or share with selected\nstakeholders (e.g., MSMEs,\nDepartments, Districts)"]],
  submit: [[404, 386, "MSMEs, officials or other\nstakeholders fill in the form"], [449, 434, "Data can also be uploaded\nin bulk using templates"]],
  analyse: [[396, 379, "View responses through\ndynamic reports"], [446, 431, "Analyse with charts and\ngraphical views"]],
} as const

export const FORMS_EXAMPLE = {
  heading: "Technology Upgradation Support – Application",
  business: "Business Name",
  type: "Type of Technology Support",
  select: "Select...",
  condition: "(Shown when “Machinery Upgrade” is selected)",
  project: "Project Details",
  documents: "Upload Documents",
  choose: "Choose File",
} as const

export const FORMS_CAPABILITIES = [
  { id: "fields", title: "Dynamic fields", text: "(Add different input types)" },
  { id: "logic", title: "Conditional logic", text: "(Show questions based on answers)" },
  { id: "sections", title: "Multiple sections", text: "(Organize long forms)" },
  { id: "loop", title: "Section-wise looping", text: "(Repeat sections when needed)" },
  { id: "bulk", title: "Bulk upload", text: "(Upload records using templates)" },
  { id: "feedback", title: "Feedback and surveys", text: "(Collect stakeholder responses)" },
  { id: "analytics", title: "Analytics", text: "(Generate reports and charts)" },
] as const

export const FORMS_BENEFITS = [
  { id: "quick", text: "Create any form\nquickly" },
  { id: "flexible", text: "Flexible & reusable\nconfiguration" },
  { id: "data", text: "Better data collection\nand decision making" },
] as const

export const GRIEVANCE_SPLIT = {
  feedback: { titleRight: "Feedback: Share Experience and Suggestions", highlight: "MSME", subtitle: "gives feedback on the portal’s services",
    steps: [
      { role: "MSME", title: "Submit\nFeedback", note: "Share your experience,\nsuggestions and\nimprovement ideas" },
      { role: "Portal", title: "Collect", note: "Feedback is gathered\nand made available\nfor review\nand analysis" },
      { role: "Department", title: "Analyse and\nImprove", note: "Reviews feedback,\nstudies trends and\nimproves services" },
    ],
    form: { title: "Give Feedback", sample: "Illustrative screen", serviceLabel: "Which service?", service: "Events and training",
      ratingLabel: "How was your experience?", ratings: ["Good", "Average", "Poor"],
      textLabel: "Your suggestion", text: "Please add more workshops in my district.", button: "Submit feedback" } },
  redressal: { titleRight: "Grievance Redressal: Through iPGRS", highlight: "1 link", subtitle: "to the Government of Karnataka’s official grievance system",
    steps: [
      { role: "MSME", title: "Open the\niPGRS Link", note: "On the MSME Portal;\nit takes you to the\nGovernment of\nKarnataka’s iPGRS" },
      { role: "MSME", title: "Register the\nGrievance", note: "On iPGRS, and get a\nreference number\nfor tracking" },
      { role: "iPGRS", title: "Resolution", note: "Processed and resolved\nthrough iPGRS, the\nstate’s official system" },
    ],
    warn: "The MSME Portal does not assign, escalate or set deadlines for grievances",
    sample: "Illustrative screens",
    screens: { portal: "Karnataka MSME Portal", button: "Register a grievance", opens: "Opens iPGRS", system: "iPGRS · Government of Karnataka",
      fields: ["Your grievance", "Reference number issued"], done: "Resolved" } },
  learn: { titleRight: "Feedback and Grievances: What the Department Learns", highlight: "KCTU & Department", subtitle: "review both and improve services",
    report: { title: "Feedback and Grievance Report", sample: "Illustrative figures",
      head: ["Feedback type", "Received", "Reviewed", "Action taken"],
      rows: [["Experience", 31, 28, 12], ["Suggestion", 42, 36, 18], ["Improvement idea", 15, 11, 5]],
      themesTitle: "Main themes and action taken",
      themes: [["More workshops in districts", "Added to the event calendar"], ["Simpler application forms", "Fields filled from the profile"], ["Kannada help text", "Under review"]],
      grievanceTitle: "Grievances: received and action taken", grievanceNote: "Figures depend on data from iPGRS; sharing is to be confirmed" } },
} as const

export const GRIEVANCE = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Feedback and Grievance Redressal",
  subtitle: "Share feedback on services and access the Government of Karnataka’s grievance system (iPGRS)",
  visit: "MSME Visits\nthe Portal",
  feedback: "Feedback",
  grievance: "Grievance\nRedressal\n(iPGRS)",
  choose: "Select Feedback or\nGrievance Redressal\nfrom the portal.",
  feedbackBand: "Feedback",
  feedbackBandText: "– Share Experience and Suggestions",
  redressalBand: "Grievance Redressal",
  redressalBandText: "– Through Government of Karnataka",
  redressalSystem: "iPGRS",
  reviewTitle: "What KCTU / Department can review?",
  scopeTitle: "Important (RFP Scope)",
  benefitsTitle: "Key Benefits",
} as const

/** `[check centre y, text top, text]` in slide-23-reference.jpg pixels, per step. */
export const GRIEVANCE_STEPS = [
  { id: "2a", code: "2A", title: "Submit Feedback", points: [[294, 273, "Share your\nexperience"], [339, 328, "Provide suggestions"], [372, 357, "Give improvement\nideas"]] },
  { id: "3a", code: "3A", title: "Collect Feedback", points: [] },
  { id: "4a", code: "4A", title: "Feedback Analysis", points: [[294, 278, "Department reviews\nfeedback."], [344, 327, "Analyses trends\nand uses insights\nfor service\nimprovement."]] },
  { id: "2b", code: "2B", title: "Go to iPGRS", points: [[568, 548, "Select the official\niPGRS link from the\nKarnataka MSME Portal."], [641, 621, "You will be redirected to\nthe Government of\nKarnataka iPGRS."]] },
  { id: "3b", code: "3B", title: "Register Grievance\n(on iPGRS)", points: [[573, 552, "Register your\ngrievance in the\niPGRS portal."], [641, 621, "Get a Grievance\nReference Number\nfor tracking."]] },
  { id: "4b", code: "4B", title: "Grievance Resolution\n(via iPGRS)", points: [[572, 553, "Grievance is\nprocessed and\nresolved through\niPGRS, the Government\nof Karnataka’s official\nsystem."]] },
] as const

export const GRIEVANCE_COLLECT = "Feedback is\ncollected and\nmade available\nfor review\nand analysis."

export const GRIEVANCE_REVIEW = [
  { id: "feedback", text: "Feedback\nreceived and\naction taken" },
  { id: "report", text: "Grievance-\nrelated\nreporting\n(from iPGRS)" },
  { id: "insights", text: "Insights from\nfeedback and\ngrievances" },
  { id: "trends", text: "Feedback\ntrends and\nimprovement\nopportunities" },
] as const

export const GRIEVANCE_SCOPE = [
  "The RFP specifies a link to the Government of\nKarnataka’s Integrated Public Grievance Redressal\nSystem (iPGRS) for grievance registration and resolution.",
  "It does not specify a separate end-to-end grievance\nassignment, escalation or SLA management within the\nKarnataka MSME Portal.",
] as const

export const GRIEVANCE_BENEFITS = [
  { id: "access", text: "Easy and\nsingle access\nfor MSMEs" },
  { id: "system", text: "Official grievance\nsystem (iPGRS)\nensures timely\nredressal" },
  { id: "improve", text: "Continuous\nimprovement\nof services through\nfeedback insights" },
] as const

export const DPR_SPLIT = {
  releases: { titleRight: "AI-Based DPR: What Arrives When", highlight: "2 releases", subtitle: "sample reports first, automatic generation next",
    sample: "Illustrative screen",
    library: { tag: "Release 1", who: "Agency", title: "Sample DPR library", count: "200 sample DPRs", filters: ["Sector", "Loan type", "Financial institution"], view: "View",
      rows: [["Food processing unit", "Term loan · SIDBI"], ["Engineering unit", "Equipment finance · Public sector bank"], ["Textile unit", "Term loan · NSIC"]] },
    generate: { tag: "Release 2", who: "MSME", title: "AI generates the DPR",
      inputs: [["Sector", "Manufacturing"], ["Investment", "₹50 lakh"], ["Location", "Mysuru"], ["Loan needed", "Machinery and working capital"]],
      button: "Generate DPR", note: "Includes financial forecasting and SWOT analysis; export to PDF or Word" } },
  flow: { titleRight: "AI-Based DPR: From Project Details to Report", highlight: "5 steps", subtitle: "take an MSME from an idea to a finished report",
    steps: [
      { role: "MSME", title: "Enter\nDetails", note: "Sector, project type,\ninvestment, location,\nloan requirement and\nproject details" },
      { role: "AI", title: "Recommend\nTemplate", note: "Based on MSME\nsector, project type\nand funding scheme" },
      { role: "AI", title: "Prepare\nthe DPR", note: "Project details and\nstructure, financial\nforecast, SWOT and\nfunding format" },
      { role: "MSME", title: "Review and\nRefine", note: "Check, correct\nand finalise\nthe report" },
      { role: "MSME", title: "Download", note: "PDF or Word, for\nsubmission to\nfunding agencies" },
    ],
    example: "Example: a small manufacturing unit, ₹50 lakh investment, seeking a machinery and working capital loan",
    report: { sample: "Illustrative report", summaryTitle: "Project summary",
      summary: [["Sector", "Manufacturing"], ["Investment", "₹50 lakh"], ["Loan for", "Machinery, working capital"]],
      forecastTitle: "Sales forecast (₹ lakh)", forecast: [["Year 1", 60], ["Year 2", 75], ["Year 3", 90]],
      swotTitle: "SWOT analysis", swot: [["Strength", "Skilled team"], ["Weakness", "Old machines"], ["Opportunity", "Local OEM demand"], ["Threat", "Input price rise"]] } },
  standards: { titleRight: "AI-Based DPR: Built to Lender and Scheme Standards", highlight: "Bank compliant", subtitle: "reports for the agencies and schemes MSMEs use",
    lenders: "Funding agencies", schemes: "Ministry of MSME schemes",
    access: "Opened from the MSME Portal, in English and Kannada, with a simple screen for all levels of digital skill",
    warn: "A preparation aid, not a guarantee of loan approval or funding eligibility" },
} as const

export const DPR = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "AI-Based DPR Preparation and Export",
  subtitle: "Create a detailed project report (DPR) with AI support for your business and funding applications",
  launch: "AI DPR Preparation",
  access: "Access the DPR\npreparation application\nthrough the\nKarnataka MSME Portal.",
  template: "DPR Template\n(Manufacturing)",
  templateLead: "Identify a suitable DPR\ntemplate based on:",
  export: "Export the DPR in PDF or\nWord format for submission\nto relevant funding\nagencies.",
  pdf: "PDF",
  word: "Word",
  exampleTitle: "Example – Manufacturing MSME",
  releaseTitle: "Release Plan (RFP)",
  fundingTitle: "Funding Standards & Schemes",
  outcomesTitle: "Key Outcomes",
  footnote: "Illustrative example; the AI-generated DPR is a preparation aid, not a guarantee of loan approval or funding eligibility.",
} as const

export const DPR_STEPS = [
  { id: "open", title: "Open AI-Based\nDPR" },
  { id: "details", title: "Enter Project Details" },
  { id: "template", title: "Recommend\nDPR Template" },
  { id: "prepare", title: "AI Prepares DPR" },
  { id: "review", title: "Review and\nRefine" },
  { id: "download", title: "Download DPR" },
] as const

export const DPR_FIELDS = [
  { id: "sector", label: "Business Sector" },
  { id: "type", label: "Project Type" },
  { id: "amount", label: "Investment Amount" },
  { id: "location", label: "Business Location" },
  { id: "loan", label: "Loan Requirement" },
  { id: "details", label: "Project Details" },
] as const

export const DPR_TEMPLATE_BASIS = ["MSME sector", "Project type", "Funding scheme"] as const

export const DPR_PARTS = [
  { id: "project", text: "Project\nDetails &\nStructure" },
  { id: "finance", text: "Financial\nForecasting" },
  { id: "swot", text: "SWOT\nAnalysis" },
  { id: "funding", text: "Relevant\nFunding\nFormat" },
] as const

export const DPR_REVIEW = ["Review the generated\nreport.", "Update or correct\nproject information.", "Finalize the DPR."] as const

export const DPR_EXAMPLE_FACTS = [
  { id: "project", label: "Project:", text: "Establish a small\nmanufacturing unit." },
  { id: "investment", label: "Investment:", text: "₹ 50 lakh" },
  { id: "requirement", label: "Requirement:", text: "Machinery and\nworking capital loan." },
] as const

export const DPR_EXAMPLE_FLOW = [
  "MSME enters project and business details.",
  "AI recommends a relevant DPR template.",
  "AI assists with financial projections and SWOT analysis.",
  "MSME reviews and downloads the DPR.",
] as const

export const DPR_RELEASES = [
  { id: "one", title: "Release 1", text: "Upload 200 sample DPRs\ncategorized by sector,\nloan type and financial\ninstitution." },
  { id: "two", title: "Release 2", text: "AI-based automatic DPR\ngeneration using inputs such\nas sector, investment and\nlocation, including financial\nforecasting, SWOT analysis\nand PDF/Word export." },
] as const

export const DPR_LENDERS = [
  { id: "sidbi", name: "SIDBI" },
  { id: "psb", name: "Public Sector\nBanks" },
  { id: "nsic", name: "NSIC" },
] as const

export const DPR_SCHEMES = [
  { id: "pmegp", name: "PMEGP" },
  { id: "msecdp", name: "MSE-CDP" },
  { id: "mudra", name: "MUDRA" },
  { id: "cgtmse", name: "CGTMSE" },
] as const

export const DPR_OUTCOMES = [
  "Ready-to-use DPR for funding applications.",
  "AI-assisted, scheme-aligned and structured report.",
  "Includes financial forecasting and SWOT analysis.",
  "Options to review, refine and export (PDF/Word).",
  "Supports multiple MSME schemes and institutions.",
] as const

export const ASSISTANT = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "AI Virtual Assistant and Multilingual Support",
  subtitle: "Get instant guidance on schemes, policies and portal services – in English or Kannada, anytime and anywhere",
  access: "Access the chatbot from:",
  english: "English",
  kannada: "Kannada\n(ಕನ್ನಡ)",
  choose: "Choose your\npreferred language.",
  askLead: "Ask about:",
  chatTitle: "Example – Chatbot Conversation",
  chatLanguages: "Kannada / English",
  responseTitle: "Sample Response – Scheme Recommendation",
  capabilitiesTitle: "Key Capabilities",
  rfpTitle: "RFP – Important Distinction",
  outcomeTitle: "Outcome",
  outcome: "Faster guidance, better scheme discovery\nand a simpler MSME experience.",
  footnote: "Illustrative conversation, not a guarantee of scheme eligibility.",
} as const

export const ASSISTANT_STEPS = [
  { id: "open", title: "Open Virtual\nAssistant" },
  { id: "language", title: "Select\nLanguage" },
  { id: "ask", title: "Ask a Question" },
  { id: "respond", title: "AI Understands\nand Responds" },
  { id: "guide", title: "Get Step-by-Step\nGuidance" },
  { id: "continue", title: "Continue the\nConversation" },
] as const

/** `[check centre y, text top, text]` in slide-25-reference.jpg pixels. */
export const ASSISTANT_POINTS = {
  open: [[429, 412, "Karnataka MSME Portal\n(website)"], [469, 457, "WhatsApp"]],
  ask: [[368, 357, "Government schemes"], [390, 379, "Policies and guidelines"], [412, 401, "Subsidies and incentives"], [433, 422, "Loans and financing"], [455, 444, "Registration and\nportal services"]],
  guide: [[264, 252, "How to create an\nMSME profile."], [316, 304, "How to find an\neligible scheme."], [369, 356, "How to apply for a\nloan or subsidy."], [424, 412, "How to track an\napplication."]],
  continue: [[374, 361, "Retains context across\nconversations."], [418, 407, "Ask follow-up questions."], [444, 432, "Share your feedback and\nrating."]],
} as const

export const ASSISTANT_SOURCES = [
  { id: "scheme", label: "Scheme and policy information" },
  { id: "faq", label: "FAQs and portal content" },
  { id: "link", label: "Relevant links and forms" },
  { id: "media", label: "Images, PDFs and videos" },
] as const

export const ASSISTANT_CHAT = [
  { id: "ask", from: "user", name: "MSME:", text: "I am starting a new manufacturing unit and need\nmachinery. Are there any government schemes?" },
  { id: "clarify", from: "bot", name: "AI Assistant:", text: "I can help you explore relevant schemes.\nPlease share your location and approximate\ninvestment." },
  { id: "details", from: "user", name: "MSME:", text: " Bengaluru, investment ₹ 20 lakh." },
  { id: "answer", from: "bot", name: "AI Assistant:", text: "Here are potentially relevant schemes and\ntheir eligibility details. You can review the official\nguidelines and application links." },
] as const

export const ASSISTANT_SCHEMES = [
  { id: "pmegp", name: "PMEGP", points: ["Support for new manufacturing units", "Subsidy up to 35% (as per guidelines)"], lead: "Apply online:", link: "Official link" },
  { id: "mudra", name: "PM MUDRA", points: ["Loans for micro enterprises", "Through banks and lending institutions"], lead: "Scheme details:", link: "View guidelines" },
  { id: "cgtmse", name: "CGTMSE", points: ["Collateral-free loan guarantee", "Applicable for eligible MSMEs"], lead: "More information:", link: "Scheme page" },
] as const

export const ASSISTANT_CAPABILITIES = [
  { id: "always", text: "24/7 virtual assistance." },
  { id: "chat", text: "Website chatbot and\nWhatsApp chatbot." },
  { id: "language", text: "English and Kannada support\n(bilingual)." },
  { id: "context", text: "Context retention across sessions." },
  { id: "guidance", text: "Guidance on policies, schemes\nand programmes." },
  { id: "steps", text: "Step-by-step assistance for profile\ncreation, applications and tracking." },
  { id: "media", text: "Media-rich responses (links,\nimages and videos)." },
  { id: "feedback", text: "User feedback, ratings and\nchatbot analytics." },
  { id: "secure", text: "Secure authentication and\ndata privacy." },
] as const

export const ASSISTANT_RFP = [
  "The chatbot provides information\nand guidance; it does not independently\napprove loans, subsidies or scheme\napplications.",
  "It is available through both the\nKarnataka MSME Portal and WhatsApp.",
  "English and Kannada are specifically\nrequired.",
  "The virtual assistant is part\nof Release 2.",
] as const

export const INTEGRATION = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Central and State Government Integrations",
  subtitle: "Connect with Udyam and other government platforms for seamless identity validation, data exchange and service access",
  listTitle: "Key Integrations and Connections",
  overviewTitle: "Integration Overview",
  udyam: "UDYAM",
  udyamText: "Registration\n(GoI)",
  apiLink: "Two-Way\nAPI Integration",
  links: "Links to Other Government Platforms",
  outcomesTitle: "Key Outcomes",
  rfpTitle: "Important (RFP Distinction)",
} as const

/** `points` are `[check centre y, text top, text]` in slide-26-reference.jpg pixels. */
export const INTEGRATION_STEPS = [
  { id: "access", title: "MSME Accesses\nKarnataka MSME Portal", points: [[382, 367, "Open the Karnataka\nMSME Portal."], [436, 421, "Register or login using\nUdyam Registration Number."]] },
  { id: "udyam", title: "Portal Connects to\nUdyam Portal", points: [[381, 362, "Two-way API integration\nwith the Government of\nIndia’s Udyam Portal."], [437, 429, "Real-time identity and\nlogin validation."]] },
  { id: "validate", title: "Validate and\nRetrieve Information", points: [[346, 335, "Validate Udyam registration."], [369, 358, "Retrieve registered mobile\nnumber for OTP login."], [409, 398, "Map and validate MSME\ninformation."], [448, 438, "Migrate relevant Udyam data\ninto the MSME Portal."]] },
  { id: "connect", title: "Validate\nMSME Login", points: [[370, 353, "Two-way, real-time\nintegration between\nUdyam and the portal."], [431, 417, "Supports MSME login\nvalidation and information\nexchange."]] },
  { id: "platforms", title: "Access Other\nGovernment Platforms", points: [[362, 351, "Provide links to relevant\nCentral Government portals."], [403, 390, "Provide links to Karnataka\nGovernment portals."], [441, 429, "Link to other micro-scheme\nportals as required."]] },
  { id: "unified", title: "Unified MSME\nService Experience", points: [[376, 364, "Access relevant government\ninformation, services and\nresources."], [440, 427, "A single, integrated and\nsimpler experience for MSMEs."]] },
] as const

export const INTEGRATION_LIST = [
  { id: "udyam", title: "Government of India – Udyam Portal", text: "Two-way API integration, registration\nvalidation and MSME data." },
  { id: "central", title: "Central Government Portals", text: "Links to relevant MSME services\nand schemes." },
  { id: "karnataka", title: "Karnataka Government Portals", text: "Links to relevant State services\nand schemes." },
  { id: "micro", title: "Other Micro-Scheme Portals", text: "Links to specific scheme portals\nas required." },
] as const

export const INTEGRATION_UDYAM_POINTS = ["Registration validation", "Mobile number for OTP", "Data mapping & migration"] as const
export const INTEGRATION_PORTAL_POINTS = ["Login\nvalidation", "Profile creation\nfrom Udyam data", "Information\nexchange"] as const

export const INTEGRATION_TARGETS = [
  { id: "central", title: "Central Government\nPortals", text: "(Schemes & Services)" },
  { id: "karnataka", title: "Karnataka\nGovernment\nPortals", text: "(State Schemes & Services)" },
  { id: "micro", title: "Micro-Scheme\nPortals", text: "(As Required)" },
  { id: "dashboard", title: "Udyam MSME\nDashboard\n(by CSG)", text: "(MSME Statistics)" },
] as const

export const INTEGRATION_OUTCOMES = [
  "Verified MSME identity using Udyam.",
  "Automatic retrieval and reuse of MSME data.",
  "Seamless access to Central and State schemes.",
  "Reduced data entry and faster onboarding.",
  "A unified and convenient MSME service experience.",
] as const

export const INTEGRATION_RFP = [
  "Udyam integration with the Karnataka MSME Portal is\nexplicitly two-way and real-time, for login validation.",
  "Udyam data migration requires data mapping and validation.",
  "Other government and scheme portals may be linked as needed\n(not all require live API integration).",
  "The RFP also refers to an Udyam MSME Dashboard developed\nby CSG, which pulls Udyam data through an API for Karnataka\nMSME statistics.",
] as const

export const NOTIFY = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Notifications, Communication & Marketing Collateral Management",
  subtitle: "Communicate important updates to MSMEs and manage announcements, documents and promotional materials",
  upload: "Upload and manage:",
  exampleTitle: "Example – Scheme Announcement",
  announcement: "New Government Scheme\nAnnouncement",
  published: "Published",
  illustrative: "Illustrative notification",
  messageTitle: "New scheme information available",
  messageFirst: "A new government scheme has been\npublished on the Karnataka MSME Portal.",
  messageSecond: "View scheme details, eligibility conditions\nand application guidelines.",
  flowTitle: "Notification and Communication Flow",
  eventsTitle: "Portal Events",
  eventsText: "(from all modules)",
  engine: "Notification\nEngine",
  collateralTitle: "Marketing Collateral & Document Management",
  capabilitiesTitle: "Key Capabilities",
  rfpTitle: "Important (RFP Distinction)",
} as const

/** `points` are `[check centre y, text top, text]` in slide-27-reference.jpg pixels. */
export const NOTIFY_STEPS = [
  { id: "event", title: "An Event or\nUpdate Occurs", points: [[344, 334, "New scheme announcement"], [367, 357, "Application submitted"], [390, 380, "Application approved / rejected"], [413, 403, "Event published"], [435, 425, "Compliance deadline approaching"]] },
  { id: "generate", title: "Portal Generates\nNotification", points: [[383, 360, "Relevant notification is\ncreated based on the\nevent, user and\nnotification rules."]] },
  { id: "channel", title: "Select\nCommunication Channel", points: [[376, 363, "Choose the appropriate\ncommunication channel,\nincluding bulk messaging\n(for announcements and events)."]] },
  { id: "receive", title: "MSME / Stakeholder\nReceives Update", points: [[373, 358, "Users receive relevant\nalerts, reminders and\ndetailed information\n(SMS, WhatsApp or Email)."]] },
  { id: "manage", title: "Officials Manage\nContent and Collateral", points: [[355, 345, "Government Orders and circulars"], [377, 367, "Meeting minutes and tenders"], [399, 389, "Scheme documents and brochures"], [422, 411, "Photos, videos and promotional\nmaterial."]] },
  { id: "publish", title: "Publish, Search and\nMaintain Records", points: [[359, 345, "Manage announcements,\ngalleries, communities and channels."], [397, 387, "Search and retrieve documents."], [422, 411, "Maintain version history\n(for documents and collateral)."]] },
] as const

export const NOTIFY_CHANNELS = [
  { id: "sms", label: "SMS" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "email", label: "Email" },
] as const

export const NOTIFY_EVENTS = ["Schemes & updates", "Applications & approvals", "Events & workshops", "Reminders & deadlines"] as const
export const NOTIFY_ENGINE = ["Event-based triggers", "User & role targeting", "Message templates", "Bulk communication"] as const

export const NOTIFY_COLLATERAL = [
  { id: "orders", title: "Government\nOrders\n(GOs)", note: "" },
  { id: "tenders", title: "Tenders", note: "" },
  { id: "minutes", title: "Meeting\nMinutes", note: "(Directorate Only)" },
  { id: "documents", title: "Scheme\nDocuments\n& Brochures", note: "" },
  { id: "photos", title: "Photos\n& Galleries", note: "" },
  { id: "videos", title: "Videos\n& Promotional\nMaterial", note: "" },
  { id: "version", title: "Version\nControl &\nSearch", note: "" },
] as const

/** `[check centre y, text]`, left and right columns. */
export const NOTIFY_CAPABILITIES_LEFT = [[533, "Real-time alerts and updates."], [555, "SMS, WhatsApp and email\ncommunication."], [595, "Individual and bulk messaging\n(WhatsApp and email)."], [632, "Message templates (configurable)."], [655, "Scheme, application and\nevent notifications."], [693, "Deadline and compliance reminders."]] as const
export const NOTIFY_CAPABILITIES_RIGHT = [[523, "Document management\n(uploads, organization, metadata)."], [565, "Version control and history."], [592, "Quick search and retrieval."], [617, "Announcement management\n(e.g., schemes, events, news)."], [656, "Gallery for photos and videos."], [682, "Communities and channels\n(e.g., sector, district, cluster)."]] as const

export const NOTIFY_RFP = [
  "Notifications are triggered by events across portal modules.",
  "SMS, WhatsApp and email are specified communication channels.",
  "Bulk messaging is specified for WhatsApp and email.",
  "Document version control and search are required.",
  "Meeting proceedings are restricted to Directorate officers, not public users.",
] as const

export const ADMIN = {
  titleLeft: "Karnataka MSME Portal –",
  titleRight: "Administration, Role-Based Access, Analytics, Audit & Platform Operations",
  subtitle: "Manage users and permissions, monitor portal performance, generate reports and keep the platform secure and operational",
  hierarchyTitle: "Role Hierarchy & Access",
  consoleTitle: "Karnataka MSME Portal\nAdministration Console",
  dashboardTitle: "Illustrative Administration Dashboard (KCTU View)",
  vaptTitle: "VAPT Timeline (as per RFP)",
  requirementsTitle: "Key RFP Requirements",
  outcomesTitle: "Key Outcomes",
  importantLabel: "Important:",
  important: "VAPT must have zero critical and high-severity vulnerabilities before production release. Meeting proceedings are restricted to Directorate officers, not public users.",
} as const

export const ADMIN_STEPS = [
  { id: "users", title: "Create and\nManage Users", text: "Administrators create users for\nMSMEs, Department officials,\nDIC offices, Implementation\nAgencies and other stakeholders.", points: [] },
  { id: "roles", title: "Assign Roles\nand Permissions", text: "", points: ["Super Admin", "Department Admin", "DIC Admin", "Site Admin", "MSME / Other Stakeholders", "Viewer"] },
  { id: "modules", title: "Access Relevant\nModules", text: "Users see only the modules,\nfunctions and information\npermitted by their\nassigned roles.", points: [] },
  { id: "reports", title: "Monitor Portal and\nGenerate Reports", text: "", points: ["View dashboards and KPIs.", "Module-wise statistics.", "Filter and drill down by date,\ndistrict and other parameters."] },
  { id: "security", title: "Monitor Security\nand System Health", text: "", points: ["Centralized logging and monitoring.", "Real-time alerts and notifications.", "Security assessments and\nvulnerability testing (VAPT)."] },
  { id: "maintain", title: "Maintain and\nImprove the Platform", text: "", points: ["Ongoing application maintenance.", "Security updates and patches.", "Issue resolution and support.", "Backups and recovery.", "Approved enhancements and updates."] },
] as const

export const ADMIN_ROLES = [
  { id: "super", title: "Super Admin", note: "(KCTU)" },
  { id: "department", title: "Department Admin", note: "(Directorate / Dept.)" },
  { id: "dic", title: "DIC Admin", note: "(District Level)" },
  { id: "site", title: "Site Admin", note: "(Program / Module)" },
  { id: "msme", title: "MSME /\nOther\nStakeholders", note: "" },
  { id: "viewer", title: "Viewer", note: "(Read-Only)" },
] as const

export const ADMIN_AREAS = [
  { id: "access", title: "User and Access Management", points: ["User creation and deactivation", "Role-based permissions (RBAC)", "Hierarchical access (State / District /\nDepartment)", "Department Single Sign-On (SSO)", "Bulk user upload"] },
  { id: "audit", title: "Security and Audit", points: ["Centralized logs (access, transactions,\nkey activities)", "Security monitoring and alerts", "Vulnerability Assessment &\nPenetration Testing (VAPT)", "Access control testing", "Compliance with GIGW & OWASP"] },
  { id: "analytics", title: "Analytics and Reporting", points: ["Portal dashboards (KPIs)", "Module-wise reports", "District-wise statistics", "Scheduled reports", "Exports: PDF, Excel, CSV and JSON"] },
  { id: "platform", title: "Platform Operations", points: ["Application maintenance\n(& O&M support)", "Performance monitoring\n(availability, response time, usage)", "Issue resolution (service desk)", "Backups and disaster recovery", "Enhancements and version updates"] },
] as const

export const ADMIN_STATS = [
  { id: "msmes", value: "25 lakh", label: "Udyam MSMEs (Apr 2026)" },
  { id: "events", value: "320", label: "Events conducted" },
  { id: "reports", value: "50", label: "Planned reports" },
  { id: "cycles", value: "31 / 36", label: "Quarterly O&M VAPT\ncycles (illustrative\nperiod)" },
] as const

export const ADMIN_VAPT = [
  { id: "one", title: "VAPT –\nPre-Release 1", note: "(Zero Critical /\nHigh)" },
  { id: "two", title: "VAPT –\nPre-Release 2", note: "(Zero Critical /\nHigh)" },
  { id: "quarterly", title: "Quarterly VAPT\nduring 36-month\nO&M", note: "(12 cycles)" },
  { id: "report", title: "VAPT Report\nsubmission\nwithin\n3 Working Days", note: "" },
  { id: "remediation", title: "Remediation\nwithin\n5 Working Days", note: "" },
] as const

/** `y` is the check centre in slide-28-reference.jpg pixels; `valueX` is where the colon column starts. */
export const ADMIN_REQUIREMENTS = [
  { y: 430, label: "Role management", valueX: 1475, value: "Access based on user\nrole and hierarchy." },
  { y: 466, label: "Reporting", valueX: 1470, value: "Approximately 50 reports." },
  { y: 493, label: "Report formats", valueX: 1470, value: "PDF, Excel, CSV and JSON." },
  { y: 522, label: "Monitoring", valueX: 1452, value: "Centralized logging, monitoring\nand integrated alerts." },
  { y: 563, label: "Pre-production security", valueX: 1511, value: "VAPT before\nRelease 1 and Release 2." },
  { y: 602, label: "O&M security", valueX: 1462, value: "Quarterly VAPT during\n36-month O&M." },
  { y: 640, label: "Vulnerability remediation", valueX: 1521, value: "Within 5 working days." },
  { y: 668, label: "VAPT reporting", valueX: 1452, value: "Submit reports within 3 working days\nof completion." },
  { y: 709, label: "Compliance", valueX: 1452, value: "GIGW and OWASP requirements." },
  { y: 745, label: "E-sign & DSC", valueX: 1452, value: "Integration where applicable\n(for approvals)." },
] as const

export const ADMIN_OUTCOMES = [
  { id: "access", text: "Controlled and\nsecure access" },
  { id: "visibility", text: "Better visibility\nand decision-making" },
  { id: "proactive", text: "Proactive security\nand compliance" },
  { id: "availability", text: "High availability\nand reliability" },
  { id: "continuous", text: "Continuous, secure\nand improved platform operations" },
] as const

export const ROLES = {
  titleRight: "Administration: Who Can Do What",
  highlight: "Role-based",
  subtitle: "access: each user sees only what is permitted",
  groups: [
    { head: "Administrators", cards: [
      { title: "Super Admin", note: "KCTU: configures modules; adds, edits and deactivates users" },
      { title: "Department Admin", note: "Controls its users and features" },
      { title: "DIC Admin", note: "Manages district activities" },
      { title: "Site Admin", note: "Updates portal content" },
    ] },
    { head: "Users", cards: [
      { title: "MSME", note: "Its own business activities" },
      { title: "Other Stakeholders", note: "IAs, BDSPs, Anchor Units, Recyclers, Associations" },
      { title: "Viewer", note: "Views reports" },
    ] },
  ],
  levelsTitle: "Access by level",
  levels: ["State", "Region", "District", "MSMEs and agencies"],
  takeaways: ["Department single sign-on", "Bulk user upload", "e-Sign and DSC, if required"],
} as const

export const INSIGHTS = {
  titleRight: "Administration: From Data to Decisions",
  highlight: "About 50",
  subtitle: "reports, with dashboards for officials",
  cards: [
    { role: "Officials", title: "View Dashboards", note: "Key indicators" },
    { role: "Officials", title: "Drill Down", note: "Filter by date\nand district" },
    { role: "Portal", title: "Create Reports", note: "About 50 planned" },
    { role: "Portal", title: "Share on Time", note: "Generated and\nshared automatically" },
    { role: "Officials", title: "Export", note: "PDF, Excel, CSV, JSON" },
  ],
  report: { title: "Events conducted by district", sample: "Illustrative report",
    filters: ["Date range", "District", "Sector"], exports: ["PDF", "Excel", "CSV"],
    districts: [["Bengaluru", 120], ["Mysuru", 80], ["Belagavi", 65], ["Dharwad", 55]], total: "320 events in all",
    figure: "25 lakh", figureLabel: "Udyam MSMEs in Karnataka, April 2026",
    note: "Each user sees only the reports their role allows" },
} as const

export const SECURITY = {
  titleRight: "Security: Built In",
  highlight: "VAPT",
  subtitle: "testing before every release and every quarter after",
  meaning: "VAPT: vulnerability assessment and penetration testing",
  cards: [
    { role: "CERT-In auditor", title: "Test Release 1", note: "Test before\ngo-live" },
    { role: "CERT-In auditor", title: "Test Release 2", note: "Test before\ngo-live" },
    { role: "Agency", title: "Test Quarterly", note: "36 months of O&M\n(12 cycles)" },
    { role: "Agency", title: "Report", note: "Within 3 working\ndays of testing" },
    { role: "Agency", title: "Fix", note: "Within 5 working\ndays of the report" },
  ],
  banner: "Zero critical or high-severity vulnerabilities before go-live",
  takeaways: ["Central logs", "Real-time alerts", "GIGW & OWASP"],
} as const

export const OPERATIONS = {
  titleRight: "Operations: Kept Running and Improving",
  highlight: "36 months",
  subtitle: "of operations and maintenance",
  cards: [
    { role: "Agency", title: "Monitor", note: "Uptime and speed" },
    { role: "Agency", title: "Resolve", note: "Service desk" },
    { role: "Agency", title: "Update", note: "Security patches" },
    { role: "Agency", title: "Recover", note: "Backups" },
    { role: "Agency", title: "Enhance", note: "Approved changes" },
  ],
  uptime: "99.5%",
  uptimeLabel: "uptime to be maintained for the portal, as set in the RFP",
} as const

export const RELEASES = {
  titleRight: "Implementation Plan: What Each Release Contains",
  highlight: "2 releases",
  subtitle: "as grouped in the RFP’s release plan",
  cards: [
    { title: "Release 1", note: "Go-live in week 22", items: ["Information, policies and government services", "Scheme listings and notifications", "Financial institutions and credit score check", "Marketing events, IT tools and onboarding support", "RAMP intervention pages and programme setup", "200 sample DPRs"] },
    { title: "Release 2", note: "Go-live in week 30", items: ["Registration and login; BDSPs", "Eligible scheme search and portal dashboard", "Circular economy and MSME awards", "SME Connect, directories and credit facilitation", "RAMP events, fund tracking and Brand Karnataka", "AI modules"] },
  ],
  note: "The release table does not name a release for integrations, reports or access control",
} as const

export const SUPPORT = {
  titleRight: "Implementation Plan: Training and Support",
  highlight: "Training",
  subtitle: "and support, from go-live to handover",
  cards: [
    { role: "Agency", title: "Manuals", note: "Step-by-step guides\nfor administrators,\nofficials, applicants\nand end users" },
    { role: "Agency", title: "Training", note: "A capacity-building\nplan each quarter;\nworkshops online\nor in person" },
    { role: "Agency", title: "Helpdesk", note: "8 AM to 8 PM, Monday\nto Friday and the 1st,\n3rd and 5th Saturdays" },
    { role: "Agency + KCTU", title: "Handover", note: "Source code, database\nscripts, test cases,\ndocuments and\ntraining material" },
  ],
  banner: "Manuals and training are kept up to date as the portal changes",
} as const

/** Weeks are from the start of the assignment, as in the RFP's schedule of deliverables. */
export const TIMELINE = {
  titleRight: "Implementation Timeline: Go-Live in Two Releases",
  highlight: "30 weeks",
  subtitle: "from start to full go-live, in two releases",
  weeks: ["Week 4", "Week 8", "Weeks 19–21", "Week 22", "Weeks 27–29", "Week 30", "Weeks 31–32"],
  cards: [
    { role: "Agency", title: "Study", note: "Requirements\nstudy" },
    { role: "Agency", title: "Design", note: "Prototype,\ntechnical design\nand setup" },
    { role: "Agency", title: "Build\nRelease 1", note: "Development,\nsystem and\nacceptance testing" },
    { role: "Agency + KCTU", title: "Go-Live\nRelease 1", note: "First release\nin production" },
    { role: "Agency", title: "Build\nRelease 2", note: "Development,\nsystem and\nacceptance testing" },
    { role: "Agency + KCTU", title: "Go-Live\nRelease 2", note: "Second release\nin production" },
    { role: "Agency", title: "Handover", note: "Manual, training,\nproject plan and\nlicence report" },
  ],
  banner: "36 months of operations and maintenance after go-live",
  footnote: "Weeks are counted from the start of the assignment",
} as const

export const UDYAM_SIGNIN = {
  titleRight: "Integrations: One Login with Udyam",
  highlight: "Real-time",
  subtitle: "two-way API with the Government of India’s Udyam Portal",
  cards: [
    { role: "MSME", title: "Open the Portal", note: "Register or log in with\nUdyam Registration\nNumber" },
    { role: "Portal + Udyam", title: "Check with Udyam", note: "Real-time identity\nand login validation" },
    { role: "Portal", title: "Verify by OTP", note: "Registered mobile\nnumber retrieved\nfrom Udyam" },
    { role: "Portal", title: "Bring in Data", note: "Map, validate and\nmigrate relevant\nMSME information" },
  ],
  screens: { sample: "Illustrative screens",
    login: ["Log in with Udyam", "UDYAM-KR-XX-XXXXXXX", "Send OTP"],
    otp: ["Enter the OTP", "Sent to the mobile number registered in Udyam", "Verify"],
    profile: { title: "Profile filled", rows: [["Enterprise", "Sample Engineering"], ["Category", "Micro"], ["District", "Bengaluru"]] } },
} as const

export const TWO_WAY = {
  titleRight: "Integrations: Two-Way Data Exchange",
  highlight: "Two-way",
  subtitle: "flow of information for validation and data exchange",
  udyam: { title: "Udyam Portal", note: "Government of India", points: ["Registration validation", "Mobile number for OTP", "Data mapping and migration"] },
  portal: { title: "Karnataka MSME Portal", note: "Government of Karnataka", points: ["Login validation", "Profile creation from Udyam data", "Information exchange"] },
  apiLink: "Two-way\nAPI",
  banner: "Two-way, real-time integration for MSME login validation",
} as const

export const PLATFORMS = {
  titleRight: "Integrations: Central and State Platforms",
  highlight: "One portal",
  subtitle: "that leads MSMEs to other government services",
  hub: "Karnataka MSME Portal",
  targets: [
    { title: "Central\nGovernment", note: "Links to relevant MSME\nschemes and services" },
    { title: "Karnataka\nGovernment", note: "Links to relevant State\nschemes and services" },
    { title: "Micro-Scheme\nPortals", note: "Links to specific schemes,\nas required" },
    { title: "Udyam MSME\nDashboard", note: "Developed by CSG; pulls\nUdyam data by API for\nKarnataka MSME statistics" },
  ],
  banner: "Linked as needed: not every portal requires live API integration",
  servicesTitle: "Also connected",
  services: ["SMS, email and WhatsApp", "e-Sign and DSC, if required", "Maps and payments, if needed", "iPGRS for grievances", "Social media"],
} as const

export const GAINS = {
  titleRight: "Integrations: What MSMEs Gain",
  highlight: "Single",
  subtitle: "integrated and simpler service experience",
  before: "Without integration",
  after: "With the portal",
  cards: [
    { title: "Verified Identity", before: "Prove who you are for each service", after: "Confirmed using Udyam" },
    { title: "No Re-typing", before: "Type the same details again and again", after: "MSME data retrieved and reused" },
    { title: "Faster Onboarding", before: "Long registration forms", after: "Reduced data entry" },
    { title: "Scheme Access", before: "Search several websites", after: "Central and State schemes from one portal" },
    { title: "One Place", before: "Information spread across portals", after: "Government information, services and resources together" },
  ],
} as const

export const AI_ASK = {
  titleRight: "AI Assistant: Open It, Pick a Language and Ask",
  highlight: "24/7",
  subtitle: "guidance in English or Kannada on schemes and services",
  sample: "Illustrative screens",
  open: { title: "1. Open the Assistant", web: "Karnataka MSME Portal", webAsk: "Ask the assistant", whatsapp: "MSME Assistant on WhatsApp", hello: "Hello! How can I help?" },
  language: { title: "2. Select a Language", prompt: "Choose your language", options: ["English", "ಕನ್ನಡ (Kannada)"] },
  ask: { title: "3. Ask a Question", prompt: "Ask about", topics: ["Government schemes", "Policies and guidelines", "Subsidies and incentives", "Loans and financing", "Registration and portal services"], input: "Type your question…" },
} as const

export const AI_EXAMPLE = {
  titleRight: "AI Assistant: From a Question to Scheme Options",
  highlight: "Example",
  subtitle: "a question, and the schemes it leads to",
} as const

export const AI_GUIDE = {
  titleRight: "AI Assistant: Understands, Guides and Follows Up",
  highlight: "Step-by-step",
  subtitle: "help that remembers the conversation",
  sample: "Illustrative screens",
  understand: { title: "4. Understands and Responds", ask: "What is CGTMSE?", answer: "A credit guarantee that supports collateral-free loans for eligible MSMEs.", files: ["Guidelines (PDF)", "Application form link", "Explainer video"], note: "Common questions get ready answers, from scheme information, FAQs and portal content" },
  guide: { title: "5. Step-by-Step Guidance", ask: "How do I track my application?", steps: ["Log in to the portal", "Open My Applications", "Select it to see the status"], also: "Also guides:", topics: ["MSME profile", "Finding a scheme", "Loan or subsidy"] },
  resume: { title: "6. Continue Later", welcome: "Welcome back. Last time you asked about schemes for machinery. Shall we continue?", reply: "Yes. Which one needs no collateral?", rate: "Rate this answer", note: "Context is kept across sessions" },
  banner: "Guidance on policies, schemes and programmes",
} as const

export const AI_EXPECT = {
  titleRight: "AI Assistant: What MSMEs Can Expect",
  highlight: "Guidance only",
  subtitle: "what the assistant can and cannot do",
  cards: [
    { title: "24/7 Help", note: "Virtual assistance\nat any time" },
    { title: "Two Channels", note: "Website chatbot and\nWhatsApp chatbot" },
    { title: "Bilingual", note: "English and Kannada,\nboth required" },
    { title: "Rich Replies", note: "Links, images\nand videos" },
    { title: "Feedback", note: "User feedback, ratings\nand chatbot analytics" },
    { title: "Secure", note: "Secure authentication\nand data privacy" },
  ],
  limitsTitle: "Guidance only. The assistant does not:",
  limits: ["Approve loans, subsidies or applications", "Confirm your eligibility", "Submit applications for you", "Reply in languages other than English and Kannada"],
  outcome: "Faster guidance, better scheme discovery and a simpler MSME experience",
} as const

export const DIVIDERS = {
  "topic-about": { title: "About the Portal", line: "What MSMEs need, how we assess it, and the ecosystem" },
  "topic-benefits": { title: "Benefits and MSME Journey", line: "What MSMEs gain and how they use the portal" },
  "topic-cms": { title: "Content Management", line: "Publishing, microsites and content tools" },
  "topic-registration": { title: "Registration and Profile", line: "Sign-up and secure access" },
  "topic-profile": { title: "MSME Business Profile", line: "Details, verification, activation and discovery" },
  "topic-services": { title: "MSME Central Service Hub", line: "One place for support, policies, learning and resources" },
  "topic-schemes": { title: "Government Schemes", line: "Publishing, search, eligibility and application" },
  "topic-finance": { title: "Access to Finance", line: "Finance options, loan requests and partner banks" },
  "topic-linkages": { title: "BDSP Marketplace", line: "Find, compare and hire business service providers" },
  "topic-ramp": { title: "RAMP Programme", line: "Interventions, targets and proposals" },
  "topic-funds": { title: "RAMP: Fund Tracking", line: "Targets, funds, expenditure and certificates" },
  "topic-events": { title: "RAMP: Events and Training", line: "Plan, publish and join events, workshops and training" },
  "topic-tools": { title: "Dynamic Forms", line: "Build, publish and analyse applications and surveys" },
  "topic-grievance": { title: "Feedback and Grievance Redressal", line: "Share suggestions, or raise a grievance through iPGRS" },
  "topic-dpr": { title: "AI-Based DPR", line: "Project reports prepared with AI assistance" },
  "topic-plan": { title: "Implementation Plan", line: "Timeline, deployment, service levels and ongoing support" },
  "topic-appendix": { title: "Appendix", line: "Detailed single-page views for reference" },
  "topic-connect": { title: "SME Connect", line: "Buyers post what they need, suppliers and partners respond" },
  "topic-brand": { title: "Brand Karnataka", line: "Take Karnataka’s products to national and global markets" },
  "topic-awards": { title: "MSME Awards", line: "Recognise and promote high-performing MSMEs" },
  "topic-circular": { title: "Circular Economy", line: "One MSME’s waste becomes another business’s resource" },
  "topic-directories": { title: "Business Directories", line: "Find anchor units, suppliers and exporters across Karnataka" },
  "topic-assistant": { title: "AI Virtual Assistant", line: "Guidance for MSMEs in English and Kannada" },
  "topic-integrations": { title: "Government Integrations", line: "Udyam and other Central and State platforms" },
  "topic-notifications": { title: "Notifications and Communication", line: "Alerts, announcements and marketing collateral" },
  "topic-admin": { title: "Administration", line: "Roles, reports and dashboards" },
  "topic-security": { title: "Security and Operations", line: "Security testing, uptime and platform upkeep" },
} as const

export type DividerId = keyof typeof DIVIDERS

export const ALERTS = {
  titleRight: "Notifications: Alerts from Every Module",
  highlight: "Real-time",
  subtitle: "alerts from across the portal to the right users",
  cards: [
    { title: "Something Happens", note: "In any module", points: ["New scheme announcement", "Application submitted", "Application approved or rejected", "Event published", "Compliance deadline approaching"] },
    { title: "Portal Creates\nan Alert", note: "By notification rules", points: ["Event-based triggers", "User and role targeting", "Message templates"] },
    { title: "Users Receive It", note: "MSMEs and stakeholders", points: ["Relevant alerts", "Reminders", "Detailed information"] },
  ],
} as const

export const CHANNELS = {
  titleRight: "Notifications: SMS, WhatsApp and Email",
  highlight: "3 channels",
  subtitle: "with message templates and bulk sending",
  cards: [
    { title: "SMS", note: "Alerts and\nreminders" },
    { title: "WhatsApp", note: "Critical updates,\nwith templates per\nnotification type" },
    { title: "Email", note: "Detailed updates,\nwith email\ntemplates" },
  ],
  banner: "WhatsApp and email: one-to-one and bulk messaging",
  from: "KCTU / Dept", fromText: "sends one alert", to: "MSME", toText: "receives it on any of the three",
  sample: "Illustrative screens",
  sender: "Karnataka MSME Portal",
  sms: "New scheme information is available on the Karnataka MSME Portal. Log in to view eligibility.",
  chat: "A new government scheme has been published. View details, eligibility conditions and application guidelines.",
  chatButton: "View scheme",
  subject: "New scheme information available",
  mail: "A new government scheme has been published on the Karnataka MSME Portal. View scheme details, eligibility conditions and application guidelines.",
} as const

export const LIBRARY = {
  titleRight: "Notifications: Documents and Media Library",
  highlight: "One place",
  subtitle: "for marketing collateral and official documents",
  sample: "Illustrative screen",
  search: "Search documents, orders and media…",
  tabs: ["All", "Government Orders", "Tenders", "Meeting Minutes", "Scheme Documents", "Photo Gallery", "Videos"],
  files: [
    { name: "Circular on cluster support", type: "Government Orders · orders and circulars", tag: "Version 2" },
    { name: "Tender: training agency", type: "Tenders · open, closed and upcoming", tag: "Open" },
    { name: "Advisory board meeting", type: "Meeting Minutes · Directorate officers only, not public", tag: "Officers only" },
    { name: "ZED scheme brochure", type: "Scheme Documents · documents and brochures", tag: "Version 3" },
    { name: "Workshop photos, Mysuru", type: "Photo Gallery · photos and galleries", tag: "24 photos" },
    { name: "Programme highlights", type: "Videos · videos and promotional material", tag: "3 min" },
  ],
  note: "Version history and quick search for every file",
} as const

export const RECORDS = {
  titleRight: "Notifications: Publish, Search and Keep Records",
  highlight: "Quick search",
  subtitle: "and version history for all managed content",
  cards: [
    { role: "KCTU / Dept", title: "Upload", note: "Documents, photos\nand videos, with\norganisation and\nmetadata" },
    { role: "KCTU / Dept", title: "Publish", note: "Announcements on\nschemes, events\nand news" },
    { role: "Users", title: "Search", note: "Quick search and\nretrieval of\ndocuments" },
    { role: "Portal", title: "Track Versions", note: "Version history for\ndocuments and\ncollateral" },
  ],
  groupsTitle: "Communities and channels",
  sample: "Illustrative",
  groups: [["Sector", "Food processing"], ["District", "Mysuru"], ["Cluster", "Peenya industrial area"]],
  join: "Join",
} as const

/** Release labels taken from the release plan table in the RFP. */
export const RELEASE_TAGS = {
  ramptargets: "District tracking: Release 2",
  rampsteps: "District tracking: Release 2",
  dprflow: "Release 2 as per RFP",
  fundrelease: "Release 2 as per RFP",
  fundspend: "Release 2 as per RFP",
  fundview: "Release 2 as per RFP",
  exattend: "Release 2 as per RFP",
  exafter: "Release 2 as per RFP",
  exrecords: "Release 2 as per RFP",
  aiask: "Release 2 as per RFP",
  twoway: "Release 2 as per RFP",
  aiexample: "Release 2 as per RFP",
  aiguide: "Release 2 as per RFP",
  aiexpect: "Release 2 as per RFP",
  evplan: "Release 2 as per RFP",
  evpublish: "Release 2 as per RFP",
  evjoin: "Release 2 as per RFP",
  propsubmit: "Release 2 as per RFP",
  propverify: "Release 2 as per RFP",
  proporder: "Release 2 as per RFP",
  bkwhy: "Release 2 as per RFP",
  bkcycle: "Release 2 as per RFP",
  bktools: "Release 2 as per RFP",
  awsetup: "Release 2 as per RFP",
  awapply: "Release 2 as per RFP",
  awjudge: "Release 2 as per RFP",
  awreport: "Release 2 as per RFP",
  ceidea: "Release 2 as per RFP",
  celist: "Release 2 as per RFP",
  cerecycler: "Release 2 as per RFP",
  cemonitor: "Release 2 as per RFP",
  access: "Release 2 as per RFP",
  regmsme: "Release 2 as per RFP",
  regothers: "Release 2 as per RFP",
  regofficers: "Release 2 as per RFP",
  regsecurity: "Release 2 as per RFP",
  products: "Release 2 as per RFP",
  productshow: "Release 2 as per RFP",
  udyam: "Release 2 as per RFP",
  proposal: "Release 2 as per RFP",
  execution: "Release 2 as per RFP",
  tracker: "Release 2 as per RFP",
  conwho: "Release 2 as per RFP",
  conflow: "Release 2 as per RFP",
  conresults: "Release 2 as per RFP",
  conrules: "Release 2 as per RFP",
  bdspjoin: "Release 2 as per RFP",
  bdspuse: "Release 2 as per RFP",
  bdsprank: "Release 2 as per RFP",
  finfind: "Loan applications: Release 2",
  finapply: "Release 2 as per RFP",
  finafter: "Release 2 as per RFP",
  dirintro: "Release 2 as per RFP",
  dirpairs: "Release 2 as per RFP",
  dirjoin: "Release 2 as per RFP",
  dirsearch: "Release 2 as per RFP",
  diradmin: "Release 2 as per RFP",
  schemesearch: "Eligibility search: Release 2",
  schemematch: "Eligibility search: Release 2",
  insights: "Portal dashboard: Release 2",
  dstate: "Portal dashboard: Release 2",
  ddistrict: "Portal dashboard: Release 2",
  mybiz: "Release 2 as per RFP",
  mscheme: "Eligibility search: Release 2",
  mloan: "Release 2 as per RFP",
  mmobile: "Assistant: Release 2",
} as const

export type SlideId = "title" | "asneeds" | "asapproach" | "asleading" | "assessment" | "ecomap" | "ecogov" | "ecopeople" | "ecosystem" | "benefits" | "bengets" | "journey" | "cms" | "cmswrite" | "cmsflow" | "cmscontent" | "cmstools" | "access" | "regmsme" | "regothers" | "regofficers" | "regsecurity" | "profile" | "profcreate" | "profverify" | "profmanage" | "hub" | "hubfirst" | "hubsecond" | "hubgrow" | "hubuse" | "schemes" | "schemepublish" | "schemesearch" | "schemematch" | "schemelist" | "finance" | "finfind" | "fincredit" | "finapply" | "finafter" | "bdsp" | "bdspjoin" | "bdspuse" | "bdsprank" | "connect" | "conwho" | "conflow" | "conresults" | "conrules" | "directories" | "dirintro" | "dirpairs" | "dirjoin" | "dirsearch" | "diradmin" | "ceidea" | "celist" | "cerecycler" | "cemonitor" | "circular" | "awsetup" | "awapply" | "awjudge" | "awreport" | "awards" | "bkwhy" | "bkcycle" | "bktools" | "brand" | "products" | "productshow" | "rampall" | "rampoffer" | "rampbuild" | "ramptargets" | "rampsteps" | "ramp" | "propsubmit" | "propverify" | "proporder" | "proposal" | "evplan" | "evpublish" | "evjoin" | "events" | "exattend" | "exafter" | "exrecords" | "execution" | "fundrelease" | "fundspend" | "fundview" | "tracker" | "formbuild" | "formadapt" | "formcollect" | "forms" | "fbgive" | "fbraise" | "fblearn" | "grievance" | "dprwhen" | "dprflow" | "dprfit" | "dpr" | "assistant" | "integrations" | "notifications" | "admin" | "roles" | "insights" | "security" | "operations" | "timeline" | "udyam" | "twoway" | "platforms" | "gains" | DividerId | "alerts" | "channels" | "library" | "records" | "aiask" | "aiexample" | "aiguide" | "aiexpect" | "thanks" | "aidelivery" | "golive" | "promises" | "growth" | "meet" | "mhome" | "mybiz" | "mscheme" | "mloan" | "mmobile" | "dstate" | "ddistrict" | "releases" | "support"

export const SLIDES: { id: SlideId; label: string; beats: number }[] = [
  { id: "title", label: "Karnataka MSME Portal", beats: 3 },
  { id: "topic-about", label: "Topic: About the Portal", beats: 1 },
  { id: "asneeds", label: "What MSMEs Need Today", beats: 7 },
  { id: "asapproach", label: "Our Assessment Approach", beats: 8 },
  { id: "asleading", label: "What Leading Portals Offer", beats: 5 },
  { id: "ecomap", label: "The Complete Ecosystem", beats: 7 },
  { id: "ecogov", label: "Ecosystem: Who Runs It", beats: 4 },
  { id: "ecopeople", label: "Ecosystem: Who Takes Part", beats: 6 },
  { id: "topic-benefits", label: "Topic: Benefits and MSME Journey", beats: 1 },
  { id: "bengets", label: "Benefits: What MSMEs Get", beats: 6 },
  { id: "journey", label: "MSME Journey", beats: 9 },
  { id: "topic-cms", label: "Topic: Content Management", beats: 1 },
  { id: "cmswrite", label: "Content: We Write It", beats: 6 },
  { id: "cmsflow", label: "Content: Publishing", beats: 7 },
  { id: "cmscontent", label: "Content: What Is Published", beats: 3 },
  { id: "cmstools", label: "Content: Editor Tools", beats: 4 },
  { id: "mhome", label: "Sample: Home Page", beats: 4 },
  { id: "topic-registration", label: "Topic: Registration and Profile", beats: 1 },
  { id: "regmsme", label: "Registration: MSMEs", beats: 7 },
  { id: "regothers", label: "Registration: Partners", beats: 3 },
  { id: "regofficers", label: "Registration: Officers", beats: 3 },
  { id: "regsecurity", label: "Registration: One Safe Login", beats: 4 },
  { id: "topic-profile", label: "Topic: MSME Business Profile", beats: 1 },
  { id: "profcreate", label: "Profile: Create & Complete", beats: 6 },
  { id: "profverify", label: "Profile: Verify & Activate", beats: 4 },
  { id: "profmanage", label: "Profile: Manage & Grow", beats: 5 },
  { id: "mybiz", label: "Sample: My Business", beats: 3 },
  { id: "topic-services", label: "Topic: Services for MSMEs", beats: 1 },
  { id: "hubfirst", label: "Hub: Policies and Rules", beats: 4 },
  { id: "hubsecond", label: "Hub: Government Help", beats: 4 },
  { id: "hubgrow", label: "Hub: Grow Your Business", beats: 5 },
  { id: "hubuse", label: "Hub: How MSMEs Use It", beats: 6 },
  { id: "topic-schemes", label: "Topic: Government Schemes", beats: 1 },
  { id: "schemepublish", label: "Schemes: Publishing", beats: 4 },
  { id: "schemesearch", label: "Schemes: Search & Filter", beats: 4 },
  { id: "schemematch", label: "Schemes: Match to Application", beats: 5 },
  { id: "mscheme", label: "Sample: Scheme Search", beats: 3 },
  { id: "schemelist", label: "Schemes: What MSMEs Find", beats: 6 },
  { id: "topic-finance", label: "Topic: Access to Finance", beats: 1 },
  { id: "finfind", label: "Finance: Find a Loan", beats: 4 },
  { id: "fincredit", label: "Finance: Check Your Credit", beats: 4 },
  { id: "finapply", label: "Finance: Apply for a Loan", beats: 6 },
  { id: "mloan", label: "Sample: Loan Application", beats: 3 },
  { id: "finafter", label: "Finance: After You Apply", beats: 6 },
  { id: "topic-linkages", label: "Topic: Business Linkages and Promotion", beats: 1 },
  { id: "bdspjoin", label: "BDSP: Empanelment", beats: 7 },
  { id: "bdspuse", label: "BDSP: Find and Use", beats: 7 },
  { id: "bdsprank", label: "BDSP: Ranking & Outcomes", beats: 4 },
  { id: "topic-connect", label: "Topic: SME Connect", beats: 1 },
  { id: "conwho", label: "SME Connect: Who", beats: 4 },
  { id: "conflow", label: "SME Connect: Flow", beats: 8 },
  { id: "conrules", label: "SME Connect: Rules", beats: 4 },
  { id: "conresults", label: "SME Connect: Examples", beats: 4 },
  { id: "topic-directories", label: "Topic: Business Directories", beats: 1 },
  { id: "dirintro", label: "Directories: Overview", beats: 5 },
  { id: "dirpairs", label: "Directories: Buyers & Suppliers", beats: 5 },
  { id: "dirjoin", label: "Directories: Get Listed as Exporter", beats: 7 },
  { id: "dirsearch", label: "Directories: Search", beats: 4 },
  { id: "diradmin", label: "Directories: Admin & Reports", beats: 5 },
  { id: "topic-circular", label: "Topic: Circular Economy", beats: 1 },
  { id: "ceidea", label: "Circular Economy: The Idea", beats: 5 },
  { id: "celist", label: "Circular Economy: Listing Waste", beats: 4 },
  { id: "cerecycler", label: "Circular Economy: Recycler Journey", beats: 7 },
  { id: "cemonitor", label: "Circular Economy: Monitoring", beats: 4 },
  { id: "topic-awards", label: "Topic: MSME Awards", beats: 1 },
  { id: "awsetup", label: "Awards: Setting Up", beats: 3 },
  { id: "awapply", label: "Awards: Applying", beats: 5 },
  { id: "awjudge", label: "Awards: Choosing Winners", beats: 7 },
  { id: "awreport", label: "Awards: Reports & Impact", beats: 4 },
  { id: "topic-brand", label: "Topic: Brand Karnataka", beats: 1 },
  { id: "bkwhy", label: "Brand Karnataka: Why", beats: 4 },
  { id: "bkcycle", label: "Brand Karnataka: Promotion Cycle", beats: 8 },
  { id: "bktools", label: "Brand Karnataka: Tools & Outcomes", beats: 5 },
  { id: "products", label: "Brand Karnataka: Listing a Product", beats: 6 },
  { id: "productshow", label: "Brand Karnataka: Showcase", beats: 4 },
  { id: "topic-ramp", label: "Topic: RAMP Programme", beats: 1 },
  { id: "rampall", label: "RAMP: All Interventions", beats: 7 },
  { id: "rampoffer", label: "RAMP: Four in Detail", beats: 6 },
  { id: "rampbuild", label: "RAMP: Programme Structure", beats: 7 },
  { id: "ramptargets", label: "RAMP: Targets", beats: 4 },
  { id: "rampsteps", label: "RAMP: Setup Steps", beats: 9 },
  { id: "propsubmit", label: "Proposals: Submitting", beats: 5 },
  { id: "propverify", label: "Proposals: DIC Verification", beats: 5 },
  { id: "proporder", label: "Proposals: Work Order", beats: 6 },
  { id: "topic-events", label: "Topic: RAMP Events and Training", beats: 1 },
  { id: "evplan", label: "Events: Planning", beats: 5 },
  { id: "evpublish", label: "Events: Publishing", beats: 5 },
  { id: "evjoin", label: "Events: Registering", beats: 5 },
  { id: "exattend", label: "Execution: Attendance", beats: 6 },
  { id: "exafter", label: "Execution: Certificates & Feedback", beats: 4 },
  { id: "exrecords", label: "Execution: Records & Reports", beats: 5 },
  { id: "topic-funds", label: "Topic: RAMP Fund Tracking", beats: 1 },
  { id: "fundrelease", label: "Funds: Request to District", beats: 6 },
  { id: "fundspend", label: "Funds: Spending & Approval", beats: 6 },
  { id: "fundview", label: "Funds: At a Glance", beats: 4 },
  { id: "topic-tools", label: "Topic: Dynamic Forms", beats: 1 },
  { id: "formbuild", label: "Forms: Building", beats: 4 },
  { id: "formadapt", label: "Forms: Adapting", beats: 4 },
  { id: "formcollect", label: "Forms: Publish & Analyse", beats: 5 },
  { id: "topic-grievance", label: "Topic: Feedback and Grievance", beats: 1 },
  { id: "fbgive", label: "Feedback: Giving", beats: 4 },
  { id: "fbraise", label: "Grievance: Through iPGRS", beats: 5 },
  { id: "fblearn", label: "Feedback: What We Learn", beats: 3 },
  { id: "topic-dpr", label: "Topic: AI-Based DPR", beats: 1 },
  { id: "dprwhen", label: "DPR: Releases", beats: 3 },
  { id: "dprflow", label: "DPR: From Details to Report", beats: 7 },
  { id: "dprfit", label: "DPR: Standards & Outcomes", beats: 4 },
  { id: "topic-assistant", label: "Topic: AI Virtual Assistant", beats: 1 },
  { id: "aiask", label: "AI Assistant: Ask", beats: 4 },
  { id: "aiexample", label: "AI Assistant: Example", beats: 8 },
  { id: "aiguide", label: "AI Assistant: Guidance", beats: 5 },
  { id: "mmobile", label: "Sample: Mobile and Assistant", beats: 3 },
  { id: "aiexpect", label: "AI Assistant: What to Expect", beats: 4 },
  { id: "topic-integrations", label: "Topic: Government Integrations", beats: 1 },
  { id: "udyam", label: "Login with Udyam", beats: 5 },
  { id: "twoway", label: "Two-Way Integrations", beats: 4 },
  { id: "platforms", label: "Connected Platforms", beats: 6 },
  { id: "gains", label: "Integration Benefits", beats: 6 },
  { id: "topic-notifications", label: "Topic: Notifications", beats: 1 },
  { id: "alerts", label: "Notifications: Alerts", beats: 4 },
  { id: "channels", label: "Notifications: Channels", beats: 4 },
  { id: "library", label: "Notifications: Library", beats: 3 },
  { id: "records", label: "Notifications: Records", beats: 6 },
  { id: "topic-admin", label: "Topic: Administration", beats: 1 },
  { id: "roles", label: "Roles & Access", beats: 9 },
  { id: "insights", label: "Dashboards & Reports", beats: 7 },
  { id: "dstate", label: "Sample: State Dashboard", beats: 4 },
  { id: "ddistrict", label: "Sample: District Dashboard", beats: 3 },
  { id: "topic-security", label: "Topic: Security and Operations", beats: 1 },
  { id: "security", label: "Security & VAPT", beats: 8 },
  { id: "operations", label: "Platform Operations", beats: 7 },
  { id: "topic-plan", label: "Topic: Implementation Plan", beats: 1 },
  { id: "timeline", label: "Implementation Timeline", beats: 9 },
  { id: "releases", label: "Delivery: What Each Release Has", beats: 4 },
  { id: "aidelivery", label: "Delivery: AI in Our Work", beats: 6 },
  { id: "golive", label: "Delivery: Build to Live", beats: 3 },
  { id: "support", label: "Delivery: Training & Support", beats: 6 },
  { id: "promises", label: "Delivery: Service Levels", beats: 3 },
  { id: "growth", label: "Delivery: Growth Targets", beats: 3 },
  { id: "meet", label: "Delivery: How We Meet Them", beats: 3 },
  { id: "thanks", label: "Thank You", beats: 1 },
  { id: "topic-appendix", label: "Topic: Appendix", beats: 1 },
  { id: "assessment", label: "Appendix: Current-State Assessment", beats: 3 },
  { id: "ecosystem", label: "Appendix: Ecosystem & Governance", beats: 4 },
  { id: "notifications", label: "Appendix: Notifications & Collateral", beats: 5 },
  { id: "assistant", label: "Appendix: AI Virtual Assistant", beats: 5 },
  { id: "integrations", label: "Appendix: Government Integrations", beats: 5 },
  { id: "admin", label: "Appendix: Administration & Operations", beats: 5 },
  { id: "access", label: "Appendix: Registration & Secure Access", beats: 4 },
  { id: "schemes", label: "Appendix: Government Schemes", beats: 5 },
  { id: "directories", label: "Appendix: Business Directories", beats: 5 },
  { id: "circular", label: "Appendix: Circular Economy", beats: 5 },
  { id: "awards", label: "Appendix: MSME Awards", beats: 5 },
  { id: "brand", label: "Appendix: Brand Karnataka", beats: 5 },
  { id: "ramp", label: "Appendix: RAMP Programme Setup", beats: 5 },
  { id: "proposal", label: "Appendix: IA Proposal & Work Order", beats: 5 },
  { id: "events", label: "Appendix: Events & Training", beats: 5 },
  { id: "execution", label: "Appendix: Event Execution", beats: 5 },
  { id: "tracker", label: "Appendix: Physical & Financial Tracker", beats: 5 },
  { id: "forms", label: "Appendix: Dynamic Forms & Surveys", beats: 5 },
  { id: "grievance", label: "Appendix: Feedback & Grievance", beats: 5 },
  { id: "dpr", label: "Appendix: AI-Based DPR", beats: 5 },
  { id: "benefits", label: "Appendix: Benefits for MSMEs", beats: 4 },
  { id: "cms", label: "Appendix: Content Management & Microsites", beats: 4 },
  { id: "profile", label: "Appendix: MSME Business Profile", beats: 4 },
  { id: "hub", label: "Appendix: MSME Central Service Hub", beats: 4 },
  { id: "finance", label: "Appendix: Access to Finance", beats: 5 },
  { id: "bdsp", label: "Appendix: BDSP Marketplace", beats: 5 },
  { id: "connect", label: "Appendix: SME Connect", beats: 5 },
]

/** One illustrative business followed through the Government Schemes slides. */
export const SCHEME_STORY = {
  business: "A small food unit in Mysuru needs a new packing machine",
  question: "“Which scheme can help us?”",
  steps: [
    "Officials publish schemes on the portal",
    "The food unit searches and narrows the list",
    "The portal shows schemes that may fit the unit",
    "This is what the food unit sees",
    "The unit knows its options and applies on the official portal",
  ],
} as const

export const FINANCE_STORY = {
  business: SCHEME_STORY.business,
  question: "“Where can we get a loan for the machine?”",
  steps: [
    "The food unit looks for equipment finance for its machine",
    "The unit checks its credit report before applying",
    "The unit sends one request to the banks it chooses",
    "This is what the food unit fills in",
    "The chosen banks get the request and contact the unit",
  ],
} as const

export const CONNECT_STORY = {
  business: SCHEME_STORY.business,
  question: "“If we can pack more, who will buy from us?”",
  steps: [
    "The food unit joins as a verified supplier",
    "A buyer posts a need; the unit gets an alert and responds",
    "Only verified profiles take part, and every reply is recorded",
    "The unit has a new way to reach buyers",
  ],
} as const

export const BDSP_STORY = {
  business: SCHEME_STORY.business,
  question: "“Who can help us get FSSAI certification?”",
  steps: [
    "A certification consultant applies and is verified",
    "The food unit compares providers and sends a request",
    "The unit’s rating feeds the consultant’s rank",
  ],
} as const

/** Separators that open with the story's question. */
export const DIVIDER_STORIES: Partial<Record<DividerId, { business: string; question: string }>> = {
  "topic-schemes": SCHEME_STORY,
  "topic-finance": FINANCE_STORY,
  "topic-linkages": BDSP_STORY,
  "topic-connect": CONNECT_STORY,
}
