import { FINANCE, FINANCE_DISCOVER, FINANCE_POINTS, FINANCE_PRODUCTS, FINANCE_SPLIT, FINANCE_STORY } from "@/content/facts"
import { BUREAUS, FinanceReveal, PARTNER_LOGOS } from "@/components/finance"
import { Banner, FlowCards, RolePill } from "@/components/flow"
import { at, RefSlide } from "@/components/refSlide"
import { StoryStrip } from "@/components/story"
import { asset } from "@/lib/asset"
import type { ReactNode } from "react"
import { ArrowRight, ArrowSquareOut, Bank, Bell, ChatCircleDots, Coins, Envelope, FilePdf, FileText, Gear, Lock, Phone, UploadSimple, WarningCircle, Wrench, type KctuIcon } from "@/lib/icons"

const LAYOUT = { logoX: 72, emblemX: 1145, titleX: 40, titleY: 76, titleSize: 34, subtitleSize: 26 }
const TITLE = "Karnataka MSME Portal –"
const PRODUCT_ICONS = [Coins, Gear, Wrench]
const CARD = "rounded-[28px] bg-white shadow-[0_14px_34px_rgba(11,31,85,0.10)]"

const COLUMN_TONES = ["#0b6b8f", "#4f1d9e", "#15700d"]

/** One of three left-to-right steps: step number, who does it, what happens, then the detail. */
function Step({ i, beat, role, title, note, children }: { i: number; beat: number; role: string; title: string; note: string; children: ReactNode }) {
  const x = 60 + i * 535
  return (
    <FinanceReveal show={beat >= i + 1}>
      <div className={`flex flex-col items-center px-6 text-center ${CARD}`} style={{ ...at(x, 244, 482, 612), borderTop: `10px solid ${COLUMN_TONES[i]}` }}>
        <span className="mt-4 flex items-center gap-3">
          <span className="flex size-[44px] items-center justify-center rounded-full text-[24px] font-extrabold text-white" style={{ background: COLUMN_TONES[i] }}>{i + 1}</span>
          <RolePill role={role} />
        </span>
        <p className="m-0 mt-4 text-[32px] leading-[38px] font-extrabold text-[#0b1f55]">{title}</p>
        <p className="m-0 mt-2 min-h-[60px] text-[22px] leading-[30px] font-semibold text-[#4a5a78]">{note}</p>
        <div className="mt-4 flex w-full flex-1 flex-col items-center justify-center gap-4 pb-5">{children}</div>
      </div>
      {i > 0 && <ArrowRight size={40} weight="bold" className="absolute text-[#8aa6d1]" style={{ left: x - 47, top: 530 }} />}
    </FinanceReveal>
  )
}

function Big({ icon: Icon, tone }: { icon: KctuIcon; tone: string }) {
  return (
    <span className="flex size-[200px] items-center justify-center rounded-full" style={{ background: `${tone}14`, color: tone }}>
      <Icon size={120} weight="duotone" />
    </span>
  )
}

function LogoTiles({ logos, extra }: { logos: readonly { id: string; src: string }[]; extra?: string }) {
  return (
    <div className="flex w-full flex-wrap justify-center gap-4">
      {logos.map((logo) => (
        <span key={logo.id} className="flex h-[96px] w-[200px] items-center justify-center rounded-[20px] bg-white ring-2 ring-[#c4dbf5]">
          <img src={asset(logo.src, 1)} alt="" className="h-[52px] w-[170px] object-contain" />
        </span>
      ))}
      {extra && <span className="flex h-[96px] w-[200px] items-center justify-center rounded-[20px] bg-white text-[32px] font-extrabold text-[#06296b] ring-2 ring-[#c4dbf5]">{extra}</span>}
    </div>
  )
}

