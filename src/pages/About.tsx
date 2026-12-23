import { SITE_URL } from "@/config/site";
import { ONDERNEMERS_GEHOLPEN } from "@/config/business";
import { companyInfo } from "@/config/company";
import { Link } from "@/lib/router-compat";
import SEOHead from "@/components/SEOHead";
import Heuvel from "@/components/home/Heuvel";
import Samenwerken from "@/components/home/Samenwerken";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { useDarkNavSection } from "@/components/TabNav";
import "@/components/nieuw/over-ons.css";

import duo700 from "@/assets/home/duo-studio-700.webp";
import duo1100 from "@/assets/home/duo-studio-1100.webp";
import duo1600 from "@/assets/home/duo-studio-1600.webp";

const WAARDEN = [
  {
    titel: "Eerlijk & transparant",
    tekst: "Geen verrassingen op de rekening, geen vage beloftes. Je weet altijd waar je aan toe bent, van offerte tot oplevering.",
  },
  {
    titel: "Resultaatgericht",
    tekst: "Mooi design is een middel, niet het doel. Elke keuze die we maken is gericht op meer bezoekers, meer leads en meer omzet voor jou.",
  },
  {
    titel: "Lokaal & persoonlijk",
    tekst: "We zijn een klein bureau uit Enkhuizen. Geen accountmanager die je doorverbindt, je praat altijd direct met de mensen die je website bouwen.",
  },
];

const STAPPEN = [
  {
    titel: "Kennismaken",
    tekst: "We starten met een vrijblijvend gesprek. We leren jouw bedrijf, doelen en publiek kennen. Geen standaard formuliertje, gewoon een echt gesprek.",
  },
  {
    titel: "Strategie & concept",
    tekst: "Op basis van jouw verhaal werken we een strategie en visueel concept uit. Design dat niet alleen mooi is, maar ook een doel dient.",
  },
  {
    titel: "Design & development",
    tekst: "Jouw website wordt pixel-perfect gebouwd. Snel, toegankelijk en geoptimaliseerd voor zoekmachines. Jij houdt controle via regelmatige updates.",
  },
  {
    titel: "Lanceren & doorgroeien",
    tekst: "Na de lancering staan we achter je. We monitoren, optimaliseren en helpen je verder groeien. Het werk stopt niet bij oplevering.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Over Ons - Nieuwblik",
  description:
    "Leer meer over Nieuwblik, jouw webdesign bureau in Enkhuizen. Ontmoet Justin en Job, het duo achter de websites die opvallen én converteren.",
  url: `${SITE_URL}/over-ons`,
  mainEntity: {
    "@type": "Organization",
    name: "Nieuwblik",
    founder: { "@type": "Person", name: "Justin Slok" },
  },
};

const About = () => {
  const stappen = useDarkNavSection<HTMLElement>();
  return (
    <PaginaNieuw className="hp-over">
      <SEOHead
        title="Over Nieuwblik | Webdesign uit Enkhuizen"
        description="Maak kennis met Nieuwblik, jouw webdesign bureau uit Enkhuizen. Passie voor websites, webshops en SEO in West-Friesland. Persoonlijke aanpak, meetbaar resultaat."
        keywords="over ons, webdesign bureau Enkhuizen, digitale agency West-Friesland, nieuwblik team, website laten maken Enkhuizen"
        canonicalUrl={`${SITE_URL}/over-ons`}
        structuredData={structuredData}
        breadcrumbs={[
          { name: "Home", url: SITE_URL },
          { name: "Over ons", url: `${SITE_URL}/over-ons` },
        ]}
      />

      <PaginaKop
        className="hp-kop--duo"
        titel="Wij zijn Justin en Job, webdesigners uit"
        woord="Enkhuizen."
        intro="Wij geloven dat een goede website het verschil maakt tussen opgemerkt worden of onzichtbaar blijven."
        beeld={
          <figure className="hp-duo">
            <img
              src={duo1100}
              srcSet={`${duo700} 700w, ${duo1100} 1100w, ${duo1600} 1600w`}
              sizes="(max-width: 1099px) min(100vw, 40rem), 50rem"
              width={1600}
              height={1600}
              alt="Justin links en Job rechts, in zwarte shirts met het Nieuwblik-logo"
              fetchPriority="high"
            />
          </figure>
        }
      >
        <div className="hn-acties">
          <Link to="/contact" className="hn-cta">
            <span>Kennismaken</span>
          </Link>
          <Link to="/portfolio" className="hn-cta hn-cta--lijn">
            <span>Ons werk</span>
          </Link>
        </div>
      </PaginaKop>

      <Heuvel />
      <section className="hn-sectie hp-licht">
        <div className="container">
          <div className="hp-verhaal">
            <h2 className="hn-kop">
              Begonnen in {companyInfo.foundingDate}, inmiddels {ONDERNEMERS_GEHOLPEN} ondernemers geholpen.
            </h2>
            <div className="hp-zacht">
              <p>
                Wat begon als een passie voor design, is nu ons werk als{" "}
                <Link to="/website-laten-maken-enkhuizen">ontwerpers en developers uit Enkhuizen</Link>. We zagen te vaak dat een mooie website
                het verschil maakt tussen groeien en stilstaan.
              </p>
              <p>Elke tevreden klant, elk goed lopend project, dat is waar we het voor doen.</p>
            </div>
          </div>
          <h2 className="sr-only">Waar we voor staan</h2>
          <ul className="hp-waarden">
            {WAARDEN.map((w) => (
              <li key={w.titel}>
                <h3>{w.titel}</h3>
                <p className="hp-zacht">{w.tekst}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section ref={stappen} className="hn-sectie hp-stappen">
        <div className="container">
          <div>
            <h2 className="hn-kop">Van eerste gesprek tot live website.</h2>
            <p className="hn-lead">Een duidelijk proces zonder verrassingen. Jij weet altijd wat er wanneer gebeurt.</p>
          </div>
          <ol>
            {STAPPEN.map((s) => (
              <li key={s.titel}>
                <h3>{s.titel}</h3>
                <p>{s.tekst}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default About;
