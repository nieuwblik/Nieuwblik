import { SITE_URL } from "@/config/site";
import { Link } from "@/lib/router-compat";
import Samenwerken from "@/components/home/Samenwerken";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie } from "@/components/nieuw/Sectie";
import "@/components/nieuw/regio.css";
import SEOHead from "@/components/SEOHead";
import LandingFaq from "@/components/LandingFaq";
import SeoPortfolio from "@/components/SeoPortfolio";
import { AnimatedButton } from "@/components/ui/animated-button";
import { companyInfo } from "@/config/company";
import LandingHero from "@/components/LandingHero";
import { BeeldBlok, BlokKop, BlokLijst, BlokTekst, TekstBlok, fotoVoor } from "@/components/dienst/BeeldBlok";

export type SeoStadData = {
  slug: string;
  stad: string;
  regio: string;
  title: string;
  description: string;
  keywords: string;
  h1: string;
  intro: string;
  waaromH2: string;
  waaromTekst: string;
  voorbeelden: string;
  /** Zes eigen punten per plaats onder "Waarom lokale SEO in …". */
  blokken: { h3: string; text: string }[];
  faq: { q: string; a: string }[];
  stadspagina: { label: string; to: string };
  buren: { label: string; to: string }[];
};

const SeoStad = ({ data }: { data: SeoStadData }) => {
  const url = `${SITE_URL}/${data.slug}`;
  const graphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, name: data.title, description: data.description, url, inLanguage: "nl-NL" },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `SEO ${data.stad}`,
        serviceType: "Zoekmachine optimalisatie",
        areaServed: [
          { "@type": "City", name: data.stad },
          { "@type": "AdministrativeArea", name: data.regio },
        ],
        provider: { "@type": "Organization", name: companyInfo.name, url: companyInfo.url },
        offers: { "@type": "Offer", price: "750", priceCurrency: "EUR", availability: "https://schema.org/InStock", url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: `SEO ${data.stad}`, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: data.faq.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
      },
    ],
  };

  const foto = fotoVoor(0, data.slug);
  const waarom = (
    <>
      <BlokKop>{data.waaromH2}</BlokKop>
      <BlokTekst>
        <p>{data.waaromTekst}</p>
        <p>{data.voorbeelden}</p>
      </BlokTekst>
      <BlokLijst items={data.blokken} />
    </>
  );

  return (
    <PaginaNieuw>
      <SEOHead title={data.title} description={data.description} keywords={data.keywords} canonicalUrl={url} structuredData={graphJsonLd} includeLocalBusinessSchema={true} />

      <LandingHero
        h1={data.h1}
        subtitle={data.intro}
        knoppen={
          <>
            <AnimatedButton to="/gratis-website-analyse">Gratis SEO-scan aanvragen</AnimatedButton>
            <AnimatedButton to="/contact" variant="outline">
              Direct contact
            </AnimatedButton>
          </>
        }
      />

      {foto ? (
        <BeeldBlok foto={foto.foto} alt={foto.alt} slug={foto.slug} naam={foto.naam} links>
          {waarom}
        </BeeldBlok>
      ) : (
        <LichteSectie>{waarom}</LichteSectie>
      )}

      <TekstBlok kop={`Wat kost SEO in ${data.stad}?`}>
        <p>
          Een eenmalige lokale SEO-aanpak voor je site en Google Bedrijfsprofiel start vanaf <strong>750 euro</strong>. Wil je blijven groeien, dan werken we met maandpakketten vanaf <strong>350 euro per maand</strong>. Vaste prijs vooraf, geen verborgen kosten en maandelijks opzegbaar.
        </p>
        <div className="hr-knop">
          <AnimatedButton to="/contact">Vraag een offerte op maat</AnimatedButton>
        </div>
      </TekstBlok>

      <SeoPortfolio stad={data.stad} />

      <LandingFaq h2={`Veelgestelde vragen over SEO in ${data.stad}`} items={data.faq} />

      <LichteSectie>
        <div className="hl-tekst hp-zacht">
          <p>
            Nog geen goede website? Bekijk <Link to={data.stadspagina.to}>{data.stadspagina.label}</Link>. Ook actief in:{" "}
            {data.buren.map((b, i) => (
              <span key={b.to}>
                <Link to={b.to}>{b.label}</Link>
                {i < data.buren.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </LichteSectie>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default SeoStad;
