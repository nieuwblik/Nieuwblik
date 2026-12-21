import { useEffect, useRef, type MouseEvent } from "react";
import { Plus } from "lucide-react";
import { ALGEMENE_FAQ } from "@/data/algemeneFaq";

/**
 * Nog een vraag? Gewone <details>, zodat alles zonder JavaScript werkt en de antwoorden in de pagina staan. Met JavaScript
 * schuift een antwoord zacht open en dicht in plaats van te verspringen, en gaat een andere open vraag dicht. Sluit die
 * boven de aangeklikte, dan schuift de pagina mee, zodat de vraag waar je op klikte op zijn plek blijft staan.
 */
const TEMPO = { duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)" };

const Vragen = () => {
  const lijst = useRef<HTMLDivElement>(null);
  const rustig = useRef(false);
  useEffect(() => {
    rustig.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Vanaf hier bepaalt data-open het donkere vlak, zodat het al vervaagt terwijl het antwoord dichtschuift.
    lijst.current?.setAttribute("data-js", "");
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

  /** Houdt de aangeklikte kop op dezelfde plek in beeld zolang de vraag erboven dichtschuift; stopt zodra je zelf scrolt. */
  const houVast = (kop: HTMLElement, plek: number) => {
    let los = false;
    const stop = () => (los = true);
    const opties = { once: true, passive: true } as const;
    window.addEventListener("wheel", stop, opties);
    window.addEventListener("touchstart", stop, opties);
    window.addEventListener("keydown", stop, opties);
    const tot = performance.now() + (rustig.current ? 0 : TEMPO.duration + 60);
    const stap = () => {
      if (los) return;
      const verschil = kop.getBoundingClientRect().top - plek;
      if (Math.abs(verschil) >= 0.5) window.scrollBy({ top: verschil, behavior: "instant" });
      if (performance.now() < tot) requestAnimationFrame(stap);
      else {
        window.removeEventListener("wheel", stop);
        window.removeEventListener("touchstart", stop);
        window.removeEventListener("keydown", stop);
      }
    };
    stap();
  };

  const klik = (e: MouseEvent<HTMLElement>) => {
    const kop = e.currentTarget;
    const vraag = kop.parentElement as HTMLDetailsElement;
    e.preventDefault();
    const openen = !("open" in vraag.dataset);
    const plek = kop.getBoundingClientRect().top;
    let erboven = false;
    if (openen)
      lijst.current?.querySelectorAll<HTMLDetailsElement>("details[data-open]").forEach((andere) => {
        if (andere === vraag) return;
        if (andere.compareDocumentPosition(vraag) & Node.DOCUMENT_POSITION_FOLLOWING) erboven = true;
        schuif(andere, false);
      });
    schuif(vraag, openen);
    if (erboven) houVast(kop, plek);
  };

  return (
    // De focusrand alleen bij het toetsenbord; een klik met muis of vinger hoort hem niet te geven.
    <div ref={lijst} className="hn-vragen" onPointerDown={() => lijst.current?.setAttribute("data-wijzer", "")} onKeyDown={() => lijst.current?.removeAttribute("data-wijzer")}>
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
