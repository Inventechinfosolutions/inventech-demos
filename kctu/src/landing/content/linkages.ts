// Sample businesses, providers and listings. None of these is a real enterprise.
/** The five stages of one enquiry: short label, then what happens. */
export const stages: [label: string, text: string][] = [
  ["Requirement|ಬೇಡಿಕೆ", "The buyer publishes a requirement.|ಖರೀದಿದಾರರು ಬೇಡಿಕೆ ಪ್ರಕಟಿಸುತ್ತಾರೆ."],
  ["Match|ಹೊಂದಾಣಿಕೆ", "It matches the supplier's product, capacity and district.|ಪೂರೈಕೆದಾರರ ಉತ್ಪನ್ನ, ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಜಿಲ್ಲೆಗೆ ಹೊಂದುತ್ತದೆ."],
  ["Quotation|ದರಪಟ್ಟಿ", "The supplier sends a quotation with price and delivery time.|ಪೂರೈಕೆದಾರರು ಬೆಲೆ ಮತ್ತು ಅವಧಿಯೊಂದಿಗೆ ದರಪಟ್ಟಿ ಸಲ್ಲಿಸುತ್ತಾರೆ."],
  ["Review|ಪರಿಶೀಲನೆ", "The buyer compares price, lead time and certification.|ಖರೀದಿದಾರರು ಬೆಲೆ, ಅವಧಿ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ ಹೋಲಿಸುತ್ತಾರೆ."],
  ["Connected|ಸಂಪರ್ಕ", "Both parties confirm a sample order and exchange contact details.|ಇಬ್ಬರೂ ಮಾದರಿ ಆದೇಶಕ್ಕೆ ಒಪ್ಪಿ ಸಂಪರ್ಕ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ."],
]

export const categories = ["Engineering|ಎಂಜಿನಿಯರಿಂಗ್", "Textiles|ಜವಳಿ", "Packaging|ಪ್ಯಾಕೇಜಿಂಗ್", "Food products|ಆಹಾರ ಉತ್ಪನ್ನ"]

/** Requirements a supplier can answer. `stage` counts the stages already reached. */
export const requirements: { name: string; category: string; district: string; spec: string; deliver: string; quote: string; stage: number }[] = [
  { name: "500 machined shafts|500 ಯಂತ್ರಿತ ಶಾಫ್ಟ್", category: categories[0], district: "Bengaluru Urban|ಬೆಂಗಳೂರು ನಗರ", spec: "EN8 steel|EN8 ಉಕ್ಕು", deliver: "Hosur Road|ಹೊಸೂರು ರಸ್ತೆ", quote: "₹185 a piece, 21 days|ಪ್ರತಿಯೊಂದಕ್ಕೆ ₹185, 21 ದಿನ", stage: 5 },
  { name: "2,000 cotton bags|2,000 ಹತ್ತಿ ಚೀಲ", category: categories[1], district: "Mysuru|ಮೈಸೂರು", spec: "Printed, 140 GSM|ಮುದ್ರಿತ, 140 GSM", deliver: "Mysuru city|ಮೈಸೂರು ನಗರ", quote: "", stage: 2 },
  { name: "1,200 printed cartons|1,200 ಮುದ್ರಿತ ಪೆಟ್ಟಿಗೆ", category: categories[2], district: "Dharwad|ಧಾರವಾಡ", spec: "Three-ply board|ಮೂರು ಪದರದ ರಟ್ಟು", deliver: "Hubballi|ಹುಬ್ಬಳ್ಳಿ", quote: "₹14 a piece, 10 days|ಪ್ರತಿಯೊಂದಕ್ಕೆ ₹14, 10 ದಿನ", stage: 3 },
  { name: "300 kg roasted coffee|300 ಕೆ.ಜಿ. ಹುರಿದ ಕಾಫಿ", category: categories[3], district: "Kodagu|ಕೊಡಗು", spec: "Arabica, medium roast|ಅರೇಬಿಕಾ, ಮಧ್ಯಮ ಹುರಿತ", deliver: "Madikeri|ಮಡಿಕೇರಿ", quote: "", stage: 2 },
]

