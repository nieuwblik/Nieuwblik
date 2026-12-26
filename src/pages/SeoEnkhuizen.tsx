import { DIENSTEN, kruimelSchema } from "@/lib/kruimels";
import SeoPortfolio from "@/components/SeoPortfolio";
import { SITE_URL } from "@/config/site";
import { Link } from "@/lib/router-compat";
import Samenwerken from "@/components/home/Samenwerken";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie } from "@/components/nieuw/Sectie";
import "@/components/nieuw/regio.css";
import SEOHead from "@/components/SEOHead";
import LandingFaq from "@/components/LandingFaq";
import { AnimatedButton } from "@/components/ui/animated-button";
import { companyInfo } from "@/config/company";
import LandingHero from "@/components/LandingHero";
import { BeeldSectie, BlokLijst, BlokTekst, TekstBlok } from "@/components/dienst/BeeldBlok";

const url = `${SITE_URL}/seo-enkhuizen`;

const faqItems = [
  {
    q: "Wat kost SEO in Enkhuizen bij Nieuwblik?",
    a: "Een lokale SEO aanpak voor ondernemers in Enkhuizen begint bij ons vanaf 750 euro per project. Voor doorlopende optimalisatie werken we met heldere maandpakketten vanaf 350 euro per maand. We stellen vooraf een transparante offerte op zodat je precies weet wat je krijgt.",
  },
  {
    q: "Hoe lang duurt het voordat ik resultaat zie van SEO in Enkhuizen?",
    a: "De eerste verbeteringen in Google zien we vaak al binnen 4 tot 8 weken, zeker bij lokale zoektermen zoals 'kapper Enkhuizen' of 'restaurant Enkhuizen'. Stevige posities op concurrerende termen vragen 3 tot 6 maanden consistent werken aan content, techniek en lokale autoriteit.",
  },
  {
    q: "Werken jullie alleen met ondernemers uit Enkhuizen?",
    a: "Nee, we werken voor ondernemers in heel West-Friesland en Noord-Holland. Maar omdat we zelf in Enkhuizen gevestigd zijn, kennen we de lokale markt, de doelgroep en de zoektermen die hier echt werken extra goed.",
  },
  {
    q: "Wat is het verschil tussen lokale SEO en gewone SEO?",
    a: "Lokale SEO richt zich op zoekopdrachten met een plaatsnaam of 'in de buurt'. We optimaliseren Google Business, lokale citations, recensies en zorgen dat jouw site direct laat zien dat je in Enkhuizen actief bent. Dat geeft een veel snellere voorsprong dan landelijke SEO.",
  },
  {
    q: "Kunnen jullie ook mijn Google Business profiel optimaliseren?",
    a: "Ja, dat is een vast onderdeel van onze lokale SEO aanpak. We optimaliseren je profiel met de juiste categorieën, foto's, openingstijden en posts, en helpen je met een strategie om meer 5 sterren recensies te krijgen van klanten in Enkhuizen.",
  },
];

const graphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      name: "SEO bureau Enkhuizen | Lokale SEO specialist - Nieuwblik",
      description: "SEO Enkhuizen voor lokale ondernemers. Beter vindbaar in Google met onze lokale aanpak, Google Business en sterke content. Vanaf 750 euro.",
      url,
      inLanguage: "nl-NL",
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: "SEO Enkhuizen",
      serviceType: "Zoekmachine optimalisatie",
      areaServed: [
        { "@type": "City", name: "Enkhuizen" },
        { "@type": "AdministrativeArea", name: "West-Friesland" },
      ],
      provider: {
        "@type": "Organization",
        name: companyInfo.name,
        url: companyInfo.url,
      },
      offers: {
        "@type": "Offer",
        price: "750",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url,
      },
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

const KRUIMELS = [DIENSTEN, { label: "SEO Enkhuizen", path: "/seo-enkhuizen" }];

