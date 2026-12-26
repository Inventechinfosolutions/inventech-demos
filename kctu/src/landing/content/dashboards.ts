export type Panel = { id: string; title: string; wide?: boolean } & (
  | { kind: "meter"; rows: [label: string, value: number, max: number, text: string][] }
  | { kind: "stat"; value: string; note: string }
  | { kind: "list"; rows: [label: string, state: string][] }
)
export type Role = { name: string; intro: string; menu: string[]; panels: Panel[]; steps: { title: string; text: string; panel: string }[] }

// Sample data only. Officer figures repeat the presentation's illustrative tracker.
export const dashboards: Role[] = [
  {
    name: "Entrepreneur|ಉದ್ಯಮಿ",
    intro: "Sai Precision Engineering, Mysuru|ಸಾಯಿ ಪ್ರಿಸಿಷನ್ ಎಂಜಿನಿಯರಿಂಗ್, ಮೈಸೂರು",
    menu: ["Overview|ಅವಲೋಕನ", "Enterprise details|ಉದ್ಯಮದ ವಿವರ", "Award applications|ಪ್ರಶಸ್ತಿ ಅರ್ಜಿ", "Service requests|ಸೇವಾ ವಿನಂತಿ", "Certificates|ಪ್ರಮಾಣಪತ್ರ"],
    panels: [
      { id: "profile", title: "Profile completion|ಪ್ರೊಫೈಲ್ ಪೂರ್ಣತೆ", kind: "meter", rows: [["Add bank details to complete|ಬ್ಯಾಂಕ್ ವಿವರ ಸೇರಿಸಿ", 80, 100, "80%"]] },
      { id: "schemes", title: "Recommended schemes|ಶಿಫಾರಸು ಯೋಜನೆಗಳು", kind: "stat", value: "4", note: "Based on sector and enterprise category|ಕ್ಷೇತ್ರ ಮತ್ತು ಗಾತ್ರಕ್ಕೆ ಹೊಂದುವ" },
      { id: "enquiries", title: "Buyer enquiries|ಖರೀದಿದಾರರ ವಿಚಾರಣೆ", kind: "stat", value: "3", note: "1 awaiting your quotation|1 ನಿಮ್ಮ ದರಪಟ್ಟಿಗೆ ಕಾಯುತ್ತಿದೆ" },
      { id: "loan", title: "Loan application, ₹10,00,000|ಸಾಲದ ಅರ್ಜಿ, ₹10,00,000", kind: "list", wide: true, rows: [["Bank A|ಬ್ಯಾಂಕ್ A", "Application received|ಅರ್ಜಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ"], ["Bank B|ಬ್ಯಾಂಕ್ B", "Under process|ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ"], ["Bank C|ಬ್ಯಾಂಕ್ C", "Documents called for|ದಾಖಲೆ ಕೋರಲಾಗಿದೆ"]] },
      { id: "updates", title: "Workshops and notifications|ಕಾರ್ಯಾಗಾರ ಮತ್ತು ಸೂಚನೆ", kind: "list", rows: [["LEAN training|ಲೀನ್ ತರಬೇತಿ", "Registered|ನೋಂದಾಯಿಸಲಾಗಿದೆ"], ["Export basics|ರಫ್ತು ಪರಿಚಯ", "Open|ಮುಕ್ತ"]] },
    ],
    steps: [
      { title: "Complete the enterprise profile|ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ", text: "A complete profile enables better matching of schemes and buyers.|ಪೂರ್ಣ ಪ್ರೊಫೈಲ್‌ನಿಂದ ಉತ್ತಮ ಹೊಂದಾಣಿಕೆ ಸಿಗುತ್ತದೆ.", panel: "profile" },
      { title: "View recommended schemes|ಶಿಫಾರಸು ಪರಿಶೀಲಿಸಿ", text: "Schemes applicable to your sector, enterprise category and district are listed here.|ನಿಮ್ಮ ಕ್ಷೇತ್ರ, ಗಾತ್ರ ಮತ್ತು ಜಿಲ್ಲೆಗೆ ಹೊಂದುವ ಯೋಜನೆಗಳು ಇಲ್ಲಿವೆ.", panel: "schemes" },
      { title: "Respond to buyer enquiries|ಖರೀದಿದಾರರಿಗೆ ಉತ್ತರಿಸಿ", text: "Open an enquiry and submit a quotation.|ವಿಚಾರಣೆ ತೆರೆದು ದರಪಟ್ಟಿ ಕಳುಹಿಸಿ.", panel: "enquiries" },
      { title: "Track your loan application|ಸಾಲದ ಅರ್ಜಿ ಗಮನಿಸಿ", text: "The status with each bank is shown separately.|ಪ್ರತಿ ಬ್ಯಾಂಕ್‌ನ ಸ್ಥಿತಿ ಪ್ರತ್ಯೇಕವಾಗಿ ಕಾಣುತ್ತದೆ.", panel: "loan" },
      { title: "Notifications and alerts|ಮಾಹಿತಿ ಪಡೆಯಿರಿ", text: "Workshops, reminders and certificates are available in one place.|ಕಾರ್ಯಾಗಾರ, ಜ್ಞಾಪನೆ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ ಒಂದೇ ಕಡೆ.", panel: "updates" },
    ],
  },
  {
    name: "Partner|ಪಾಲುದಾರ",
    intro: "Sample Auto Systems, Bengaluru|ಮಾದರಿ ಆಟೋ ಸಿಸ್ಟಮ್ಸ್, ಬೆಂಗಳೂರು",
    menu: ["Overview|ಅವಲೋಕನ", "Enterprise profile|ಉದ್ಯಮ ಪ್ರೊಫೈಲ್", "Service requests|ಸೇವಾ ವಿನಂತಿ", "Training proposals|ತರಬೇತಿ ಪ್ರಸ್ತಾವನೆ"],
    panels: [
      { id: "needs", title: "Published requirements|ಪ್ರಕಟಿತ ಬೇಡಿಕೆ", kind: "stat", value: "2", note: "500 machined shafts closes first|500 ಯಂತ್ರಿತ ಶಾಫ್ಟ್ ಮೊದಲು ಮುಕ್ತಾಯ" },
      { id: "suppliers", title: "Supplier recommendations|ಪೂರೈಕೆದಾರರ ಶಿಫಾರಸು", kind: "stat", value: "6", note: "Verified through Udyam|ಉದ್ಯಮ್ ಮೂಲಕ ಪರಿಶೀಲಿತ" },
      { id: "links", title: "Business linkages|ಉದ್ಯಮ ಸಂಪರ್ಕ", kind: "stat", value: "1", note: "Sample order confirmed|ಮಾದರಿ ಆದೇಶಕ್ಕೆ ಒಪ್ಪಿಗೆ" },
      { id: "quotes", title: "Quotations received|ಸ್ವೀಕರಿಸಿದ ದರಪಟ್ಟಿ", kind: "list", wide: true, rows: [["Sai Precision Engineering", "₹185, 21 days|₹185, 21 ದಿನ"], ["Sample Foundry", "₹178, 30 days|₹178, 30 ದಿನ"]] },
      { id: "proposals", title: "Training proposals|ತರಬೇತಿ ಪ್ರಸ್ತಾವನೆ", kind: "list", rows: [["Vendor development meet|ಮಾರಾಟಗಾರರ ಭೇಟಿ", "Pending with DIC|ಜಿಲ್ಲಾ ಕೇಂದ್ರದಲ್ಲಿದೆ"]] },
    ],
    steps: [
      { title: "Publish a requirement|ಬೇಡಿಕೆ ಪ್ರಕಟಿಸಿ", text: "Specify the item, quantity and place of delivery.|ಬಿಡಿಭಾಗ, ಪ್ರಮಾಣ ಮತ್ತು ವಿತರಣಾ ಸ್ಥಳ ತಿಳಿಸಿ.", panel: "needs" },
      { title: "View matched suppliers|ಹೊಂದುವ ಪೂರೈಕೆದಾರರು", text: "Recommendations are based on product, capacity and location.|ಉತ್ಪನ್ನ, ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಸ್ಥಳದ ಆಧಾರದ ಮೇಲೆ ಶಿಫಾರಸು.", panel: "suppliers" },
      { title: "Compare quotations|ದರಪಟ್ಟಿ ಹೋಲಿಸಿ", text: "A comparative statement of price and delivery period.|ಬೆಲೆ ಮತ್ತು ಅವಧಿ ಅಕ್ಕಪಕ್ಕದಲ್ಲಿ.", panel: "quotes" },
      { title: "Record the linkage|ಸಂಪರ್ಕ ದಾಖಲಿಸಿ", text: "Maintain a record of the enterprises engaged.|ಯಾರೊಂದಿಗೆ ಕೆಲಸ ಮಾಡಿದ್ದೀರಿ ಎಂಬ ದಾಖಲೆ ಇಡಿ.", panel: "links" },
    ],
  },
  {
    name: "Government Officer|ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ",
    intro: "District Industries Centre, Mysuru|ಜಿಲ್ಲಾ ಕೈಗಾರಿಕಾ ಕೇಂದ್ರ, ಮೈಸೂರು",
    menu: ["Overview|ಅವಲೋಕನ", "Applications|ಅರ್ಜಿಗಳು", "Event approvals|ಕಾರ್ಯಕ್ರಮ ಅನುಮೋದನೆ", "Reports|ವರದಿಗಳು", "Content publishing|ವಿಷಯ ಪ್ರಕಟಣೆ"],
    panels: [
      { id: "apps", title: "District applications|ಜಿಲ್ಲಾ ಅರ್ಜಿಗಳು", kind: "stat", value: "28", note: "5 pending for disposal this week|5 ಈ ವಾರ ನಿರ್ಧಾರಕ್ಕೆ ಬಾಕಿ" },
      { id: "review", title: "Scrutiny of proposals|ಪ್ರಸ್ತಾವನೆ ಪರಿಶೀಲನೆ", kind: "list", wide: true, rows: [["ZED awareness workshop|ಝೆಡ್ ಅರಿವು ಕಾರ್ಯಾಗಾರ", "Verified by DIC|ಜಿಲ್ಲಾ ಕೇಂದ್ರ ಪರಿಶೀಲಿಸಿದೆ"], ["LEAN training|ಲೀನ್ ತರಬೇತಿ", "Pending approval|ಅನುಮೋದನೆಗೆ ಬಾಕಿ"]] },
      { id: "targets", title: "MSMEs covered against target|ಗುರಿಗೆ ಹೋಲಿಸಿ ತಲುಪಿದ ಎಂಎಸ್‌ಎಂಇ", kind: "meter", rows: [["ZED awareness|ಝೆಡ್ ಅರಿವು", 360, 500, "360 / 500"], ["LEAN workshops|ಲೀನ್ ಕಾರ್ಯಾಗಾರ", 150, 300, "150 / 300"]] },
      { id: "funds", title: "Fund utilisation, ₹ lakh|ಅನುದಾನ ಬಳಕೆ, ₹ ಲಕ್ಷ", kind: "meter", rows: [["Released against allocation|ಅನುದಾನದಲ್ಲಿ ಬಿಡುಗಡೆ", 40, 50, "40 / 50"], ["Expenditure against release|ಬಿಡುಗಡೆಯಲ್ಲಿ ವೆಚ್ಚ", 25, 40, "25 / 40"]] },
      { id: "content", title: "Content pending|ಬಾಕಿ ವಿಷಯ", kind: "stat", value: "2", note: "Notifications pending approval|ಸೂಚನೆಗಳು ಅನುಮೋದನೆಗೆ ಸಿದ್ಧ" },
    ],
    steps: [
      { title: "View district applications|ಜಿಲ್ಲಾ ಅರ್ಜಿ ನೋಡಿ", text: "Officers can access only the records assigned to their role.|ಅಧಿಕಾರಿಗಳು ತಮ್ಮ ಪಾತ್ರಕ್ಕೆ ನಿಗದಿತ ದಾಖಲೆ ಮಾತ್ರ ನೋಡುತ್ತಾರೆ.", panel: "apps" },
      { title: "Scrutinise proposals|ಪ್ರಸ್ತಾವನೆ ಪರಿಶೀಲಿಸಿ", text: "Verify the implementing agency's proposal and record the decision.|ಸಂಸ್ಥೆಯ ಯೋಜನೆ ಪರಿಶೀಲಿಸಿ ನಿರ್ಧಾರ ದಾಖಲಿಸಿ.", panel: "review" },
      { title: "Review physical progress|ಗುರಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ", text: "Achievement against target is shown for each intervention.|ಪ್ರತಿ ಮಧ್ಯಸ್ಥಿಕೆಯ ಭೌತಿಕ ಪ್ರಗತಿ ಕಾಣುತ್ತದೆ.", panel: "targets" },
      { title: "Monitor fund utilisation|ಅನುದಾನ ಗಮನಿಸಿ", text: "Fund transfers are effected outside the portal and recorded here.|ಹಣ ವರ್ಗಾವಣೆ ಹೊರಗೆ ನಡೆದು ಇಲ್ಲಿ ದಾಖಲಾಗುತ್ತದೆ.", panel: "funds" },
      { title: "Publish content|ವಿಷಯ ಪ್ರಕಟಿಸಿ", text: "Approve notifications before they are published on the portal.|ಪ್ರಕಟಣೆಗೂ ಮುನ್ನ ಸೂಚನೆಗಳನ್ನು ಅನುಮೋದಿಸಿ.", panel: "content" },
    ],
  },
]
