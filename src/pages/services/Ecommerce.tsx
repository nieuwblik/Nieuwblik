import { useRef, useState } from "react";
import { faqPage } from "@/lib/structured-data";
import { SITE_URL } from "@/config/site";
import SEOHead from "@/components/SEOHead";
import Samenwerken from "@/components/home/Samenwerken";
import { VragenMetIntro, Werkwijze } from "@/components/nieuw/DienstDelen";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import { DienstHero, GroenPaneel, Inbegrepen, Quote } from "@/components/dienst/DienstBlokken";
import { BeeldSectie, BlokLijst, BlokTekst } from "@/components/dienst/BeeldBlok";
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
  { title: "Kattenbak - Movendo", description: "Professionele Amazon product listing met complete USP's en feature highlights.", image: kattenbakListingImg, set: kattenbakListingSet },
  { title: "Q-mate - Drogerballen", description: "Aantrekkelijke listing voor duurzame drogerballen met focus op kwaliteit.", image: hamburgerPressListingImg, set: hamburgerPressListingSet },
  { title: "Hamburgerpers - Kitchenz", description: "Visueel sterke Amazon listing met duidelijke voordelen en gebruiksgemak.", image: schoenenWolListingImg, set: schoenenWolListingSet },
  { title: "Pastamachine - Kitchenz", description: "Complete product story voor premium pastamachines met gedetailleerde features.", image: pastamachineListingImg, set: pastamachineListingSet },
  { title: "Compressor - Grobbie", description: "Technische product listing met focus op specificaties en toepassingen.", image: compressorListingImg, set: compressorListingSet },
];
type Listing = (typeof LISTINGS)[number];

