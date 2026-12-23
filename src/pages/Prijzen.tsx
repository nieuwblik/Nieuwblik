import { SITE_URL } from "@/config/site";
import { LEVERTIJD, PRIJZEN, euroTeken } from "@/config/business";
import Samenwerken from "@/components/home/Samenwerken";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import SEOHead from "@/components/SEOHead";
import PricingPackages from "@/components/PricingPackages";
import { DienstHero } from "@/components/dienst/DienstBlokken";
import { PRIJZEN_OMSCHRIJVING, PRIJZEN_TITEL } from "@/data/prijzenMeta";

/** Prijzenpagina: kort en overzichtelijk, zodat de pakketten meteen onder de kop staan. */
const Prijzen = () => (
  <PaginaNieuw>
    <SEOHead
      title={PRIJZEN_TITEL}
      description={PRIJZEN_OMSCHRIJVING}
      canonicalUrl={`${SITE_URL}/prijzen`}
      breadcrumbs={[
        { name: "Home", url: SITE_URL },
        { name: "Prijzen", url: `${SITE_URL}/prijzen` },
      ]}
    />

    <DienstHero
      kruimels={[{ label: "Prijzen", path: "/prijzen" }]}
      titel="Heldere prijzen,"
      accent="zonder verrassingen"
      intro={
        <>
          Je weet vooraf waar je aan toe bent. Een complete website vanaf {euroTeken(PRIJZEN.starter)}, binnen{" "}
          {LEVERTIJD.standaard} online.
        </>
      }
      knop={{ label: "Vraag een offerte aan", to: "/contact" }}
    />

    {/* De verwijzing naar de gids over wat een website kost staat onder de pakketten. */}
    <PricingPackages />

    <Samenwerken />
  </PaginaNieuw>
);

export default Prijzen;
