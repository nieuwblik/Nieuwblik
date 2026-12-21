import { useRef, useState, type KeyboardEvent } from "react";
import { ALGEMENE_FAQ } from "@/data/algemeneFaq";

/**
 * Nog een vraag? De vragen staan als lijst, het antwoord in één vast vak: op brede schermen ernaast, op smalle erboven.
 * Alle antwoorden liggen op elkaar in dat vak, zodat het altijd zo hoog is als het langste antwoord. Een andere vraag
 * kiezen verandert dus nooit de hoogte van de sectie en er schuift niets op het scherm.
 *
 * Alle antwoorden staan in de HTML (ook zonder JavaScript leesbaar voor zoekmachines); zichtbaar is alleen de gekozen.
 * Bediening als tabbladen: klikken, of met de pijltjestoetsen door de lijst.
 */
const Vragen = () => {
  const [actief, setActief] = useState(0);
  const knoppen = useRef<(HTMLButtonElement | null)[]>([]);
  const vak = useRef<HTMLDivElement>(null);

  const kies = (i: number) => {
    setActief(i);
    // Op een smal scherm staat het vak boven de lijst; is het uit beeld, dan schuift de pagina er zacht naartoe.
    const v = vak.current;
    if (!v || window.matchMedia("(min-width: 1024px)").matches) return;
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
      <div ref={vak} className="hn-vragen__vak">
        {ALGEMENE_FAQ.map((f, i) => (
          <div key={f.question} id={`vraag-${i}`} role="tabpanel" aria-labelledby={`vraag-knop-${i}`} className="hn-vragen__antwoord" data-actief={i === actief ? "" : undefined} aria-hidden={i !== actief}>
            <h3>{f.question}</h3>
            <p>{f.answer}</p>
          </div>
        ))}
      </div>
      <div role="tablist" aria-orientation="vertical" aria-label="Veelgestelde vragen" className="hn-vragen__lijst">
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
          >
            <span>{f.question}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Vragen;