/** The same marketplace seen by the buyer who posted the shafts. */
export const myRequirements: { name: string; state: string; quoted: boolean; stage: number }[] = [
  { name: "500 machined shafts|500 ಯಂತ್ರಿತ ಶಾಫ್ಟ್", state: "3 quotations received|3 ದರಪಟ್ಟಿ ಬಂದಿವೆ", quoted: true, stage: 5 },
  { name: "Surface coating, 500 pieces|ಮೇಲ್ಮೈ ಲೇಪನ, 500 ಬಿಡಿಭಾಗ", state: "Quotations awaited|ದರಪಟ್ಟಿಗೆ ಕಾಯಲಾಗುತ್ತಿದೆ", quoted: false, stage: 1 },
]
export const quotes: [supplier: string, price: string, time: string][] = [
  ["Supplier A, Mysuru|ಪೂರೈಕೆದಾರ A, ಮೈಸೂರು", "₹185", "21 days|21 ದಿನ"],
  ["Supplier B, Tumakuru|ಪೂರೈಕೆದಾರ B, ತುಮಕೂರು", "₹192", "18 days|18 ದಿನ"],
  ["Supplier C, Belagavi|ಪೂರೈಕೆದಾರ C, ಬೆಳಗಾವಿ", "₹179", "30 days|30 ದಿನ"],
]

export const providerServices = ["GST and taxation|ಜಿಎಸ್‌ಟಿ ಮತ್ತು ತೆರಿಗೆ", "Business planning|ಉದ್ಯಮ ಯೋಜನೆ", "Regulatory compliance|ನಿಯಮ ಪಾಲನೆ", "Marketing assistance|ಮಾರುಕಟ್ಟೆ ನೆರವು", "ISO and quality certification|ISO ಮತ್ತು ಗುಣಮಟ್ಟ ಪ್ರಮಾಣೀಕರಣ", "Business process improvement|ಪ್ರಕ್ರಿಯೆ ಸುಧಾರಣೆ"]
/** Services a provider offers, by index in `providerServices`, each with a sample fee and time. Every service has two providers to compare. */
type Provider = { name: string; place: string; years: number; offers: Record<number, [fee: string, time: string]> }
export const providers: Provider[] = [
  { name: "Sample Advisory One|ಮಾದರಿ ಸಲಹಾ ಸಂಸ್ಥೆ 1", place: "Mysuru|ಮೈಸೂರು", years: 9, offers: { 0: ["₹4,000 per filing|ಪ್ರತಿ ಸಲ್ಲಿಕೆಗೆ ₹4,000", "3 days|3 ದಿನ"], 2: ["₹10,000|₹10,000", "3 weeks|3 ವಾರ"] } },
  { name: "Sample Advisory Two|ಮಾದರಿ ಸಲಹಾ ಸಂಸ್ಥೆ 2", place: "Bengaluru Urban|ಬೆಂಗಳೂರು ನಗರ", years: 12, offers: { 0: ["₹5,500 per filing|ಪ್ರತಿ ಸಲ್ಲಿಕೆಗೆ ₹5,500", "2 days|2 ದಿನ"], 1: ["₹15,000 per plan|ಪ್ರತಿ ಯೋಜನೆಗೆ ₹15,000", "2 weeks|2 ವಾರ"], 3: ["₹12,000 a month|ತಿಂಗಳಿಗೆ ₹12,000", "Monthly|ಮಾಸಿಕ"] } },
  { name: "Sample Quality Services|ಮಾದರಿ ಗುಣಮಟ್ಟ ಸೇವೆ", place: "Dharwad|ಧಾರವಾಡ", years: 14, offers: { 2: ["₹14,000|₹14,000", "2 weeks|2 ವಾರ"], 4: ["₹40,000 per certification|ಪ್ರತಿ ಪ್ರಮಾಣೀಕರಣಕ್ಕೆ ₹40,000", "8 weeks|8 ವಾರ"], 5: ["₹30,000 per study|ಪ್ರತಿ ಅಧ್ಯಯನಕ್ಕೆ ₹30,000", "3 weeks|3 ವಾರ"] } },
  { name: "Sample Market Partners|ಮಾದರಿ ಮಾರುಕಟ್ಟೆ ಪಾಲುದಾರರು", place: "Belagavi|ಬೆಳಗಾವಿ", years: 6, offers: { 3: ["₹8,000 a month|ತಿಂಗಳಿಗೆ ₹8,000", "Monthly|ಮಾಸಿಕ"] } },
  { name: "Sample Process Studio|ಮಾದರಿ ಪ್ರಕ್ರಿಯಾ ಕೇಂದ್ರ", place: "Tumakuru|ತುಮಕೂರು", years: 8, offers: { 1: ["₹12,000 per plan|ಪ್ರತಿ ಯೋಜನೆಗೆ ₹12,000", "3 weeks|3 ವಾರ"], 4: ["₹34,000 per certification|ಪ್ರತಿ ಪ್ರಮಾಣೀಕರಣಕ್ಕೆ ₹34,000", "10 weeks|10 ವಾರ"], 5: ["₹25,000 per study|ಪ್ರತಿ ಅಧ್ಯಯನಕ್ಕೆ ₹25,000", "4 weeks|4 ವಾರ"] } },
]

