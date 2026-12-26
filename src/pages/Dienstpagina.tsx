import { kruimelSchema, type Kruimel } from "@/lib/kruimels";
import { SITE_URL } from "@/config/site";
import SEOHead from "@/components/SEOHead";
import CaseGrid from "@/components/CaseGrid";
import GoogleReviewMuur from "@/components/GoogleReviewMuur";
import Samenwerken from "@/components/home/Samenwerken";
import { VragenMetIntro } from "@/components/nieuw/DienstDelen";
import MeerLinks from "@/components/nieuw/MeerLinks";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import { DienstHero, Pakketten, type Pakket } from "@/components/dienst/DienstBlokken";
import { BeeldBlok, BlokKop, BlokTekst, BlokVinkjes, kiesFoto } from "@/components/dienst/BeeldBlok";
import { companyInfo } from "@/config/company";
import { projects } from "@/data/projects";
import "@/components/nieuw/diensten.css";

/** Cases onder "Recent werk" als een pagina zelf geen keuze maakt. */
const STANDAARD_CASES = ["feigro-dakwerken", "taxi-drechterland"];
/** Telefoonmockups naast de tekstblokken, op volgorde; een pagina kan er zelf een kiezen. */
const STANDAARD_BEELDEN = ["feigro-dakwerken", "taxi-drechterland", "vv-madjoe", "een-bundel-geluk", "esveld-installatie"];

export type DienstpaginaData = {
  slug: string;
  title: string;
  description: string;
  keywords: string;
  dienst: string;
  /** Waar de pagina onder valt, en de korte naam erachter. */
  kruimels: Kruimel[];
  kruimel: string;
  titel: string;
  accent?: string;
  intro: string;
  secties: { titel: string; intro?: string; alineas?: string[]; vinkjes?: string[] }[];
  pakketten?: { titel: string; intro?: string; items: Pakket[] };
  faq: { q: string; a: string }[];
  links: { label: string; to: string }[];
  contact: { h2: string; body: string };
  prijsVanaf: number;
  /** Slugs uit src/data/projects.ts voor "Recent werk"; zonder deze lijst de standaardcases. */
  cases?: string[];
  /**
   * Cases naast de tekstblokken, op volgorde: een slug voor de telefoonmockup
   * (caseTelefoons) of "laptop:<slug>" voor de laptopfoto (caseLaptops).
   */
  beelden?: string[];
};

const Dienstpagina = ({ data }: { data: DienstpaginaData }) => {
  const url = `${SITE_URL}/${data.slug}`;
  const kruimels = [...data.kruimels, { label: data.kruimel, path: `/${data.slug}` }];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, name: data.title, description: data.description, url, inLanguage: "nl-NL" },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: data.dienst,
        areaServed: { "@type": "Country", name: "Nederland" },
        provider: { "@type": "Organization", name: companyInfo.name, url: companyInfo.url },
        offers: { "@type": "Offer", price: String(data.prijsVanaf), priceCurrency: "EUR", availability: "https://schema.org/InStock", url },
      },
      {
        "@type": "FAQPage",
        mainEntity: data.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <PaginaNieuw>
      <SEOHead title={data.title} description={data.description} keywords={data.keywords} canonicalUrl={url} structuredData={jsonLd} breadcrumbs={kruimelSchema(kruimels)} includeLocalBusinessSchema={true} />

      <DienstHero
        kruimels={kruimels}
        titel={data.accent ? `${data.titel} ${data.accent}` : data.titel}
        intro={data.intro}
        knop={{ label: "Gratis website-analyse", to: "/gratis-website-analyse" }}
        tweedeKnop={{ label: "Bereken je prijs", to: "/wat-kost-een-website" }}
      />

      {data.secties.map((s, i) => {
        const gekozen = (data.beelden ?? []).map((b) => b.replace(/^laptop:/, ""));
        const keuzes = [...(data.beelden ?? []), ...STANDAARD_BEELDEN.filter((b) => !gekozen.includes(b))];
        const beeld = kiesFoto(keuzes[i % keuzes.length]!);
        if (!beeld) return null;
        return (
          <BeeldBlok key={s.titel} foto={beeld.foto} alt={beeld.alt} slug={beeld.slug} naam={beeld.naam} links={i % 2 === 0}>
            <BlokKop>{s.titel}</BlokKop>
            {(s.intro || s.alineas) && (
              <BlokTekst>
                {s.intro && <p>{s.intro}</p>}
                {s.alineas?.map((a) => <p key={a}>{a}</p>)}
              </BlokTekst>
            )}
            {s.vinkjes && <BlokVinkjes items={s.vinkjes} />}
          </BeeldBlok>
        );
      })}

      {data.pakketten && (
        <LichteSectie>
          <SectieKop titel={data.pakketten.titel} intro={data.pakketten.intro} />
          <Pakketten items={data.pakketten.items} />
        </LichteSectie>
      )}

      <LichteSectie>
        <div className="dv-recent">
          <h2>
            Recent werk voor ondernemers in heel Nederland. Van dakdekker tot taxibedrijf: elke site op maat ontworpen,
            snel en goed vindbaar.
          </h2>
          <CaseGrid projects={(data.cases ?? STANDAARD_CASES).flatMap((slug) => projects.filter((p) => p.slug === slug))} />
        </div>
      </LichteSectie>

      <GoogleReviewMuur />

      <VragenMetIntro vragen={data.faq.map((f) => ({ question: f.q, answer: f.a }))} />

      <LichteSectie>
        <div className="hl-verder">
          <h2>Ook interessant</h2>
          <MeerLinks items={data.links} />
        </div>
      </LichteSectie>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default Dienstpagina;
