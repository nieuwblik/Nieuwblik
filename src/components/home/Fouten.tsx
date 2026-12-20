import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useDarkNavSection } from "@/components/TabNav";
import Pijl from "@/components/home/Pijl";
import { FOUTEN_KORT } from "@/data/fouten";
import justin600 from "@/assets/home/justin-helpt-600.webp";
import justin1000 from "@/assets/home/justin-helpt-1000.webp";
import justin1400 from "@/assets/home/justin-helpt-1400.webp";

/**
 * De kop met vijf herkenbare problemen, en Justin met groot "Wij helpen je" achter zich en daaronder het antwoord op het
 * gekozen probleem. Breed scherm: lijst links, Justin rechts. Smal scherm: Justin en het antwoord boven de lijst.
 *
 * Er klapt nergens iets open: alle antwoorden liggen op één vaste plek op elkaar, zo hoog als het langste. Bij het
 * wisselen verschuift er dus niets. Alle antwoorden staan altijd in de pagina (SEO).
 *
 * Zolang de lijst in beeld is, gaat hij vanzelf de problemen langs; een lijntje onderin het lichte vlak loopt mee. Met de muis
 * op de lijst staat hij stil, na een eigen keuze even, en bij "minder beweging" helemaal. Aanwijzen, tikken of tabben kiest.
 */