export const kinds = ["Manufacturer|ಉತ್ಪಾದಕರು", "Supplier|ಪೂರೈಕೆದಾರರು", "Buyer|ಖರೀದಿದಾರರು", "Exporter|ರಫ್ತುದಾರರು", "Service provider|ಸೇವಾದಾರರು"]
export const industries = ["Precision engineering|ನಿಖರ ಎಂಜಿನಿಯರಿಂಗ್", "Textiles|ಜವಳಿ", "Food processing|ಆಹಾರ ಸಂಸ್ಕರಣೆ", "Electronics|ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್", "Handicrafts|ಕರಕುಶಲ", "Packaging|ಪ್ಯಾಕೇಜಿಂಗ್", "Technology services|ತಂತ್ರಜ್ಞಾನ ಸೇವೆ"]
type Entry = { name: string; district: string; industry: number; kind: number; size: string; offer: string }
const e = (name: string, district: string, industry: number, kind: number, size: string, offer: string): Entry => ({ name, district, industry, kind, size, offer })
const [micro, small, medium] = ["Micro|ಸೂಕ್ಷ್ಮ", "Small|ಸಣ್ಣ", "Medium|ಮಧ್ಯಮ"]
export const directory: Entry[] = [
  e("Sai Precision Engineering", "Mysuru|ಮೈಸೂರು", 0, 0, micro, "Turned shafts and bushes|ಶಾಫ್ಟ್ ಮತ್ತು ಬುಷ್"),
  e("Sample Silk Weavers", "Mysuru|ಮೈಸೂರು", 1, 3, small, "Silk sarees and fabric|ರೇಷ್ಮೆ ಸೀರೆ ಮತ್ತು ಬಟ್ಟೆ"),
  e("Sample Coffee Works", "Mysuru|ಮೈಸೂರು", 2, 3, small, "Roasted coffee beans|ಹುರಿದ ಕಾಫಿ ಬೀಜ"),
  e("Sample Circuit Works", "Bengaluru Urban|ಬೆಂಗಳೂರು ನಗರ", 3, 0, small, "Circuit board assembly|ಸರ್ಕ್ಯೂಟ್ ಬೋರ್ಡ್ ಜೋಡಣೆ"),
  e("Sample Auto Systems", "Bengaluru Urban|ಬೆಂಗಳೂರು ನಗರ", 0, 2, medium, "Buys machined parts|ಯಂತ್ರಿತ ಬಿಡಿಭಾಗ ಖರೀದಿ"),
  e("Sample Software Studio", "Bengaluru Urban|ಬೆಂಗಳೂರು ನಗರ", 6, 4, micro, "Inventory and billing software|ದಾಸ್ತಾನು ಮತ್ತು ಬಿಲ್ಲಿಂಗ್ ತಂತ್ರಾಂಶ"),
  e("Sample Foundry", "Belagavi|ಬೆಳಗಾವಿ", 0, 1, small, "Iron castings|ಕಬ್ಬಿಣದ ಎರಕ"),
  e("Sample Millet Foods", "Dharwad|ಧಾರವಾಡ", 2, 0, micro, "Millet snacks and flour|ಸಿರಿಧಾನ್ಯ ತಿಂಡಿ ಮತ್ತು ಹಿಟ್ಟು"),
  e("Sample Cartons", "Tumakuru|ತುಮಕೂರು", 5, 1, small, "Corrugated boxes|ರಟ್ಟಿನ ಪೆಟ್ಟಿಗೆ"),
  e("Sample Toy Makers", "Bengaluru South|ಬೆಂಗಳೂರು ದಕ್ಷಿಣ", 4, 0, micro, "Lacquered wooden toys|ಬಣ್ಣದ ಮರದ ಆಟಿಕೆ"),
  e("Sample Coffee Roasters", "Kodagu|ಕೊಡಗು", 2, 3, small, "Roasted coffee|ಹುರಿದ ಕಾಫಿ"),
  e("Sample Cashew Processors", "Dakshina Kannada|ದಕ್ಷಿಣ ಕನ್ನಡ", 2, 3, medium, "Cashew kernels|ಗೋಡಂಬಿ"),
  e("Sample Bidri Craft", "Bidar|ಬೀದರ್", 4, 0, micro, "Inlaid metalware|ಬಿದರಿ ಲೋಹದ ವಸ್ತು"),
  e("Sample Dal Mill", "Kalaburagi|ಕಲಬುರಗಿ", 2, 0, small, "Tur dal|ತೊಗರಿ ಬೇಳೆ"),
  e("Sample Garments", "Ballari|ಬಳ್ಳಾರಿ", 1, 0, small, "Denim garments|ಡೆನಿಮ್ ಉಡುಪು"),
]

