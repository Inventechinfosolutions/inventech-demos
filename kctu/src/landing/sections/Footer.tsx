import emblem from "../assets/ka-emblem.webp"
import logo from "../assets/kctu-logo.webp"
import { useLanding } from "../engine/context"
import { Btn, Ext } from "../ui"

const columns: [string, [string, string][]][] = [
  ["Portal|ಪೋರ್ಟಲ್", [["About the portal|ಪೋರ್ಟಲ್ ಬಗ್ಗೆ", "about"], ["Services|ಸೇವೆಗಳು", "all"], ["Government schemes|ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು", "#schemes"], ["Finance|ಹಣಕಾಸು", "#finance"]]],
  ["Enterprise|ಉದ್ಯಮ", [["SME Connect|ಎಸ್‌ಎಂಇ ಸಂಪರ್ಕ", "#connect"], ["Business directories|ಉದ್ಯಮ ಪಟ್ಟಿಗಳು", "#directory"], ["RAMP|ರ‍್ಯಾಂಪ್", "#ramp"], ["Events|ಕಾರ್ಯಕ್ರಮಗಳು", "#events"], ["District Industries Centres|ಜಿಲ್ಲಾ ಕಚೇರಿಗಳು", "svc6"]]],
  ["Helpdesk|ಸಹಾಯ", [["Feedback|ಅಭಿಪ್ರಾಯ", "#support"], ["Grievance redressal|ಕುಂದುಕೊರತೆ ನಿವಾರಣೆ", "svc12"], ["Privacy policy|ಗೌಪ್ಯತಾ ನೀತಿ", "policies"], ["Terms and conditions|ನಿಯಮಗಳು", "policies"], ["Accessibility statement|ಪ್ರವೇಶಸಾಧ್ಯತೆ ಹೇಳಿಕೆ", "policies"], ["Website policies and credits|ಜಾಲತಾಣ ನೀತಿ ಮತ್ತು ಕೃಪೆ", "policies"], ["Sitemap|ತಾಣ ನಕ್ಷೆ", "all"]]],
]

export function Footer({ blocked }: { blocked: boolean }) {
  const { t } = useLanding()
  return (
    <footer id="contact" className="site-foot" tabIndex={-1} inert={blocked}>
      <div className="wrap">
        <div className="identity">
          <div className="marks">
            <img src={emblem} alt={t("Emblem of the Government of Karnataka|ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಲಾಂಛನ")} width={72} height={66} loading="lazy" />
            <img src={logo} alt="KCTU" width={58} height={64} loading="lazy" />
          </div>
          <b>{t("Karnataka Council for Technological Upgradation|ಕರ್ನಾಟಕ ತಾಂತ್ರಿಕ ಉನ್ನತೀಕರಣ ಪರಿಷತ್")}</b>
          <p>{t("Department of Industries & Commerce, Government of Karnataka|ಕೈಗಾರಿಕೆ ಮತ್ತು ವಾಣಿಜ್ಯ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ")}</p>
          <p className="phone">
            <a href="tel:+918029550771">080-29550771</a>
            <a href="mailto:mdkctu@gmail.com">mdkctu@gmail.com</a>
            <Ext href="https://kctu.karnataka.gov.in/" className="">kctu.karnataka.gov.in</Ext>
          </p>
        </div>
        {columns.map(([title, items]) => (
          <nav key={title} aria-label={t(title)}>
            <h2>{t(title)}</h2>
            {items.map(([label, a]) => (
              <Btn key={label} a={a}>{t(label)}</Btn>
            ))}
          </nav>
        ))}
      </div>
      <div className="wrap base">
        <p>{t("Interactive preview. Live accounts, applications and notifications are not connected.|ಸಂವಾದಾತ್ಮಕ ಮಾದರಿ. ನೈಜ ಖಾತೆ, ಅರ್ಜಿ ಮತ್ತು ಸೂಚನೆ ಸೇವೆ ಸಂಪರ್ಕಿಸಿಲ್ಲ.")}</p>
        <a href="?slide=title">{t("Presentation|ಪ್ರಸ್ತುತಿ")}</a>
        <a href="#top">{t("Back to top|ಮೇಲಕ್ಕೆ")}</a>
      </div>
    </footer>
  )
}
