import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SITE_URL } from "@/config/site";
import { REVIEWS } from "@/config/business";
import SEOHead from "@/components/SEOHead";
import Samenwerken from "@/components/home/Samenwerken";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { projects } from "@/data/projects";
import { Link } from "@/lib/router-compat";
import { googleReviews, type GoogleReview } from "@/data/googleReviews";
import "@/components/nieuw/reviews.css";

/**
 * Per review de zin die in beeld staat, letterlijk uit de tekst. De rest zit verborgen in de HTML en opent in het venster.
 * Bovenaan staan vier klanten met een case; hun website staat erbij.
 */
const MET_CASE: [naam: string, kern: string, slug: string][] = [
  ["Trijntje Laan", "Het resultaat is prachtig geworden! Professioneel, stijlvol met mijn eigen handschrift.", "interieur-studio-laan"],
  ["Niels van Esveld", "heel fijn en direct contact, handelt snel en luistert niet alleen naar je wens maar neemt ook initiatief.", "esveld-installatie"],
  ["Danique Kwakman", "Er werd echt geluisterd naar mijn wensen en mijn visie is vertaald naar een professionele en mooie website.", "danique-kwakman"],
  ["Jan Groen", "Nieuwblik heeft echt een hele mooie website in elkaar gezet  echt super blij mee bedankt !", "feigro-dakwerken"],
];
const KERN: [naam: string, kern: string][] = [
  ["Ebru Yoldas", "Hij luistert goed, reageert snel en voert precies uit wat ik voor ogen heb."],
  ["Thijs Peerdeman", "De jongens van Nieuwblik denken echt met je mee en zijn pas klaar wanneer jij tevreden bent."],
  ["Huub Rood", "Hierdoor ben ik makkelijker vindbaar op google en op andere verkoop platformen."],
  ["Dennis van Heuven van Staerelingen", "Reageert snel, denkt goed mee en komt met praktische oplossingen."],
  ["Tijs Nieuwboer", "Ze hebben een klantgerichte service, leveren op tijd, en garanderen kwaliteit in elk detail."],
  ["Nancy van Ham", "Het directe contact en de snelle afhandeling van mijn vragen zijn top!!"],
  ["Deniz Cem Toptaş", "Behulpzaam, creatief en een extreem snelle service."],
  ["Jesse Huisman", "elke keer kreeg ik precies wat ik had gevraagd."],
  ["Stefan Harlaar", "Altijd bereikbaar en hebben mij voorzien van goed advies!"],
  ["Maarten Gesink", "Komen professioneel en deskundig over en staan klaar met hun expertise en ideeën."],
  ["Niels van Muijden", "Vriendelijk en betrouwbare mensen met veel inzicht op hun vakgebied!"],
  ["Thom Smit", "Prachtige webpagina gemaakt voor me, erg goed contact."],
  ["Henk Slok", "Wat een fijn bedrijf fantastisch om met deze jongens te mogen samenwerken"],
  ["Ricardo Slok", "Super bedrijf, enorm tevreden met me website."],
  ["Joran", "Goed geholpen!"],
];
/** Zoveel vakken staan er meteen; de rest komt met de knop. */
const EERST = 9;

const zoek = (naam: string) => googleReviews.find((r) => r.naam === naam)!;
// Een nieuwe review die hierboven nog geen zin heeft, staat er vooraan met de hele tekst.
const bekend = new Set([...MET_CASE, ...KERN].map(([naam]) => naam));
const VAKKEN: [GoogleReview, string][] = [
  ...googleReviews.filter((r) => !bekend.has(r.naam)).map((r): [GoogleReview, string] => [r, r.tekst]),
  ...KERN.map(([naam, kern]): [GoogleReview, string] => [zoek(naam), kern]),
];
const KLANTEN = MET_CASE.map(([naam, kern, slug]) => ({ review: zoek(naam), kern, project: projects.find((p) => p.slug === slug)! }));

type Open = (review: GoogleReview) => void;

/** De zin, de naam en een pijl die de hele review opent. */
const Citaat = ({ review, kern, wie, open }: { review: GoogleReview; kern: string; wie?: string; open: Open }) => {
  const plek = review.tekst.indexOf(kern);
  const voor = plek > 0 ? review.tekst.slice(0, plek) : "";
  const na = plek < 0 ? "" : review.tekst.slice(plek + kern.length);
  return (
    <>
      <blockquote>
        <p>
          {voor && <span hidden>{voor}</span>}
          <span className="hp-review__kern">{plek < 0 ? review.tekst : kern}</span>
          {na && <span hidden>{na}</span>}
        </p>
      </blockquote>
      <div className="hp-review__voet">
        <p>
          <strong>{review.naam}</strong>
          {wie && <span>{wie}</span>}
        </p>
        {(voor || na) && (
          <button type="button" aria-haspopup="dialog" aria-label={`Lees de hele review van ${review.naam}`} onClick={() => open(review)}>
            <ArrowRight aria-hidden="true" />
          </button>
        )}
      </div>
    </>
  );
};

/** De reviews: vier klanten met hun website, daaronder de rest in vakken. */
const Lijst = () => {
  const [alles, setAlles] = useState(false);
  const [gekozen, setGekozen] = useState<GoogleReview>();
  const venster = useRef<HTMLDialogElement>(null);
  const open: Open = (review) => {
    setGekozen(review);
    venster.current?.showModal();
  };
  return (
    <>
      <ul className="hp-klanten">
        {KLANTEN.map(({ review, kern, project }) => (
          <li key={review.naam} className="hp-klant">
            <Link to={`/portfolio/${project.slug}`} className="hn-case" aria-label={`Bekijk de case van ${project.title}`}>
              <span className="hn-case__beeld">
                <img src={project.image} srcSet={project.imageSet} sizes="(max-width: 639px) 92vw, (max-width: 1099px) 46vw, 23vw" width={1600} height={1000} alt={`Website van ${project.title}, gemaakt door Nieuwblik`} decoding="async" />
              </span>
            </Link>
            <Citaat review={review} kern={kern} wie={project.title === review.naam ? (project.kernfeiten?.branche.label ?? project.category) : project.title} open={open} />
          </li>
        ))}
      </ul>

      <ul className="hp-reviews" data-alles={alles ? "" : undefined}>
        {VAKKEN.map(([review, kern], i) => (
          <li key={review.naam} className="hp-review" hidden={!alles && i >= EERST}>
            <Citaat review={review} kern={kern} open={open} />
          </li>
        ))}
      </ul>
      {!alles && (
        <button type="button" className="hn-cta hn-cta--lijn hp-reviews__meer" onClick={() => setAlles(true)}>
          <span>Toon alle {googleReviews.length} reviews</span>
        </button>
      )}

      {/* Een klik naast het vlak, of Escape, sluit het. */}
      <dialog ref={venster} className="hp-reviewvenster" aria-label={gekozen && `Review van ${gekozen.naam}`} onClick={(e) => e.target === e.currentTarget && venster.current?.close()}>
        {gekozen && (
          <div>
            <p>{gekozen.tekst}</p>
            <strong>{gekozen.naam}</strong>
            <button type="button" className="hn-cta" onClick={() => venster.current?.close()}>
              <span>Sluiten</span>
            </button>
          </div>
        )}
      </dialog>
    </>
  );
};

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

    <section className="hn-sectie hp-licht hp-reviewsectie">
      <div className="container">
        <Lijst />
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
