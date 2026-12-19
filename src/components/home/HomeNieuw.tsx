import { ArrowRight, Check, Plus, X } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { useDarkNavSection } from "@/components/TabNav";
import { companyInfo } from "@/config/company";
import { LEVERTIJD, PRIJZEN, euroTeken } from "@/config/business";
import { ALGEMENE_FAQ } from "@/data/algemeneFaq";
import { FOUTEN_KORT } from "@/data/fouten";
import Golf from "@/components/home/Golf";
import Heuvel from "@/components/home/Heuvel";
import Lint from "@/components/home/Lint";
import Pijl from "@/components/home/Pijl";
import Reviews from "@/components/home/Reviews";
import "@/components/home/home.css";

import duo720 from "@/assets/home/duo-720.webp";
import duo1200 from "@/assets/home/duo-1200.webp";
import duo1648 from "@/assets/home/duo-1648.webp";
import rodee from "@/assets/home/werk-rodee-fashion.webp";
import rodeeSet from "@/assets/home/werk-rodee-fashion.webp?w=480;800;1200&format=webp&as=srcset";
import feigro from "@/assets/home/werk-feigro-dakwerken.webp";
import feigroSet from "@/assets/home/werk-feigro-dakwerken.webp?w=480;800;1200&format=webp&as=srcset";
import taxi from "@/assets/home/werk-taxi-drechterland.webp";
import taxiSet from "@/assets/home/werk-taxi-drechterland.webp?w=480;800;1200&format=webp&as=srcset";
import madjoe from "@/assets/home/werk-vv-madjoe.webp";
import madjoeSet from "@/assets/home/werk-vv-madjoe.webp?w=480;800;1200&format=webp&as=srcset";
import danique from "@/assets/home/werk-danique-kwakman.webp";
import daniqueSet from "@/assets/home/werk-danique-kwakman.webp?w=480;800;1200&format=webp&as=srcset";
import kyodai from "@/assets/home/werk-kyodai-originals.webp";
import kyodaiSet from "@/assets/home/werk-kyodai-originals.webp?w=480;800;1200&format=webp&as=srcset";

/**
 * De homepage in de nieuwe merkstijl (antraciet, korrelig groen, Epilogue extra vet).
 *
 * Eén weg van boven naar beneden: wie zijn we, waar sta jij, wat maakten we, hoe gaat
 * het, klopt het, wat kost het, en dan een appje. Per scherm één boodschap en één
 * volgende stap. De groene lijn loopt als route door de pagina.
 */

const ROUTES = [
  { vraag: "Ik heb nog geen website", antwoord: `Die maken wij voor je, vanaf ${euroTeken(PRIJZEN.starter)}.`, naar: "/website-laten-maken" },
  { vraag: "Mijn website is verouderd", antwoord: "Laat hem eerst gratis nakijken.", naar: "/gratis-website-analyse" },
  { vraag: "Ik wil online verkopen", antwoord: `Een eigen webshop, vanaf ${euroTeken(PRIJZEN.webshopVanaf)}.`, naar: "/diensten/webshops" },
  { vraag: "Niemand vindt mij online", antwoord: "Beter zichtbaar, van Google tot ChatGPT.", naar: "/seo-noord-holland" },
];

// Namen en categorieën zoals op de huidige homepage, het jaar uit src/data/projects.ts. Maximaal zes. De beelden wisselen
// af tussen telefoon, tablet en monitor (uit de hero of telefoonfoto van de case) en tussen licht, warm en donker.
const CASES = [
  { naam: "RODÉE Fashion", wat: "Dameskleding & Accessoires", jaar: "2026", beeld: rodee, set: rodeeSet, slug: "rodee-fashion", toestel: "telefoon" },
  { naam: "Feigro Dakwerken", wat: "Dakdekkersdiensten", jaar: "2026", beeld: feigro, set: feigroSet, slug: "feigro-dakwerken", toestel: "tablet" },
  { naam: "VV Madjoe", wat: "Sportvereniging", jaar: "2025", beeld: madjoe, set: madjoeSet, slug: "vv-madjoe", toestel: "monitor" },
  { naam: "Taxi Drechterland", wat: "Taxi & Personenvervoer", jaar: "2026", beeld: taxi, set: taxiSet, slug: "taxi-drechterland", toestel: "monitor" },
  { naam: "Danique Kwakman", wat: "Orthomoleculaire Therapie", jaar: "2023", beeld: danique, set: daniqueSet, slug: "danique-kwakman", toestel: "telefoon" },
  { naam: "Kyodai Originals", wat: "Japanse Kunst & Antiek", jaar: "2023", beeld: kyodai, set: kyodaiSet, slug: "kyodai-originals", toestel: "monitor" },
];

