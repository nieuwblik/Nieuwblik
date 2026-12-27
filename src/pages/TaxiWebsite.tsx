import { kruimelSchema, WEBSITE_LATEN_MAKEN } from "@/lib/kruimels";
import { PRIJZEN } from "@/config/business";
import { SITE_URL } from "@/config/site";
import { Link } from "@/lib/router-compat";
import SEOHead from "@/components/SEOHead";
import LandingHero from "@/components/LandingHero";
import Samenwerken from "@/components/home/Samenwerken";
import { VragenMetIntro } from "@/components/nieuw/DienstDelen";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { DonkereSectie, LichteSectie, Rijen, SectieKop } from "@/components/nieuw/Sectie";
import Vinkjes from "@/components/nieuw/Vinkjes";
import { AnimatedButton } from "@/components/ui/animated-button";
import { companyInfo } from "@/config/company";
import { BeeldSectie, BlokLijst, BlokTekst } from "@/components/dienst/BeeldBlok";
import "@/components/nieuw/diensten.css";
import taxiImg from "@/assets/taxidrechterland.webp";
import taxiSet from "@/assets/taxidrechterland.webp?w=600;1000;1600&format=webp&as=srcset";
import { laatstGewijzigd } from "@/lib/lastmod";

const url = `${SITE_URL}/taxi-website-laten-maken`;

const faqItems = [
  {
    q: "Wat kost een taxi website laten maken bij Nieuwblik?",
    a: `Een complete taxi website op maat, inclusief WhatsApp-boekingsformulier, luchthavenpagina's en lokale SEO, begint bij ons vanaf ${PRIJZEN.taxiWebsiteVanaf} euro. Voor uitgebreidere sites met meerdere diensten of extra integraties maken we een offerte op maat. Altijd transparant en zonder verrassingen achteraf.`,
  },
  {
    q: "Hoe snel is de site van Taxi Drechterland precies?",
    a: "Ons streven is een PageSpeed-score van 90 of hoger op mobiel en desktop. Daarvoor gebruiken we een statische build, WebP-afbeeldingen, lazy loading en het volledig vermijden van zware trackers of externe systemen. Voor een taxi is dat cruciaal, want klanten boeken vaak snel op hun telefoon langs de weg.",
  },
  {
    q: "Waarom een WhatsApp boekingsformulier in plaats van een agendasysteem?",
    a: "Een agenda-integratie met realtime beschikbaarheid werkt niet voor een chauffeur die zelf rijdt. Het WhatsApp-formulier zet de aanvraag om in een compleet, netjes opgemaakt bericht dat direct in de app van de chauffeur landt. Geen account, geen wachtrij, en de chauffeur bevestigt persoonlijk met een prijsindicatie.",
  },
  {
    q: "Werken jullie ook voor taxibedrijven buiten West-Friesland?",
    a: "Ja, we bouwen taxi websites voor bedrijven door heel Nederland. De aanpak, snelheid en SEO-structuur zijn universeel, alleen de lokale zoektermen en werkgebieden passen we aan op jouw regio en luchthavens waar je op rijdt.",
  },
  {
    q: "Hoe zorgen jullie dat een taxi website goed scoort op Google?",
    a: "We maken aparte landingspagina's per luchthaven en per dorp of stad in het werkgebied, met copy geschreven op de zoekintentie van de klant. Combineer dat met een snelle site, schone structured data en een geoptimaliseerd Google Business profiel, en je bent zichtbaar op precies de zoekopdrachten die tot een rit leiden.",
  },
];

const graphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: "Taxi website laten maken, de case van Taxi Drechterland",
      description: "Hoe Nieuwblik voor Taxi Drechterland een razendsnelle taxi website bouwde met WhatsApp-boekingsformulier, luchthaven-SEO en lokale zichtbaarheid in West-Friesland.",
      image: `${companyInfo.url}/og-image-v2.jpg`,
      author: { "@type": "Organization", name: companyInfo.name, url: companyInfo.url },
      publisher: { "@type": "Organization", name: companyInfo.name, url: companyInfo.url },
      datePublished: "2026-07-15",
      // Zelfde bron als de lastmod in de sitemap.
      dateModified: laatstGewijzigd("/taxi-website-laten-maken", "2026-07-15"),
      mainEntityOfPage: url,
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: "Taxi website laten maken",
      serviceType: "Webdesign voor taxibedrijven",
      areaServed: [
        { "@type": "AdministrativeArea", name: "West-Friesland" },
        { "@type": "Country", name: "Nederland" },
      ],
      provider: { "@type": "Organization", name: companyInfo.name, url: companyInfo.url },
      offers: { "@type": "Offer", price: String(PRIJZEN.taxiWebsiteVanaf), priceCurrency: "EUR", availability: "https://schema.org/InStock", url },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqItems.map((it) => ({
        "@type": "Question",
        name: it.q,
        acceptedAnswer: { "@type": "Answer", text: it.a },
      })),
    },
  ],
};

