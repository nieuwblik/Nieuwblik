import { useRef, useState } from "react";
import { SITE_URL } from "@/config/site";
import SEOHead from "@/components/SEOHead";
import Heuvel from "@/components/home/Heuvel";
import Samenwerken from "@/components/home/Samenwerken";
import CaseKaart from "@/components/nieuw/CaseKaart";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { projects } from "@/data/projects";
import "@/components/nieuw/portfolio.css";

import kattenbakListingImg from "@/assets/projects/kattenbak-listing.webp";
import kattenbakListingSet from "@/assets/projects/kattenbak-listing.webp?w=400;800;1400&format=webp&as=srcset";
import hamburgerPressListingImg from "@/assets/projects/hamburger-press-listing.webp";
import hamburgerPressListingSet from "@/assets/projects/hamburger-press-listing.webp?w=400;800;1400&format=webp&as=srcset";
import schoenenWolListingImg from "@/assets/projects/schoenen-wol-listing.webp";
import schoenenWolListingSet from "@/assets/projects/schoenen-wol-listing.webp?w=400;800;1400&format=webp&as=srcset";
import pastamachineListingImg from "@/assets/projects/pastamachine-listing.webp";
import pastamachineListingSet from "@/assets/projects/pastamachine-listing.webp?w=400;800;1400&format=webp&as=srcset";
import compressorListingImg from "@/assets/projects/compressor-listing.webp";
import compressorListingSet from "@/assets/projects/compressor-listing.webp?w=400;800;1400&format=webp&as=srcset";

// De bestandsnamen van de drogerballen en de hamburgerpers zijn omgewisseld; de koppeling hieronder klopt.
const LISTINGS = [
  { titel: "Kattenbak - Movendo", tekst: "Professionele Amazon product listings voor slimme kattenbakken met complete product features en USP's.", beeld: kattenbakListingImg, set: kattenbakListingSet },
  { titel: "Q-mate - Drogerballen", tekst: "Aantrekkelijke product listings voor duurzame drogerballen met focus op energiebesparing en kwaliteit.", beeld: hamburgerPressListingImg, set: hamburgerPressListingSet },
  { titel: "Hamburgerpers - Kitchenz", tekst: "Visueel sterke Amazon listings voor premium hamburgerpers met duidelijke voordelen en gebruiksgemak.", beeld: schoenenWolListingImg, set: schoenenWolListingSet },
  { titel: "Pastamachine - Kitchenz", tekst: "Complete product story voor premium pastamachines met gedetailleerde USP's en visuele features.", beeld: pastamachineListingImg, set: pastamachineListingSet },
  { titel: "Compressor - Grobbie", tekst: "Technische product listings voor draagbare compressoren met focus op specificaties en gebruikstoepassingen.", beeld: compressorListingImg, set: compressorListingSet },
];
type Listing = (typeof LISTINGS)[number];

const FILTERS = [
  { id: "all", label: "Alles" },
  { id: "websites", label: "Websites" },
  { id: "e-commerce", label: "E-commerce" },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Portfolio - Nieuwblik",
  "description": "Bekijk onze portfolio met succesvolle webdesign projecten, e-commerce oplossingen en branding cases.",
  "url": `${SITE_URL}/portfolio`,
  "mainEntity": {
    "@type": "ItemList",
    "itemListElement": projects.slice(0, 6).map((project, index) => ({
      "@type": "CreativeWork",
      "position": index + 1,
      "name": project.title,
      "description": project.description,
      "url": project.url
    }))
  }
};

/** Portfolio: alle cases, drie naast elkaar, met daaronder een smalle strook met de e-commerce listings. */
const Portfolio = () => {
  const [filter, setFilter] = useState("all");
  const [groot, setGroot] = useState<Listing>();
  const venster = useRef<HTMLDialogElement>(null);
  const cases = filter === "all" ? projects : projects.filter((p) => p.filterCategory === filter);

  return (
    <PaginaNieuw>
      <SEOHead
        title="Portfolio | Website & Webshop Projecten Enkhuizen - Nieuwblik"
        description="Bekijk onze portfolio: websites en webshops uit West-Friesland. Van MKB tot e-commerce, ontdek wat ons webdesign bureau in Enkhuizen voor jou kan betekenen."
        keywords="webdesign portfolio Enkhuizen, website voorbeelden West-Friesland, webshop projecten, e-commerce cases, website laten maken"
        canonicalUrl={`${SITE_URL}/portfolio`}
        structuredData={structuredData}
        breadcrumbs={[
          { name: "Home", url: SITE_URL },
          { name: "Portfolio", url: `${SITE_URL}/portfolio` }
        ]}
      />

      <PaginaKop titel="Websites en webshops die wij" woord="maakten." intro="Ontdek hoe wij bedrijven helpen hun digitale doelen te bereiken." />

      <Heuvel />
      <section className="hn-sectie hp-licht hp-werk">
        <div className="container">
          <div className="hp-filter" role="group" aria-label="Filter projecten">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                <span>{f.label}</span>
              </button>
            ))}
          </div>

          <ul key={filter} className="hn-cases">
            {cases.map((p, i) => (
              <li key={p.slug}>
                <CaseKaart project={p} voorrang={i < 3} sizes="(max-width: 639px) 92vw, (max-width: 999px) 46vw, 30vw" />
              </li>
            ))}
          </ul>

          {filter !== "websites" && (
            <div className="hp-listings">
              <h2 className="hn-kop">E-commerce listings</h2>
              <p className="hp-zacht">Professionele productpresentaties die verkopen stimuleren</p>
              <ul>
                {LISTINGS.map((l) => (
                  <li key={l.titel}>
                    <button
                      type="button"
                      aria-label={`${l.titel}: afbeelding vergroten`}
                      onClick={() => {
                        setGroot(l);
                        venster.current?.showModal();
                      }}
                    >
                      <img src={l.beeld} srcSet={l.set} sizes="(max-width: 899px) 60vw, 18vw" width={1400} height={788} alt={l.tekst} loading="lazy" decoding="async" />
                      <span>{l.titel}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Een klik ergens in het venster, of Escape, sluit het. */}
      <dialog ref={venster} className="hp-venster" aria-label={groot?.titel} onClick={() => venster.current?.close()}>
        {groot && <img src={groot.beeld} width={1400} height={788} alt={groot.tekst} />}
        <button type="button" className="hn-cta">
          <span>Sluiten</span>
        </button>
      </dialog>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default Portfolio;
