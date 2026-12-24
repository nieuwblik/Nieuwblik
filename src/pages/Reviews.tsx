import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SITE_URL } from "@/config/site";
import { REVIEWS } from "@/config/business";
import SEOHead from "@/components/SEOHead";
import { useDarkNavSection } from "@/components/TabNav";
import Lint from "@/components/home/Lint";
import { Muur, OpGoogle } from "@/components/home/Reviews";
import Samenwerken from "@/components/home/Samenwerken";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { projects } from "@/data/projects";
import { Link } from "@/lib/router-compat";
import { googleReviews, type GoogleReview } from "@/data/googleReviews";
import "@/components/nieuw/pagina.css";
import "@/components/nieuw/reviews.css";

/** Vier klanten met een case: hun website met de zin die eronder staat, letterlijk uit de review. */
const MET_CASE: [naam: string, kern: string, slug: string][] = [
  ["Trijntje Laan", "Het resultaat is prachtig geworden! Professioneel, stijlvol met mijn eigen handschrift.", "interieur-studio-laan"],
  ["Niels van Esveld", "heel fijn en direct contact, handelt snel en luistert niet alleen naar je wens maar neemt ook initiatief.", "esveld-installatie"],
  ["Danique Kwakman", "Er werd echt geluisterd naar mijn wensen en mijn visie is vertaald naar een professionele en mooie website.", "danique-kwakman"],
  ["Jan Groen", "Nieuwblik heeft echt een hele mooie website in elkaar gezet  echt super blij mee bedankt !", "feigro-dakwerken"],
];

const zoek = (naam: string) => googleReviews.find((r) => r.naam === naam)!;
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

/**
 * Reviews: de reviewmuur van de homepage als kop van de pagina, met alle Google-reviews uit src/data/googleReviews.ts,
 * letterlijk en server-side in de HTML. Een klik op een kaart opent de hele review. Een review plaatsen gaat via Google zelf.
 */
const Reviews = () => {
  const donker = useDarkNavSection<HTMLElement>();
  const [gekozen, setGekozen] = useState<GoogleReview>();
  const venster = useRef<HTMLDialogElement>(null);
  const open: Open = (review) => {
    setGekozen(review);
    venster.current?.showModal();
  };
  return (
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

      <section ref={donker} className="hn-sectie hn-bewijs hp-kop hp-muurkop">
        <Lint
          className="hn-bewijs__lint"
          vlak={[1080, 1350]}
          breed={220}
          d="M2300 -60C2217 -47 1962 -12 1800 20C1638 52 1470 67 1330 130C1190 193 1048 288 960 400C872 512 813 667 800 800C787 933 858 1060 880 1200C902 1340 920 1507 930 1640C940 1773 938 1940 940 2000"
          vlekken={[[1500, 80, 340], [960, 400, 360, true], [810, 860, 280], [900, 1300, 340, true]]}
        />
        <div className="container hn-bewijs__raster">
          <div className="hn-bewijs__kort">
            <h1>
              Wat onze klanten{" "}
              <span className="hp-kop__blok hp-kop__blok--staart">
                <span>zeggen.</span>
              </span>
            </h1>
            <p className="hn-lead">Ontdek de ervaringen van bedrijven die hun online succes hebben gerealiseerd met Nieuwblik.</p>
            <OpGoogle knop="Bekijk alle Google reviews" />
          </div>
          <Muur reviews={googleReviews} kies={open} />
        </div>
      </section>

      <section className="hn-sectie hp-licht hp-reviewsectie">
        <div className="container">
          <ul className="hp-klanten">
            {KLANTEN.map(({ review, kern, project }) => (
              <li key={review.naam} className="hp-klant">
                <Link to={`/portfolio/${project.slug}`} className="hn-case" aria-label={`Bekijk de case van ${project.title}`}>
                  <span className="hn-case__beeld">
                    <img src={project.image} srcSet={project.imageSet} sizes="(max-width: 639px) 78vw, (max-width: 1099px) 46vw, 23vw" width={1600} height={1000} alt={`Website van ${project.title}, gemaakt door Nieuwblik`} loading="lazy" decoding="async" />
                  </span>
                </Link>
                <Citaat review={review} kern={kern} wie={project.title === review.naam ? (project.kernfeiten?.branche.label ?? project.category) : project.title} open={open} />
              </li>
            ))}
          </ul>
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

      {/* Een klik naast het vlak, of Escape, sluit het. */}
      <dialog ref={venster} className="hp-reviewvenster" aria-label={gekozen && `Review van ${gekozen.naam}`} onClick={(e) => e.target === e.currentTarget && venster.current?.close()}>
        {gekozen && (
          <div>
            <span className="hn-review__kop">
              <span className="hn-review__sterren" role="img" aria-label="5 sterren op Google" />
              <span className="review-g" aria-hidden="true" />
            </span>
            <p>{gekozen.tekst}</p>
            <strong>{gekozen.naam}</strong>
            <button type="button" className="hn-cta" onClick={() => venster.current?.close()}>
              <span>Sluiten</span>
            </button>
          </div>
        )}
      </dialog>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default Reviews;