export function FinanceFindSlide({ beat }: { beat: number }) {
  const t = FINANCE_SPLIT.find
  const [institutions, products] = FINANCE_DISCOVER
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <Step i={0} beat={beat} role="Bank" title="Adds its loan products" note={FINANCE_SPLIT.banks}>
        <Big icon={Bank} tone={COLUMN_TONES[0]} />
      </Step>
      <Step i={1} beat={beat} role="MSME" title="Picks the kind of finance" note={products.body}>
        {FINANCE_PRODUCTS.map((item, k) => {
          const Icon = PRODUCT_ICONS[k]
          return (
            <div key={item.id} className="flex h-[88px] w-full items-center gap-4 rounded-[20px] bg-[#f3effc] px-5 text-left">
              <Icon size={54} weight="duotone" className="shrink-0 text-[#4f1d9e]" />
              <div>
                <p className="m-0 text-[24px] leading-[28px] font-extrabold text-[#0b1f55]">{item.title}</p>
                <p className="m-0 text-[17px] leading-[22px] font-semibold text-[#4a5a78]">{item.note.replace(/[()]/g, "")}</p>
              </div>
            </div>
          )
        })}
        <p className="m-0 text-[18px] font-bold text-[#6b7894]">{FINANCE.products}</p>
      </Step>
      <Step i={2} beat={beat} role="MSME" title="Sees who lends" note={institutions.body}>
        <p className="m-0 text-[21px] font-extrabold text-[#0b1f55]">{FINANCE.partners}</p>
        <LogoTiles logos={PARTNER_LOGOS} extra="KSWDC" />
        <p className="m-0 text-[20px] leading-[27px] font-semibold text-[#4a5a78]">Examples. {FINANCE.partnersMore.replace("NBFCsand", "NBFCs and")} too.</p>
      </Step>
      <StoryStrip step={1} steps={FINANCE_STORY.steps} />
    </RefSlide>
  )
}

export function FinanceCreditSlide({ beat }: { beat: number }) {
  const t = FINANCE_SPLIT.credit
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <Step i={0} beat={beat} role="MSME" title="Chooses a credit bureau" note={FINANCE.credit}>
        <div className="grid w-full grid-cols-2 gap-4">
          {BUREAUS.map((name) => (
            <span key={name} className="flex h-[96px] items-center justify-center rounded-[20px] text-[32px] font-extrabold text-[#06296b] ring-2 ring-[#c4dbf5]">
              {name}
            </span>
          ))}
        </div>
      </Step>
      <Step i={1} beat={beat} role="Portal" title={"Opens the bureau’s site"} note="Takes the MSME to the official credit bureau website">
        <Big icon={ArrowSquareOut} tone={COLUMN_TONES[1]} />
      </Step>
      <Step i={2} beat={beat} role="MSME" title="Gets the credit report" note="Enters PAN and mobile number there, then views or downloads it">
        <Big icon={FileText} tone={COLUMN_TONES[2]} />
      </Step>
      <StoryStrip step={2} steps={FINANCE_STORY.steps} />
    </RefSlide>
  )
}

export function FinanceApplySlide({ beat }: { beat: number }) {
  const t = FINANCE_SPLIT.apply
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[Lock, FileText, UploadSimple, Bank, ChatCircleDots]} beat={beat} y={255} h={480} />
      <StoryStrip step={3} steps={FINANCE_STORY.steps} />
    </RefSlide>
  )
}

export function FinanceAfterSlide({ beat }: { beat: number }) {
  const t = FINANCE_SPLIT.after
  const limit = FINANCE_POINTS[1].text.replace(/\.$/, "")
  return (
    <RefSlide titleLeft={TITLE} titleRight={t.titleRight} subtitle={t.subtitle} highlight={t.highlight} layout={LAYOUT}>
      <FlowCards cards={t.cards} icons={[FilePdf, Envelope, Phone, Bell]} beat={beat} y={244} h={440} />
      <FinanceReveal show={beat >= 5}>
        <Banner warn text={limit} y={706} />
        <p className="m-0 flex items-center justify-center gap-3 text-[24px] font-bold text-[#b23f00]" style={at(60, 814, 1552, 44)}>
          <WarningCircle size={30} weight="fill" />
          {t.pending}
        </p>
      </FinanceReveal>
      <StoryStrip step={5} steps={FINANCE_STORY.steps} />
    </RefSlide>
  )
}
