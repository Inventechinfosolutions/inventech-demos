// Each caption opens an existing portal guide. Scroll ranges are fractions of the journey.
export const chapters: [name: string, start: number, end: number, icon: string][] = [
  ["Manufacturing|ಉತ್ಪಾದನೆ", 0.1, 0.25, "factory"],
  ["Textiles|ಜವಳಿ", 0.25, 0.4, "fabric"],
  ["Food processing|ಆಹಾರ ಸಂಸ್ಕರಣೆ", 0.4, 0.55, "grain"],
  ["Technology|ತಂತ್ರಜ್ಞಾನ", 0.55, 0.7, "chip"],
  ["AI project report|ಎಐ ಯೋಜನಾ ವರದಿ", 0.7, 0.85, "file-text"],
  ["Business growth|ಉದ್ಯಮ ಬೆಳವಣಿಗೆ", 0.85, 1, "handshake"],
]

export const notes: [title: string, text: string, action: string, key: string][] = [
  [
    "Upgrade your machinery|ಯಂತ್ರೋಪಕರಣಗಳನ್ನು ನವೀಕರಿಸಿ",
    "Adding a production line? Compare equipment finance and term loans, then see which documents a bank will ask for.|ಹೊಸ ಉತ್ಪಾದನಾ ಘಟಕಕ್ಕೆ ಯಂತ್ರೋಪಕರಣ ಸಾಲ ಮತ್ತು ಅವಧಿ ಸಾಲವನ್ನು ಹೋಲಿಸಿ. ಬ್ಯಾಂಕಿಗೆ ಬೇಕಾದ ದಾಖಲೆಗಳನ್ನು ತಿಳಿಯಿರಿ.",
    "Explore machinery finance|ಯಂತ್ರೋಪಕರಣ ಸಾಲದ ವಿವರ",
    "svc1",
  ],
  [
    "Improve product quality|ಉತ್ಪನ್ನದ ಗುಣಮಟ್ಟ ಹೆಚ್ಚಿಸಿ",
    "Explore ZED certification for quality and sustainability. See how LEAN can help your workshop reduce waste and rework.|ಗುಣಮಟ್ಟಕ್ಕಾಗಿ ZED ಪ್ರಮಾಣೀಕರಣ ಹಾಗೂ ತ್ಯಾಜ್ಯ ಮತ್ತು ಮರುಕೆಲಸ ಕಡಿಮೆ ಮಾಡಲು LEAN ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
    "Explore ZED and LEAN|ZED ಮತ್ತು LEAN ವಿವರ",
    "prog2",
  ],
  [
    "Expand your production|ಉತ್ಪಾದನೆ ಹೆಚ್ಚಿಸಿ",
    "Planning to add sewing machines for a larger order? Estimate the equipment cost and the working capital you need for fabric and wages.|ದೊಡ್ಡ ಆರ್ಡರ್‌ಗೆ ಹೊಸ ಹೊಲಿಗೆ ಯಂತ್ರಗಳು ಬೇಕೇ? ಯಂತ್ರ, ಬಟ್ಟೆ ಮತ್ತು ವೇತನಕ್ಕೆ ಬೇಕಾದ ಬಂಡವಾಳ ಅಂದಾಜಿಸಿ.",
    "Plan a loan request|ಸಾಲದ ಸಿದ್ಧತೆ",
    "svc1",
  ],
  [
    "Reach new buyers|ಹೊಸ ಖರೀದಿದಾರರನ್ನು ತಲುಪಿ",
    "Show buyers the garments you make and how many you can deliver. Use SME Connect to find matching orders and prepare a quote.|ನೀವು ತಯಾರಿಸುವ ಉಡುಪು ಮತ್ತು ಪೂರೈಕೆ ಸಾಮರ್ಥ್ಯವನ್ನು ತೋರಿಸಿ. SME Connect ಮೂಲಕ ಬೇಡಿಕೆ ಹುಡುಕಿ ದರಪಟ್ಟಿ ಸಿದ್ಧಪಡಿಸಿ.",
    "Explore SME Connect|SME Connect ವಿವರ",
    "svc2",
  ],
  [
    "Modernise food processing|ಆಹಾರ ಸಂಸ್ಕರಣೆಯನ್ನು ಆಧುನೀಕರಿಸಿ",
    "From sorting fruit to filling bottles, each step needs the right equipment. Explore credit support for a new processing or packaging line.|ಹಣ್ಣು ವಿಂಗಡಣೆಯಿಂದ ಬಾಟಲಿ ತುಂಬುವವರೆಗೆ ಸೂಕ್ತ ಯಂತ್ರ ಬೇಕು. ಸಂಸ್ಕರಣೆ ಅಥವಾ ಪ್ಯಾಕೇಜಿಂಗ್ ಘಟಕಕ್ಕೆ ಸಾಲದ ನೆರವು ಪರಿಶೀಲಿಸಿ.",
    "Explore credit support|ಸಾಲದ ನೆರವು ಹುಡುಕಿ",
    "prog1",
  ],
  [
    "Find a use for food waste|ಆಹಾರ ತ್ಯಾಜ್ಯ ಮರುಬಳಕೆ",
    "Fruit peels left after processing? Learn how to describe the material, quantity and pickup location for potential recyclers.|ಹಣ್ಣಿನ ಸಿಪ್ಪೆ ಉಳಿದಿದೆಯೇ? ಮರುಬಳಕೆದಾರರಿಗೆ ತ್ಯಾಜ್ಯದ ವಿಧ, ಪ್ರಮಾಣ ಮತ್ತು ಸಂಗ್ರಹಣೆಯ ಸ್ಥಳವನ್ನು ತಿಳಿಸುವ ವಿಧಾನ ನೋಡಿ.",
    "Explore Waste Exchange|ತ್ಯಾಜ್ಯ ವಿನಿಮಯ ವಿವರ",
    "svc5",
  ],
  [
    "Adopt new technology|ಹೊಸ ತಂತ್ರಜ್ಞಾನ ಅಳವಡಿಸಿ",
    "Upgrading your electronics workshop? Explore RAMP technology clinics and get guidance on tools, testing and production methods.|ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಘಟಕದ ಸುಧಾರಣೆಗೆ RAMP ತಂತ್ರಜ್ಞಾನ ಕ್ಲಿನಿಕ್‌ಗಳು, ಉಪಕರಣಗಳು ಮತ್ತು ಪರೀಕ್ಷಾ ವಿಧಾನಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
    "Explore RAMP programmes|RAMP ಕಾರ್ಯಕ್ರಮಗಳು",
    "svc9",
  ],
  [
    "Build new skills|ಹೊಸ ಕೌಶಲಗಳನ್ನು ಕಲಿಯಿರಿ",
    "Help your team learn a new tool or process. Find technical workshops and skills training by topic and district.|ನಿಮ್ಮ ತಂಡಕ್ಕೆ ಹೊಸ ತಂತ್ರ ಕಲಿಸಿ. ವಿಷಯ ಮತ್ತು ಜಿಲ್ಲೆ ಆಧರಿಸಿ ತಾಂತ್ರಿಕ ಕಾರ್ಯಾಗಾರ ಹಾಗೂ ಕೌಶಲ ತರಬೇತಿ ಹುಡುಕಿ.",
    "Find training and events|ತರಬೇತಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು",
    "svc4",
  ],
  [
    "From idea to project report|ಕಲ್ಪನೆಯಿಂದ ಯೋಜನಾ ವರದಿಗೆ",
    "See how AI can turn your equipment costs, investment and expected sales into a draft Detailed Project Report (DPR) for review.|ಯಂತ್ರಗಳ ವೆಚ್ಚ, ಹೂಡಿಕೆ ಮತ್ತು ನಿರೀಕ್ಷಿತ ಮಾರಾಟದಿಂದ ಎಐ ನೆರವಿನಲ್ಲಿ ವಿಸ್ತೃತ ಯೋಜನಾ ವರದಿಯ ಕರಡು ಹೇಗೆ ರೂಪುಗೊಳ್ಳುತ್ತದೆ ಎಂದು ನೋಡಿ.",
    "Explore AI DPR|ಎಐ ಡಿಪಿಆರ್ ವಿವರ",
    "svc3",
  ],
  [
    "Meet your next partner|ಹೊಸ ಪಾಲುದಾರರನ್ನು ಭೇಟಿ ಮಾಡಿ",
    "Talk through order quantities, prices and delivery dates. See how buyers and suppliers can exchange proposals on SME Connect.|ಪ್ರಮಾಣ, ಬೆಲೆ ಮತ್ತು ವಿತರಣಾ ದಿನಾಂಕದ ಬಗ್ಗೆ ಚರ್ಚಿಸಿ. SME Connect ಮೂಲಕ ಪ್ರಸ್ತಾವನೆ ವಿನಿಮಯ ಮಾಡುವ ವಿಧಾನ ನೋಡಿ.",
    "Connect with buyers|ಖರೀದಿದಾರರ ಸಂಪರ್ಕ",
    "svc2",
  ],
]