const Ecommerce = () => {
  const [groot, setGroot] = useState<Listing>();
  const venster = useRef<HTMLDialogElement>(null);

  const usps = [{
    title: "Professionele listings",
    subtitle: "Visueel verkopen",
    description: "Wij maken overtuigende product listings voor Amazon, Bol.com en andere marketplaces die je conversie verhogen."
  }, {
    title: "Productverpakkingen",
    subtitle: "Premium uitstraling",
    description: "Van concept tot print-ready ontwerp: verpakkingen die opvallen in het schap én bij de klant thuis."
  }, {
    title: "Extra waarde producten",
    subtitle: "E-books & meer",
    description: "Creëer aanvullende producten zoals e-books, handleidingen en digital downloads die je marge verhogen."
  }];

  const steps = [{
    title: "Briefing & research",
    description: "We analyseren je product, doelgroep en concurrentie voor de beste aanpak."
  }, {
    title: "Concept & design",
    description: "Eerste concepten voor listings, verpakkingen of e-books ter beoordeling."
  }, {
    title: "Revisierondes",
    description: "Drie revisierondes om je feedback te verwerken, tot het eindresultaat klopt."
  }, {
    title: "Oplevering",
    description: "Alle bestanden in de juiste formaten, klaar voor upload of productie."
  }];

  const includedStandard = ["Professionele product listings", "Marketplace-ready afbeeldingen", "Conversiegerichte productbeschrijvingen", "A+ content / Enhanced Brand Content", "Productverpakking design", "E-books en digital downloads", "Print-ready bestanden", "Revisierondes inbegrepen"];
  const optionalModules = ["3D product visualisaties", "Video productpresentaties", "Lifestyle fotografie", "Meertalige listings", "Brandbook & richtlijnen", "Maandelijkse optimalisatie"];

  const faqs = [{
    question: "Wat maken jullie precies voor e-commerce?",
    answer: "Wij maken professionele product listings (tekst + afbeeldingen), productverpakkingen en extra waarde producten zoals e-books. De webshop, verkoop en logistiek regel je zelf."
  }, {
    question: "Kunnen jullie ook mijn hele webshop bouwen?",
    answer: "Voor complete webshops verwijzen we je naar onze Webshops dienst. Hier focussen we puur op de content die je producten laat verkopen."
  }, {
    question: "Hoe lang duurt het om een listing te maken?",
    answer: "Een complete product listing is meestal binnen 1-2 weken klaar, inclusief revisierondes. Bij grotere aantallen maken we een passende planning."
  }, {
    question: "Leveren jullie print-ready bestanden?",
    answer: "Ja! Verpakkingsdesigns leveren we altijd print-ready aan, inclusief de juiste snijmarges en kleurprofielen voor jouw drukker."
  }];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "E-commerce oplossingen - Nieuwblik",
    "provider": {
      "@type": "Organization",
      "name": "Nieuwblik",
      "url": SITE_URL
    },
    "serviceType": "E-commerce Strategy & Development",
    "description": "Complete e-commerce oplossingen: multichannel verkoop, marketplace integraties, marketing automation en conversie-optimalisatie.",
    "areaServed": "Nederland"
  };

  return (
    <PaginaNieuw>
      <SEOHead
        title="E-commerce & Product Listings | Verkoop meer online - Nieuwblik"
        description="Professionele Amazon & Bol.com listings, verpakkingsdesign en e-books. Verhoog je online zichtbaarheid en conversie. E-commerce specialist West-Friesland."
        keywords="e-commerce Enkhuizen, Amazon listings, Bol.com verkopen, product fotografie, verpakkingsdesign, conversie optimalisatie West-Friesland"
        canonicalUrl={`${SITE_URL}/diensten/e-commerce`}
        structuredData={[structuredData, faqPage(faqs.map((f) => ({ q: f.question, a: f.answer })))]}
        breadcrumbs={[
          { name: "Home", url: SITE_URL },
          { name: "Diensten", url: `${SITE_URL}/diensten` },
          { name: "E-commerce", url: `${SITE_URL}/diensten/e-commerce` }
        ]}
      />

      <DienstHero
        kruimels={[
          { label: "Diensten", path: "/diensten" },
          { label: "E-commerce", path: "/diensten/e-commerce" },
        ]}
        titel="E-commerce"
        accent="die echt groeit"
        intro={<>
          Wij maken professionele product listings, verpakkingsdesigns en extra waarde producten zoals e-books.
          De verkoop, logistiek en klantenservice? Dat is voor jou, wij focussen op wat je verkoopt.
        </>}
        kader={<p className="dv-focus">
          <strong>Onze focus:</strong> Wij creëren de visuele en tekstuele content die jouw producten laat verkopen.
          De webshop, marketplace accounts, fulfillment en klantcontact regel jij zelf of via een andere partner.
        </p>}
        knop={{ label: "Bespreek je groeikansen", to: "/contact" }}
      />

      <BeeldSectie keuze="een-bundel-geluk" kop={<>Waarom onze <span className="whitespace-nowrap">e-commerce</span> aanpak werkt</>}>
        <BlokTekst>
          <p>Geen losse projecten, maar een strategie voor duurzame groei</p>
        </BlokTekst>
        <BlokLijst items={usps.map((u) => ({ h3: u.title, sub: u.subtitle, text: u.description }))} />
      </BeeldSectie>

      <LichteSectie>
        <SectieKop titel="Onze e-commerce projecten" intro="Professionele listings die daadwerkelijk verkopen" />
        <div className="hp-listings dv-listings">
          <ul>
            {LISTINGS.map((l) => (
              <li key={l.title}>
                <button
                  type="button"
                  aria-label={`${l.title}: bekijk groter`}
                  onClick={() => {
                    setGroot(l);
                    venster.current?.showModal();
                  }}
                >
                  <img src={l.image} srcSet={l.set} sizes="(max-width: 899px) 60vw, 18vw" width={1400} height={788} alt={l.title} loading="lazy" decoding="async" />
                  <span>{l.title}</span>
                </button>
                <p className="hp-zacht">{l.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </LichteSectie>

      {/* Een klik ergens in het venster, of Escape, sluit het. */}
      <dialog ref={venster} className="hp-venster" aria-label={groot?.title} onClick={() => venster.current?.close()}>
        {groot && <img src={groot.image} width={1400} height={788} alt={groot.title} />}
        <button type="button" className="hn-cta">
          <span>Sluiten</span>
        </button>
      </dialog>

      <Werkwijze titel={<>Onze <span className="whitespace-nowrap">e-commerce</span> aanpak</>} intro="Gestructureerd naar meetbare resultaten" stappen={steps} />

      <LichteSectie>
        <SectieKop titel="Wat we voor je regelen" intro="Complete e-commerce oplossingen op maat" />
        <Inbegrepen
          standaardTitel="Kernonderdelen"
          standaard={includedStandard}
          extraTitel="Uitbreidingen"
          extra={optionalModules}
        />
      </LichteSectie>

      <GroenPaneel
        titel="Klaar om je omzet te verdubbelen?"
        tekst="Plan een vrijblijvend strategiegesprek en ontdek de groeikansen voor jouw business."
        knop={{ label: "Plan een strategiegesprek", to: "/contact" }}
      />

      <VragenMetIntro intro="Antwoorden op de meest voorkomende e-commerce vragen" vragen={faqs} />

      <LichteSectie>
        <Quote
          tekst="Door de multichannel aanpak van Nieuwblik zijn we nu ook succesvol op Bol.com en Amazon. Onze omzet is in 6 maanden met 140% gestegen!"
          naam="Maarten, Kitchenz"
        />
      </LichteSectie>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default Ecommerce;
