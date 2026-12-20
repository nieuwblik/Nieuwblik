import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Link } from "@/lib/router-compat";
import { ONDERNEMERS_GEHOLPEN, REVIEWS } from "@/config/business";
import { googleReviews, type GoogleReview } from "@/data/googleReviews";

/**
 * De reviewmuur van de oude site (GoogleReviewMuur.tsx) in de nieuwe merkstijl: links het bewijs in
 * het kort, rechts letterlijke Google-reviews in kolommen die rustig voorbijschuiven.
 *
 * De beweging stopt bij aanwijzen; een pauzeknop is er op verzoek niet. De tweede helft van een kolom is een
 * kopie voor de lus: alleen beeld, en pas in de browser. Zonder JavaScript of bij "minder beweging"
 * staan de kolommen stil en staat elke review er één keer.
 */

/** Trijntje staat niet in de muur: haar citaat staat links al uitgelicht. */
const MUUR = [
  "Ebru Yoldas", "Deniz Cem Toptaş", "Dennis van Heuven van Staerelingen", "Danique Kwakman", "Nancy van Ham",
  "Jan Groen", "Huub Rood", "Thijs Peerdeman", "Jesse Huisman", "Maarten Gesink", "Niels van Esveld",
  "Thom Smit", "Niels van Muijden", "Stefan Harlaar",
].flatMap((naam) => googleReviews.filter((r) => r.naam === naam));

/** Ruwe hoogte van een kaart, uitgedrukt in tekens: de tekst plus de vaste regels eromheen. */
const maat = (r: GoogleReview) => r.tekst.length + 130;
const som = (k: GoogleReview[]) => k.reduce((n, r) => n + maat(r), 0);

/** Elke review in de kortste kolom, zodat de kolommen ongeveer even lang worden. */
const verdeel = (aantal: number) => {
  const kolommen: GoogleReview[][] = Array.from({ length: aantal }, () => []);
  for (const r of MUUR) kolommen.reduce((kort, k) => (som(k) < som(kort) ? k : kort)).push(r);
  return kolommen;
};

const Kaarten = ({ reviews, kopie }: { reviews: GoogleReview[]; kopie?: boolean }) => (
  <ul className={kopie ? "review-kolom__kopie" : undefined} aria-hidden={kopie}>
    {reviews.map((r) => (
      <li key={r.naam} className="hn-review">
        <span className="hn-review__kop">
          <span className="hn-review__sterren" role="img" aria-label="5 sterren op Google" />
          <span className="review-g" aria-hidden="true" />
        </span>
        <p>{r.tekst}</p>
        <strong>{r.naam}</strong>
      </li>
    ))}
  </ul>
);

/**
 * De gloed op de kaarten: elke kaart krijgt de plek van de muis in zijn eigen maten (--gx, --gy), zodat de
 * gloed over de naden heen doorloopt op de kaarten ernaast. Hooguit één keer per beeld; home.css doet de rest.
 */
const useGloed = () => {
  const beeld = useRef(0);
  useEffect(() => () => cancelAnimationFrame(beeld.current), []);
  return (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const { currentTarget: muur, clientX, clientY } = e;
    cancelAnimationFrame(beeld.current);
    beeld.current = requestAnimationFrame(() => {
      const kaarten = [...muur.querySelectorAll<HTMLElement>(".hn-review")].map((k) => [k, k.getBoundingClientRect()] as const);
      for (const [k, r] of kaarten) {
        k.style.setProperty("--gx", `${Math.round(clientX - r.left)}px`);
        k.style.setProperty("--gy", `${Math.round(clientY - r.top)}px`);
      }
    });
  };
};

const Reviews = () => {
  const gloed = useGloed();
  // null: server en eerste weergave. Dan staan er drie kolommen stil; home.css zet ze op een smal scherm onder elkaar.
  const [aantal, setAantal] = useState<number | null>(null);
  const [beweging, setBeweging] = useState(false);
  const [inBeeld, setInBeeld] = useState(false);
  const muur = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const kijker = new IntersectionObserver(([e]) => setInBeeld(!!e?.isIntersecting), { rootMargin: "25% 0px" });
    if (muur.current) kijker.observe(muur.current);
    return () => kijker.disconnect();
  }, []);

  useEffect(() => {
    const drie = window.matchMedia("(min-width: 1360px)");
    const twee = window.matchMedia("(min-width: 640px)");
    const rustig = window.matchMedia("(prefers-reduced-motion: reduce)");
    const zet = () => {
      setAantal(drie.matches ? 3 : twee.matches ? 2 : 1);
      setBeweging(!rustig.matches);
    };
    zet();
    const alle = [drie, twee, rustig];
    alle.forEach((m) => m.addEventListener("change", zet));
    return () => alle.forEach((m) => m.removeEventListener("change", zet));
  }, []);

  return (
    <div className="container hn-bewijs__raster">
      <div className="hn-bewijs__kort">
        <h2 className="hn-cijfer">
          <span>{ONDERNEMERS_GEHOLPEN}</span> ondernemers geholpen.
        </h2>
        <figure>
          <blockquote>“Professioneel, stijlvol met mijn eigen handschrift. En dat is precies wat ik voor ogen had.”</blockquote>
          <figcaption>
            Trijntje Laan, <Link to="/portfolio/interieur-studio-laan">Interieurstudio Laan</Link>
          </figcaption>
        </figure>
        <div className="hn-acties">
          <a href={REVIEWS.profielUrl} target="_blank" rel="noopener noreferrer" className="hn-cta">
            <span>Bekijk op Google</span>
          </a>
          <div className="hn-google">
            <span className="review-g" aria-hidden="true" />
            <p>
              <strong>{REVIEWS.scoreLabel} op Google</strong>
              <span className="hn-review__sterren" aria-hidden="true" />
              <span className="hn-google__basis">op basis van {REVIEWS.aantalLabel}reviews</span>
            </p>
          </div>
        </div>
      </div>

      <div className="hn-muur__vak">
        <div ref={muur} className="hn-muur" data-in-beeld={inBeeld ? "" : undefined} data-kolommen={aantal ?? undefined} onPointerMove={gloed}>
          {verdeel(aantal ?? 3).map((reviews, i) => (
            <div
              key={i}
              className={`hn-muur__kolom${beweging ? " hn-muur__kolom--lus" : ""}`}
              style={{ animationDuration: `${Math.round((som(reviews) / 28) * [1, 1.18, 0.92][i]!)}s`, animationDirection: i === 1 ? "reverse" : undefined }}
            >
              <Kaarten reviews={reviews} />
              {beweging && <Kaarten reviews={reviews} kopie />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
