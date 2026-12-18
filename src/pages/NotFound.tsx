import { lazy, Suspense } from "react";
import SEOHead from "@/components/SEOHead";
import stijl from "@/components/home/niet-gevonden.css?url";

/**
 * De 404-pagina. De inhoud laadt apart: deze pagina hangt aan de routes en zit dus in de eerste
 * lading van elke pagina, en zo laadt niemand de beelden en de animatie mee die ze niet ziet. De opmaak staat wel meteen
 * in de kop, anders is de pagina heel even onopgemaakt te zien.
 */
const NietGevonden = lazy(() => import("@/components/home/NietGevonden"));

const NotFound = () => (
  <div className="min-h-screen bg-[#1d1f20]">
    <link rel="stylesheet" href={stijl} precedence="default" />
    <SEOHead
      title="Pagina Niet Gevonden | Nieuwblik Webdesign Enkhuizen"
      description="Deze pagina bestaat niet of is verplaatst. Ga terug naar de homepage van Nieuwblik webdesign bureau in Enkhuizen."
      keywords="404, pagina niet gevonden, Nieuwblik Enkhuizen"
      noIndex={true}
      includeOrganizationSchema={false}
    />
    <Suspense fallback={null}>
      <NietGevonden />
    </Suspense>
  </div>
);

export default NotFound;
