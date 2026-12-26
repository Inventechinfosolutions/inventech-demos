import { useEffect, useMemo, useRef, useState } from "react"
import advice from "../assets/advice.webp"
import coffee from "../assets/biz-coffee.webp"
import lathe from "../assets/biz-lathe.webp"
import silk from "../assets/biz-silk.webp"
import { districts } from "../content/districts"
import { directory, industries, kinds, providers, providerServices } from "../content/linkages"
import { useLanding } from "../engine/context"
import { reel } from "../engine/scrub"
import { Btn, Icon, Select } from "../ui"
import { MapPanel } from "./MapPanel"

/** One entry per service, in the order of `providerServices`. */
const serviceIcons = ["file-text", "chart-no-axes-combined", "shield", "megaphone", "award", "settings"]
const industryIcons = ["settings", "store", "factory", "smartphone", "sparkles", "layout-grid", "globe"]
/** Illustrative pictures. A business without one shows its industry's icon. */
const pictures: Record<string, string> = {
  "Sai Precision Engineering": lathe,
  "Sample Silk Weavers": silk,
  "Sample Coffee Works": coffee,
  "Sample Coffee Roasters": reel("coffee", "webp"),
  "Sample Circuit Works": reel("circuits", "webp"),
  "Sample Auto Systems": reel("milling", "webp"),
  "Sample Foundry": reel("welding", "webp"),
  "Sample Garments": reel("sewing", "webp"),
}
const sizes = ["Micro|ಸೂಕ್ಷ್ಮ", "Small|ಸಣ್ಣ", "Medium|ಮಧ್ಯಮ"]
const SHORT = 3

/** True once the reader reaches the section, so its cards come in then and not before. */
export function useSeen() {
  const [seen, setSeen] = useState(false)
  const section = useRef<HTMLElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { rootMargin: "0px 0px -35% 0px" })
    if (section.current) io.observe(section.current)
    return () => io.disconnect()
  }, [])
  return { section, seen: seen ? "seen" : "" }
}

