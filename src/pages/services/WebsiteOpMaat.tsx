import { PRIJZEN, LEVERTIJD, euroTeken } from "@/config/business";
import { SITE_URL } from "@/config/site";
import SEOHead from "@/components/SEOHead";
import { kiesCases } from "@/lib/cases";
import Samenwerken from "@/components/home/Samenwerken";
import { VierCases, Werkwijze } from "@/components/nieuw/DienstDelen";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import { DienstHero, GroenPaneel, Inbegrepen, Quote } from "@/components/dienst/DienstBlokken";
import { BeeldSectie, BlokLijst, BlokTekst } from "@/components/dienst/BeeldBlok";

// Zelfde cases als voorheen, nu met het caseraster van de homepage.
const cases = kiesCases(["puur-in-harmonie", "interieur-studio-laan", "danique-kwakman", "erica-van-dijk"], 4);

// Tool logos
import lovableLogo from "@/assets/tools/lovable-logo.webp";
import figmaLogo from "@/assets/tools/figma-logo.webp";
import geminiLogo from "@/assets/tools/gemini-logo.webp";
import wordpressLogo from "@/assets/tools/wordpress.svg";
import elementorLogo from "@/assets/tools/elementor.svg";
import woocommerceLogo from "@/assets/tools/woocommerce.svg";