export const wasteSteps: [title: string, text: string][] = [
  ["List material|ವಸ್ತು ಪಟ್ಟಿ ಮಾಡಿ", "Quantity and pickup place|ಪ್ರಮಾಣ ಮತ್ತು ಸಂಗ್ರಹ ಸ್ಥಳ"],
  ["Connect|ಸಂಪರ್ಕಿಸಿ", "A recycler finds the listing|ಮರುಬಳಕೆದಾರರು ಪಟ್ಟಿ ಕಾಣುತ್ತಾರೆ"],
  ["Complete exchange|ವಿನಿಮಯ ಪೂರ್ಣಗೊಳಿಸಿ", "The collection is recorded|ಸಂಗ್ರಹ ದಾಖಲಾಗುತ್ತದೆ"],
]

/** What "List materials" shows at each of the three steps, for one sample exchange. */
type ListingStep = { heading: string; title: string; facts: [string, string][]; note: string; action: string; rules: [string, string][] }
const sampleRecycler = "Sample Metal Recyclers|ಮಾದರಿ ಲೋಹ ಮರುಬಳಕೆದಾರರು"
export const listingSteps: ListingStep[] = [
  {
    heading: "List surplus material from your unit|ನಿಮ್ಮ ಉದ್ಯಮಕ್ಕೆ ಬೇಡವಾದ ವಸ್ತು ಪಟ್ಟಿ ಮಾಡಿ",
    title: "Example listing|ಮಾದರಿ ಪಟ್ಟಿ",
    facts: [["Material|ವಸ್ತು", "Aluminium turnings|ಅಲ್ಯೂಮಿನಿಯಂ ತುಣುಕು"], ["Quantity|ಪ್ರಮಾಣ", "400 kg|400 ಕೆಜಿ"], ["Pickup place|ಸಂಗ್ರಹ ಸ್ಥಳ", "Mysuru|ಮೈಸೂರು"], ["Source|ಮೂಲ", "CNC machining|ಸಿಎನ್‌ಸಿ ಯಂತ್ರಣ"]],
    note: "Add photos and a pickup date before you publish.|ಪ್ರಕಟಿಸುವ ಮೊದಲು ಚಿತ್ರಗಳು ಮತ್ತು ಸಂಗ್ರಹ ದಿನಾಂಕ ಸೇರಿಸಿ.",
    action: "See how to list materials|ಪಟ್ಟಿ ಮಾಡುವ ವಿಧಾನ ನೋಡಿ",
    rules: [
      ["Who can see it|ಯಾರು ನೋಡಬಹುದು", "Recyclers and enterprises that can use this material.|ಈ ವಸ್ತುವನ್ನು ಬಳಸಬಲ್ಲ ಮರುಬಳಕೆದಾರರು ಮತ್ತು ಉದ್ಯಮಗಳು."],
      ["Who can collect it|ಯಾರು ಸಂಗ್ರಹಿಸಬಹುದು", "Only entities authorised for this category of waste.|ಈ ಪ್ರಕಾರದ ತ್ಯಾಜ್ಯಕ್ಕೆ ಅಧಿಕೃತರಾದವರು ಮಾತ್ರ."],
      ["When it closes|ಯಾವಾಗ ಮುಚ್ಚುತ್ತದೆ", "After the collection is recorded.|ಸಂಗ್ರಹ ದಾಖಲಾದ ನಂತರ."],
    ],
  },
  {
    heading: "Connect with a recycler who can use it|ಅದನ್ನು ಬಳಸಬಲ್ಲ ಮರುಬಳಕೆದಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ",
    title: "A recycler is interested|ಮರುಬಳಕೆದಾರರು ಆಸಕ್ತಿ ತೋರಿಸಿದ್ದಾರೆ",
    facts: [["Recycler|ಮರುಬಳಕೆದಾರ", sampleRecycler], ["Wants|ಬೇಕಾದದ್ದು", "All 400 kg|ಪೂರ್ಣ 400 ಕೆಜಿ"], ["Comes from|ಎಲ್ಲಿಂದ", "Bengaluru Urban|ಬೆಂಗಳೂರು ನಗರ"], ["Pickup|ಸಂಗ್ರಹ", "Within 10 days|10 ದಿನಗಳ ಒಳಗೆ"]],
    note: "Verify the recycler's authorisation before confirming.|ಒಪ್ಪುವ ಮೊದಲು ಮರುಬಳಕೆದಾರರ ಅಧಿಕೃತತೆ ಪರಿಶೀಲಿಸಿ.",
    action: "See how to connect|ಸಂಪರ್ಕಿಸುವ ವಿಧಾನ ನೋಡಿ",
    rules: [
      ["Who starts|ಯಾರು ಆರಂಭಿಸುತ್ತಾರೆ", "The recycler sends an enquiry about your listing.|ಮರುಬಳಕೆದಾರರು ನಿಮ್ಮ ಪಟ್ಟಿಯ ಬಗ್ಗೆ ವಿಚಾರಣೆ ಕಳುಹಿಸುತ್ತಾರೆ."],
      ["Who decides|ಯಾರು ನಿರ್ಧರಿಸುತ್ತಾರೆ", "You choose the recycler you want to work with.|ಯಾವ ಮರುಬಳಕೆದಾರರು ಬೇಕೆಂದು ನೀವೇ ಆಯ್ಕೆ ಮಾಡುತ್ತೀರಿ."],
      ["What you agree|ಯಾವುದಕ್ಕೆ ಒಪ್ಪಿಗೆ", "The quantity, the price and the pickup date.|ಪ್ರಮಾಣ, ಬೆಲೆ ಮತ್ತು ಸಂಗ್ರಹ ದಿನಾಂಕ."],
    ],
  },
  {
    heading: "Complete the exchange and maintain a record|ವಿನಿಮಯ ಪೂರ್ಣಗೊಳಿಸಿ, ದಾಖಲೆ ಇಟ್ಟುಕೊಳ್ಳಿ",
    title: "Collection recorded|ಸಂಗ್ರಹ ದಾಖಲಾಗಿದೆ",
    facts: [["Material|ವಸ್ತು", "Aluminium turnings|ಅಲ್ಯೂಮಿನಿಯಂ ತುಣುಕು"], ["Collected|ಸಂಗ್ರಹಿಸಿದ್ದು", "400 kg|400 ಕೆಜಿ"], ["Taken by|ಪಡೆದವರು", sampleRecycler], ["Listing|ಪಟ್ಟಿ", "Closed|ಮುಚ್ಚಲಾಗಿದೆ"]],
    note: "The material goes back into use instead of to a landfill.|ವಸ್ತು ಕಸದ ರಾಶಿಗೆ ಹೋಗದೆ ಮತ್ತೆ ಬಳಕೆಗೆ ಬರುತ್ತದೆ.",
    action: "See how an exchange is completed|ವಿನಿಮಯ ಪೂರ್ಣಗೊಳಿಸುವ ವಿಧಾನ ನೋಡಿ",
    rules: [
      ["What is recorded|ಏನು ದಾಖಲಾಗುತ್ತದೆ", "The material, the quantity and the collection date.|ವಸ್ತು, ಪ್ರಮಾಣ ಮತ್ತು ಸಂಗ್ರಹ ದಿನಾಂಕ."],
      ["Who confirms it|ಯಾರು ದೃಢೀಕರಿಸುತ್ತಾರೆ", "Both you and the recycler.|ನೀವು ಮತ್ತು ಮರುಬಳಕೆದಾರರು ಇಬ್ಬರೂ."],
      ["What comes next|ಮುಂದೇನು", "List more material whenever you have it.|ವಸ್ತು ಇದ್ದಾಗ ಮತ್ತೆ ಪಟ್ಟಿ ಮಾಡಿ."],
    ],
  },
]

