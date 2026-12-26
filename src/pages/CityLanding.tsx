import { kruimelSchema, WEBSITE_LATEN_MAKEN } from "@/lib/kruimels";
import { kiesCases, overigeCases } from "@/lib/cases";
import CaseVermelding from "@/components/CaseVermelding";
import { Link } from "@/lib/router-compat";
import NotFound from "./NotFound";
import Samenwerken from "@/components/home/Samenwerken";
import MeerLinks from "@/components/nieuw/MeerLinks";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import SEOHead from "@/components/SEOHead";
import LandingHero from "@/components/LandingHero";
import CaseGrid from "@/components/CaseGrid";
import BenefitList from "@/components/BenefitList";
import LandingFaq from "@/components/LandingFaq";
import Alinea from "@/components/Alinea";
import { TekstBlok } from "@/components/dienst/BeeldBlok";
import { dienstInPlaats, faqPage } from "@/lib/structured-data";
import { LokaleSecties, TodoBlok } from "@/components/LokaleSecties";
import { getCityLokaal } from "@/data/cityLokaal";
import { getLandingMeta } from "@/data/landingMeta";
import { ProblemSolutionSection } from "@/components/ProblemSolutionSectionNew";
import GoogleReviewMuur from "@/components/GoogleReviewMuur";
import { AnimatedButton } from "@/components/ui/animated-button";
import { getCityBySlug } from "@/data/cities";
import { buurplaatsen, getCityExtra } from "@/data/cityExtras";
import { regioVanPlaats } from "@/data/regioLinks";
import { companyInfo } from "@/config/company";

// Zes cases, nieuwste eerst, in het raster van de portfoliopagina.
const standaardCases = kiesCases();

const CityLanding = ({ slug }: { slug: string }) => {
  const city = getCityBySlug(slug);
  if (!city) return <NotFound />;

  const url = `${companyInfo.url}/website-laten-maken-${city.slug}`;
  const kruimels = [WEBSITE_LATEN_MAKEN, { label: city.name, path: `/website-laten-maken-${city.slug}` }];
  // Handgeschreven tekst per stad (src/data/cityLokaal.ts) gaat voor op de
  // gegenereerde data in cities.ts. Staat een stad daar nog niet in, dan blijft
  // alles precies zoals het was.
  const lokaal = getCityLokaal(city.slug);
  const eigenOpbouw = Boolean(lokaal?.eigenOpbouw);
  const extra = getCityExtra(city.slug);
  // Cases uit deze plaats: uit de handgeschreven stadstekst, anders uit cityExtras.
  const voorkeurCases = lokaal?.cases ?? extra?.cases;
  const featuredProjects = voorkeurCases ? kiesCases(voorkeurCases) : standaardCases;
  const extraCases = overigeCases(voorkeurCases, featuredProjects);
  const meta = getLandingMeta(city.slug);
  const seoTitle = lokaal?.title ?? meta?.title ?? city.title;
  const seoDescription = lokaal?.metaDescription ?? meta?.metaDescription ?? city.metaDescription;
  const nearbyCities = buurplaatsen(city.slug)
    .map((s) => getCityBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const regio = regioVanPlaats(city.slug);
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        name: seoTitle,
        description: seoDescription,
        url,
        inLanguage: "nl-NL",
      },
      // Alleen een FAQPage als de vragen echt over deze plaats gaan.
      ...(lokaal ? [{ ...faqPage(lokaal.faq), "@id": `${url}#faq` }] : []),
      ...(eigenOpbouw ? [dienstInPlaats({ plaats: city.name, url })] : []),
    ],
  };

  const links = [
    ...nearbyCities.map((n) => ({ label: `Website laten maken ${n.name}`, to: `/website-laten-maken-${n.slug}` })),
    ...(regio ? [{ label: `Website laten maken ${regio.naam}`, to: `/regio/${regio.slug}` }] : []),
  ];

  return (
    <PaginaNieuw>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        canonicalUrl={url}
        structuredData={webPageJsonLd}
        breadcrumbs={kruimelSchema(kruimels)}
        includeLocalBusinessSchema={true}
      />

      <LandingHero kruimels={kruimels} h1={lokaal?.h1 ?? meta?.h1 ?? city.h1} subtitle={lokaal?.intro ?? city.heroSubtitle} />

      {/* Lokaal blok: handgeschreven per stad, anders de gegenereerde intro. section1.body wordt bewust niet getoond: die is
          woord voor woord gelijk aan city.intro. */}
      {lokaal ? (
        <TekstBlok kop={lokaal.lokaal.h2}>
          {lokaal.lokaal.alineas.map((alinea, idx) => (
            <Alinea key={idx} tekst={alinea} />
          ))}
        </TekstBlok>
      ) : (
        <LichteSectie>
          <p className="hl-intro">{city.intro}</p>
        </LichteSectie>
      )}
      {lokaal?.secties && <LokaleSecties secties={lokaal.secties} seed={city.slug} cases={lokaal.cases} />}
      <TodoBlok items={lokaal?.todo} />

      {/* Sjabloonblokken: alleen zonder eigen opbouw */}
      {!eigenOpbouw && (
        <>
          <BenefitList h2={lokaal?.headings?.benefits ?? meta?.headings?.benefits ?? city.section1.h2} items={city.section1.benefits} />
          <ProblemSolutionSection />
        </>
      )}

      <GoogleReviewMuur kop={lokaal?.headings?.reviews ?? city.section3H2} />

      <LichteSectie>
        <SectieKop
          titel={lokaal?.headings?.portfolio ?? city.section4.h2}
          intro={city.section4.intro}
          actie={<AnimatedButton to="/portfolio">Alle projecten bekijken</AnimatedButton>}
        />
        <CaseGrid projects={featuredProjects} />
        <CaseVermelding projects={extraCases} />
      </LichteSectie>

      {/* Alleen bij steden met eigen, plaatsgebonden vragen */}
      {lokaal && <LandingFaq h2={`Veelgestelde vragen over een website in ${city.name}`} items={lokaal.faq} />}

      <LichteSectie>
        {!eigenOpbouw && (
          <div className="hl-tekst hp-zacht">
            <p>
              {city.internalLinks.split(/(diensten|portfolio|contactpagina)/).map((part, i) => {
                if (part === "diensten") return <Link key={i} to="/diensten">diensten</Link>;
                if (part === "portfolio") return <Link key={i} to="/portfolio">portfolio</Link>;
                if (part === "contactpagina") return <Link key={i} to="/contact">contactpagina</Link>;
                return part;
              })}
            </p>
            <p>
              Lokaal actief? Bekijk onze pagina voor <Link to="/seo-enkhuizen">SEO Enkhuizen</Link> of het{" "}
              <Link to="/werkgebied/west-friesland">werkgebied West-Friesland</Link>.
            </p>
          </div>
        )}
        {links.length > 0 && (
          <div className="hl-verder">
            <h2>Ook actief in de buurt</h2>
            <MeerLinks items={links} />
          </div>
        )}
      </LichteSectie>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default CityLanding;
