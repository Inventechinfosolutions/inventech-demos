/** Large, low-text flow pieces for presenting. Positions are in the 1672×941 space used by `RefSlide`. */
import { FinanceReveal } from "@/components/finance"
import { at } from "@/components/refSlide"
import { ArrowRight, CheckCircle, ShieldCheck, WarningCircle, type KctuIcon } from "@/lib/icons"

const TONES = ["#0a4296", "#4f1d9e", "#15700d", "#d9540a", "#0b6b8f"]
const LEFT = 60
const WIDTH = 1552

type Card = { title: string; note: string; role?: string }

/** One colour per role, so the same actor reads the same on every slide. */
const ROLE_TONES: Record<string, string> = { MSME: "#15700d", "Our team": "#0a4296", "Our team + KCTU": "#4f1d9e", Portal: "#0a4296", "Portal + Udyam": "#0a4296", Agency: "#d9540a", "Agency + KCTU": "#d9540a", "CERT-In auditor": "#0b6b8f", Department: "#4f1d9e", Admin: "#4f1d9e", Recycler: "#0b6b8f", IA: "#0b6b8f", DIC: "#4f1d9e", District: "#0b6b8f", Stakeholders: "#15700d", iPGRS: "#d9540a", AI: "#4f1d9e", Directorate: "#4f1d9e", Officials: "#4f1d9e", "KCTU / Dept": "#4f1d9e", Creator: "#0a4296", "Reviewer + Approver": "#4f1d9e", Publisher: "#15700d", Bank: "#0b6b8f", BDSP: "#0b6b8f", Buyer: "#4f1d9e", "Supplier / Partner": "#15700d", Supplier: "#15700d", Partner: "#15700d" }

/**
 * One card per click: card `i` shows from beat `i + 1`.
 * `stairs` drops each card by that many pixels, to read as a hierarchy.
 */
export function FlowCards({ cards, icons, beat, y, h, stairs = 0, noteSize = 21, gap = 54, arrows = true, apart = false }: { cards: readonly Card[]; icons: KctuIcon[]; beat: number; y: number; h: number; stairs?: number; noteSize?: number; gap?: number; arrows?: boolean; apart?: boolean }) {
  const w = (WIDTH - gap * (cards.length - 1)) / cards.length
  return (
    <>
      {cards.map((card, i) => {
        const Icon = icons[i]
        const x = LEFT + i * (w + gap)
        // `apart` lifts the last card out of the ladder, behind a divider
        const alone = apart && i === cards.length - 1
        const top = alone ? y : y + i * stairs
        const tone = TONES[i % TONES.length]
        return (
          <FinanceReveal key={card.title} show={beat >= i + 1}>
            {alone && <span className="border-l-[4px] border-dashed border-[#8aa6d1]" style={at(x - gap / 2 - 2, y, 4, h + stairs * (cards.length - 2))} />}
            <div className="flex flex-col items-center rounded-[28px] bg-white px-3 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(x, top, w, h), borderTop: `10px solid ${tone}` }}>
              {card.role && (
                <span className="mt-4 rounded-full px-5 py-1 text-[20px] leading-[30px] font-extrabold whitespace-nowrap text-white" style={{ background: ROLE_TONES[card.role] ?? "#4a5a78" }}>
                  {card.role}
                </span>
              )}
              <span className={`${card.role ? "mt-3 size-[112px]" : "mt-7 size-[132px]"} flex shrink-0 items-center justify-center rounded-full`} style={{ background: `${tone}14`, color: tone }}>
                <Icon size={card.role ? 66 : 78} weight="duotone" />
              </span>
              <p className="m-0 mt-5 text-[30px] leading-[34px] font-extrabold whitespace-pre-line text-[#0b1f55]">{card.title}</p>
              <p className="m-0 mt-3 font-semibold whitespace-pre-line text-[#4a5a78]" style={{ fontSize: noteSize, lineHeight: 1.3 }}>{card.note}</p>
            </div>
            {arrows && i > 0 && <ArrowRight size={40} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: x - gap / 2 - 20, top: top - stairs / 2 + h / 2 - 20 }} />}
          </FinanceReveal>
        )
      })}
    </>
  )
}

export function TakeawayRow({ items, y }: { items: readonly string[]; y: number }) {
  return (
    <div className="flex items-center justify-center gap-8" style={at(LEFT, y, WIDTH, 68)}>
      {items.map((item) => (
        <span key={item} className="flex h-full items-center gap-3 rounded-full bg-[#eef5fe] px-9 text-[27px] font-extrabold whitespace-nowrap text-[#0b1f55] ring-2 ring-[#c4dbf5]">
          <CheckCircle size={34} weight="fill" className="text-[#15800d]" />
          {item}
        </span>
      ))}
    </div>
  )
}

/** `warn` is for limits and disclaimers: orange with a warning sign instead of green. */
export function Banner({ text, y, warn = false }: { text: string; y: number; warn?: boolean }) {
  const Icon = warn ? WarningCircle : ShieldCheck
  return (
    <div className={`flex items-center justify-center gap-4 rounded-[20px] text-[32px] font-extrabold whitespace-nowrap text-white ${warn ? "bg-[linear-gradient(180deg,#d9540a,#b23f00)]" : "bg-[linear-gradient(180deg,#1d7a14,#0d5408)]"}`} style={at(LEFT, y, WIDTH, 92)}>
      <Icon size={50} weight="fill" />
      {text}
    </div>
  )
}