// Zelfde stappen en woorden als in de gepinde Instagram-post.
const STAPPEN = [
  { kop: "Eerst een kop koffie", tekst: "Jij vertelt over je zaak, wij luisteren." },
  { kop: "Dan zie je het voor je", tekst: "Wij laten het ontwerp zien, jij zegt wat je vindt." },
  { kop: "Wij gaan bouwen", tekst: "Ook je teksten en Google. Jij werkt gewoon door." },
  { kop: "En hij staat", tekst: "Eindelijk een site die je wél doorstuurt." },
];

const PRIJSREGELS = [
  { naam: "Starter", wat: `Complete website, live binnen ${LEVERTIJD.starter}`, prijs: `vanaf ${euroTeken(PRIJZEN.starter)}` },
  { naam: "Professional", wat: "Meer pagina's, uitgebreide SEO en een blog", prijs: `vanaf ${euroTeken(PRIJZEN.professional)}` },
  { naam: "Webshop", wat: "Zelf verkopen, met je eigen ontwerp", prijs: `vanaf ${euroTeken(PRIJZEN.webshopVanaf)}` },
];

const HomeNieuw = () => {
  const boven = useDarkNavSection<HTMLDivElement>();
  const midden = useDarkNavSection<HTMLDivElement>();
  const onder = useDarkNavSection<HTMLElement>();

  return (
    <main className="hn">
      <div ref={boven}>
        <section className="hn-hero">
          <Golf className="hn-golf hn-golf--breed" />
          <div className="hn-duo">
            <Golf smal className="hn-golf hn-golf--smal" />
            <img
              className="hn-duo__foto"
              src={duo1200}
              srcSet={`${duo720} 720w, ${duo1200} 1200w, ${duo1648} 1648w`}
              sizes="(max-width: 1099px) 34rem, 50vw"
              width={1200}
              height={1500}
              alt="Justin en Job van Nieuwblik, in zwarte shirts met het Nieuwblik-logo"
              fetchPriority="high"
            />
            {/* Alleen op smalle schermen: daar loopt de tekst over de foto. */}
            <div className="hn-duo__waas" />
          </div>
          <div className="container hn-hero__inhoud">
            <h1 className="hn-kop hn-h1">
              <span className="hn-h1__lijn">
                <span className="hn-h1__groot">Webdesignbureau</span>
              </span>{" "}
              <span className="hn-h1__rij">
                <span className="hn-h1__lijn">
                  <span className="hn-h1__groot">in</span>
                </span>{" "}
                <span className="hn-h1__blok">
                  <span>Enkhuizen.</span>
                </span>
              </span>
            </h1>
            <p className="hn-lead">
              Wij ontwerpen en bouwen websites en webshops op maat. Een standaard website staat binnen {LEVERTIJD.standaard} live.
            </p>
            <div className="hn-acties">
              <Link to="/contact" className="hn-cta">
                <span>Start je project</span>
              </Link>
              <Link to="/gratis-website-analyse" className="hn-cta hn-cta--lijn">
                <span>Gratis website-analyse</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="hn-sectie hn-vraag" aria-labelledby="hn-routes">
          <div className="container hn-routes">
            <h2 className="hn-kop" id="hn-routes">
              Waar kunnen we je mee helpen?
            </h2>
            <ul>
              {ROUTES.map((r) => (
                <li key={r.naar}>
                  <Link to={r.naar} className="hn-route">
                    <Pijl />
                    <span className="hn-route__vraag">{r.vraag}</span>
                    <span className="hn-route__antwoord">{r.antwoord}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

      </div>

      <Heuvel />
      <section className="hn-sectie hn-werk">
        <div className="container">
          <div className="hn-werk__kop">
            <h2 className="hn-kop">Recent werk voor ondernemers in heel Nederland.</h2>
            <Link to="/portfolio" className="hn-cta">
              <span>Alle projecten bekijken</span>
            </Link>
          </div>
          <ul className="hn-cases">
            {CASES.map((c) => (
              <li key={c.slug}>
                <Link to={`/portfolio/${c.slug}`} className="hn-case">
                  <span className="hn-case__beeld">
                    <img src={c.beeld} srcSet={c.set} sizes="(max-width: 639px) 92vw, (max-width: 999px) 48vw, 32vw" alt={`Website van ${c.naam} op een ${c.toestel}`} width={1200} height={928} loading="lazy" decoding="async" />
                    <span className="hn-case__pijl">
                      <ArrowRight aria-hidden="true" />
                    </span>
                  </span>
                  <h3>{c.naam}</h3>
                  <span className="hn-case__wat">
                    {c.wat} · {c.jaar}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Kop en inleiding zoals op de oude homepage, de lijsten compacter. Op een breed scherm staat elke oplossing naast haar probleem. */}
      <section className="hn-sectie hn-fouten">
        <div className="container">
          <h2 className="hn-kop">Waar de meeste websites klanten laten liggen</h2>
          <p className="hn-lead">De bekende fouten naast elkaar, en hoe Nieuwblik ze voorkomt.</p>
          <div className="hn-fouten__raster">
            <div className="hn-fouten__kant">
              <h3>Probleem bij ondernemers</h3>
              <ul>
                {FOUTEN_KORT.map((f) => (
                  <li key={f.probleem}>
                    <X aria-hidden="true" />
                    {f.probleem}
                  </li>
                ))}
              </ul>
            </div>
            <div className="hn-fouten__kant hn-fouten__kant--wij">
              <h3>Nieuwblik oplossing</h3>
              <ul>
                {FOUTEN_KORT.map((f) => (
                  <li key={f.oplossing}>
                    <Check aria-hidden="true" />
                    {f.oplossing}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div ref={midden}>
        <section className="hn-sectie hn-hoe">
          <div className="container">
            <h2 className="hn-kop">Binnen {LEVERTIJD.standaard} ben je live.</h2>
          </div>
          <div className="hn-weg">
            <Lint
              className="hn-weg__lint"
              vlak={[1440, 620]}
              breed={112}
              d="M-280 250C-238 263 -115 305 -30 330C55 355 158 400 230 400C302 400 345 353 400 330C455 307 506 262 560 262C614 262 670 307 725 330C780 353 835 400 890 400C945 400 1000 353 1055 330C1110 307 1163 269 1220 262C1278 255 1320 304 1400 290C1480 276 1650 198 1700 180"
              vlekken={[[-30, 330, 260], [480, 295, 230], [890, 400, 240], [1220, 262, 330, true]]}
              haltes={[[230, 400], [560, 262], [890, 400], [1220, 262]]}
            />
            <ol>
              {STAPPEN.map((s) => (
                <li key={s.kop}>
                  <h3>{s.kop}</h3>
                  <p>{s.tekst}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="hn-sectie hn-bewijs">
          <Lint
            className="hn-bewijs__lint"
            vlak={[1080, 1350]}
            breed={220}
            d="M2300 -60C2217 -47 1962 -12 1800 20C1638 52 1470 67 1330 130C1190 193 1048 288 960 400C872 512 813 667 800 800C787 933 858 1060 880 1200C902 1340 920 1507 930 1640C940 1773 938 1940 940 2000"
            vlekken={[[1500, 80, 340], [960, 400, 360, true], [810, 860, 280], [900, 1300, 340, true]]}
          />
          <Reviews />
        </section>
      </div>

      <section className="hn-sectie hn-licht">
        <div className="container hn-licht__raster">
          <div>
            <h2 className="hn-kop">Dit is wat het kost.</h2>
            <ul className="hn-prijzen">
              {PRIJSREGELS.map((p) => (
                <li key={p.naam}>
                  <h3>{p.naam}</h3>
                  <p>{p.wat}</p>
                  <strong>{p.prijs}</strong>
                </li>
              ))}
            </ul>
            <p className="hn-klein-letter">Prijzen zijn exclusief btw.</p>
            <Link to="/prijzen" className="hn-cta">
              <span>Bekijk alle pakketten</span>
            </Link>
          </div>
          <div>
            <h2 className="hn-kop">Nog een vraag?</h2>
            <div className="hn-vragen">
              {ALGEMENE_FAQ.map((f) => (
                <details key={f.question} name="hn-vraag">
                  <summary>
                    {f.question} <Plus aria-hidden="true" />
                  </summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section ref={onder} className="hn-sectie hn-eind">
        <Lint
          className="hn-eind__lint"
          vlak={[1440, 900]}
          breed={240}
          d="M-210 1100C-185 1020 -145 760 -60 620C25 480 170 342 300 260C430 178 580 128 720 130C860 132 1013 185 1140 270C1267 355 1403 502 1480 640C1557 778 1580 1023 1600 1100"
          vlekken={[[-60, 620, 380], [330, 245, 340], [820, 140, 400, true], [1440, 580, 380]]}
        />
        <div className="container hn-eind__inhoud">
          <div>
            <h2 className="hn-kop">En nu jij.</h2>
            <p className="hn-lead">Stuur ons een berichtje, meestal heb je dezelfde dag antwoord.</p>
            <div className="hn-acties">
              <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="hn-cta">
                <span>Stuur een appje</span>
              </a>
              <a href={`tel:${companyInfo.phone.replace(/\s/g, "")}`} className="hn-cta hn-cta--lijn">
                <span>Bel {companyInfo.phone}</span>
              </a>
            </div>
          </div>
          <div className="hn-gesprek" aria-label="Voorbeeld van een gesprek">
            <p>Hoi! Ik wil een nieuwe website voor mijn kapsalon. Kunnen jullie dat?</p>
            <p>Mijn site is oud en niet te vinden in Google 😅</p>
            <p className="hn-gesprek__wij">
              <span>Justin van Nieuwblik</span>
              Herkenbaar. Zullen we even videobellen? Dan laten we zien wat kan.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomeNieuw;