const SeoEnkhuizen = () => {
  return (
    <PaginaNieuw>
      <SEOHead
        title="SEO bureau Enkhuizen | Lokale SEO specialist - Nieuwblik"
        description="SEO Enkhuizen door lokale specialist. Meer klanten uit Enkhuizen en West-Friesland via Google. Lokale aanpak vanaf 750 euro, opzegbaar per maand."
        keywords="seo enkhuizen, lokale seo enkhuizen, seo specialist enkhuizen, google enkhuizen, vindbaarheid enkhuizen"
        canonicalUrl={url}
        structuredData={graphJsonLd}
        breadcrumbs={kruimelSchema(KRUIMELS)}
        includeLocalBusinessSchema={true}
      />

      <LandingHero
        kruimels={KRUIMELS}
        h1="SEO bureau Enkhuizen, lokaal en persoonlijk"
        subtitle="Nieuwblik is jouw lokale SEO partner in Enkhuizen. Wij zorgen dat klanten uit Enkhuizen, Bovenkarspel en de rest van West-Friesland jouw bedrijf vinden via Google, in plaats van de concurrent een straat verderop."
        knoppen={
          <>
            <AnimatedButton to="/contact">
              Gratis SEO scan aanvragen
            </AnimatedButton>
            <AnimatedButton to="/werkgebied/west-friesland" variant="outline">
              Werkgebied West-Friesland
            </AnimatedButton>
          </>
        }
      />

      {/* Probleem / oplossing */}
      <BeeldSectie keuze="vv-madjoe" kop="Waarom lokale SEO in Enkhuizen het verschil maakt">
        <BlokTekst>
          <p>
            Zoekt iemand in Enkhuizen naar "kapper", "restaurant" of "loodgieter", dan toont Google een lokale kaart met drie bedrijven. Sta jij daar niet bij, dan ben je bijna onzichtbaar. Met onze lokale SEO aanpak zorgen we dat jouw bedrijf bovenaan staat voor de zoektermen die jouw klanten echt gebruiken.
          </p>
        </BlokTekst>
        <BlokLijst
          items={[
            {
              h3: "Lokaal zoekwoordenonderzoek",
              text: "We zoeken precies uit waar jouw doelgroep in Enkhuizen op Google. Geen aannames, alleen data.",
            },
            {
              h3: "Google Business optimalisatie",
              text: "Compleet profiel, juiste categorieën, foto's en wekelijkse posts zodat je opvalt in de lokale kaart.",
            },
            {
              h3: "Recensie strategie",
              text: "Een plan om structureel meer 5 sterren reviews te krijgen van klanten uit Enkhuizen en omgeving.",
            },
            {
              h3: "Sterke lokale content",
              text: "Pagina's per dienst en per kern in West-Friesland die echt iets vertellen, voor Google én voor je klant.",
            },
            {
              h3: "Technische SEO",
              text: "Snelheid, mobiel, structured data en schone code. De basis waarop alle andere SEO inspanningen rusten.",
            },
          ]}
        />
      </BeeldSectie>

      {/* Prijzen */}
      <TekstBlok kop="SEO Enkhuizen prijzen">
        <p>
          Onze lokale SEO aanpak begint bij <strong>750 euro</strong> voor een eenmalige optimalisatie van je site en Google Business profiel. Voor doorlopende groei werken we met maandpakketten vanaf <strong>350 euro per maand</strong>. Altijd transparant, geen verborgen kosten en opzegbaar per maand.
        </p>
        <div className="hr-knop">
          <AnimatedButton to="/contact">
            Vraag een offerte op maat
          </AnimatedButton>
        </div>
      </TekstBlok>

      {/* FAQ */}
      <LandingFaq h2="Veelgestelde vragen over SEO in Enkhuizen" items={faqItems} />

      <SeoPortfolio stad="Enkhuizen" />

      {/* Interne links */}
      <LichteSectie>
        <div className="hl-tekst hp-zacht">
          <p>
            Lees meer over ons{" "}
            <Link to="/website-laten-maken-enkhuizen">website laten maken in Enkhuizen</Link>
            , ontdek onze regio hub voor{" "}
            <Link to="/werkgebied/west-friesland">West-Friesland</Link>
            , bekijk de{" "}
            <Link to="/diensten">diensten</Link>
            {" "}of vraag direct een{" "}
            <Link to="/website-laten-maken-kapper">kapperswebsite</Link>
            {" "}of{" "}
            <Link to="/website-laten-maken-restaurant">restaurantwebsite</Link>
            {" "}aan.
          </p>
        </div>
      </LichteSectie>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default SeoEnkhuizen;