export const materialTypes = ["Metal scrap|ಲೋಹದ ತ್ಯಾಜ್ಯ", "Textile waste|ಜವಳಿ ತ್ಯಾಜ್ಯ"]
const ferrous = "For recyclers authorised for metal scrap|ಲೋಹದ ತ್ಯಾಜ್ಯಕ್ಕೆ ಅಧಿಕೃತರಾದ ಮರುಬಳಕೆದಾರರಿಗೆ"
export const materials: { name: string; type: string; district: string; kg: number; source: string; condition: string; by: string; pickup: string; allowed: string; agreed?: boolean }[] = [
  { name: "Aluminium turnings|ಅಲ್ಯೂಮಿನಿಯಂ ತುಣುಕು", type: materialTypes[0], district: "Mysuru|ಮೈಸೂರು", kg: 400, source: "CNC machining|ಸಿಎನ್‌ಸಿ ಯಂತ್ರಣ", condition: "Dry, sorted|ಒಣ, ವಿಂಗಡಿಸಿದ", by: "Sai Precision Engineering", pickup: "Within 10 days|10 ದಿನಗಳ ಒಳಗೆ", allowed: "For recyclers authorised for non-ferrous scrap|ಕಬ್ಬಿಣೇತರ ಲೋಹದ ತ್ಯಾಜ್ಯಕ್ಕೆ ಅಧಿಕೃತರಾದ ಮರುಬಳಕೆದಾರರಿಗೆ" },
  { name: "Steel scrap|ಉಕ್ಕಿನ ತ್ಯಾಜ್ಯ", type: materialTypes[0], district: "Bengaluru Urban|ಬೆಂಗಳೂರು ನಗರ", kg: 500, source: "Fabrication|ಫ್ಯಾಬ್ರಿಕೇಶನ್", condition: "Mixed sizes|ವಿವಿಧ ಗಾತ್ರ", by: "Sample Fabricators", pickup: "Any weekday|ಯಾವುದೇ ವಾರದ ದಿನ", allowed: ferrous },
  { name: "Metal offcuts|ಲೋಹದ ತುಂಡುಗಳು", type: materialTypes[0], district: "Belagavi|ಬೆಳಗಾವಿ", kg: 800, source: "Sheet cutting|ಶೀಟ್ ಕತ್ತರಿಸುವಿಕೆ", condition: "Clean, flat|ಸ್ವಚ್ಛ, ಚಪ್ಪಟೆ", by: "Sample Press Works", pickup: "Date agreed|ದಿನಾಂಕ ನಿಗದಿಯಾಗಿದೆ", allowed: ferrous, agreed: true },
  { name: "Cotton waste|ಹತ್ತಿ ತ್ಯಾಜ್ಯ", type: materialTypes[1], district: "Ballari|ಬಳ್ಳಾರಿ", kg: 250, source: "Garment cutting|ಉಡುಪು ಕತ್ತರಿಸುವಿಕೆ", condition: "Baled, dry|ಕಟ್ಟು ಮಾಡಿದ, ಒಣ", by: "Sample Garments", pickup: "Within 15 days|15 ದಿನಗಳ ಒಳಗೆ", allowed: "For enterprises that can reuse textile waste|ಜವಳಿ ತ್ಯಾಜ್ಯ ಮರುಬಳಸಬಲ್ಲ ಉದ್ಯಮಗಳಿಗೆ" },
]

