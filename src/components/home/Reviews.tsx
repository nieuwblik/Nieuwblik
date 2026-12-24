import { useEffect, useRef, useState, type PointerEvent } from "react";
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

/** Trijntje staat niet in de muur: haar citaat staat in de sectie hierboven (Trijntje.tsx). */
const MUUR = [
  "Ebru Yoldas", "Deniz Cem Toptaş", "Dennis van Heuven van Staerelingen", "Danique Kwakman", "Nancy van Ham",
  "Jan Groen", "Huub Rood", "Thijs Peerdeman", "Jesse Huisman", "Maarten Gesink", "Niels van Esveld",
  "Thom Smit", "Niels van Muijden", "Stefan Harlaar",
].flatMap((naam) => googleReviews.filter((r) => r.naam === naam));

/** Ruwe hoogte van een kaart, uitgedrukt in tekens: de tekst (op de reviewspagina hooguit zes regels) plus de vaste regels eromheen. */
const maat = (r: GoogleReview, kort: boolean) => (kort ? Math.min(r.tekst.length, 170) : r.tekst.length) + 130;
const som = (k: GoogleReview[], kort: boolean) => k.reduce((n, r) => n + maat(r, kort), 0);

/** Elke review in de kortste kolom, zodat de kolommen ongeveer even lang worden. */
const verdeel = (alle: GoogleReview[], aantal: number, kort: boolean) => {
  const kolommen: GoogleReview[][] = Array.from({ length: aantal }, () => []);
  for (const r of alle) kolommen.reduce((minst, k) => (som(k, kort) < som(minst, kort) ? k : minst)).push(r);
  return kolommen;
};

type Kies = ((review: GoogleReview) => void) | undefined;

const Kaarten = ({ reviews, kopie, kies }: { reviews: GoogleReview[]; kopie?: boolean; kies?: Kies }) => (
  <ul className={kopie ? "review-kolom__kopie" : undefined} aria-hidden={kopie}>
    {reviews.map((r) => (
      <li key={r.naam} className="hn-review" onClick={kies && (() => kies(r))}>
        <span className="hn-review__kop">
          <span className="hn-review__sterren" role="img" aria-label="5 sterren op Google" />
          <span className="review-g" aria-hidden="true" />
        </span>
        <p>{r.tekst}</p>
        <strong>{r.naam}</strong>
        {/* Voor toetsenbord en schermlezer; met muis of vinger werkt de hele kaart. */}
        {kies && !kopie && <button type="button" aria-haspopup="dialog" aria-label={`Lees de hele review van ${r.naam}`} />}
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

/** De muur zelf. Met `kies` opent een kaart de hele review (reviewspagina). */
export const Muur = ({ reviews, kies }: { reviews: GoogleReview[]; kies?: Kies }) => {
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
    <div className="hn-muur__vak">
      <div ref={muur} className="hn-muur" data-in-beeld={inBeeld ? "" : undefined} data-kolommen={aantal ?? undefined} onPointerMove={gloed} onBlur={(e) => (e.currentTarget.scrollTop = 0)}>
        {verdeel(reviews, aantal ?? 3, !!kies).map((kolom, i) => (
          <div
            key={i}
            className={`hn-muur__kolom${beweging ? " hn-muur__kolom--lus" : ""}`}
            style={{ animationDuration: `${Math.round((som(kolom, !!kies) / 28) * [1, 1.18, 0.92][i]!)}s`, animationDirection: i === 1 ? "reverse" : undefined }}
          >
            <Kaarten reviews={kolom} kies={kies} />
            {beweging && <Kaarten reviews={kolom} kies={kies} kopie />}
          </div>
        ))}
      </div>
    </div>
  );
};

/** De knop naar Google met de score ernaast. */
export const OpGoogle = ({ knop }: { knop: string }) => (
  <div className="hn-acties">
    <a href={REVIEWS.profielUrl} target="_blank" rel="noopener noreferrer" className="hn-cta">
      <span>{knop}</span>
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
);

/** `kop`: de stads-, branche- en dienstpagina's hebben hun eigen kop; de homepage toont het aantal ondernemers. */
const Reviews = ({ kop }: { kop?: string }) => (
  <div className="container hn-bewijs__raster">
    <div className="hn-bewijs__kort">
      {kop ? (
        <h2 className="hn-kop">{kop}</h2>
      ) : (
        <h2 className="hn-cijfer">
          <span>{ONDERNEMERS_GEHOLPEN}</span> ondernemers geholpen.
        </h2>
      )}
      <OpGoogle knop="Bekijk op Google" />
    </div>
    <Muur reviews={MUUR} />
  </div>
);

export default Reviews;
