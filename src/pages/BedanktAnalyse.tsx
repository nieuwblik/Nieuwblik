import { useEffect } from "react";

import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import SEOHead from "@/components/SEOHead";
import { AnimatedButton } from "@/components/ui/animated-button";
import { meetAanvraag } from "@/lib/consent";
import justinImage from "@/assets/home/justin-bedankt.webp";
import "@/components/nieuw/analyse.css";

/**
 * Eigen bedankpagina voor de analyse, in de opmaak van /bedankt: de conversie
 * in Google Ads hoort bij dit adres. Alleen na een echte aanvraag telt hij mee,
 * dus niet bij herladen of als iemand hier rechtstreeks komt.
 */
const BedanktAnalyse = () => {
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("analyseVerstuurd") !== "1") return;
      window.sessionStorage.removeItem("analyseVerstuurd");
    } catch {
      return;
    }
    meetAanvraag("website-analyse");
  }, []);

  return (
    <PaginaNieuw>
      <SEOHead
        title="Bedankt voor je aanvraag | Nieuwblik"
        description="We hebben je aanvraag voor de gratis website-analyse ontvangen."
        noIndex={true}
        includeOrganizationSchema={false}
      />
      <PaginaKop
        className="hp-kop--bedankt"
        titel="Bedankt voor je"
        woord="aanvraag"
        intro="We hebben je aanvraag ontvangen. Binnen 1 werkdag krijg je je analyse per mail."
        golf
        beeld={<img src={justinImage} alt="Justin Slok" width="960" height="838" loading="eager" className="hp-bedankt" />}
      >
        <div className="hn-acties">
          <AnimatedButton to="/portfolio">Bekijk Portfolio</AnimatedButton>
          <AnimatedButton to="/" variant="outline">
            Terug naar Home
          </AnimatedButton>
        </div>
      </PaginaKop>
    </PaginaNieuw>
  );
};

export default BedanktAnalyse;
