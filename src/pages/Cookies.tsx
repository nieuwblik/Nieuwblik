import { companyInfo } from "@/config/company";
import { OPEN_COOKIEKEUZE } from "@/lib/consent";
import JuridischePagina from "@/components/nieuw/JuridischePagina";

const SEO = {
  title: "Cookieverklaring | Nieuwblik Webdesign Enkhuizen",
  description: "Informatie over het cookiegebruik op de website van Nieuwblik. Welke cookies we gebruiken en waarvoor. Webdesign bureau Enkhuizen.",
  keywords: "cookieverklaring, cookies, privacy, Nieuwblik Enkhuizen, website cookies",
};

const SECTIES = [
  {
    title: "1. Wat zijn cookies?",
    content: (
      <p>
        Cookies zijn kleine tekstbestanden die door een website op uw computer, tablet of smartphone worden geplaatst wanneer u de website bezoekt. In deze cookies wordt informatie opgeslagen die bij een volgend bezoek weer naar de betreffende website teruggestuurd wordt.
      </p>
    )
  },
  {
    title: "2. Waarvoor gebruiken wij cookies?",
    content: (
      <>
        <p>
          {companyInfo.name} gebruikt cookies om:
        </p>
        <ul>
          <li>De website goed te laten werken</li>
          <li>Uw voorkeuren te onthouden</li>
          <li>Inzicht te krijgen in hoe bezoekers onze website gebruiken</li>
          <li>De website te verbeteren en te optimaliseren</li>
          <li>De website veilig te houden</li>
        </ul>
      </>
    )
  },
  {
    title: "3. Soorten cookies die wij gebruiken",
    content: (
      <div>
        <div>
          <h3>Functionele cookies</h3>
          <p>
            Deze cookies zijn noodzakelijk voor het goed functioneren van de website. Ze onthouden bijvoorbeeld uw taalkeuze en cookievoorkeuren.
          </p>
        </div>

        <div>
          <h3>Analytische cookies</h3>
          <p>
            Wij gebruiken Google Analytics om bij te houden hoe bezoekers onze website gebruiken. De informatie die hiermee verzameld wordt, wordt gebruikt om rapporten op te stellen over het gebruik van de website. Google kan deze informatie aan derden verschaffen indien Google hiertoe wettelijk wordt verplicht, of voor zover derden de informatie namens Google verwerken.
          </p>
          <p>
            Analytische cookies plaatsen wij alleen als u daarvoor toestemming geeft. Zonder toestemming stuurt Google Analytics alleen anonieme metingen zonder cookies, zoals een paginabezoek, zonder dat u daarbij herkenbaar bent.
          </p>
        </div>

        <div>
          <h3>Advertentiecookies</h3>
          <p>
            Wij kunnen Google Ads gebruiken om te meten of onze advertenties werken. Ook deze cookies plaatsen wij alleen als u daarvoor toestemming geeft. Zonder toestemming telt Google een aanvraag alleen anoniem mee, zonder cookies.
          </p>
        </div>

        <div>
          <h3>Bezoekersstatistieken zonder cookies</h3>
          <p>
            Wij tellen bezoeken ook met Cloudflare Web Analytics. Dat werkt zonder cookies en zonder u te volgen: er wordt niets in uw browser opgeslagen en wij zien alleen geanonimiseerde totalen, zoals het aantal bezoeken per pagina en hoe snel de pagina's laden.
          </p>
        </div>
      </div>
    )
  },
  {
    title: "4. Cookies in- of uitschakelen",
    content: (
      <>
        <p>
          U kunt uw keuze op elk moment wijzigen.
        </p>
        <button type="button" className="hn-cta" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIEKEUZE))}>
            <span>Cookievoorkeuren wijzigen</span>
          </button>
        <p>
          U kunt ervoor kiezen om cookies uit te schakelen. Dit doet u via uw browser. Let op: het uitschakelen van cookies kan gevolgen hebben voor de werking van onze website. Sommige functionaliteiten werken mogelijk niet meer optimaal.
        </p>
        <p>
          Meer informatie over het in- en uitschakelen en het verwijderen van cookies kunt u vinden in de instructies en/of met behulp van de Help-functie van uw browser.
        </p>
      </>
    )
  },
  {
    title: "5. Nieuw cookiebeleid",
    content: (
      <p>
        Wij kunnen dit cookiebeleid van tijd tot tijd aanpassen. Deze wijzigingen worden op deze pagina gepubliceerd. Het is raadzaam om regelmatig deze pagina te raadplegen, zodat u op de hoogte bent van eventuele wijzigingen.
      </p>
    )
  },
  {
    title: "6. Contact",
    content: (
      <>
        <p>
          Heeft u vragen over ons cookiebeleid? Neem dan contact met ons op via de <a href="/contact">contactpagina</a>.
        </p>
        <p>
          <strong>{companyInfo.name}</strong><br />
          <a href={companyInfo.address.googleMapsUrl} target="_blank" rel="noopener noreferrer">
            {companyInfo.address.full}
          </a><br />
          KVK: {companyInfo.kvk}<br />
          BTW: {companyInfo.btw}
        </p>
      </>
    )
  }
];

const Cookies = () => <JuridischePagina woord="Cookieverklaring" pad="/cookies" seo={SEO} secties={SECTIES} />;

export default Cookies;
