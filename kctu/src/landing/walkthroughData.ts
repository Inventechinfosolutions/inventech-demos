export type RoleKey = "owner" | "partner" | "officer"

export interface WalkthroughStep {
  num: string
  icon: string
  title: string
  summary: string
  benefits: string[]
  url: string
  actionLabel: string
  actionTarget: string
}

export interface WalkthroughRole {
  key: RoleKey
  index: number
  label: string
  shortLabel: string
  badge: string
  icon: string
  subtitle: string
  steps: [WalkthroughStep, WalkthroughStep, WalkthroughStep]
}

export const walkthroughCopy = {
  eyebrow: "How the portal works|ಪೋರ್ಟಲ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
  heading: "Built for every role|ಪ್ರತಿ ಪಾತ್ರಕ್ಕೂ ರೂಪಿಸಲಾಗಿದೆ",
  description:
    "Choose your role and scroll to see how the Karnataka MSME Portal guides you from onboarding to real outcomes.|ನಿಮ್ಮ ಪಾತ್ರ ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ನೋಂದಣಿಯಿಂದ ಫಲಿತಾಂಶದವರೆಗೆ ಕರ್ನಾಟಕ ಎಂಎಸ್‌ಎಂಇ ಪೋರ್ಟಲ್ ಹೇಗೆ ನೆರವಾಗುತ್ತದೆ ಎಂದು ನೋಡಿ.",
  roleAriaLabel: "Select portal role|ಪೋರ್ಟಲ್ ಪಾತ್ರ ಆಯ್ಕೆಮಾಡಿ",
  stepsAriaLabel: "Walkthrough steps|ಮಾರ್ಗದರ್ಶನ ಹಂತಗಳು",
  stepLabel: "Step|ಹಂತ",
  prev: "Previous|ಹಿಂದಿನ",
  next: "Next|ಮುಂದೆ",
  getStarted: "Get Started|ಆರಂಭಿಸಿ",
  playTour: "Play Guided Tour|ಮಾರ್ಗದರ್ಶಿ ವೀಕ್ಷಿಸಿ",
  scrollHint: "Scroll to animate steps|ಹಂತಗಳನ್ನು ನೋಡಲು ಸ್ಕ್ರಾಲ್ ಮಾಡಿ",
  previewNote: "Interactive portal preview|ಸಂವಾದಾತ್ಮಕ ಪೋರ್ಟಲ್ ಮಾದರಿ",
  portalName: "Karnataka MSME Portal|ಕರ್ನಾಟಕ ಎಂಎಸ್‌ಎಂಇ ಪೋರ್ಟಲ್",
  deptLabel: "Industries & Commerce · KCTU|ಕೈಗಾರಿಕೆ ಮತ್ತು ವಾಣಿಜ್ಯ · ಕೆಸಿಟಿಯು",
} as const

