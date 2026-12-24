import { PRIJZEN, LEVERTIJD, euroTeken } from "@/config/business";
import { SITE_URL } from "@/config/site";
import SEOHead from "@/components/SEOHead";
import { AnimatedButton } from "@/components/ui/animated-button";
import Samenwerken from "@/components/home/Samenwerken";
import { Werkwijze } from "@/components/nieuw/DienstDelen";
import KlantCarousel from "@/components/nieuw/KlantCarousel";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import VinkjesLijst from "@/components/nieuw/Vinkjes";
import { DienstHero } from "@/components/dienst/DienstBlokken";
import { BeeldSectie, BlokLijst, BlokTekst } from "@/components/dienst/BeeldBlok";

// Tool logos
import reactLogo from "@/assets/tools/react.svg";
import shopifyLogo from "@/assets/tools/shopify.svg";
import wordpressLogo from "@/assets/tools/wordpress.svg";
import stripeLogo from "@/assets/tools/stripe.svg";
import supabaseLogo from "@/assets/tools/supabase.svg";
import mollieLogo from "@/assets/tools/mollie.svg";

const WebsiteOpMaat = () => {
  const usps = [{
    title: "Design excellence",
    subtitle: "Luxe en branding",
    description: "Elk ontwerp begint in Figma waar we jouw unieke merkidentiteit tot leven brengen met oog voor detail en luxe uitstraling."
  }, {
    title: "Technische fundering",
    subtitle: "Snelheid en schone code",
    description: "Gebouwd met React en moderne technologie voor bliksemsnelle laadtijden en perfecte Google scores."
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
    description: "Met React bouwen we een ultra-snelle, SEO-geoptimaliseerde website."
  }, {
    title: "Livegang & optimalisatie",
    description: "Na de lancering optimaliseren we continu voor prestaties en koppelen we Google Business voor reviews."
  }];

  const inbegrepen = ["Ontwerp voor telefoon en computer", "Goede basis voor Google", "Google Analytics en reviews gekoppeld", "SSL en beveiliging", "Contactformulier", "3 correctierondes"];

  const tools = [
  { name: "React", logo: reactLogo },
  { name: "Shopify", logo: shopifyLogo },
  { name: "WordPress", logo: wordpressLogo },
  { name: "Stripe", logo: stripeLogo },
  { name: "Supabase", logo: supabaseLogo },
  { name: "Mollie", logo: mollieLogo }];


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
        <div className="hl-duo dv-inbegrepen">
          <div>
            <SectieKop titel="Wat is inbegrepen?" intro={<>Vanaf {euroTeken(PRIJZEN.starter)}, binnen {LEVERTIJD.standaard} live.</>} />
            <AnimatedButton to="/contact">Ontvang een offerte</AnimatedButton>
          </div>
          <div>
            <VinkjesLijst items={inbegrepen} />
            <p className="hp-zacht">Ook mogelijk: webshop, AI-chatbot, meerdere talen, CMS of animaties.</p>
          </div>
        </div>
      </LichteSectie>

      <LichteSectie className="hp-carouselsectie">
        <SectieKop
          titel="Recente website projecten"
          actie={<AnimatedButton to="/portfolio">Bekijk alle projecten</AnimatedButton>}
        />
        <KlantCarousel />
      </LichteSectie>

      <LichteSectie>
        <SectieKop titel="Gebouwd met de beste tools" intro="We bouwen in React, WordPress of Shopify, net wat bij je past." />
        <ul className="dv-tools dv-tools--rij">
          {tools.map((tool) => (
            <li key={tool.name}>
              <img src={tool.logo} alt="" loading="lazy" decoding="async" width="40" height="40" />
              <span>{tool.name}</span>
            </li>
          ))}
        </ul>
      </LichteSectie>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default WebsiteOpMaat;
