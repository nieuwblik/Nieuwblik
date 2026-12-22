import { useRef, useState, type KeyboardEvent } from "react";
import Lint from "@/components/home/Lint";
import Pijl from "@/components/home/Pijl";
import { useGlijvlak } from "@/components/home/useGlijvlak";
import { ALGEMENE_FAQ } from "@/data/algemeneFaq";

/**
 * Nog een vraag? Dezelfde opzet als Fouten.tsx, maar dan donker op licht: een lijst waar een vlak naar de gekozen vraag
 * glijdt, en één vast vak met het antwoord. Breed scherm: het vak rechts, even hoog als kop en lijst samen, met de groene
 * baan onderin. Smal scherm: het vak tussen de kop en de lijst.
 *
 * Alle antwoorden liggen op elkaar in het vak, zodat het altijd zo hoog is als het langste. Een andere vraag kiezen
 * verandert dus nooit de hoogte van de sectie. Alle antwoorden staan altijd in de pagina (SEO).
 *
 * Bediening als tabbladen: aanwijzen met de muis, tikken, of met de pijltjestoetsen door de lijst.
 */
const Vragen = () => {
  const [actief, setActief] = useState(0);
  const knoppen = useRef<(HTMLButtonElement | null)[]>([]);
  const vak = useRef<HTMLDivElement>(null);
  const vlak = useGlijvlak("button", actief);

  const kies = (i: number) => {
    setActief(i);
    // Op een smal scherm staat het vak boven de lijst; is het uit beeld, dan schuift de pagina er zacht naartoe.
    const v = vak.current;
    if (!v || window.matchMedia("(min-width: 1100px)").matches) return;
    const r = v.getBoundingClientRect();
    if (r.top < 72) {
      const rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollBy({ top: r.top - 88, behavior: rustig ? "instant" : "smooth" });
    }
  };

  const toets = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = ALGEMENE_FAQ.length;
    const naar = { ArrowDown: (i + 1) % n, ArrowRight: (i + 1) % n, ArrowUp: (i - 1 + n) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (naar === undefined) return;
    e.preventDefault();
    setActief(naar);
    knoppen.current[naar]?.focus();
  };

  return (
    <div className="hn-vragen">
      <h2 className="hn-kop">Nog een vraag?</h2>
      <div ref={vak} className="hn-vragen__vak">
        <div className="hn-antwoorden">
          {ALGEMENE_FAQ.map((f, i) => (
            <div key={f.question} id={`vraag-${i}`} role="tabpanel" aria-labelledby={`vraag-knop-${i}`} className="hn-antwoord" data-actief={i === actief ? "" : undefined}>
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
        </div>
        <Lint className="hn-vragen__lint" vlak={[600, 160]} breed={44} d="M-40 172C110 184 230 98 360 92S540 74 660 12" vlekken={[[90, 160, 120], [370, 92, 130, true], [590, 48, 90]]} />
      </div>
      <div className="hn-lijst hn-vragen__lijst">
        <div ref={vlak} className="hn-licht-vlak hn-licht-vlak--donker" aria-hidden="true">
          <div>
            {ALGEMENE_FAQ.map((f) => (
              <p key={f.question} data-tekst={f.question} />
            ))}
          </div>
          <Pijl />
        </div>
        <div role="tablist" aria-orientation="vertical" aria-label="Veelgestelde vragen">
          {ALGEMENE_FAQ.map((f, i) => (
            <button
              key={f.question}
              ref={(el) => {
                knoppen.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`vraag-knop-${i}`}
              aria-selected={i === actief}
              aria-controls={`vraag-${i}`}
              tabIndex={i === actief ? 0 : -1}
              onClick={() => kies(i)}
              onKeyDown={(e) => toets(e, i)}
              onPointerMove={(e) => {
                // Alleen als de muis echt beweegt: bij scrollen schuift de lijst eronderdoor en telt het niet.
                if (e.pointerType === "mouse" && (e.movementX || e.movementY) && i !== actief) setActief(i);
              }}
            >
              <span>{f.question}</span>
              <Pijl />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Vragen;
