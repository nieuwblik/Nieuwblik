import { useEffect, useState } from "react";
import { Pause, Play, Star } from "lucide-react";

import { AnimatedButton } from "@/components/ui/animated-button";
import { REVIEWS } from "@/config/business";
import { googleReviews, type GoogleReview } from "@/data/googleReviews";

const RAND = "hsl(var(--sw-rule) / 0.1)";

/** De G van Google in de vier merkkleuren. */
export const GoogleG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Google">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

const Sterren = ({ className = "h-3.5 w-3.5" }: { className?: string }) => (
  <span className="flex gap-0.5" aria-label="5 sterren">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className={className} style={{ fill: "#FBBC05", color: "#FBBC05" }} aria-hidden="true" />
    ))}
  </span>
);

/**
 * Een reviewkaart. De sterren en de G zijn CSS-achtergronden (.review-sterren,
 * .review-g in styles.css) in plaats van zes SVG's per kaart: de muur telt
 * tientallen kaarten, en elke SVG is een stuk DOM dat opgebouwd en
 * gehydrateerd moet worden.
 */
const ReviewKaart = ({ review }: { review: GoogleReview }) => (
  <li
    className="sw-paper rounded-2xl border p-5"
    style={{ borderColor: RAND }}
  >
    <div className="flex items-center justify-between">
      <span className="review-sterren" role="img" aria-label="5 sterren op Google" />
      <span className="review-g" aria-hidden="true" />
    </div>
    <p className="mt-3 text-[0.9375rem] leading-relaxed" style={{ color: "hsl(var(--sw-ink) / 0.78)" }}>
      {review.tekst}
    </p>
    <p className="mt-3 text-sm font-semibold sw-ink">{review.naam}</p>
  </li>
);

/**
 * Een lopende kolom: met `lus` staat de lijst er twee keer onder elkaar en
 * schuift hij een halve hoogte op, zodat het rondje naadloos sluit. De kopie is
 * alleen beeld en komt pas in de browser, niet in de server-HTML. Zonder kopie
 * (op de server, of bij "minder beweging") staat de kolom stil.
 */
const LopendeKolom = ({
  reviews,
  duur,
  omgekeerd = false,
  lus,
}: {
  reviews: GoogleReview[];
  duur: number;
  omgekeerd?: boolean;
  lus: boolean;
}) => (
  <div
    className={`review-kolom${lus ? " review-kolom--lus" : ""}${omgekeerd ? " review-kolom--omgekeerd" : ""}`}
    style={{ animationDuration: `${duur}s` }}
  >
    <ul className="space-y-4 pb-4">
      {reviews.map((r) => (
        <ReviewKaart key={r.naam} review={r} />
      ))}
    </ul>
    {lus && (
      <ul className="review-kolom__kopie space-y-4 pb-4" aria-hidden="true">
        {reviews.map((r) => (
          <ReviewKaart key={r.naam} review={r} />
        ))}
      </ul>
    )}
  </div>
);

/** Per kolom ongeveer evenveel tekst, zodat ze even lang duren. */
const KOLOMMEN = [
  ["Ebru Yoldas", "Deniz Cem Toptaş", "Nancy van Ham", "Huub Rood", "Thom Smit"],
  ["Trijntje Laan", "Jan Groen", "Dennis van Heuven van Staerelingen", "Maarten Gesink", "Niels van Muijden"],
  ["Jesse Huisman", "Danique Kwakman", "Thijs Peerdeman", "Niels van Esveld", "Stefan Harlaar"],
].map((namen) => namen.flatMap((naam) => googleReviews.filter((r) => r.naam === naam)));

type Scherm = "desktop" | "mobiel";

/**
 * Welke muur er in de browser staat. Op de server en bij de eerste render null:
 * dan staan beide muren er zonder kopie (elke review één keer per muur) en
 * kiest CSS welke zichtbaar is. Daarna blijft alleen de muur voor dit scherm
 * over, met de kopie voor de lus als beweging mag.
 */
function useScherm() {
  const [scherm, setScherm] = useState<Scherm | null>(null);
  const [beweging, setBeweging] = useState(false);
  useEffect(() => {
    const breed = window.matchMedia("(min-width: 1024px)");
    const rustig = window.matchMedia("(prefers-reduced-motion: reduce)");
    const zet = () => {
      setScherm(breed.matches ? "desktop" : "mobiel");
      setBeweging(!rustig.matches);
    };
    zet();
    breed.addEventListener("change", zet);
    rustig.addEventListener("change", zet);
    return () => {
      breed.removeEventListener("change", zet);
      rustig.removeEventListener("change", zet);
    };
  }, []);
  return { scherm, beweging };
}