/** Sample names. Replace them when the department confirms the real award categories. */
export const awardCategories = {
  innovation: "Innovation|ನಾವೀನ್ಯತೆ",
  manufacturing: "Manufacturing Excellence|ಉತ್ಪಾದನಾ ಶ್ರೇಷ್ಠತೆ",
  sustainability: "Sustainability|ಸುಸ್ಥಿರತೆ",
  women: "Women Entrepreneurship|ಮಹಿಳಾ ಉದ್ಯಮಶೀಲತೆ",
}
/** The four steps of an award, with an icon. The descriptions, checks and criteria are also samples. */
export const awardSteps: { title: string; text: string; icon: string }[] = [
  { title: "Apply|ಅರ್ಜಿ", text: "Select a category and submit your application.|ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ, ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.", icon: "file-text" },
  { title: "Verification|ಪರಿಶೀಲನೆ", text: "Your enterprise details are verified.|ನಿಮ್ಮ ಉದ್ಯಮದ ವಿವರ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.", icon: "badge-check" },
  { title: "Evaluation|ಮೌಲ್ಯಮಾಪನ", text: "Applications in each category are evaluated.|ಪ್ರತಿ ವರ್ಗದ ಅರ್ಜಿಗಳನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಲಾಗುತ್ತದೆ.", icon: "clipboard-list" },
  { title: "Recognition|ಗೌರವ", text: "Selected enterprises are felicitated.|ಆಯ್ಕೆಯಾದ ಉದ್ಯಮಗಳಿಗೆ ಗೌರವ ಸಲ್ಲುತ್ತದೆ.", icon: "award" },
]
export const awardChecks = ["Udyam registration|ಉದ್ಯಮ್ ನೋಂದಣಿ", "Enterprise details|ಉದ್ಯಮದ ವಿವರ", "Supporting documents|ಪೂರಕ ದಾಖಲೆಗಳು"]
export const awardCriteria = ["Innovation|ನಾವೀನ್ಯತೆ", "Excellence|ಶ್ರೇಷ್ಠತೆ", "Contribution to Karnataka's growth|ಕರ್ನಾಟಕದ ಬೆಳವಣಿಗೆಗೆ ಕೊಡುಗೆ"]
