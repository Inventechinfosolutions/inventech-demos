import { events } from "./events"

/**
 * An update or an official resource. `date`, `size` and `pdf` stay empty until the department publishes a file:
 * the preview shows only what is here, so nothing has to be made up.
 */
export type Doc = {
  icon: string
  title: string
  text: string
  /** Extra search words. */
  words: string
  type: string
  by?: string
  date?: Date
  size?: string
  pdf?: string
  /** The official website. */
  href?: string
  /** A named landing action and its label. */
  action?: [run: string, label: string]
}

const event = (name: string) => `event${events.findIndex((e) => e.name.startsWith(name))}`
const dept = "Department of Industries & Commerce|ಕೈಗಾರಿಕೆ ಮತ್ತು ವಾಣಿಜ್ಯ ಇಲಾಖೆ"

export const updates: Doc[] = [
  { icon: "megaphone", title: "March and April workshops for MSMEs|ಎಂಎಸ್‌ಎಂಇಗಳಿಗೆ ಮಾರ್ಚ್ ಮತ್ತು ಏಪ್ರಿಲ್ ಕಾರ್ಯಾಗಾರಗಳು", text: "Training calendar|ತರಬೇತಿ ಕ್ಯಾಲೆಂಡರ್", words: "events calendar", type: "Sample notification|ಮಾದರಿ ಮಾಹಿತಿ", action: ["workshops", "View all workshops|ಎಲ್ಲಾ ಕಾರ್ಯಾಗಾರ ನೋಡಿ"] },
  { icon: "badge-check", title: "How to prepare for ZED certification|ZED ಪ್ರಮಾಣೀಕರಣಕ್ಕೆ ಸಿದ್ಧತೆ ಹೇಗೆ", text: "Certification|ಪ್ರಮಾಣೀಕರಣ", words: "quality", type: "Sample notification|ಮಾದರಿ ಮಾಹಿತಿ", href: "https://zed.msme.gov.in/", action: [event("ZED"), "View the ZED workshop|ZED ಕಾರ್ಯಾಗಾರ ನೋಡಿ"] },
  { icon: "globe", title: "Preparing for your first export workshop|ಮೊದಲ ರಫ್ತು ಕಾರ್ಯಾಗಾರಕ್ಕೆ ಸಿದ್ಧತೆ", text: "Market access|ಮಾರುಕಟ್ಟೆ ಪ್ರವೇಶ", words: "export", type: "Sample notification|ಮಾದರಿ ಮಾಹಿತಿ", action: [event("Export"), "View the export workshop|ರಫ್ತು ಕಾರ್ಯಾಗಾರ ನೋಡಿ"] },
]

export const resources: Doc[] = [
  { icon: "megaphone", title: "Government Orders and circulars|ಸರ್ಕಾರಿ ಪ್ರಕಟಣೆಗಳು", text: "Government Orders, circulars and notifications|ಆದೇಶ, ಸುತ್ತೋಲೆ ಮತ್ತು ಸೂಚನೆ", words: "news circular notice order", type: "Orders and circulars|ಆದೇಶ ಮತ್ತು ಸುತ್ತೋಲೆ", by: "Karnataka Council for Technological Upgradation|ಕರ್ನಾಟಕ ತಾಂತ್ರಿಕ ಉನ್ನತೀಕರಣ ಮಂಡಳಿ", href: "https://kctu.karnataka.gov.in/", action: ["news", "Where to find notifications|ಸೂಚನೆಗಳು ಎಲ್ಲಿ ಸಿಗುತ್ತವೆ"] },
  { icon: "file-text", title: "Policies and circulars|ನೀತಿಗಳು ಮತ್ತು ಸುತ್ತೋಲೆ", text: "Industrial, MSME, textile and IT policies|ಕೈಗಾರಿಕಾ, ಎಂಎಸ್‌ಎಂಇ, ಜವಳಿ ಮತ್ತು ಐಟಿ ನೀತಿ", words: "policy rules compliance", type: "Policies|ನೀತಿಗಳು", by: dept, action: ["svc7", "View the policy guide|ನೀತಿ ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯಿರಿ"] },
  { icon: "book-open", title: "Government schemes available|ಅನ್ವೇಷಿಸಬಹುದಾದ ಯೋಜನೆಗಳು", text: "ZED, LEAN, CGTMSE and PMEGP|ZED, LEAN, CGTMSE ಮತ್ತು PMEGP", words: "scheme subsidy new", type: "Scheme guide|ಯೋಜನಾ ಮಾರ್ಗದರ್ಶಿ", action: ["#schemes", "Open the scheme finder|ಯೋಜನೆ ಹುಡುಕಾಟ"] },
  { icon: "landmark", title: "Tenders and last dates|ಟೆಂಡರ್ ಮತ್ತು ಗಡುವು", text: "Karnataka Public Procurement Portal|ಕರ್ನಾಟಕ ಸಾರ್ವಜನಿಕ ಸಂಗ್ರಹಣೆ ಪೋರ್ಟಲ್", words: "tender deadline procurement kppp", type: "Tenders|ಟೆಂಡರ್", by: "Government of Karnataka|ಕರ್ನಾಟಕ ಸರ್ಕಾರ", href: "https://kppp.karnataka.gov.in/" },
  { icon: "bell", title: "Alerts and intimations|ಸೂಚನೆಗಳು", text: "How SMS, email and WhatsApp alerts work|ಎಸ್‌ಎಂಎಸ್, ಇಮೇಲ್ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಮಾಹಿತಿ", words: "alert sms email whatsapp", type: "Service guide|ಸೇವಾ ಮಾರ್ಗದರ್ಶಿ", action: ["svc11", "See how it works|ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ"] },
  { icon: "map-pin", title: "District resources|ಜಿಲ್ಲಾ ಸಂಪನ್ಮೂಲ", text: "District Industries Centres and local experts|ಜಿಲ್ಲಾ ಕೈಗಾರಿಕಾ ಕೇಂದ್ರ ಮತ್ತು ಸ್ಥಳೀಯ ತಜ್ಞರು", words: "dic office local", type: "Service guide|ಸೇವಾ ಮಾರ್ಗದರ್ಶಿ", action: ["svc6", "Locate district-level assistance|ಸ್ಥಳೀಯ ನೆರವು ಹುಡುಕಿ"] },
]

/** Updates first, then resources: the number in the "doc3" action. */
export const documents = [...updates, ...resources]

/** Published in the last 14 days. */
export const isNew = (d: Doc) => Boolean(d.date && Date.now() - +d.date >= 0 && Date.now() - +d.date < 14 * 864e5)