/**
 * Vijftien letterlijke Google-reviews in kolommen die rustig voorbijschuiven,
 * met de score ernaast, op een witte band tussen de lichte secties en precies één
 * scherm hoog. De muur loopt tot de randen van de sectie, zodat de kaarten er als
 * het ware doorheen schuiven.
 *
 * De beweging stopt bij aanwijzen en bij toetsenbordfocus in de muur, en met de
 * knop Pauzeren (WCAG 2.2.2: beweging die vanzelf start en langer dan vijf
 * seconden duurt, moet je kunnen stoppen).
 */
const GoogleReviewMuur = ({
  kop = "Wat onze klanten zeggen",
  intro,
}: {
  /** De kop van de sectie; stads- en branchepagina's hebben hun eigen kop. */
  kop?: string;
  intro?: string;
}) => {
  const { scherm, beweging } = useScherm();
  const [gepauzeerd, setGepauzeerd] = useState(false);
  const lus = beweging && scherm !== null;
  const status = gepauzeerd ? { "data-gepauzeerd": "" } : {};

  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-white [contain-intrinsic-size:auto_100svh] [content-visibility:auto]">
      <div className="container relative z-10 mx-auto flex h-full flex-col gap-8 px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,390px)_minmax(0,1fr)] lg:items-center lg:gap-12">
        <div className="shrink-0 pt-[calc(var(--header-height)_+_1.5rem)] lg:pt-0">
          <h2 className="text-3xl font-bold tracking-tight sw-ink md:text-[2.75rem]" style={{ lineHeight: 1.06 }}>
            {kop}
          </h2>
          {intro && (
            <p className="mt-4 max-w-sm text-base leading-relaxed md:text-lg" style={{ color: "hsl(var(--sw-ink) / 0.65)" }}>
              {intro}
            </p>
          )}
          <div className="mt-5 flex items-center gap-3">
            <span className="sw-paper flex h-11 w-11 shrink-0 items-center justify-center rounded-full border" style={{ borderColor: RAND }}>
              <GoogleG className="h-6 w-6" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold sw-ink">{REVIEWS.scoreLabel}</span>
                <Sterren className="h-4 w-4" />
              </div>
              <p className="text-sm" style={{ color: "hsl(var(--sw-ink) / 0.65)" }}>
                Op basis van {REVIEWS.aantalLabel}reviews
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <AnimatedButton href={REVIEWS.profielUrl} variant="outline">
              Bekijk op Google
            </AnimatedButton>
            {lus && (
              <button
                type="button"
                onClick={() => setGepauzeerd((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-md px-1 py-1 text-sm transition-colors hover:text-[hsl(var(--sw-green))] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: "hsl(var(--sw-ink) / 0.7)" }}
              >
                {gepauzeerd ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
                {gepauzeerd ? "Afspelen" : "Pauzeren"}
              </button>
            )}
          </div>
        </div>

        {/* Voor het scherm bekend is (server-HTML) staat er één muur, zodat elke
            review maar één keer in de pagina staat: op smal onder elkaar, op breed
            in drie kolommen. Daarna kiest de browser de juiste lopende muur. */}
        {scherm === null && (
          <div className="review-muur flex min-h-0 flex-1 flex-col overflow-hidden lg:grid lg:h-full lg:grid-cols-3 lg:items-start lg:gap-4">
            <LopendeKolom reviews={KOLOMMEN[0]!} duur={62} lus={false} />
            <LopendeKolom reviews={KOLOMMEN[1]!} duur={74} omgekeerd lus={false} />
            <LopendeKolom reviews={KOLOMMEN[2]!} duur={56} lus={false} />
          </div>
        )}
        {scherm === "desktop" && (
          <div className="review-muur hidden h-full grid-cols-3 items-start gap-4 lg:grid" {...status}>
            <LopendeKolom reviews={KOLOMMEN[0]!} duur={62} lus={lus} />
            <LopendeKolom reviews={KOLOMMEN[1]!} duur={74} omgekeerd lus={lus} />
            <LopendeKolom reviews={KOLOMMEN[2]!} duur={56} lus={lus} />
          </div>
        )}
        {/* Op de telefoon alle vijftien in één kolom. */}
        {scherm === "mobiel" && (
          <div className="review-muur min-h-0 flex-1 lg:hidden" {...status}>
            <LopendeKolom reviews={KOLOMMEN.flat()} duur={150} lus={lus} />
          </div>
        )}
      </div>
    </section>
  );
};

export default GoogleReviewMuur;
