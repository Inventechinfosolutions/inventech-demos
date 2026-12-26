export type Point = [x: number, y: number]

export type Shot = {
  /** File name in src/landing/reels, without the extension. */
  clip: string
  /** Scene progress at which this shot starts. */
  at: number
  /** Part of the clip to use, as fractions. Defaults to all of it. */
  from?: number
  to?: number
  /** For the last shot: progress at which the clip has finished, after which it holds still. */
  until?: number
  /** Side kept clear for text. The picture sits on the other side. */
  side: "left" | "right"
  /** The described object's position in the source frame, evenly spaced through the shot. */
  keys: Point[]
  /** Where that object should sit inside the picture area. */
  place?: Point
  /** Width of the picture area on wide screens, as a fraction of the stage. */
  span?: number
  /** Backdrop colour for a clip filmed on a light background. */
  light?: string
  alt: string
}

export type Note = { from: number; to: number; tag?: string; title: string; text: string; action?: string; label?: string; lead?: boolean }

export type SceneConfig = {
  /** Section height in viewport heights. The film advances over this minus one screen. */
  length: number
  /** Cross-fade between shots over this much progress. Without it the next shot wipes in. */
  fade?: number
  shots: Shot[]
  notes: Note[]
}

export const scenes = {
  hero: {
    length: 2.9,
    fade: 0.1,
    shots: [
      {
        clip: "lathe", at: 0, side: "left", span: 1, place: [0.5, 0.5], keys: [[0.46, 0.47]],
        alt: "A CNC lathe turns a steel component|ಸಿಎನ್‌ಸಿ ಲೇತ್ ಯಂತ್ರ ಉಕ್ಕಿನ ಬಿಡಿಭಾಗವನ್ನು ಕತ್ತರಿಸುತ್ತಿದೆ",
      },
      {
        clip: "hands", at: 0.66, side: "right", span: 0.84, keys: [[0.31, 0.51], [0.33, 0.49], [0.29, 0.54]],
        alt: "Hands typing on a laptop|ಲ್ಯಾಪ್‌ಟಾಪ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡುತ್ತಿರುವ ಕೈಗಳು",
      },
    ],
    notes: [
      {
        from: 0.27, to: 0.57, tag: "Equipment finance|ಯಂತ್ರ ಸಾಲ", title: "Planning technology upgradation?|ಯಂತ್ರೋಪಕರಣ ನವೀಕರಿಸಲು ಯೋಜಿಸುತ್ತಿದ್ದೀರಾ?",
        text: "Avail equipment finance and Government assistance for the expansion of your enterprise.|ನಿಮ್ಮ ಉದ್ಯಮ ವಿಸ್ತರಣೆಗೆ ಯಂತ್ರೋಪಕರಣ ಸಾಲ ಮತ್ತು ಸರ್ಕಾರಿ ನೆರವು ತಿಳಿಯಿರಿ.",
        action: "#finance", label: "Explore finance|ಹಣಕಾಸು ನೋಡಿ",
      },
      {
        from: 0.66, to: 1, tag: "Enterprise profile|ಉದ್ಯಮ ಪ್ರೊಫೈಲ್", title: "One verified enterprise profile|ಒಂದು ಪರಿಶೀಲಿಸಿದ ಪ್ರೊಫೈಲ್",
        text: "Begin with Udyam Registration and view the services applicable to your enterprise.|ಉದ್ಯಮ್ ಮೂಲಕ ಆರಂಭಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಉದ್ಯಮಕ್ಕೆ ಹೊಂದುವ ಸೇವೆಗಳನ್ನು ನೋಡಿ.",
        action: "#register", label: "View registration|ನೋಂದಣಿ ನೋಡಿ",
      },
    ],
  },
  // `connect` and `waste` have no notes: engine/CardScene.tsx draws their heading and card.
  connect: {
    length: 2.6,
    shots: [
      { clip: "handshake", at: 0, until: 0.3, side: "left", keys: [[0.47, 0.42], [0.4, 0.32], [0.41, 0.29], [0.4, 0.34]], place: [0.62, 0.45], alt: "Two business people shake hands over printed reports|ಇಬ್ಬರು ಉದ್ಯಮಿಗಳು ಕೈಕುಲುಕುತ್ತಿದ್ದಾರೆ" },
    ],
    notes: [],
  },
  /** The `Short` versions are for phones and reduced motion, where the card is a section of its own. */
  connectShort: {
    length: 1.5,
    shots: [
      { clip: "handshake", at: 0, side: "left", keys: [[0.47, 0.42], [0.4, 0.32], [0.41, 0.29], [0.4, 0.34]], place: [0.62, 0.45], alt: "Two business people shake hands over printed reports|ಇಬ್ಬರು ಉದ್ಯಮಿಗಳು ಕೈಕುಲುಕುತ್ತಿದ್ದಾರೆ" },
    ],
    notes: [
      {
        from: 0, to: 1, lead: true, tag: "SME Connect|ಎಸ್‌ಎಂಇ ಸಂಪರ್ಕ", title: "Your next buyer could be here.|ನಿಮ್ಮ ಮುಂದಿನ ಗ್ರಾಹಕ ಇಲ್ಲಿರಬಹುದು.",
        text: "View verified buyer requirements, respond to enquiries and establish linkages with prospective buyers.|ಪರಿಶೀಲಿತ ಬೇಡಿಕೆಗಳನ್ನು ಹುಡುಕಿ, ವಿಚಾರಣೆಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಿ ಮತ್ತು ಖರೀದಿದಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
        action: "svc2", label: "Explore SME Connect|ಎಸ್‌ಎಂಇ ಸಂಪರ್ಕ ನೋಡಿ",
      },
    ],
  },
  waste: {
    length: 3,
    shots: [
      { clip: "scrap", at: 0, until: 0.3, side: "right", keys: [[0.49, 0.05], [0.485, 0.15], [0.46, 0.3], [0.37, 0.5], [0.36, 0.7], [0.335, 0.82], [0.33, 0.85]], place: [0.46, 0.5], alt: "A mechanical claw lifts scrap metal in a recycling yard|ಮರುಬಳಕೆ ಘಟಕದಲ್ಲಿ ಯಂತ್ರ ಲೋಹದ ತ್ಯಾಜ್ಯವನ್ನು ಎತ್ತುತ್ತಿದೆ" },
    ],
    notes: [],
  },
  wasteShort: {
    length: 1.5,
    shots: [
      { clip: "scrap", at: 0, side: "right", keys: [[0.49, 0.05], [0.485, 0.15], [0.46, 0.3], [0.37, 0.5], [0.36, 0.7], [0.335, 0.82], [0.33, 0.85]], place: [0.46, 0.5], alt: "A mechanical claw lifts scrap metal in a recycling yard|ಮರುಬಳಕೆ ಘಟಕದಲ್ಲಿ ಯಂತ್ರ ಲೋಹದ ತ್ಯಾಜ್ಯವನ್ನು ಎತ್ತುತ್ತಿದೆ" },
    ],
    notes: [
      {
        from: 0, to: 1, lead: true, tag: "Waste Exchange|ತ್ಯಾಜ್ಯ ವಿನಿಮಯ", title: "Convert industrial waste into a resource.|ಕೈಗಾರಿಕಾ ತ್ಯಾಜ್ಯವನ್ನು ಅವಕಾಶವಾಗಿಸಿ.",
        text: "Link surplus material and industrial waste with authorised recyclers and enterprises that can reuse them.|ಉಳಿದ ವಸ್ತು ಮತ್ತು ಕೈಗಾರಿಕಾ ತ್ಯಾಜ್ಯವನ್ನು ಮರುಬಳಕೆದಾರರು ಮತ್ತು ಉದ್ಯಮಗಳಿಗೆ ತಲುಪಿಸಿ.",
        action: "svc5", label: "Explore Waste Exchange|ತ್ಯಾಜ್ಯ ವಿನಿಮಯ ನೋಡಿ",
      },
    ],
  },
  brand: {
    length: 2.7,
    shots: [
      { clip: "coffee", at: 0, side: "left", keys: [[0.52, 0.4], [0.53, 0.4], [0.4, 0.45], [0.33, 0.53], [0.22, 0.5], [0.2, 0.5]], alt: "Ripe coffee cherries on a plant in Kodagu|ಕೊಡಗಿನ ಗಿಡದಲ್ಲಿ ಹಣ್ಣಾದ ಕಾಫಿ" },
      { clip: "toy", at: 0.54, side: "left", light: "#f1efee", keys: [[0.48, 0.4], [0.555, 0.44], [0.518, 0.37], [0.59, 0.43], [0.565, 0.43], [0.565, 0.42]], alt: "A lacquered wooden rattle made in Channapatna, spinning in a hand|ಚನ್ನಪಟ್ಟಣದ ಬಣ್ಣದ ಮರದ ಗಿಲಕಿ" },
    ],
    notes: [
      {
        from: 0, to: 0.27, lead: true, tag: "Brand Karnataka|ಬ್ರ್ಯಾಂಡ್ ಕರ್ನಾಟಕ", title: "Made in Karnataka. Ready for greater markets.|ಕರ್ನಾಟಕದಲ್ಲಿ ತಯಾರಿ. ದೊಡ್ಡ ಮಾರುಕಟ್ಟೆಗೆ ಸಿದ್ಧ.",
        text: "Showcase local products, enhance market visibility and access new market opportunities.|ಸ್ಥಳೀಯ ಉತ್ಪನ್ನಗಳನ್ನು ಪ್ರದರ್ಶಿಸಿ, ಉದ್ಯಮದ ಗೋಚರತೆ ಹೆಚ್ಚಿಸಿ ಮತ್ತು ಹೊಸ ಮಾರುಕಟ್ಟೆ ಹುಡುಕಿ.",
        action: "svc8", label: "Discover Brand Karnataka|ಬ್ರ್ಯಾಂಡ್ ಕರ್ನಾಟಕ ನೋಡಿ",
      },
      {
        from: 0.3, to: 0.52, tag: "Kodagu|ಕೊಡಗು", title: "Coffee, from estate to shelf|ತೋಟದಿಂದ ಅಂಗಡಿಗೆ ಕಾಫಿ",
        text: "One District One Product (ODOP) gives each district's speciality a place in the product showcase.|ಒಂದು ಜಿಲ್ಲೆ ಒಂದು ಉತ್ಪನ್ನ (ODOP) ಪ್ರತಿ ಜಿಲ್ಲೆಯ ವಿಶೇಷ ಉತ್ಪನ್ನಕ್ಕೆ ಪ್ರದರ್ಶನದಲ್ಲಿ ಸ್ಥಾನ ನೀಡುತ್ತದೆ.",
      },
      {
        from: 0.58, to: 1, tag: "Channapatna|ಚನ್ನಪಟ್ಟಣ", title: "A craft with its own story|ತನ್ನದೇ ಕಥೆಯಿರುವ ಕರಕುಶಲ",
        text: "Approved products appear in a searchable showcase, each with a QR code that leads to its maker.|ಅನುಮೋದಿತ ಉತ್ಪನ್ನಗಳು ಹುಡುಕಬಹುದಾದ ಪ್ರದರ್ಶನದಲ್ಲಿ ಕ್ಯೂಆರ್ ಕೋಡ್‌ನೊಂದಿಗೆ ಕಾಣಿಸುತ್ತವೆ.",
        action: "svc8", label: "How listing works|ಪಟ್ಟಿ ಮಾಡುವ ವಿಧಾನ",
      },
    ],
  },
} satisfies Record<string, SceneConfig>
