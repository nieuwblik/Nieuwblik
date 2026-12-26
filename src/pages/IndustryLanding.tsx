import { kruimelSchema, WEBSITE_LATEN_MAKEN } from "@/lib/kruimels";
import { kiesCases } from "@/lib/cases";
import { PRIJZEN } from "@/config/business";
import { getLandingMeta } from "@/data/landingMeta";
import { Link } from "@/lib/router-compat";
import NotFound from "./NotFound";
import Samenwerken from "@/components/home/Samenwerken";
import MeerLinks from "@/components/nieuw/MeerLinks";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import SEOHead from "@/components/SEOHead";
import LandingHero from "@/components/LandingHero";
import LandingFaq from "@/components/LandingFaq";
import CaseGrid from "@/components/CaseGrid";
import BenefitList from "@/components/BenefitList";
import { ProblemSolutionSection } from "@/components/ProblemSolutionSectionNew";
import GoogleReviewMuur from "@/components/GoogleReviewMuur";
import { BeeldBlok, BlokKop, BlokVinkjes, fotoVoor } from "@/components/dienst/BeeldBlok";
import { AnimatedButton } from "@/components/ui/animated-button";
import { getIndustryBySlug } from "@/data/industries";
import { getIndustryExtra, getRelatedIndustrySlugs } from "@/data/industryExtras";
import { companyInfo } from "@/config/company";


const IndustryLanding = ({ slug }: { slug: string }) => {
  const industry = getIndustryBySlug(slug);
  if (!industry) return <NotFound />;

  const url = `${companyInfo.url}/website-laten-maken-${industry.slug}`;
  const kruimels = [WEBSITE_LATEN_MAKEN, { label: industry.name, path: `/website-laten-maken-${industry.slug}` }];
  // Hand-authored per branche in industries.ts — unique per record, unlike the
  // old rotating 3-template generator (which caused ~14/30 industry pages to
  // share a near-identical meta description).
  const meta = getLandingMeta(industry.slug);
  const seoTitle = meta?.title ?? industry.title;
  const seoDescription = meta?.metaDescription ?? industry.metaDescription;
  const extra = getIndustryExtra(industry.slug);
  // De cases die bij deze branche horen eerst, aangevuld tot zes.
  const branchProjects = kiesCases(extra?.relevantCaseSlugs ?? []);
  const relatedIndustries = getRelatedIndustrySlugs(industry.slug, 7)
    .map((s) => getIndustryBySlug(s))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));
  const graphJsonLd = {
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
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Website laten maken voor ${industry.name.toLowerCase()}`,
        serviceType: "Webdesign",
        areaServed: { "@type": "Country", name: "Nederland" },
        provider: { "@type": "Organization", name: "Nieuwblik", url: companyInfo.url },
        offers: {
          "@type": "Offer",
          price: String(PRIJZEN.starter),
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: String(PRIJZEN.starter),
            priceCurrency: "EUR",
            valueAddedTaxIncluded: false,
          },
          availability: "https://schema.org/InStock",
          url,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: industry.faq.items.map((it) => ({
          "@type": "Question",
          name: it.q,
          acceptedAnswer: { "@type": "Answer", text: it.a },
        })),
      },
    ],
  };

  const foto = extra ? fotoVoor(1, industry.section1.h2) : null;

  return (
    <PaginaNieuw>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        canonicalUrl={url}
        structuredData={graphJsonLd}
        breadcrumbs={kruimelSchema(kruimels)}
        includeLocalBusinessSchema={true}
      />

      <LandingHero kruimels={kruimels} h1={industry.h1} subtitle={industry.heroSubtitle} />

      {/* section1.body wordt bewust niet getoond: die is woord voor woord gelijk aan industry.intro. */}
      <LichteSectie>
        <p className="hl-intro">{industry.intro}</p>
      </LichteSectie>

      <BenefitList h2={industry.section1.h2} items={industry.section1.needs} />

      {/* Uitdagingen en functies van deze branche */}
      {extra && foto && (
        <BeeldBlok foto={foto.foto} alt={foto.alt} slug={foto.slug} naam={foto.naam} links={false}>
          <BlokKop>Uitdagingen voor een {industry.name.toLowerCase()} online</BlokKop>
          <ul className="hl-punten">
            {extra.painpoints.map((punt) => (
              <li key={punt} className="hp-zacht">
                {punt}
              </li>
            ))}
          </ul>
          <h2 className="hl-tweede">Functies die voor een {industry.name.toLowerCase()} website het verschil maken</h2>
          <BlokVinkjes items={extra.features} />
        </BeeldBlok>
      )}

      <ProblemSolutionSection />

      <GoogleReviewMuur kop={industry.section3H2} />

      <LichteSectie>
        <SectieKop
          titel={industry.section4.h2}
          intro={industry.section4.intro}
          actie={<AnimatedButton to="/portfolio">Alle projecten bekijken</AnimatedButton>}
        />
        <CaseGrid projects={branchProjects} />
      </LichteSectie>

      <LandingFaq h2={industry.faq.h2} items={industry.faq.items} />

      <LichteSectie>
        <div className="hl-tekst hp-zacht">
          <p>
            {industry.internalLinks.split(/(diensten|portfolio|over ons pagina)/).map((part, i) => {
              if (part === "diensten") return <Link key={i} to="/diensten">diensten</Link>;
              if (part === "portfolio") return <Link key={i} to="/portfolio">portfolio</Link>;
              if (part === "over ons pagina") return <Link key={i} to="/over-ons">over ons pagina</Link>;
              return part;
            })}
          </p>
          <p>
            Lokaal actief? Bekijk onze pagina voor <Link to="/seo-enkhuizen">SEO Enkhuizen</Link> of het{" "}
            <Link to="/werkgebied/west-friesland">werkgebied West-Friesland</Link>.
          </p>
        </div>
        {relatedIndustries.length > 0 && (
          <div className="hl-verder">
            <h2>Ook interessant</h2>
            <MeerLinks items={relatedIndustries.map((i) => ({ label: `Website voor ${i.name.toLowerCase()}`, to: `/website-laten-maken-${i.slug}` }))} />
          </div>
        )}
      </LichteSectie>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default IndustryLanding;
