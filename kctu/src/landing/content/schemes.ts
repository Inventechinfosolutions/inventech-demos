export const sectors = ["Textiles|ಜವಳಿ", "Precision engineering|ನಿಖರ ಎಂಜಿನಿಯರಿಂಗ್", "Food processing|ಆಹಾರ ಸಂಸ್ಕರಣೆ", "Electronics|ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್", "Handicrafts|ಕರಕುಶಲ", "Services|ಸೇವೆಗಳು"]
export const sizes = ["Micro|ಸೂಕ್ಷ್ಮ", "Small|ಸಣ್ಣ", "Medium|ಮಧ್ಯಮ"]
/** What a visitor can ask for. Every entry must be covered by at least one scheme below. */
export const supports = [
  "Technology and machinery|ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಯಂತ್ರೋಪಕರಣ",
  "Quality certification|ಗುಣಮಟ್ಟ ಪ್ರಮಾಣೀಕರಣ",
  "Training and process guidance|ತರಬೇತಿ ಮತ್ತು ಪ್ರಕ್ರಿಯೆ ಮಾರ್ಗದರ್ಶನ",
  "Subsidy and incentives|ಸಹಾಯಧನ",
  "Loans and credit guarantee|ಸಾಲ ಮತ್ತು ಸಾಲ ಖಾತರಿ",
  "Setting up a new unit|ಹೊಸ ಘಟಕ ಆರಂಭ",
]

export type Scheme = {
  name: string
  full: string
  purpose: string
  benefit: string
  who: string
  documents: string
  url: string
  /** Positions in the lists above. */
  sizes: number[]
  supports: number[]
  /** Only for manufacturing units, so it is hidden for the Services sector. */
  manufacturing?: boolean
}

// General programme information. Amounts are left out because they change; each card links to the official site.
export const schemes: Scheme[] = [
  {
    name: "ZED", full: "MSME Sustainable (ZED) Certification", url: "https://zed.msme.gov.in/", sizes: [0, 1, 2], supports: [0, 1, 3], manufacturing: true,
    purpose: "Zero Defect Zero Effect certification for better quality with less impact on the environment.|ಉತ್ತಮ ಗುಣಮಟ್ಟ ಮತ್ತು ಕಡಿಮೆ ಪರಿಸರ ಪರಿಣಾಮಕ್ಕಾಗಿ ಶೂನ್ಯ ದೋಷ ಶೂನ್ಯ ಪರಿಣಾಮ ಪ್ರಮಾಣೀಕರಣ.",
    benefit: "Bronze, Silver and Gold levels, with subsidy towards certification cost.|ಕಂಚು, ಬೆಳ್ಳಿ ಮತ್ತು ಚಿನ್ನದ ಹಂತಗಳು. ಪ್ರಮಾಣೀಕರಣ ವೆಚ್ಚಕ್ಕೆ ನೆರವು.",
    who: "Manufacturing MSMEs holding Udyam Registration.|ಉದ್ಯಮ್‌ನಲ್ಲಿ ನೋಂದಾಯಿತ ಉತ್ಪಾದನಾ ಎಂಎಸ್‌ಎಂಇಗಳು.",
    documents: "Udyam Registration Number, unit details, process and quality records.|ಉದ್ಯಮ್ ಸಂಖ್ಯೆ, ಘಟಕದ ವಿವರ, ಪ್ರಕ್ರಿಯೆ ಮತ್ತು ಗುಣಮಟ್ಟದ ದಾಖಲೆ.",
  },
  {
    name: "LEAN", full: "MSME Competitive (LEAN)", url: "https://lean.msme.gov.in/", sizes: [0, 1, 2], supports: [0, 1, 2], manufacturing: true,
    purpose: "Guided use of lean manufacturing methods to reduce waste and rework.|ವ್ಯರ್ಥ ಮತ್ತು ಮರುಕೆಲಸ ಕಡಿಮೆ ಮಾಡಲು ಲೀನ್ ಉತ್ಪಾದನಾ ವಿಧಾನಗಳ ಮಾರ್ಗದರ್ಶನ.",
    benefit: "Consultant handholding and phased implementation support.|ಸಲಹೆಗಾರರ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಹಂತ ಹಂತದ ಅನುಷ್ಠಾನ ನೆರವು.",
    who: "Manufacturing MSMEs holding Udyam Registration.|ಉದ್ಯಮ್‌ನಲ್ಲಿ ನೋಂದಾಯಿತ ಉತ್ಪಾದನಾ ಎಂಎಸ್‌ಎಂಇಗಳು.",
    documents: "Udyam Registration Number, unit details and production information.|ಉದ್ಯಮ್ ಸಂಖ್ಯೆ, ಘಟಕ ಮತ್ತು ಉತ್ಪಾದನೆಯ ವಿವರ.",
  },
  {
    name: "CGTMSE", full: "Credit Guarantee Fund Trust for Micro and Small Enterprises", url: "https://www.cgtmse.in/", sizes: [0, 1], supports: [0, 4, 5],
    purpose: "Guarantee cover enabling lending institutions to extend collateral-free credit.|ಅಡಮಾನವಿಲ್ಲದೆ ಸಾಲ ನೀಡಲು ಬ್ಯಾಂಕ್‌ಗಳಿಗೆ ನೆರವಾಗುವ ಖಾತರಿ.",
    benefit: "Improved access to term loans and working capital.|ಅವಧಿ ಸಾಲ ಮತ್ತು ಕಾರ್ಯ ಬಂಡವಾಳಕ್ಕೆ ಸುಲಭ ಪ್ರವೇಶ.",
    who: "Micro and small enterprises, through a Member Lending Institution.|ಭಾಗವಹಿಸುವ ಬ್ಯಾಂಕ್ ಮೂಲಕ ಸೂಕ್ಷ್ಮ ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮಗಳು.",
    documents: "Loan application, KYC, financial statements, project report.|ಸಾಲದ ಅರ್ಜಿ, ಕೆವೈಸಿ, ಹಣಕಾಸು ವಿವರ, ಯೋಜನಾ ವರದಿ.",
  },
  {
    name: "PMEGP", full: "Prime Minister's Employment Generation Programme", url: "https://www.kviconline.gov.in/pmegpeportal/", sizes: [0], supports: [3, 4, 5],
    purpose: "Credit-linked subsidy for setting up a new micro enterprise.|ಹೊಸ ಸೂಕ್ಷ್ಮ ಉದ್ಯಮ ಸ್ಥಾಪನೆಗೆ ಸಾಲ ಸಂಯೋಜಿತ ನೆರವು.",
    benefit: "Margin money subsidy alongside a bank loan.|ಬ್ಯಾಂಕ್ ಸಾಲದೊಂದಿಗೆ ಮಾರ್ಜಿನ್ ಮನಿ ಸಹಾಯಧನ.",
    who: "New projects by individuals and eligible groups. Separate guidelines apply to existing units.|ವ್ಯಕ್ತಿ ಮತ್ತು ಅರ್ಹ ಗುಂಪುಗಳ ಹೊಸ ಯೋಜನೆ. ಈಗಿರುವ ಘಟಕಗಳಿಗೆ ಪ್ರತ್ಯೇಕ ನಿಯಮ.",
    documents: "Identity proof, project report, educational and caste certificates wherever applicable.|ಗುರುತಿನ ದಾಖಲೆ, ಯೋಜನಾ ವರದಿ, ಅನ್ವಯಿಸಿದಲ್ಲಿ ಶಿಕ್ಷಣ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ.",
  },
]
