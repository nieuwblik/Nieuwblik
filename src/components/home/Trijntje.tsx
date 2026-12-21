import { useEffect, useRef, useState } from "react";
import { Link } from "@/lib/router-compat";
import foto800 from "@/assets/home/trijntje-800.webp";
import foto1400 from "@/assets/home/trijntje-1400.webp";
import foto2200 from "@/assets/home/trijntje-2200.webp";
import film760 from "@/assets/home/trijntje-760.mp4";
import film1240 from "@/assets/home/trijntje-1240.mp4";

/**
 * Slide 4 van de gepinde Instagram-post als sectie: de website van Trijntje Laan op een monitor, met haar citaat.
 * Op een breed scherm staat de monitor links en de tekst rechts, op een telefoon staat alles onder elkaar zoals op de slide.
 *
 * Het beeld en de film komen uit scripts/home/trijntje.mjs. Het eerste beeld van de film zit al in de foto, dus het
 * scherm is nooit leeg. De film laadt pas vlak voordat hij in beeld komt, speelt alleen in beeld, en blijft bij
 * "minder beweging", databesparing of zonder JavaScript helemaal weg.
 */
const Trijntje = () => {
  const film = useRef<HTMLVideoElement>(null);
  const [loopt, setLoopt] = useState(false);

  useEffect(() => {
    const el = film.current;
    const zuinig = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!el || zuinig || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // React zet het attribuut muted niet in de HTML; zonder weigert Safari om vanzelf te spelen.
    el.muted = true;
    let zichtbaar = false;
    const speel = () => {
      if (el.src && zichtbaar) void el.play().catch(() => {});
    };
    const bijna = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        bijna.disconnect();
        el.src = window.matchMedia("(min-width: 1000px)").matches ? film1240 : film760;
        speel();
      },
      { rootMargin: "60% 0px" },
    );
    const inBeeld = new IntersectionObserver(
      ([e]) => {
        zichtbaar = !!e?.isIntersecting;
        if (zichtbaar) speel();
        else el.pause();
      },
      { threshold: 0.15 },
    );
    bijna.observe(el);
    inBeeld.observe(el);
    return () => {
      bijna.disconnect();
      inBeeld.disconnect();
    };
  }, []);

  return (
    <section className="hn-sectie hn-trijntje">
      <div className="container hn-trijntje__raster">
        <h2 className="hn-kop">Zo bouwden we de website van Trijntje, interieurontwerper</h2>
        <div className="hn-trijntje__beeld">
          <img
            src={foto1400}
            srcSet={`${foto800} 800w, ${foto1400} 1400w, ${foto2200} 2200w`}
            sizes="(min-width: 1000px) min(62vw, 88rem), 128vw"
            width={3634}
            height={3230}
            alt="De website van Interieurstudio Laan op een monitor in een donkere studio, met de kop 'Creëer jouw droom interieur'"
            loading="lazy"
            decoding="async"
          />
          <video ref={film} data-loopt={loopt ? "" : undefined} onPlaying={() => setLoopt(true)} muted loop playsInline disablePictureInPicture preload="none" tabIndex={-1} aria-hidden="true" />
        </div>
        <figure>
          <blockquote>“Professioneel, stijlvol met mijn eigen handschrift. En dat is precies wat ik voor ogen had.”</blockquote>
          <figcaption>
            <strong>Trijntje Laan</strong>, <Link to="/portfolio/interieur-studio-laan">Interieurstudio Laan</Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Trijntje;