const WebsiteOpMaat = () => {
  const usps = [{
    title: "Design excellence",
    subtitle: "Luxe en branding",
    description: "Elk ontwerp begint in Figma waar we jouw unieke merkidentiteit tot leven brengen met oog voor detail en luxe uitstraling."
  }, {
    title: "Technische fundering",
    subtitle: "Snelheid en schone code",
    description: "Gebouwd met Lovable en moderne technologie voor bliksemsnelle laadtijden en perfecte Google scores."
  }, {
    title: "AI & automatisering",
    subtitle: "Efficiëntie en funneling",
    description: "Slimme integraties zorgen voor optimale vindbaarheid en automatische leadgeneratie."
  }];

  const steps = [{
    title: "Concept & strategie",
    description: "We starten met jouw project briefing om doelen, doelgroep en merkidentiteit in kaart te brengen."
  }, {
    title: "Luxe design & UX",
    description: "In Figma creëren we wireframes en het visuele ontwerp dat jouw merk perfect representeert."
  }, {
    title: "Technische development",
    description: "Met Lovable en Gemini AI bouwen we een ultra-snelle, SEO-geoptimaliseerde website."
  }, {
    title: "Livegang & optimalisatie",
    description: "Na de lancering optimaliseren we continu voor prestaties en koppelen we Google Business voor reviews."
  }];

  const includedStandard = ["Responsive & mobile-first design", "Sterk SEO-fundament", "Google Analytics 4 integratie", "Google Business koppeling voor reviews", "SSL-certificaat & beveiliging", "Laadtijd onder 2 seconden", "Contactformulieren met automatisering", "3 revisierondes inbegrepen"];
  const optionalModules = ["Custom AI chatbot integratie", "E-commerce functionaliteit", "Meertalige website opties", "Premium CMS licenties", "Geavanceerde animaties", "Lead generation funnels"];

  const tools = [
  { name: "Lovable", logo: lovableLogo },
  { name: "Figma", logo: figmaLogo },
  { name: "Gemini AI", logo: geminiLogo },
  { name: "WordPress", logo: wordpressLogo },
  { name: "Elementor Pro", logo: elementorLogo },
  { name: "WooCommerce", logo: woocommerceLogo }];


  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Website op Maat - Nieuwblik",
    "provider": {
      "@type": "Organization",
      "name": "Nieuwblik",
      "url": SITE_URL
    },
    "serviceType": "Custom Website Development",
    "description": "Luxe websites en digitale architectuur op maat. Ultra-snelle, SEO-geoptimaliseerde websites.",
    "areaServed": "Nederland",
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock"
    }
  };

  return (
    <PaginaNieuw>
      <SEOHead
        title="Website op maat laten maken | Snel en vindbaar - Nieuwblik"
        description={`Een website op maat, ontworpen en gebouwd door Justin en Job. Snel, vindbaar in Google en binnen ${LEVERTIJD.standaard} live. Vanaf ${euroTeken(PRIJZEN.starter)}.`}
        keywords="website op maat, website op maat laten maken, maatwerk website, SEO website, snelle website"
        canonicalUrl={`${SITE_URL}/diensten/website-op-maat`}
        structuredData={structuredData}
        breadcrumbs={[
        { name: "Home", url: SITE_URL },
        { name: "Diensten", url: `${SITE_URL}/diensten` },
        { name: "Website op maat", url: `${SITE_URL}/diensten/website-op-maat` }]
        } />

      <DienstHero
        kruimels={[
          { label: "Diensten", path: "/diensten" },
          { label: "Website op Maat", path: "/diensten/website-op-maat" },
        ]}
        titel="Luxe websites & digitale architectuur"
        accent="op maat"
        intro={<>
          Wij bouwen ultra-snelle websites met AI-automatisering en meetbare groei.
          Jouw website binnen {LEVERTIJD.standaard} live, perfect vindbaar in alle zoekmachines.
        </>}
        knop={{ label: "Start je website project", to: "/contact" }}
      />

      <BeeldSectie keuze="laptop:esveld-installatie" kop="Waarom Nieuwblik?">
        <BlokTekst>
          <p>Drie pilaren die jouw website onderscheiden van de rest</p>
        </BlokTekst>
        <BlokLijst items={usps.map((u) => ({ h3: u.title, sub: u.subtitle, text: u.description }))} />
      </BeeldSectie>

      <Werkwijze titel="Het website project stappenplan" intro="Transparant en efficiënt: zo bouwen wij jouw website" stappen={steps} />

      <LichteSectie>
        <SectieKop titel="Wat is inbegrepen?" intro="Heldere scope en verwachtingen voor jouw project" />
        <Inbegrepen
          standaardTitel="Inbegrepen standaard"
          standaard={includedStandard}
          extraTitel="Optionele modules"
          extra={optionalModules}
        />
      </LichteSectie>

      <GroenPaneel
        titel="Elk project is uniek"
        tekst={<>Laten we samen de scope bepalen en een offerte op maat maken. Websites vanaf {euroTeken(PRIJZEN.starter)}, binnen {LEVERTIJD.standaard} live.</>}
        knop={{ label: "Ontvang een offerte", to: "/contact" }}
      />

      <VierCases titel="Recente website projecten" intro="Bekijk enkele van onze meest recente succesvolle website projecten" cases={cases} />

      <LichteSectie>
        <Quote
          tekst="Nieuwblik heeft onze website binnen een week live gezet. De snelheid en professionaliteit zijn ongekend. We krijgen nu dagelijks nieuwe aanvragen via de site!"
          naam="Niels van Esveld, Esveld Installatie"
        />
      </LichteSectie>

      <LichteSectie>
        <div className="hl-duo">
          <div>
            <SectieKop titel="Gebouwd met de beste tools" intro="We gebruiken moderne technologie voor maximale snelheid en vindbaarheid" />
            <div className="hl-tekst hl-onder">
              <p className="hp-zacht">
                <strong>Ook mogelijk:</strong> Websites bouwen met WordPress en Elementor Pro, of complete webshops met WordPress, Elementor
                Pro en WooCommerce. Wij kiezen de beste oplossing voor jouw specifieke situatie.
              </p>
            </div>
          </div>
          <ul className="dv-tools">
            {tools.map((tool) => (
              <li key={tool.name}>
                <img src={tool.logo} alt={tool.name} loading="lazy" decoding="async" width="40" height="40" />
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </LichteSectie>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default WebsiteOpMaat;
