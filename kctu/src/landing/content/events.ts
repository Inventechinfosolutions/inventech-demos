type SampleEvent = { month: number; day: number; name: string; district: string; category: string; mode: "In person|ನೇರ" | "Online|ಆನ್‌ಲೈನ್"; text: string; seats?: [taken: number, total: number]; registration?: "open" | "closed" }

// The first three come from the presentation. The rest illustrate the filters. None is a confirmed event.
const samples: SampleEvent[] = [
  { month: 3, day: 15, name: "ZED awareness workshop|ಝೆಡ್ ಅರಿವು ಕಾರ್ಯಾಗಾರ", district: "Bengaluru Urban|ಬೆಂಗಳೂರು ನಗರ", category: "Quality|ಗುಣಮಟ್ಟ", mode: "In person|ನೇರ", text: "Learn about certification steps and prepare a quality checklist for your unit.|ಪ್ರಮಾಣೀಕರಣದ ಹಂತ ತಿಳಿದು ನಿಮ್ಮ ಘಟಕದ ಗುಣಮಟ್ಟ ಪರಿಶೀಲಿಸಿ." },
  { month: 3, day: 22, name: "LEAN manufacturing training|ಲೀನ್ ಉತ್ಪಾದನಾ ತರಬೇತಿ", district: "Mysuru|ಮೈಸೂರು", category: "Productivity|ಉತ್ಪಾದಕತೆ", mode: "In person|ನೇರ", text: "Identify bottlenecks in a production line and explore ways to reduce waste.|ಉತ್ಪಾದನೆಯಲ್ಲಿನ ಅಡೆತಡೆ ಗುರುತಿಸಿ ಮತ್ತು ತ್ಯಾಜ್ಯ ಕಡಿಮೆ ಮಾಡುವ ವಿಧಾನ ತಿಳಿಯಿರಿ.", seats: [34, 100], registration: "open" },
  { month: 3, day: 28, name: "Technology adoption seminar|ತಂತ್ರಜ್ಞಾನ ಅಳವಡಿಕೆ ವಿಚಾರ ಸಂಕಿರಣ", district: "Dharwad|ಧಾರವಾಡ", category: "Technology|ತಂತ್ರಜ್ಞಾನ", mode: "In person|ನೇರ", text: "Explore digital tools for inventory, invoicing and production planning. Venue: Hubballi.|ದಾಸ್ತಾನು, ಬಿಲ್ ಮತ್ತು ಉತ್ಪಾದನಾ ಯೋಜನೆಗೆ ಡಿಜಿಟಲ್ ಸಾಧನಗಳ ಮಾಹಿತಿ. ಸ್ಥಳ: ಹುಬ್ಬಳ್ಳಿ." },
  { month: 4, day: 6, name: "Export basics for small units|ಸಣ್ಣ ಘಟಕಗಳಿಗೆ ರಫ್ತು ಪರಿಚಯ", district: "Mysuru|ಮೈಸೂರು", category: "Market access|ಮಾರುಕಟ್ಟೆ", mode: "Online|ಆನ್‌ಲೈನ್", text: "An introduction to export registration, documents and finding overseas buyers.|ರಫ್ತು ನೋಂದಣಿ, ದಾಖಲೆ ಮತ್ತು ವಿದೇಶಿ ಖರೀದಿದಾರರ ಪರಿಚಯ." },
  { month: 4, day: 14, name: "Women entrepreneurs' finance clinic|ಮಹಿಳಾ ಉದ್ಯಮಿಗಳ ಹಣಕಾಸು ಕ್ಲಿನಿಕ್", district: "Belagavi|ಬೆಳಗಾವಿ", category: "Finance|ಹಣಕಾಸು", mode: "In person|ನೇರ", text: "Prepare a loan application and project report with guidance.|ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಸಾಲದ ಅರ್ಜಿ ಮತ್ತು ಯೋಜನಾ ವರದಿ ಸಿದ್ಧಪಡಿಸಿ." },
  { month: 4, day: 21, name: "Digital marketing for artisans|ಕುಶಲಕರ್ಮಿಗಳಿಗೆ ಡಿಜಿಟಲ್ ಮಾರುಕಟ್ಟೆ", district: "Bengaluru South|ಬೆಂಗಳೂರು ದಕ್ಷಿಣ", category: "Market access|ಮಾರುಕಟ್ಟೆ", mode: "Online|ಆನ್‌ಲೈನ್", text: "Photograph, describe and list handmade products online.|ಕರಕುಶಲ ಉತ್ಪನ್ನಗಳ ಚಿತ್ರ, ವಿವರ ಮತ್ತು ಆನ್‌ಲೈನ್ ಪಟ್ಟಿ." },
]

const today = new Date()
today.setHours(0, 0, 0, 0)

/** Sample dates roll to their next occurrence, so a past date is never shown as upcoming. */
export const events = samples
  .map((e) => {
    const date = new Date(today.getFullYear(), e.month - 1, e.day)
    if (date < today) date.setFullYear(date.getFullYear() + 1)
    return { ...e, date }
  })
  .sort((a, b) => +a.date - +b.date)

const kannadaMonths = ["ಜನವರಿ", "ಫೆಬ್ರವರಿ", "ಮಾರ್ಚ್", "ಏಪ್ರಿಲ್", "ಮೇ", "ಜೂನ್", "ಜುಲೈ", "ಆಗಸ್ಟ್", "ಸೆಪ್ಟೆಂಬರ್", "ಅಕ್ಟೋಬರ್", "ನವೆಂಬರ್", "ಡಿಸೆಂಬರ್"]
/** The date as 2027-03-22, in local time. */
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
export const monthName = (d: Date) => `${d.toLocaleString("en-IN", { month: "long" })}|${kannadaMonths[d.getMonth()]}`

/** Where registration stands. A workshop with no `registration` has not opened yet. */
export function status(e: Pick<SampleEvent, "seats" | "registration"> & { date: Date }): { key: "open" | "full" | "closed" | "soon"; text: string } {
  if (e.registration === "closed" || e.date < today) return { key: "closed", text: "Registration closed|ನೋಂದಣಿ ಮುಗಿದಿದೆ" }
  if (e.seats && e.seats[0] >= e.seats[1]) return { key: "full", text: "All seats filled|ಸ್ಥಾನ ಭರ್ತಿ" }
  if (e.registration === "open") return { key: "open", text: "Registration open|ನೋಂದಣಿ ತೆರೆದಿದೆ" }
  return { key: "soon", text: "Registration opens soon|ನೋಂದಣಿ ಶೀಘ್ರದಲ್ಲಿ" }
}
