import { useState, useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { OPEN_COOKIEKEUZE, accepteerCookies, leesCookiekeuze, weigerCookies } from "@/lib/consent";
import "./cookiemelding.css";

/** Zo lang duurt het wegschuiven; daarna verdwijnt de melding uit de DOM. */
const WEG_MS = 300;

/**
 * De cookiemelding als vlak linksonder. Binnenkomen en weggaan met CSS
 * (@starting-style en een transitie, zie cookiemelding.css) in plaats
 * van framer-motion: die bibliotheek hoeft zo niet mee op elke pagina.
 */
const CookieConsent = () => {
  const [zichtbaar, setZichtbaar] = useState(false);
  const [weg, setWeg] = useState(false);

  useEffect(() => {
    // Vanaf de cookiepagina gaat de melding weer open om de keuze te wijzigen.
    const open = () => {
      setWeg(false);
      setZichtbaar(true);
    };
    window.addEventListener(OPEN_COOKIEKEUZE, open);
    // Even wachten, zodat de melding niet tegelijk met de pagina binnenkomt, maar
    // wel in beeld is terwijl de bezoeker zich nog oriënteert.
    const timer = leesCookiekeuze() ? undefined : window.setTimeout(open, 800);
    return () => {
      window.removeEventListener(OPEN_COOKIEKEUZE, open);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!weg) return;
    const t = window.setTimeout(() => setZichtbaar(false), WEG_MS);
    return () => window.clearTimeout(t);
  }, [weg]);

  const kies = (keuze: () => void) => {
    keuze();
    setWeg(true);
  };

  if (!zichtbaar) return null;

  return (
    <section aria-label="Cookiemelding" className="cookie-balk" data-weg={weg ? "" : undefined}>
      <h3>Mogen we meten wat werkt?</h3>
      <p>
        Met Google Analytics zien we welke pagina's bezoekers verder helpen, en met Google Ads of onze advertenties aanvragen opleveren. Die cookies plaatsen we alleen met je toestemming.{" "}
        <Link to="/cookies">Meer over cookies</Link>
      </p>
      <div>
        <button type="button" onClick={() => kies(weigerCookies)}>
          Weigeren
        </button>
        <button type="button" onClick={() => kies(accepteerCookies)}>
          Accepteren
        </button>
      </div>
    </section>
  );
};

export default CookieConsent;