/** Na een eigen keuze blijft die zo lang staan voordat de lijst weer zelf verder gaat. */
const RUST_NA_KEUZE = 10000;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const Fouten = () => {
  const [actief, setActief] = useState(0);
  const [inBeeld, setInBeeld] = useState(false);
  const sectie = useDarkNavSection<HTMLElement>();
  const foto = useRef<HTMLImageElement>(null);
  const licht = useRef<HTMLDivElement>(null);
  const [lijstInBeeld, setLijstInBeeld] = useState(false);
  const [muisErop, setMuisErop] = useState(false);
  const [rustTot, setRustTot] = useState(0);
  const [rustig, setRustig] = useState(true);
  const kies = (i: number) => {
    setRustTot(Date.now() + RUST_NA_KEUZE);
    setActief(i);
  };
  const speelt = lijstInBeeld && !muisErop && !rustig && rustTot === 0;

  // Na een eigen keuze: even wachten, dan weer verder.
  useEffect(() => {
    if (!rustTot) return;
    const t = window.setTimeout(() => setRustTot(0), Math.max(0, rustTot - Date.now()));
    return () => window.clearTimeout(t);
  }, [rustTot]);

  // Alleen spelen als de lijst echt te zien is, en niet bij "minder beweging".
  useEffect(() => {
    const lijst = licht.current?.closest(".hn-lijst");
    const minder = window.matchMedia("(prefers-reduced-motion: reduce)");
    const zet = () => setRustig(minder.matches);
    zet();
    minder.addEventListener("change", zet);
    const kijker = new IntersectionObserver(([e]) => setLijstInBeeld(!!e?.isIntersecting), { threshold: 0.6 });
    if (lijst) kijker.observe(lijst);
    return () => {
      minder.removeEventListener("change", zet);
      kijker.disconnect();
    };
  }, []);

  // Het lichte vlak is één laag die naar de gekozen rij glijdt. De donkere tekst erin schuift precies even
  // ver de andere kant op en blijft dus stilstaan. Alleen transforms, zodat de browser onderweg niets hoeft te tekenen.
  useIsoLayoutEffect(() => {
    const el = licht.current;
    const lijst = el?.closest(".hn-lijst");
    if (!el || !lijst) return;
    const leg = () => {
      const rij = lijst.querySelectorAll("li")[actief]!.getBoundingClientRect();
      el.style.setProperty("--y", `${rij.top - lijst.getBoundingClientRect().top}px`);
      el.style.setProperty("--h", `${rij.height}px`);
    };
    leg();
    const kijker = new ResizeObserver(leg);
    kijker.observe(lijst);
    return () => kijker.disconnect();
  }, [actief]);

  // De foto wordt al uitgepakt voordat hij in beeld komt; anders hapert juist het moment waarop hij verschijnt.
  useEffect(() => {
    const beeld = foto.current;
    if (!beeld) return;
    let weg = false;
    const bijna = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        bijna.disconnect();
        beeld.loading = "eager";
        beeld.decode().catch(() => {}).then(() => {
          if (!weg) binnen.observe(beeld.parentElement!);
        });
      },
      { rootMargin: "120% 0px" },
    );
    const binnen = new IntersectionObserver(
      ([e]) => {
        // Ook als de bezoeker er al voorbij is: dan staat alles gewoon klaar.
        if (!e || (!e.isIntersecting && e.boundingClientRect.top > 0)) return;
        binnen.disconnect();
        setInBeeld(true);
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    bijna.observe(beeld.parentElement!);
    return () => {
      weg = true;
      bijna.disconnect();
      binnen.disconnect();
    };
  }, []);

  return (
    <section ref={sectie} className="hn-sectie hn-fouten" data-in={inBeeld ? "" : undefined}>
      <div className="container hn-keuze">
        <div className="hn-keuze__tekst">
          <h2 className="hn-kop">Waar de meeste websites klanten laten liggen</h2>
          <p className="hn-lead">De bekende fouten naast elkaar, en hoe Nieuwblik ze voorkomt.</p>
          <div
            className="hn-lijst"
            data-speelt={speelt ? "" : undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && setMuisErop(true)}
            onPointerLeave={() => setMuisErop(false)}
          >
            <div ref={licht} className="hn-licht-vlak" aria-hidden="true">
              <div>
                {FOUTEN_KORT.map((f) => (
                  <p key={f.probleem} data-tekst={f.probleem} />
                ))}
              </div>
              <Pijl />
              {/* Loopt vol in de tijd dat dit probleem blijft staan; is hij vol, dan komt het volgende. */}
              <span key={actief} className="hn-voortgang" onAnimationEnd={() => setActief((a) => (a + 1) % FOUTEN_KORT.length)} />
            </div>
            <ul>
              {FOUTEN_KORT.map((f, i) => (
                <li key={f.probleem} data-actief={i === actief ? "" : undefined}>
                  <h3>
                    <button
                      type="button"
                      aria-pressed={i === actief}
                      aria-controls={`hn-antwoord-${i}`}
                      onClick={() => kies(i)}
                      onFocus={(e) => e.currentTarget.matches(":focus-visible") && kies(i)}
                      onPointerMove={(e) => {
                        // Alleen als de muis echt beweegt: bij scrollen schuift de lijst eronderdoor en telt het niet.
                        if (e.pointerType === "mouse" && (e.movementX || e.movementY) && i !== actief) kies(i);
                      }}
                    >
                      <span>{f.probleem}</span>
                      <Pijl />
                    </button>
                  </h3>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hn-keuze__vlak">
          <p className="hn-helpen">
            <span>
              <span>Wij</span>
            </span>{" "}
            <span className="hn-helpen__blok">
              <span>helpen</span>
            </span>{" "}
            <span>
              <span>je</span>
            </span>
          </p>
          <img
            ref={foto}
            className="hn-keuze__foto"
            src={justin1000}
            srcSet={`${justin600} 600w, ${justin1000} 1000w, ${justin1400} 1400w`}
            sizes="(min-width: 1100px) min(36rem, 34vw), min(28rem, 72vw)"
            width={1000}
            height={1246}
            alt="Justin van Nieuwblik wijst lachend naar je"
            loading="lazy"
            decoding="async"
          />
          <div className="hn-antwoorden">
            {FOUTEN_KORT.map((f, i) => (
              <div key={f.kop} className="hn-antwoord" id={`hn-antwoord-${i}`} data-actief={i === actief ? "" : undefined}>
                <p className="hn-antwoord__kop">{f.kop}</p>
                <p>{f.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fouten;