/** Business Development Service Providers: pick a service, compare two consultants. */
export function Experts() {
  const { t } = useLanding()
  const [service, setService] = useState(4)
  const [open, setOpen] = useState("")
  const { section, seen } = useSeen()
  return (
    <section id="providers" ref={section} className={`network experts ${seen}`} tabIndex={-1}>
      <img className="net-photo" src={advice} alt={t("A consultant explains a document to an entrepreneur|ಸಲಹೆಗಾರರು ಉದ್ಯಮಿಗೆ ದಾಖಲೆ ವಿವರಿಸುತ್ತಿದ್ದಾರೆ")} loading="lazy" width={905} height={321} />
      <div className="wrap">
        <header>
          <div className="net-kicker">
            <p>{t("Advisory services|ಉದ್ಯಮ ಸಲಹೆ")}</p>
          </div>
          <h2>
            {t("Expert guidance for every|ಪ್ರತಿ ಉದ್ಯಮ ಸವಾಲಿಗೂ")} <em>{t("business challenge.|ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನ.")}</em>
          </h2>
          <p>{t("Compare consultants and request advisory support for your enterprise.|ಸಲಹೆಗಾರರನ್ನು ಹೋಲಿಸಿ, ನಿಮ್ಮ ಉದ್ಯಮಕ್ಕೆ ನೆರವು ಕೋರಿ.")}</p>
        </header>
        <div className="net-experts">
          <div>
            <h3 id="net-help">{t("Which service do you require?|ನಿಮಗೆ ಯಾವ ನೆರವು ಬೇಕು?")}</h3>
            <div className="net-help" role="group" aria-labelledby="net-help">
              {providerServices.map((s, i) => (
                <button
                  type="button"
                  key={s}
                  aria-pressed={service === i}
                  onClick={() => {
                    setService(i)
                    setOpen("")
                  }}
                >
                  <Icon name={serviceIcons[i]} />
                  {t(s)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="net-title">
              <h3 aria-live="polite">
                {t("Compare consultants|ಸಲಹೆಗಾರರ ಹೋಲಿಕೆ")}: <span>{t(providerServices[service])}</span>
              </h3>
            </div>
            <div className="net-pair" key={service}>
              {providers.filter((p) => p.offers[service]).map((p) => {
                const more = open === p.name
                const [fee, time] = p.offers[service]
                const rows: [string, string][] = more
                  ? Object.entries(p.offers).map(([s, [f, d]]) => [providerServices[Number(s)], `${t(f)}, ${t(d)}`])
                  : [["Experience|ಅನುಭವ", `${p.years} years|${p.years} ವರ್ಷ`], ["Professional fee|ಸಲಹಾ ಶುಲ್ಕ", fee], ["Estimated time|ಅಂದಾಜು ಅವಧಿ", time]]
                return (
                  <article key={p.name}>
                    <div className="net-who">
                      <span><Icon name="user-round" /></span>
                      <div>
                        <h4>{t(p.name)}</h4>
                        <p className="net-place"><Icon name="map-pin" />{t(p.place)}</p>
                      </div>
                    </div>
                    <dl key={String(more)} className={more ? "more" : ""}>
                      {rows.map(([label, value]) => (
                        <div key={label}>
                          <dt>{t(label)}</dt>
                          <dd>{t(value)}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="net-act">
                      <button type="button" className="net-link" aria-expanded={more} aria-label={`${t(more ? "Close profile|ಪ್ರೊಫೈಲ್ ಮುಚ್ಚಿ" : "View profile|ಪ್ರೊಫೈಲ್ ನೋಡಿ")}: ${t(p.name)}`} onClick={() => setOpen(more ? "" : p.name)}>
                        {t(more ? "Close profile|ಪ್ರೊಫೈಲ್ ಮುಚ್ಚಿ" : "View profile|ಪ್ರೊಫೈಲ್ ನೋಡಿ")}
                      </button>
                      <Btn a="svc6" className="btn" aria-label={`${t("Request advice|ಸಲಹೆ ಕೋರಿ")}: ${t(p.name)}`}>{t("Request advice|ಸಲಹೆ ಕೋರಿ")}</Btn>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const nothing = { text: "", district: "", industry: "", kind: "", size: "" }

/** The business directory: a map on the left, search and results on the right. */
export function Businesses() {
  const { t } = useLanding()
  const [filters, setFilters] = useState({ ...nothing, district: "Mysuru|ಮೈಸೂರು" })
  const [more, setMore] = useState(false)
  const [all, setAll] = useState(false)
  const [open, setOpen] = useState("")
  const { section, seen } = useSeen()
  const { text, district, industry, kind, size } = filters
  const set = (key: keyof typeof nothing) => (value: string) => {
    setFilters((f) => ({ ...f, [key]: value }))
    setOpen("")
    setAll(false)
  }
  const base = useMemo(
    () =>
      directory.filter(
        (d) =>
          (!industry || industries[d.industry] === industry) &&
          (!kind || kinds[d.kind] === kind) &&
          (!size || d.size === size) &&
          `${d.name} ${d.offer} ${industries[d.industry]}`.toLowerCase().includes(text.trim().toLowerCase()),
      ),
    [industry, kind, size, text],
  )
  const marks = useMemo(() => base.reduce<Record<string, number>>((m, d) => ({ ...m, [d.district]: (m[d.district] ?? 0) + 1 }), {}), [base])
  const list = base.filter((d) => !district || d.district === district)
  const shown = all ? list : list.slice(0, SHORT)
  const everything = all && list.length === directory.length

  return (
    <section id="directory" ref={section} className={`network biz ${seen}`} tabIndex={-1}>
      <MapPanel value={district} onSelect={set("district")} marks={marks} label="Map of Karnataka with sample enterprises in each district|ಜಿಲ್ಲಾವಾರು ಮಾದರಿ ಉದ್ಯಮಗಳಿರುವ ಕರ್ನಾಟಕ ನಕ್ಷೆ" />
      <div className="net-biz">
        <header>
          <div className="net-kicker">
            <p>{t("Business directory|ಉದ್ಯಮ ಪಟ್ಟಿ")}</p>
          </div>
          <h2>
            {t("Discover Karnataka's|ಕರ್ನಾಟಕದ ಉದ್ಯಮ ಜಾಲ")} <em>{t("business network.|ಅನ್ವೇಷಿಸಿ.")}</em>
          </h2>
          <p>{t("Select a district on the map to view enterprises in that district.|ಸ್ಥಳೀಯ ಉದ್ಯಮಗಳನ್ನು ನೋಡಲು ನಕ್ಷೆಯಲ್ಲಿ ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ.")}</p>
        </header>
        <form className="net-filters" onSubmit={(e) => e.preventDefault()}>
          <label className="net-search">
            <Icon name="search" />
            <input type="search" value={text} maxLength={60} aria-label={t("Search products, services or enterprises|ಉತ್ಪನ್ನ, ಸೇವೆ ಅಥವಾ ಉದ್ಯಮ ಹುಡುಕಿ")} placeholder={t("Search products, services or enterprises|ಉತ್ಪನ್ನ, ಸೇವೆ ಅಥವಾ ಉದ್ಯಮ ಹುಡುಕಿ")} onChange={(e) => set("text")(e.target.value)} />
          </label>
          <div className={`net-pin ${district ? "on" : ""}`}>
            <Icon name="map-pin" />
            <Select label="District|ಜಿಲ್ಲೆ" value={district} onChange={set("district")} options={districts.map((d) => d.name)} any="All districts|ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು" />
          </div>
          <Select label="Industry|ಕೈಗಾರಿಕೆ" value={industry} onChange={set("industry")} options={industries} any="All industries|ಎಲ್ಲಾ ಕೈಗಾರಿಕೆ" />
          <button
            type="button"
            className="net-more"
            aria-expanded={more}
            onClick={() => {
              // Closing the extra filters clears them, so nothing keeps filtering out of sight.
              if (more) setFilters((f) => ({ ...f, kind: "", size: "" }))
              setMore(!more)
            }}
          >
            <Icon name="sliders" />
            {t(more ? "Fewer filters|ಕಡಿಮೆ ಫಿಲ್ಟರ್" : "More filters|ಇನ್ನಷ್ಟು ಫಿಲ್ಟರ್")}
          </button>
          {more && (
            <>
              <Select label="Type of enterprise|ಉದ್ಯಮದ ಪ್ರಕಾರ" value={kind} onChange={set("kind")} options={kinds} any="All types|ಎಲ್ಲಾ ಪ್ರಕಾರ" />
              <Select label="Enterprise category|ಉದ್ಯಮದ ವರ್ಗ" value={size} onChange={set("size")} options={sizes} any="All categories|ಎಲ್ಲಾ ಗಾತ್ರ" />
            </>
          )}
        </form>
        <div className="net-title">
          <h3 aria-live="polite">
            {district ? t(`Enterprises in ${district.split("|")[0]}|${district.split("|")[1]} ಜಿಲ್ಲೆಯ ಉದ್ಯಮಗಳು`) : t("Enterprises across Karnataka|ಕರ್ನಾಟಕದಾದ್ಯಂತ ಉದ್ಯಮಗಳು")} <span>({list.length})</span>
          </h3>
        </div>
        <ul className="net-list" key={Object.values(filters).join()}>
          {shown.map((d) => (
            <li key={d.name}>
              <button type="button" aria-expanded={open === d.name} onClick={() => setOpen(open === d.name ? "" : d.name)}>
                <span className="net-pic">{pictures[d.name] ? <img src={pictures[d.name]} alt="" loading="lazy" /> : <Icon name={industryIcons[d.industry]} />}</span>
                <span className="net-name">
                  <b>{d.name}</b>
                  <small>{t(industries[d.industry])} · {t(kinds[d.kind])}{!district && ` · ${t(d.district)}`}</small>
                </span>
                <Icon name="chevron-right" />
              </button>
              {open === d.name && (
                <p>
                  {t(d.offer)}. {t(d.size)}. <Btn a="svc2" className="net-link">{t("How to send an enquiry|ವಿಚಾರಣೆ ಕಳುಹಿಸುವ ವಿಧಾನ")}</Btn>
                </p>
              )}
            </li>
          ))}
        </ul>
        {!list.length && <p className="notice">{t("No sample enterprise here. Try another district or filter.|ಇಲ್ಲಿ ಮಾದರಿ ಉದ್ಯಮ ಇಲ್ಲ. ಬೇರೆ ಜಿಲ್ಲೆ ಅಥವಾ ಫಿಲ್ಟರ್ ಪ್ರಯತ್ನಿಸಿ.")}</p>}
        <button
          type="button"
          className="btn"
          onClick={() => {
            setFilters(everything ? { ...nothing, district: "Mysuru|ಮೈಸೂರು" } : nothing)
            setMore(false)
            setOpen("")
            setAll(!everything)
          }}
        >
          {t(everything ? "Show fewer|ಕಡಿಮೆ ತೋರಿಸಿ" : "View all enterprises|ಎಲ್ಲಾ ಉದ್ಯಮಗಳನ್ನು ನೋಡಿ")}
          {!everything && <Icon name="arrow" />}
        </button>
      </div>
    </section>
  )
}
