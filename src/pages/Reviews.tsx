import { useState } from "react";
import { SITE_URL } from "@/config/site";
import { REVIEWS } from "@/config/business";
import SEOHead from "@/components/SEOHead";
import Heuvel from "@/components/home/Heuvel";
import Samenwerken from "@/components/home/Samenwerken";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { googleReviews, type GoogleReview } from "@/data/googleReviews";
import "@/components/nieuw/reviews.css";

/** Vanaf deze lengte klapt een review in; het begin eindigt bij voorkeur op een hele zin. */
const LANG = 270;
const knip = (tekst: string): [string, string] => {
  if (tekst.length <= LANG) return [tekst, ""];
  const zin = Math.max(...[". ", "! ", "? "].map((t) => tekst.lastIndexOf(t, 220)));
  const plek = zin > 110 ? zin + 1 : tekst.lastIndexOf(" ", 220);
  return [tekst.slice(0, plek), tekst.slice(plek)];
};

/** De letterlijke review. De hele tekst staat altijd in de HTML; het tweede deel is alleen verborgen tot je hem openklapt. */
const Review = ({ review }: { review: GoogleReview }) => {
  const [open, setOpen] = useState(false);
  const [begin, rest] = knip(review.tekst);
  return (
    <li className="hp-review">
      <blockquote>
        <p>
          {begin}
          {rest && <span hidden={!open}>{rest}</span>}
        </p>
      </blockquote>
      <div>
        <strong>{review.naam}</strong>
        {rest && (
          <button type="button" aria-expanded={open} aria-label={`${open ? "Lees minder" : "Lees verder"}: review van ${review.naam}`} onClick={() => setOpen((o) => !o)}>
            {open ? "Lees minder" : "Lees verder"}
          </button>
        )}
      </div>
    </li>
  );
};

// Twee vaste kolommen, om en om gevuld: openklappen schuift alleen de eigen kolom op.
const KOLOMMEN = [0, 1].map((k) => googleReviews.filter((_, i) => i % 2 === k));

/** Reviews: de Google-reviews uit src/data/googleReviews.ts, letterlijk en server-side in de HTML. Een review plaatsen gaat via Google zelf. */
const Reviews = () => (
  <PaginaNieuw>
    <SEOHead
      title="Reviews | Klantervaringen Webdesign Bureau - Nieuwblik Enkhuizen"
      description="Lees ervaringen van onze klanten over websites en webshops. Webdesign bureau Enkhuizen met tevreden klanten in heel West-Friesland. Bekijk onze reviews."
      keywords="reviews webdesign, klantervaringen website, webdesign bureau Enkhuizen, tevreden klanten West-Friesland"
      canonicalUrl={`${SITE_URL}/reviews`}
      breadcrumbs={[
        { name: "Home", url: SITE_URL },
        { name: "Reviews", url: `${SITE_URL}/reviews` },
      ]}
    />

    <PaginaKop
      titel="Wat onze klanten"
      woord="zeggen."
      intro="Ontdek de ervaringen van bedrijven die hun online succes hebben gerealiseerd met Nieuwblik."
    >
      <div className="hn-acties">
        <a href={REVIEWS.profielUrl} target="_blank" rel="noopener noreferrer" className="hn-cta">
          <span>Bekijk alle Google reviews</span>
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
    </PaginaKop>

    <Heuvel />
    <section className="hn-sectie hp-licht">
      <div className="container">
        <div className="hp-reviews">
          {KOLOMMEN.map((reviews, k) => (
            <ul key={k}>
              {reviews.map((r) => (
                <Review key={r.naam} review={r} />
              ))}
            </ul>
          ))}
        </div>
        <div className="hp-deel">
          <div>
            <h2 className="hn-kop">Deel jouw ervaring.</h2>
            <p className="hp-zacht">Heb je met ons samengewerkt? We horen graag over je ervaring!</p>
          </div>
          <a href={REVIEWS.schrijfUrl} target="_blank" rel="noopener noreferrer" className="hn-cta">
            <span>Schrijf een review op Google</span>
          </a>
        </div>
      </div>
    </section>

    <Samenwerken />
  </PaginaNieuw>
);

export default Reviews;