/** A system in an integration diagram: icon, name and what is exchanged. */
export function SystemCard({ x, y, w, h, tone, icon: Icon, title, note, points = [] }: { x: number; y: number; w: number; h: number; tone: number; icon: KctuIcon; title: string; note: string; points?: readonly string[] }) {
  const color = TONES[tone % TONES.length]
  return (
    <div className="flex flex-col items-center rounded-[28px] bg-white px-4 text-center shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(x, y, w, h), borderTop: `10px solid ${color}` }}>
      <span className="mt-6 flex size-[108px] shrink-0 items-center justify-center rounded-full" style={{ background: `${color}14`, color }}>
        <Icon size={66} weight="duotone" />
      </span>
      <p className="m-0 mt-4 text-[29px] leading-[33px] font-extrabold whitespace-pre-line text-[#0b1f55]">{title}</p>
      <p className="m-0 mt-2 text-[20px] leading-[26px] font-semibold whitespace-pre-line text-[#4a5a78]">{note}</p>
      {points.length > 0 && (
        <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0 text-left">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-3 text-[22px] leading-[28px] font-bold whitespace-pre text-[#10192f]">
              <CheckCircle size={28} weight="fill" className="shrink-0 text-[#15800d]" />
              {point}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Labelled double-headed connector between two systems. */
export function TwoWayLink({ x, y, w, label }: { x: number; y: number; w: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center" style={at(x, y, w, 120)}>
      <span className="text-[24px] leading-[29px] font-extrabold whitespace-pre-line text-[#0a4296]">{label}</span>
      <svg width={w} height="34" viewBox={`0 0 ${w} 34`} fill="#1266d6">
        <path d={`M0 17 30 0v11h${w - 60}V0l30 17-30 17V23H30v11z`} />
      </svg>
    </div>
  )
}

/** Columns of bullet points joined by arrows; column `i` shows from beat `i + 1`. */
export function ListCards({ cards, icons, beat, y, h, arrows = true }: { cards: readonly { title: string; note?: string; role?: string; uses?: string; items: readonly string[] }[]; icons: KctuIcon[]; beat: number; y: number; h: number; arrows?: boolean }) {
  const gap = 54
  const w = (WIDTH - gap * (cards.length - 1)) / cards.length
  return (
    <>
      {cards.map((card, i) => {
        const Icon = icons[i]
        const x = LEFT + i * (w + gap)
        const tone = TONES[i % TONES.length]
        return (
          <FinanceReveal key={card.title} show={beat >= i + 1}>
            <div className="flex flex-col items-center rounded-[28px] bg-white px-6 shadow-[0_14px_34px_rgba(11,31,85,0.10)]" style={{ ...at(x, y, w, h), borderTop: `10px solid ${tone}` }}>
              {card.role && (
                <span className="mt-4 rounded-full px-5 py-1 text-[20px] leading-[30px] font-extrabold whitespace-nowrap text-white" style={{ background: ROLE_TONES[card.role] ?? "#4a5a78" }}>
                  {card.role}
                </span>
              )}
              <span className="mt-3 flex size-[104px] shrink-0 items-center justify-center rounded-full" style={{ background: `${tone}14`, color: tone }}>
                <Icon size={62} weight="duotone" />
              </span>
              <p className="m-0 mt-4 text-center text-[30px] leading-[34px] font-extrabold text-[#0b1f55]">{card.title}</p>
              {card.note && <p className="m-0 mt-2 text-center text-[22px] leading-[28px] font-semibold text-[#4a5a78]">{card.note}</p>}
              <ul className="m-0 mt-5 flex list-none flex-col gap-4 self-stretch p-0">
                {card.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[25px] leading-[32px] font-semibold text-[#10192f]">
                    <CheckCircle size={28} weight="fill" className="shrink-0 text-[#15800d]" />
                    {item}
                  </li>
                ))}
              </ul>
              {card.uses && (
                <div className="mt-auto mb-5 flex flex-col items-center gap-2 self-stretch rounded-[20px] bg-[#eef8ec] px-3 py-3 text-center">
                  <RolePill role="MSME" />
                  <p className="m-0 text-[22px] leading-[28px] font-extrabold text-[#0d5408]">{card.uses}</p>
                </div>
              )}
            </div>
            {arrows && i > 0 && <ArrowRight size={40} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: x - gap / 2 - 20, top: y + h / 2 - 20 }} />}
          </FinanceReveal>
        )
      })}
    </>
  )
}

/** The role label on its own, for layouts that are not a row of cards. */
export function RolePill({ role }: { role: string }) {
  return (
    <span className="rounded-full px-5 py-1 text-[22px] leading-[30px] font-extrabold whitespace-nowrap text-white" style={{ background: ROLE_TONES[role] ?? "#4a5a78" }}>
      {role}
    </span>
  )
}
