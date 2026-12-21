import { useEffect, useRef, useState } from "react";
import lijn480 from "@/assets/home/stap-lijn-480.webp";
import lijn960 from "@/assets/home/stap-lijn-960.webp";
import ontwerp480 from "@/assets/home/stap-ontwerp-480.webp";
import ontwerp960 from "@/assets/home/stap-ontwerp-960.webp";
import bouw480 from "@/assets/home/stap-bouw-480.webp";
import bouw960 from "@/assets/home/stap-bouw-960.webp";
import live480 from "@/assets/home/stap-live-480.webp";
import live960 from "@/assets/home/stap-live-960.webp";

/**
 * Van tekening tot website: vier keer dezelfde site van Feigro Dakwerken, elke stap een fase verder. De beelden komen uit
 * scripts/home/stappen.mjs.
 *
 * Komt de sectie in beeld, dan beginnen alle vier de schermen als lijntekening en bouwt elk scherm zich van boven naar
 * beneden op tot zijn eigen fase. De server levert de eindstand; zonder JavaScript of met minder beweging blijft die staan.
 */
const FASES = [
  [lijn480, lijn960],
  [ontwerp480, ontwerp960],
  [bouw480, bouw960],
  [live480, live960],
] as const;

// Zelfde stappen en woorden als in de gepinde Instagram-post.
const STAPPEN = [
  { kop: "Eerst een kop koffie", tekst: "Jij vertelt over je zaak, wij luisteren.", beeld: "Lijntekening van een website" },
  { kop: "Dan zie je het voor je", tekst: "Wij laten het ontwerp zien, jij zegt wat je vindt.", beeld: "Ontwerp van de website van Feigro Dakwerken" },
  { kop: "Wij gaan bouwen", tekst: "Ook je teksten en Google. Jij werkt gewoon door.", beeld: "De website van Feigro Dakwerken in aanbouw" },
  { kop: "En hij staat", tekst: "Eindelijk een site die je wél doorstuurt.", beeld: "De website van Feigro Dakwerken, live" },
];

const Stappen = () => {
  const lijst = useRef<HTMLOListElement>(null);
  const [stand, setStand] = useState<"klaar" | "wacht" | "bouwt">("klaar");

  useEffect(() => {
    const el = lijst.current;
    // Staat de sectie al in beeld bij het laden, dan niet alsnog afbreken en opbouwen.
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight) return;
    setStand("wacht");
    const kijker = new IntersectionObserver(
      ([e]) => {
        if (!e || (!e.isIntersecting && e.boundingClientRect.top > 0)) return;
        kijker.disconnect();
        setStand(e.isIntersecting ? "bouwt" : "klaar");
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    kijker.observe(el);
    return () => kijker.disconnect();
  }, []);

  return (
    <ol ref={lijst} className="hn-stappen" data-stand={stand}>
      {STAPPEN.map((s, i) => (
        <li key={s.kop}>
          <div className="hn-stap__scherm">
            {FASES.slice(0, i + 1).map(([klein, groot], n) => (
              <img
                key={klein}
                src={klein}
                srcSet={`${klein} 480w, ${groot} 960w`}
                sizes="(min-width: 640px) 22vw, 45vw"
                width={480}
                height={676}
                alt={n === i ? s.beeld : ""}
                loading="lazy"
                decoding="async"
                style={{ animationDelay: `${(n - 1) * 0.55 + 0.25}s` }}
              />
            ))}
          </div>
          <h3>{s.kop}</h3>
          <p>{s.tekst}</p>
        </li>
      ))}
    </ol>
  );
};

export default Stappen;
