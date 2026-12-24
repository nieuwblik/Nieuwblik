import { SITE_URL } from "@/config/site";
import SEOHead from "@/components/SEOHead";
import Samenwerken from "@/components/home/Samenwerken";
import CaseKaart from "@/components/nieuw/CaseKaart";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { projects } from "@/data/projects";
import "@/components/nieuw/portfolio.css";

/** Voor nu alleen websites; de webshops (filterCategory "e-commerce") hebben nog wel hun eigen casepagina. */
const CASES = projects.filter((p) => p.filterCategory === "websites");

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Portfolio - Nieuwblik",
  "description": "Bekijk onze portfolio met succesvolle webdesign projecten, e-commerce oplossingen en branding cases.",
  "url": `${SITE_URL}/portfolio`,
  "mainEntity": {
    "@type": "ItemList",
    "itemListElement": CASES.slice(0, 6).map((project, index) => ({
      "@type": "CreativeWork",
      "position": index + 1,
      "name": project.title,
      "description": project.description,
      "url": project.url
    }))
  }
};

/** Portfolio: de websites, drie naast elkaar. */
const Portfolio = () => {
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

      <section className="hn-sectie hp-licht hp-werk">
        <div className="container">
          <ul className="hn-cases">
            {CASES.map((p, i) => (
              <li key={p.slug}>
                <CaseKaart project={p} voorrang={i < 3} sizes="(max-width: 639px) 92vw, (max-width: 999px) 46vw, 30vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default Portfolio;
