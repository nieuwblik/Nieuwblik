import type { ReactNode } from "react";
import { ArrowRight, Plus, Star } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { useDarkNavSection } from "@/components/TabNav";
import { companyInfo } from "@/config/company";
import { LEVERTIJD, PRIJZEN, REVIEWS, euroTeken } from "@/config/business";
import { ALGEMENE_FAQ } from "@/data/algemeneFaq";
import Lint from "@/components/home/Lint";
import "@/components/home/home.css";

import duo720 from "@/assets/home/duo-720.webp";
import duo1200 from "@/assets/home/duo-1200.webp";
import rodee from "@/assets/rodeefashion-portfolio-2026.webp";
import rodeeSet from "@/assets/rodeefashion-portfolio-2026.webp?w=480;800;1200&format=webp&as=srcset";
import feigro from "@/assets/feigro-project-nieuwblik.webp";
import feigroSet from "@/assets/feigro-project-nieuwblik.webp?w=480;800;1200&format=webp&as=srcset";
import danique from "@/assets/daniquekwakman.webp";
import daniqueSet from "@/assets/daniquekwakman.webp?w=480;800;1200&format=webp&as=srcset";
import taxi from "@/assets/taxidrechterland.webp";
import taxiSet from "@/assets/taxidrechterland.webp?w=480;800;1200&format=webp&as=srcset";

/**
 * De homepage in de nieuwe merkstijl (antraciet, korrelig groen, Epilogue extra vet).
 *
 * Eén weg van boven naar beneden: wie zijn we, waar sta jij, wat maakten we, hoe gaat
 * het, klopt het, wat kost het, en dan een appje. Per scherm één boodschap en één
 * volgende stap. De groene lijn loopt als route door de pagina.
 */

/** Kop uit de merkstijl: klein schuin begin, groot vervolg. Samen één zin. */
const Kop = ({ als: Tag = "h2", klein, children, id }: { als?: "h1" | "h2"; klein: string; children: ReactNode; id?: string }) => (
  <Tag className="hn-kop" id={id}>
    <span className="hn-klein">{klein}</span> <span className="hn-groot">{children}</span>
  </Tag>
);

const ROUTES = [
  { vraag: "Ik heb nog geen website", antwoord: `Die maken wij voor je, vanaf ${euroTeken(PRIJZEN.starter)}.`, naar: "/website-laten-maken" },
  { vraag: "Mijn website is verouderd", antwoord: "Laat hem eerst gratis nakijken.", naar: "/gratis-website-analyse" },
  { vraag: "Ik wil online verkopen", antwoord: `Een eigen webshop, vanaf ${euroTeken(PRIJZEN.webshopVanaf)}.`, naar: "/diensten/webshops" },
  { vraag: "Niemand vindt mij online", antwoord: "Beter zichtbaar, van Google tot ChatGPT.", naar: "/seo-noord-holland" },
];

