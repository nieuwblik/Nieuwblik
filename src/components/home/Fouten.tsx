import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Pijl from "@/components/home/Pijl";
import { FOUTEN_KORT } from "@/data/fouten";
import justin600 from "@/assets/home/justin-wijst-600.webp";
import justin1000 from "@/assets/home/justin-wijst-1000.webp";

/**
 * Eén herkenbaar probleem met één antwoord tegelijk. Links kiest de bezoeker zijn probleem, rechts staat het
 * antwoord groot in het groen, met Justin erbij. Alle antwoorden staan altijd in de pagina (SEO).
 *
 * Breed scherm: aanwijzen, klikken of tabben wisselt het antwoord. Wie niets doet, ziet het tijdens het scrollen
 * vanzelf opschuiven; na een eigen keuze stopt dat tot de sectie uit beeld is.
 * Smal scherm: een uitklaplijst, het antwoord komt onder het aangetikte probleem. Dan schuift er niets vanzelf,
 * want dat zou de pagina laten verspringen.
 */
const BREED = "(min-width: 1100px)";

const Foto = () => (
  <img
    className="hn-keuze__foto"
    src={justin1000}
    srcSet={`${justin600} 600w, ${justin1000} 1000w`}
    sizes="(min-width: 1100px) 32rem, 60vw"
    width={1000}
    height={1247}
    alt="Justin van Nieuwblik wijst lachend naar je"
    loading="lazy"
    decoding="async"
  />
);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const Fouten = () => {
  const [actief, setActief] = useState(0);
  const sectie = useRef<HTMLElement>(null);
  const zelfGekozen = useRef(false);
  /** Smal scherm: de aangetikte knop en zijn plek, zodat die onder de vinger blijft als er erboven iets dichtklapt. */
  const anker = useRef<{ knop: HTMLElement; top: number } | null>(null);

  const kies = (i: number, knop?: HTMLElement) => {
    zelfGekozen.current = true;
    if (knop && !window.matchMedia(BREED).matches) anker.current = { knop, top: knop.getBoundingClientRect().top };
    setActief(i);
  };

  useIsoLayoutEffect(() => {
    const a = anker.current;
    anker.current = null;
    if (a) window.scrollBy({ top: a.knop.getBoundingClientRect().top - a.top, behavior: "instant" });
  }, [actief]);

  useEffect(() => {
    const el = sectie.current;
    if (!el) return;
    const breed = window.matchMedia(BREED);
    let beeld = 0;
    const meet = () => {
      beeld = 0;
      const lijst = el.querySelector(".hn-keuze")?.getBoundingClientRect();
      if (!lijst) return;
      const h = window.innerHeight;
      if (lijst.bottom < 0 || lijst.top > h) {
        zelfGekozen.current = false;
        return;
      }
      if (zelfGekozen.current || !breed.matches) return;
      // Van "het midden van de sectie staat op 72% van het scherm" tot "op 22%".
      const midden = (lijst.top + lijst.bottom) / 2 / h;
      const deel = Math.min(0.999, Math.max(0, (0.72 - midden) / 0.5));
      setActief(Math.floor(deel * FOUTEN_KORT.length));
    };
    const plan = () => {
      beeld ||= requestAnimationFrame(meet);
    };
    plan();
    window.addEventListener("scroll", plan, { passive: true });
    window.addEventListener("resize", plan);
    return () => {
      cancelAnimationFrame(beeld);
      window.removeEventListener("scroll", plan);
      window.removeEventListener("resize", plan);
    };
  }, []);

  return (
    <section ref={sectie} className="hn-sectie hn-fouten">
      <div className="container hn-keuze">
        <div className="hn-keuze__tekst">
          <h2 className="hn-kop">Waar de meeste websites klanten laten liggen</h2>
          <p className="hn-lead">De bekende fouten naast elkaar, en hoe Nieuwblik ze voorkomt.</p>
          <ul>
            {FOUTEN_KORT.map((f, i) => (
              <li key={f.probleem} data-actief={i === actief ? "" : undefined}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={i === actief}
                    aria-controls={`hn-antwoord-${i}`}
                    onClick={(e) => kies(i, e.currentTarget)}
                    onFocus={(e) => e.currentTarget.matches(":focus-visible") && window.matchMedia(BREED).matches && kies(i)}
                    onPointerMove={(e) => {
                      // Alleen als de muis echt beweegt: bij scrollen schuift de lijst eronderdoor en telt het niet.
                      if (e.pointerType === "mouse" && (e.movementX || e.movementY) && i !== actief && window.matchMedia(BREED).matches) kies(i);
                    }}
                  >
                    <Pijl />
                    <span>{f.probleem}</span>
                  </button>
                </h3>
                <div className="hn-antwoord" id={`hn-antwoord-${i}`}>
                  <p className="hn-antwoord__kop">{f.kop}</p>
                  <p>{f.tekst}</p>
                  {i === actief && <Foto />}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="hn-keuze__vlak">
          <Foto />
        </div>
      </div>
    </section>
  );
};

export default Fouten;
