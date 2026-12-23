import { SITE_URL } from "@/config/site";
import Breadcrumb from "@/components/Breadcrumb";
import LandingHero from "@/components/LandingHero";
import SEOHead from "@/components/SEOHead";
import Samenwerken from "@/components/home/Samenwerken";
import MeerLinks from "@/components/nieuw/MeerLinks";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import Vinkjes from "@/components/nieuw/Vinkjes";
import { AnimatedButton } from "@/components/ui/animated-button";
import "@/components/nieuw/diensten.css";

interface Dienst {
  title: string;
  description: string;
  features: string[];
  link?: string;
  linkText?: string;
}

const services: Dienst[] = [
  {
    title: "Website design & development",
    description: "Op maat gemaakte, responsive websites die prachtig design combineren met krachtige functionaliteit. Van corporate sites tot complexe webapplicaties - wij creëren digitale ervaringen die bezoekers omzetten in klanten.",
    features: ["Responsive & mobile-first design", "SEO optimalisatie", "Prestatie & snelheidsoptimalisatie", "CMS integratie (op aanvraag)", "E-commerce oplossingen"],
    link: "/diensten/website-op-maat",
    linkText: "Bekijk website dienst"
  },
  {
    title: "Merkidentiteit & brand kits",
    description: "Complete merkidentiteitssystemen die jouw unieke visuele taal vastleggen. Wij creëren samenhangende brand kits die consistentie garanderen op alle contactpunten met je klanten.",
    features: ["Logo design & variaties", "Kleurenpalet ontwikkeling", "Typografie systeem", "Brand richtlijnen", "Marketing materialen"]
  },
  {
    title: "E-commerce oplossingen",
    description: "Full-service e-commerce design inclusief productlijsten, banners en complete shop designs die verkoop stimuleren en gebruikerservaring verbeteren.",
    features: ["Productlijst design", "Custom banners & graphics", "Shop pagina layouts", "Conversie optimalisatie", "Mobiele shopping ervaring"],
    link: "/diensten/e-commerce",
    linkText: "Bekijk e-commerce dienst"
  },
  {
    title: "Custom design services",
    description: "Van e-books tot autobelettering - wij leveren hoogwaardige custom designs op maat, perfect afgestemd op jouw specifieke wensen en merkidentiteit.",
    features: ["E-book design & layout", "Voertuigbelettering graphics", "Drukwerk materialen", "Social media graphics", "Custom illustraties"]
  }
];

/** Alle diensten onder elkaar, elk met uitleg en wat je krijgt. */
const Services = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Digitale Diensten - Nieuwblik",
    "provider": {
      "@type": "Organization",
      "name": "Nieuwblik",
      "url": SITE_URL
    },
    "serviceType": "Webdesign & Digitale Marketing",
    "areaServed": "Nederland",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Digitale Diensten",
      "itemListElement": services.map((service) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": service.title,
          "description": service.description
        }
      }))
    }
  };

  return (
    <PaginaNieuw>
      <SEOHead
        title="Diensten | Webdesign, Webshops & SEO Enkhuizen - Nieuwblik"
        description="Ontdek onze diensten: website op maat, webshops, branding en SEO. Webdesign bureau Enkhuizen voor MKB in West-Friesland. Vraag een offerte aan."
        keywords="webdesign Enkhuizen, webshop laten maken, SEO West-Friesland, branding, e-commerce, website ontwikkeling, online zichtbaarheid"
        canonicalUrl={`${SITE_URL}/diensten`}
        structuredData={structuredData}
        breadcrumbs={[
          { name: "Home", url: SITE_URL },
          { name: "Diensten", url: `${SITE_URL}/diensten` }
        ]}
      />

      <LandingHero
        h1="Complete digitale oplossingen die groeien met jouw ambities"
        subtitle="Wij specialiseren ons in het creëren van premium digitale ervaringen die jouw merk naar een hoger niveau tillen en meetbare resultaten opleveren."
        kruimels={<Breadcrumb items={[{ label: "Diensten", path: "/diensten" }]} />}
      />

      <LichteSectie>
        <ul className="dv-diensten">
          {services.map((dienst) => (
            <li key={dienst.title}>
              <h2>{dienst.title}</h2>
              <div>
                <p className="hp-zacht">{dienst.description}</p>
                <AnimatedButton to={dienst.link ?? "/contact"} variant={dienst.link ? "solid" : "outline"}>
                  {dienst.linkText ?? "Start je project"}
                </AnimatedButton>
              </div>
              <div>
                <h3>Wat je krijgt</h3>
                <Vinkjes items={dienst.features} />
              </div>
            </li>
          ))}
        </ul>
      </LichteSectie>

      {/* De pagina's die niet in de footer staan: van hieruit zijn ze te bereiken. */}
      <LichteSectie>
        <SectieKop titel="Zoek je iets specifieks?" />
        <MeerLinks
          items={[
            { label: "SEO in Noord-Holland", to: "/seo-noord-holland" },
            { label: "Shopify of maatwerk", to: "/shopify-webshop-laten-maken" },
            { label: "WooCommerce webshop", to: "/woocommerce-webshop-laten-maken" },
            { label: "Overstappen van WordPress", to: "/overstappen-van-wordpress" },
            { label: "Webdesign bureau", to: "/webdesign-bureau" },
            { label: "Projectbriefing maken", to: "/projectbriefing" },
          ]}
        />
      </LichteSectie>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default Services;