const buildBlocks = [
  {
    title: "Maatwerk zonder CMS-overhead",
    text: "Gebouwd in React met een statische build. De site laadt snel en heeft geen plugins die bijgewerkt moeten worden: schone code die precies doet wat nodig is.",
  },
  {
    title: "WhatsApp boekingsformulier",
    text: "In een paar tikken geeft de klant zijn rit door. Het formulier zet alles om in een compleet WhatsApp-bericht dat direct bij de chauffeur landt, klaar om te bevestigen.",
  },
  {
    title: "Mobile-first ontwerp",
    text: "Plus- en minknoppen in plaats van dropdowns, een zwevende bel- en app-widget, en een sticky actiebalk. Alles bedient met één duim, ook onderweg of in de auto.",
  },
  {
    title: "Ritme van het bedrijf uitgelegd",
    text: "Overdag lokaal, vanaf de middag luchthavens. Dat staat expliciet op de site, zodat bezoekers direct zien of ze op het juiste moment aanvragen. Geen valse beloftes.",
  },
];

const speedPoints = [
  "Statische build zonder database queries op de server",
  "WebP-afbeeldingen met lazy loading buiten de eerste viewport",
  "Geen zware trackers of third-party scripts die het laden vertragen",
  "Aggressieve edge caching en optimale headers voor herhaalbezoek",
  "Ons streven is een PageSpeed-score van 90 of hoger op mobiel en desktop",
];

const airports = [
  { name: "Schiphol", slug: "schiphol" },
  { name: "Eindhoven Airport", slug: "eindhoven" },
  { name: "Rotterdam The Hague Airport", slug: "rotterdam" },
  { name: "Groningen Airport Eelde", slug: "groningen" },
  { name: "Maastricht Aachen Airport", slug: "maastricht" },
];

const localCores = [
  "Hoogkarspel", "Venhuizen", "Westwoud", "Oosterblokker", "Hoorn",
  "Enkhuizen", "Bovenkarspel", "Grootebroek", "Andijk", "Wervershoof", "Medemblik",
];

const KRUIMELS = [WEBSITE_LATEN_MAKEN, { label: "Taxibedrijf", path: "/taxi-website-laten-maken" }];