export const walkthroughRoles: [WalkthroughRole, WalkthroughRole, WalkthroughRole] = [
  {
    key: "owner",
    index: 0,
    label: "Business Owner|ಉದ್ಯಮಿ",
    shortLabel: "Business Owner|ಉದ್ಯಮಿ",
    badge: "MSME Unit|ಎಂಎಸ್‌ಎಂಇ ಘಟಕ",
    icon: "user-round",
    subtitle:
      "Register with Udyam, discover schemes and finance, and track every request in one place.|ಉದ್ಯಮ್ ಮೂಲಕ ನೋಂದಾಯಿಸಿ, ಯೋಜನೆ ಹಾಗೂ ಸಾಲ ಹುಡುಕಿ ಮತ್ತು ಪ್ರತಿಯೊಂದು ಅರ್ಜಿಯ ಪ್ರಗತಿ ಗಮನಿಸಿ.",
    steps: [
      {
        num: "01",
        icon: "badge-check",
        title: "Register with Udyam|ಉದ್ಯಮ್ ನೋಂದಣಿ",
        summary:
          "Verify your Udyam number with OTP and complete your enterprise profile to unlock tailored services.|ನಿಮ್ಮ ಉದ್ಯಮ್ ಸಂಖ್ಯೆಯನ್ನು ಒಟಿಪಿಯಿಂದ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸೂಕ್ತ ಸೇವೆಗಳನ್ನು ಪಡೆಯಲು ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ.",
        benefits: [
          "Instant Udyam lookup|ತ್ವರಿತ ಉದ್ಯಮ್ ಪರಿಶೀಲನೆ",
          "One business profile|ಒಂದೇ ಉದ್ಯಮ ಪ್ರೊಫೈಲ್",
          "District DIC link|ಜಿಲ್ಲಾ ಕೇಂದ್ರ ಸಂಪರ್ಕ",
        ],
        url: "msme.karnataka.gov.in/register",
        actionLabel: "Registration guide|ನೋಂದಣಿ ಮಾರ್ಗದರ್ಶಿ",
        actionTarget: "svc10",
      },
      {
        num: "02",
        icon: "compass",
        title: "Discover opportunities|ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಿ",
        summary:
          "Explore schemes like PMEGP, CGTMSE, ZED and LEAN, prepare a project report, and connect with verified buyers.|PMEGP, CGTMSE, ZED ಮತ್ತು LEAN ಯೋಜನೆಗಳನ್ನು ಹೋಲಿಸಿ, ಯೋಜನಾ ವರದಿ ಸಿದ್ಧಪಡಿಸಿ ಮತ್ತು ಖರೀದಿದಾರರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
        benefits: [
          "Eligible scheme matches|ಅರ್ಹ ಯೋಜನೆ ಹೊಂದಾಣಿಕೆ",
          "Loan & AI DPR guides|ಸಾಲ ಮತ್ತು ಡಿಪಿಆರ್ ಮಾರ್ಗದರ್ಶಿ",
          "SME Connect RFQs|ಎಸ್‌ಎಂಇ ಸಂಪರ್ಕ ಬೇಡಿಕೆಗಳು",
        ],
        url: "msme.karnataka.gov.in/schemes",
        actionLabel: "Explore schemes|ಯೋಜನೆಗಳು",
        actionTarget: "svc0",
      },
      {
        num: "03",
        icon: "bell",
        title: "Track your progress|ಪ್ರಗತಿ ಗಮನಿಸಿ",
        summary:
          "Monitor application stages, receive SMS, email and WhatsApp updates, and follow upcoming RAMP workshops.|ಅರ್ಜಿ ಹಂತಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಎಸ್‌ಎಂಎಸ್, ಇಮೇಲ್ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಸೂಚನೆ ಪಡೆಯಿರಿ ಹಾಗೂ ಕಾರ್ಯಾಗಾರಗಳನ್ನು ಅನುಸರಿಸಿ.",
        benefits: [
          "Live status timeline|ಅರ್ಜಿ ಸ್ಥಿತಿ ಟೈಮ್‌ಲೈನ್",
          "Multi-channel alerts|ಬಹು-ಮಾರ್ಗ ಸೂಚನೆಗಳು",
          "Workshop reminders|ಕಾರ್ಯಾಗಾರ ಜ್ಞಾಪನೆಗಳು",
        ],
        url: "msme.karnataka.gov.in/tracker",
        actionLabel: "Alerts & reports|ಸೂಚನೆ ಮತ್ತು ವರದಿ",
        actionTarget: "svc11",
      },
    ],
  },
  {
    key: "partner",
    index: 1,
    label: "Partner|ಪಾಲುದಾರ",
    shortLabel: "Partner|ಪಾಲುದಾರ",
    badge: "Ecosystem Partner|ಪಾಲುದಾರ ಸಂಸ್ಥೆ",
    icon: "handshake",
    subtitle:
      "Join as a buyer, bank, BDSP, recycler or implementing agency to collaborate directly with verified Karnataka MSMEs.|ಖರೀದಿದಾರ, ಬ್ಯಾಂಕ್, ಸೇವಾ ಪೂರೈಕೆದಾರ, ಮರುಬಳಕೆದಾರ ಅಥವಾ ಸಂಸ್ಥೆಯಾಗಿ ಪರಿಶೀಲಿತ ಉದ್ಯಮಿಗಳೊಂದಿಗೆ ಸಹಕರಿಸಿ.",
    steps: [
      {
        num: "01",
        icon: "users-round",
        title: "Choose your role|ಪಾತ್ರ ಆಯ್ಕೆಮಾಡಿ",
        summary:
          "Select your organisation type—anchor buyer, lender, BDSP, recycler or agency—and verify your official contact.|ನಿಮ್ಮ ಸಂಸ್ಥೆಯ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಅಧಿಕೃತ ಮೊಬೈಲ್ ಅಥವಾ ಇಮೇಲ್ ಒಟಿಪಿಯಿಂದ ಪರಿಶೀಲಿಸಿ.",
        benefits: [
          "Role-tailored workspace|ಪಾತ್ರ ಆಧಾರಿತ ವೇದಿಕೆ",
          "OTP contact verification|ಒಟಿಪಿ ಸಂಪರ್ಕ ಪರಿಶೀಲನೆ",
          "Verified partner badge|ಪರಿಶೀಲಿತ ಪಾಲುದಾರ ಗುರುತು",
        ],
        url: "msme.karnataka.gov.in/partner/join",
        actionLabel: "Partner guide|ಪಾಲುದಾರ ಮಾರ್ಗದರ್ಶಿ",
        actionTarget: "access1",
      },
      {
        num: "02",
        icon: "clipboard-list",
        title: "Publish an opportunity|ಅವಕಾಶ ಪ್ರಕಟಿಸಿ",
        summary:
          "Post a buying requirement on SME Connect, list specialist advisory services, list recycling capacity or propose a RAMP event.|ಖರೀದಿ ಬೇಡಿಕೆ ಪ್ರಕಟಿಸಿ, ಸೇವಾ ಪಟ್ಟಿ ನೀಡಿ, ಮರುಬಳಕೆ ಸಾಮರ್ಥ್ಯ ತಿಳಿಸಿ ಅಥವಾ ರ‍್ಯಾಂಪ್ ಕಾರ್ಯಕ್ರಮ ಪ್ರಸ್ತಾಪಿಸಿ.",
        benefits: [
          "Structured RFQ builder|ವ್ಯವಸ್ಥಿತ ದರ ವಿನಂತಿ",
          "Waste Exchange listings|ತ್ಯಾಜ್ಯ ವಿನಿಮಯ ಪಟ್ಟಿ",
          "RAMP event proposals|ರ‍್ಯಾಂಪ್ ಪ್ರಸ್ತಾವನೆಗಳು",
        ],
        url: "msme.karnataka.gov.in/partner/publish",
        actionLabel: "SME Connect guide|ಎಸ್‌ಎಂಇ ಸಂಪರ್ಕ",
        actionTarget: "svc2",
      },
      {
        num: "03",
        icon: "messages-square",
        title: "Connect with businesses|ಉದ್ಯಮಿಗಳ ಸಂಪರ್ಕ",
        summary:
          "Compare quotes from verified MSMEs, shortlist matching suppliers, and track response history and outcomes.|ಪರಿಶೀಲಿತ ಉದ್ಯಮಿಗಳ ದರಪಟ್ಟಿಗಳನ್ನು ಹೋಲಿಸಿ, ಪೂರೈಕೆದಾರರನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆ ಇತಿಹಾಸ ಗಮನಿಸಿ.",
        benefits: [
          "Verified MSME quotes|ಪರಿಶೀಲಿತ ಉದ್ಯಮ ದರಪಟ್ಟಿ",
          "Shortlist & dialogue|ಆಯ್ಕೆ ಮತ್ತು ಸಂವಾದ",
          "Outcome tracking|ಫಲಿತಾಂಶ ದಾಖಲೆ",
        ],
        url: "msme.karnataka.gov.in/partner/enquiries",
        actionLabel: "Business support|ಉದ್ಯಮ ಸಹಾಯ",
        actionTarget: "svc6",
      },
    ],
  },
  {
    key: "officer",
    index: 2,
    label: "Government Officer|ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ",
    shortLabel: "Govt. Officer|ಅಧಿಕಾರಿ",
    badge: "DIC / Department|ಜಿಲ್ಲಾ / ಇಲಾಖೆ",
    icon: "landmark",
    subtitle:
      "Access assigned district records via department SSO, review proposals and monitor RAMP outcomes across 31 districts.|ಇಲಾಖೆಯ ಏಕ ಪ್ರವೇಶದ ಮೂಲಕ ಜಿಲ್ಲಾ ದಾಖಲೆ, ಪ್ರಸ್ತಾವನೆ ಪರಿಶೀಲನೆ ಮತ್ತು 31 ಜಿಲ್ಲೆಗಳ ರ‍್ಯಾಂಪ್ ಪ್ರಗತಿ ಗಮನಿಸಿ.",
    steps: [
      {
        num: "01",
        icon: "badge-check",
        title: "Sign in to your office|ಕಚೇರಿ ಪ್ರವೇಶ",
        summary:
          "Use department single sign-on to unlock tools and district records scoped to KCTU, Regional Office or DIC permissions.|ಕೆಸಿಟಿಯು, ಪ್ರಾದೇಶಿಕ ಕಚೇರಿ ಅಥವಾ ಜಿಲ್ಲಾ ಕೇಂದ್ರದ ಅನುಮತಿಗಳಿಗೆ ತಕ್ಕ ಸಾಧನ ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಏಕ ಪ್ರವೇಶದಿಂದ ತೆರೆಯಿರಿ.",
        benefits: [
          "Department SSO access|ಇಲಾಖೆಯ ಏಕ ಪ್ರವೇಶ",
          "Role-scoped permissions|ಪಾತ್ರ ಆಧಾರಿತ ಅನುಮತಿ",
          "31 district coverage|31 ಜಿಲ್ಲೆಗಳ ವ್ಯಾಪ್ತಿ",
        ],
        url: "msme.karnataka.gov.in/officer/sso",
        actionLabel: "Officer access guide|ಅಧಿಕಾರಿ ಪ್ರವೇಶ",
        actionTarget: "access2",
      },
      {
        num: "02",
        icon: "file-text",
        title: "Review proposals|ಪ್ರಸ್ತಾವನೆ ಪರಿಶೀಲಿಸಿ",
        summary:
          "Verify agency proposals and workshop schedules, record approvals with checklists, and publish official notices.|ಸಂಸ್ಥೆಗಳ ಪ್ರಸ್ತಾವನೆ ಮತ್ತು ಕಾರ್ಯಾಗಾರ ವೇಳಾಪಟ್ಟಿ ಪರಿಶೀಲಿಸಿ, ಅನುಮೋದನೆ ದಾಖಲಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಸೂಚನೆ ಪ್ರಕಟಿಸಿ.",
        benefits: [
          "Verification checklists|ಪರಿಶೀಲನಾ ಪಟ್ಟಿಗಳು",
          "Approval audit trail|ಅನುಮೋದನೆ ದಾಖಲೆ",
          "Official notice publishing|ಅಧಿಕೃತ ಸೂಚನೆ ಪ್ರಕಟಣೆ",
        ],
        url: "msme.karnataka.gov.in/officer/reviews",
        actionLabel: "Explore RAMP|ರ‍್ಯಾಂಪ್ ವಿವರ",
        actionTarget: "svc9",
      },
      {
        num: "03",
        icon: "chart-no-axes-combined",
        title: "Monitor programmes|ಕಾರ್ಯಕ್ರಮ ಗಮನಿಸಿ",
        summary:
          "Compare district targets, workshop attendance and programme expenditure across dashboards and export reports.|ಜಿಲ್ಲಾ ಗುರಿ, ಕಾರ್ಯಾಗಾರ ಹಾಜರಾತಿ ಮತ್ತು ವೆಚ್ಚದ ಪ್ರಗತಿಯನ್ನು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಹೋಲಿಸಿ ವರದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
        benefits: [
          "District KPI dashboards|ಜಿಲ್ಲಾ ಸೂಚ್ಯಂಕ ಫಲಕ",
          "Attendance & budget view|ಹಾಜರಾತಿ ಮತ್ತು ವೆಚ್ಚ",
          "Downloadable reports|ವರದಿ ಡೌನ್‌ಲೋಡ್",
        ],
        url: "msme.karnataka.gov.in/officer/reports",
        actionLabel: "Alerts & reports|ಸೂಚನೆ ಮತ್ತು ವರದಿ",
        actionTarget: "svc11",
      },
    ],
  },
]