const CASES = [
  { naam: "RODÉE Fashion", wat: "Webshop voor dameskleding", beeld: rodee, set: rodeeSet, slug: "rodee-fashion" },
  { naam: "Feigro Dakwerken", wat: "Website voor een dakdekker", beeld: feigro, set: feigroSet, slug: "feigro-dakwerken" },
  { naam: "Danique Kwakman", wat: "Website voor een therapeut", beeld: danique, set: daniqueSet, slug: "danique-kwakman" },
  { naam: "Taxi Drechterland", wat: "Website voor een taxibedrijf", beeld: taxi, set: taxiSet, slug: "taxi-drechterland" },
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
  const onder = useDarkNavSection<HTMLElement>();

  return (
    <main className="hn">
      <div ref={boven}>
        <section className="hn-hero">
          <div className="hn-duo">
            <Lint
              className="hn-duo__lint"
              vlak={[1080, 1350]}
              breed={220}
              d="M187 1037C169 1024 107 988 77 957C46 926 22 889 7 850C-9 811 -17 768 -17 724C-17 681 -9 634 6 590C22 545 46 499 76 457C106 415 145 373 187 336C229 299 278 265 329 236C380 208 437 183 493 165C548 148 608 135 664 129C721 123 778 123 831 130C884 136 935 150 980 168C1025 186 1013 182 1099 240C1186 299 1380 413 1500 520C1620 627 1767 820 1820 880"
              vlekken={[[-10, 700, 330], [187, 336, 290], [700, 128, 330, true], [1099, 240, 280], [1420, 450, 330, true]]}
            />
            <img
              className="hn-duo__foto"
              src={duo1200}
              srcSet={`${duo720} 720w, ${duo1200} 1200w`}
              sizes="(max-width: 899px) 100vw, 50vw"
              width={1200}
              height={1500}
              alt="Justin en Job van Nieuwblik, in zwarte shirts met het Nieuwblik-logo"
              fetchPriority="high"
            />
            <div className="hn-duo__waas" />
          </div>
          <div className="container mx-auto px-5 sm:px-6 hn-hero__inhoud">
            <Kop als="h1" klein="webdesignbureau in Enkhuizen">
              voor je nieuwe website.
            </Kop>
            <p className="hn-lead">
              Wij ontwerpen en bouwen websites en webshops op maat. Een standaard website staat binnen {LEVERTIJD.standaard} live.
            </p>
            <div className="hn-acties">
              <Link to="/contact" className="hn-knop">
                Start je project <ArrowRight aria-hidden="true" />
              </Link>
              <a href="#werk" className="hn-tekstlink">
                Bekijk ons werk
              </a>
            </div>
          </div>
        </section>

        <section className="hn-sectie" aria-labelledby="hn-routes">
          <div className="container mx-auto px-5 sm:px-6 hn-routes">
            <Kop klein="waar kunnen we" id="hn-routes">
              je mee helpen?
            </Kop>
            <ul>
              {ROUTES.map((r) => (
                <li key={r.naar}>
                  <Link to={r.naar} className="hn-route">
                    <span className="hn-route__vraag">{r.vraag}</span>
                    <span className="hn-route__antwoord">{r.antwoord}</span>
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="hn-sectie hn-werk" id="werk">
          <Lint
            className="hn-werk__lint"
            vlak={[1440, 800]}
            breed={170}
            d="M1640 20C1597 32 1473 38 1380 90C1287 142 1183 258 1080 330C977 402 877 497 760 520C643 543 497 463 380 470C263 477 163 502 60 560C-43 618 -190 777 -240 820"
            vlekken={[[1330, 120, 300, true], [1000, 390, 280], [640, 505, 300], [120, 530, 320, true]]}
          />
          <div className="container mx-auto px-5 sm:px-6 relative">
            <Kop klein="dit hebben we">al gemaakt.</Kop>
            <ul className="hn-cases">
              {CASES.map((c) => (
                <li key={c.slug}>
                  <Link to={`/portfolio/${c.slug}`} className="hn-case">
                    <img src={c.beeld} srcSet={c.set} sizes="(max-width: 767px) 92vw, 46vw" alt={`Website van ${c.naam}`} width={1200} height={750} loading="lazy" decoding="async" />
                    <span className="hn-case__naam">{c.naam}</span>
                    <span className="hn-case__wat">{c.wat}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/portfolio" className="hn-knop hn-knop--rand">
              Alle projecten <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="hn-sectie hn-hoe">
          <div className="container mx-auto px-5 sm:px-6">
            <Kop klein={`binnen ${LEVERTIJD.standaard}`}>ben je live.</Kop>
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
          <div className="container mx-auto px-5 sm:px-6 relative">
            <h2 className="hn-cijfer">
              <span>{REVIEWS.scoreLabel}</span> op Google.
            </h2>
            <div className="hn-sterren" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} />
              ))}
            </div>
            <figure>
              <blockquote>“Professioneel, stijlvol met mijn eigen handschrift. En dat is precies wat ik voor ogen had.”</blockquote>
              <figcaption>
                Trijntje Laan, <Link to="/portfolio/interieur-studio-laan">Interieurstudio Laan</Link>
              </figcaption>
            </figure>
            <Link to="/reviews" className="hn-tekstlink">
              Lees alle {REVIEWS.aantalLabel.trim()} reviews
            </Link>
          </div>
        </section>
      </div>

      <section className="hn-sectie hn-licht">
        <div className="container mx-auto px-5 sm:px-6 hn-licht__raster">
          <div>
            <Kop klein="en dit is">wat het kost.</Kop>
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
            <Link to="/prijzen" className="hn-knop">
              Bekijk wat erin zit <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div>
            <h2 className="hn-vragen-kop">Nog een vraag?</h2>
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
        <div className="container mx-auto px-5 sm:px-6 hn-eind__inhoud">
          <div>
            <Kop klein="en">nu jij.</Kop>
            <p className="hn-lead">Stuur ons een berichtje, meestal heb je dezelfde dag antwoord.</p>
            <div className="hn-acties">
              <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="hn-knop">
                Stuur een appje <ArrowRight aria-hidden="true" />
              </a>
              <Link to="/contact" className="hn-tekstlink">
                Liever een formulier
              </Link>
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