const TaxiWebsite = () => (
  <PaginaNieuw>
    <SEOHead
      title="Taxi website laten maken | Case Drechterland - Nieuwblik"
      description="Taxi website laten maken die ritten oplevert. Bekijk de case van Taxi Drechterland: razendsnel, WhatsApp-boekingen, luchthaven-SEO en lokaal sterk."
      canonicalUrl={url}
      ogType="article"
      articlePublishedTime="2026-07-15T00:00:00+02:00"
      articleModifiedTime="2026-07-15T00:00:00+02:00"
      articleAuthor={companyInfo.name}
      structuredData={graphJsonLd}
      breadcrumbs={kruimelSchema(KRUIMELS)}
    />

    <LandingHero
      kruimels={KRUIMELS}
      h1="Taxi website laten maken die ritten oplevert"
      subtitle="Van boekingsformulier tot luchthaven-SEO. Zo bouwde Nieuwblik voor Taxi Drechterland een razendsnelle website die klanten uit West-Friesland en heel Noord-Holland naar de juiste chauffeur brengt."
      knoppen={
        <>
          <AnimatedButton to="/contact">Vraag een voorstel aan</AnimatedButton>
          <AnimatedButton href="https://taxidrechterland.nl" variant="outline">
            Bekijk de live site
          </AnimatedButton>
        </>
      }
    />

    <LichteSectie>
      <div className="dv-opening">
        <img
          src={taxiImg}
          srcSet={taxiSet}
          sizes="(min-width: 900px) 48vw, 92vw"
          width={1600}
          height={1000}
          alt="Taxi Drechterland website case door Nieuwblik"
          loading="lazy"
          decoding="async"
        />
        <div className="hl-tekst hp-zacht">
          <p>
            Taxi Drechterland uit Hoogkarspel is geen centrale met een callcenter, maar één vaste chauffeur die zijn eigen ritten rijdt.
            Precies dat is de kracht van het bedrijf, en precies dat maakte een klassiek boekingssysteem ongeschikt. De opdracht was om de
            aanvraag zo kort mogelijk te maken zonder de chauffeur zijn regie af te nemen.
          </p>
          <p>
            Het resultaat is een website die de kortste route neemt tussen een bezoeker met een vraag en een chauffeur met een antwoord.
            Geen systeem dat onderhouden moet worden, geen techniek die belooft wat één chauffeur niet kan waarmaken, maar een snelle en
            heldere site die elke aanvraag als een compleet bericht op de telefoon van de chauffeur legt.
          </p>
        </div>
      </div>
    </LichteSectie>

    <BeeldSectie keuze="taxi-drechterland" links={false} kop="Zo is de site gebouwd">
      <BlokTekst>
        <p>Vier bouwstenen die samen bepalen waarom deze taxi website werkt in de praktijk, in plaats van alleen op papier goed lijkt.</p>
      </BlokTekst>
      <BlokLijst items={buildBlocks.map((b) => ({ h3: b.title, text: b.text }))} />
    </BeeldSectie>

    <DonkereSectie>
      <div className="hl-duo">
        <SectieKop titel="Waarom deze taxi website zo snel is" />
        <div className="hl-tekst hp-zacht">
          <p>
            Voor een taxi is snelheid geen luxe. Klanten boeken op hun telefoon, vaak met haast, soms met slecht bereik. Een halve seconde
            vertraging kost letterlijk ritten. Daarom is elke laag van de site gebouwd rond performance.
          </p>
          <Vinkjes items={speedPoints} />
        </div>
      </div>
    </DonkereSectie>

    <LichteSectie>
      <div className="hl-duo">
        <div>
          <SectieKop
            titel="Gevonden worden op elke luchthavenrit"
            intro="Iemand die een taxi naar Schiphol zoekt, typt bijna nooit alleen 'taxi' in Google. Hij typt 'taxi naar Schiphol vanuit West-Friesland', of 'taxi Hoogkarspel Eindhoven Airport'. Daarom kreeg elke luchthaven een eigen landingspagina met eigen copy, structured data en interne linkstructuur."
          />
          <div className="hl-tekst hp-zacht">
            <p className="dv-vervolg">
              Elke pagina is geschreven op de zoekintentie van de klant, met een duidelijke prijsindicatie, reistijd en een directe
              boekingsknop. Google ziet dat de site echt over die specifieke rit gaat, en beloont dat met betere posities in de
              zoekresultaten.
            </p>
          </div>
        </div>
        <Rijen items={airports.map((a) => ({ titel: `Taxi naar ${a.name}`, tekst: "Eigen landingspagina met route en tarief" }))} />
      </div>
    </LichteSectie>

    <LichteSectie>
      <div className="hl-duo">
        <SectieKop
          titel="Sterk in elke kern van West-Friesland"
          intro="In West-Friesland zoekt bijna niemand op alleen 'taxi'. Mensen zoeken op hun eigen dorp: taxi Hoogkarspel, taxi Enkhuizen, taxi Bovenkarspel. Voor elke kern in het werkgebied is de site afgestemd op precies die lokale zoektermen."
        />
        <div className="hl-tekst hp-zacht">
          <p>
            De site is gekoppeld aan een geoptimaliseerd Google Business profiel met de juiste categorieën, foto's en openingstijden.
            Klantrecensies uit de regio versterken de positie in de lokale kaart, en per kern zijn de pagina's opgebouwd rond concrete
            vragen: van 'taxi naar het station Hoorn' tot 'taxi naar het ziekenhuis in Enkhuizen'.
          </p>
          <p>
            Zo wordt Taxi Drechterland gevonden op precies de zoekopdrachten waar de klant op dat moment mee bezig is. Geen algemene
            concurrentie met de grote centrales, maar sterke posities op de zoektermen die tot een echte rit leiden.
          </p>
        </div>
      </div>
      <ul className="dv-kernen">
        {localCores.map((c) => (
          <li key={c}>Taxi {c}</li>
        ))}
      </ul>
    </LichteSectie>

    <VragenMetIntro kop="Veelgestelde vragen over een taxi website" vragen={faqItems.map((f) => ({ question: f.q, answer: f.a }))} />

    <LichteSectie>
      <div className="hl-tekst hp-zacht">
        <p>
          Bekijk ook de <Link to="/portfolio/taxi-drechterland">volledige case van Taxi Drechterland</Link>, onze{" "}
          <Link to="/diensten/website-op-maat">website op maat</Link> dienst, of ontdek het{" "}
          <Link to="/werkgebied/west-friesland">werkgebied West-Friesland</Link> en de{" "}
          <Link to="/seo-enkhuizen">lokale SEO aanpak in Enkhuizen</Link>.
        </p>
      </div>
    </LichteSectie>

    <Samenwerken />
  </PaginaNieuw>
);

export default TaxiWebsite;
