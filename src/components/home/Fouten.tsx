import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useDarkNavSection } from "@/components/TabNav";
import Pijl from "@/components/home/Pijl";
import { FOUTEN_KORT } from "@/data/fouten";
import justin600 from "@/assets/home/justin-helpt-600.webp";
import justin1000 from "@/assets/home/justin-helpt-1000.webp";
import justin1400 from "@/assets/home/justin-helpt-1400.webp";

/**
 * Links de kop en vijf herkenbare problemen, rechts Justin met groot "Wij helpen je" achter zich en het antwoord op het
 * gekozen probleem. Alle antwoorden staan altijd in de pagina (SEO).
 *
 * Breed scherm: aanwijzen, klikken of tabben wisselt het antwoord. Wie niets doet, ziet het tijdens het scrollen
 * vanzelf opschuiven; na een eigen keuze stopt dat tot de sectie uit beeld is.
 * Smal scherm: een uitklaplijst, het antwoord komt onder het aangetikte probleem. Dan schuift er niets vanzelf,
 * want dat zou de pagina laten verspringen.
 */
const BREED = "(min-width: 1100px)";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const Fouten = () => {
  const [actief, setActief] = useState(0);
  const [inBeeld, setInBeeld] = useState(false);
  const sectie = useDarkNavSection<HTMLElement>();
  const foto = useRef<HTMLImageElement>(null);
  const licht = useRef<HTMLDivElement>(null);
  const zelfGekozen = useRef(false);
  /** Smal scherm: waar alles stond vlak voor het tikken, om van daaruit naar de nieuwe plek te schuiven. */
  const vorige = useRef<{ knop: HTMLElement; delen: Map<HTMLElement, DOMRect> } | null>(null);

  const delen = () => [...sectie.current!.querySelectorAll<HTMLElement>(".hn-kop, .hn-lead, .hn-keuze__vlak, li")];

  const kies = (i: number, knop?: HTMLElement) => {
    zelfGekozen.current = true;
    if (i === actief) return;
    if (knop && !window.matchMedia(BREED).matches) vorige.current = { knop, delen: new Map(delen().map((d) => [d, d.getBoundingClientRect()])) };
    setActief(i);
  };

  // Breed scherm: het lichte vlak is één laag die naar de gekozen rij glijdt. De donkere tekst erin schuift precies even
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

  // Smal scherm: de nieuwe indeling staat er meteen, en alles glijdt van zijn oude naar zijn nieuwe plek. De aangetikte
  // regel blijft onder de vinger; het antwoord komt tevoorschijn in hetzelfde tempo als de regels eronder opschuiven.
  useIsoLayoutEffect(() => {
    const v = vorige.current;
    vorige.current = null;
    if (!v) return;
    for (const d of v.delen.keys()) d.getAnimations().forEach((a) => a.cancel());
    const rij = v.knop.closest("li")!;
    window.scrollBy({ top: rij.getBoundingClientRect().top - v.delen.get(rij)!.top, behavior: "instant" });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tempo = { duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)" };
    for (const [d, oud] of v.delen) {
      const nu = d.getBoundingClientRect();
      const dy = oud.top - nu.top;
      if (d === rij) d.animate([{ clipPath: `inset(-1px -1rem ${Math.max(0, nu.height - oud.height)}px)` }, { clipPath: "inset(-1px -1rem -1px)" }], tempo);
      else if (Math.abs(dy) > 0.5 && Math.min(oud.top, nu.top) < window.innerHeight && Math.max(oud.bottom, nu.bottom) > 0) d.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], tempo);
    }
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

  // Wie zelf niets kiest, ziet de problemen tijdens het scrollen voorbijkomen. Er wordt alleen gemeten zolang de sectie
  // in beeld is; daarbuiten kost dit niets.
  useEffect(() => {
    const el = sectie.current?.querySelector(".hn-keuze");
    if (!el) return;
    const breed = window.matchMedia(BREED);
    let beeld = 0;
    const meet = () => {
      beeld = 0;
      if (zelfGekozen.current || !breed.matches) return;
      const { top, bottom } = el.getBoundingClientRect();
      // Van "het midden van de sectie staat op 72% van het scherm" tot "op 22%".
      const midden = (top + bottom) / 2 / window.innerHeight;
      const deel = Math.min(0.999, Math.max(0, (0.72 - midden) / 0.5));
      setActief(Math.floor(deel * FOUTEN_KORT.length));
    };
    const plan = () => {
      beeld ||= requestAnimationFrame(meet);
    };
    const stop = () => {
      cancelAnimationFrame(beeld);
      beeld = 0;
      window.removeEventListener("scroll", plan);
      window.removeEventListener("resize", plan);
    };
    const kijker = new IntersectionObserver(([e]) => {
      stop();
      if (!e?.isIntersecting) {
        zelfGekozen.current = false;
        return;
      }
      plan();
      window.addEventListener("scroll", plan, { passive: true });
      window.addEventListener("resize", plan);
    });
    kijker.observe(el);
    return () => {
      kijker.disconnect();
      stop();
    };
  }, [sectie]);

  return (
    <section ref={sectie} className="hn-sectie hn-fouten" data-in={inBeeld ? "" : undefined}>
      <div className="container hn-keuze">
        <div className="hn-keuze__tekst">
          <h2 className="hn-kop">Waar de meeste websites klanten laten liggen</h2>
          <p className="hn-lead">De bekende fouten naast elkaar, en hoe Nieuwblik ze voorkomt.</p>
          <div className="hn-lijst">
            {/* Een houder zonder hoogte: de antwoorden in de lijst richten zich op .hn-keuze en mogen hier niet aan vastzitten. */}
            <div className="hn-licht-houder">
              <div ref={licht} className="hn-licht-vlak" aria-hidden="true">
                <div>
                  {FOUTEN_KORT.map((f) => (
                    <p key={f.probleem} data-tekst={f.probleem} />
                  ))}
                </div>
                <Pijl />
              </div>
            </div>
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
                      <span>{f.probleem}</span>
                      <Pijl />
                    </button>
                  </h3>
                  <div className="hn-antwoord" id={`hn-antwoord-${i}`}>
                    <p className="hn-antwoord__kop">{f.kop}</p>
                    <p>{f.tekst}</p>
                  </div>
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
        </div>
      </div>
    </section>
  );
};

export default Fouten;
