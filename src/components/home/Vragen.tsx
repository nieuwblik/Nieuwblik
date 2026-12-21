import { useEffect, useRef, type MouseEvent } from "react";
import { Plus } from "lucide-react";
import { ALGEMENE_FAQ } from "@/data/algemeneFaq";

/**
 * Nog een vraag? Gewone <details>, zodat alles zonder JavaScript werkt en de antwoorden in de pagina staan. Met JavaScript
 * schuift een antwoord zacht open en dicht in plaats van te verspringen, en sluit een open vraag als je een andere opent.
 */
const TEMPO = { duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)" };

const Vragen = () => {
  const lijst = useRef<HTMLDivElement>(null);
  const rustig = useRef(false);
  useEffect(() => {
    rustig.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  /** Van de huidige hoogte naar de nieuwe; een animatie die al loopt, gaat gewoon vanaf waar hij is verder. */
  const schuif = (vraag: HTMLDetailsElement, open: boolean) => {
    const van = vraag.getBoundingClientRect().height;
    vraag.getAnimations().forEach((a) => a.cancel());
    if (open) vraag.dataset["open"] = "";
    else delete vraag.dataset["open"];
    if (open) vraag.open = true;
    const naar = open ? vraag.scrollHeight : vraag.querySelector("summary")!.getBoundingClientRect().height + 1;
    if (rustig.current) {
      vraag.open = open;
      return;
    }
    vraag.style.overflow = "hidden";
    const loop = vraag.animate({ height: [`${van}px`, `${naar}px`] }, TEMPO);
    loop.onfinish = () => {
      vraag.style.overflow = "";
      if (!open) vraag.open = false;
    };
  };

  const klik = (e: MouseEvent<HTMLElement>) => {
    const vraag = e.currentTarget.parentElement as HTMLDetailsElement;
    e.preventDefault();
    const openen = !("open" in vraag.dataset);
    if (openen) lijst.current?.querySelectorAll<HTMLDetailsElement>("details[data-open]").forEach((andere) => andere !== vraag && schuif(andere, false));
    schuif(vraag, openen);
  };

  return (
    <div ref={lijst} className="hn-vragen">
      {ALGEMENE_FAQ.map((f) => (
        <details key={f.question}>
          <summary onClick={klik}>
            {f.question} <Plus aria-hidden="true" />
          </summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  );
};

export default Vragen;
