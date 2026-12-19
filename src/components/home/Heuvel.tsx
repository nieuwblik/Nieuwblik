import { useEffect, useRef } from "react";

/**
 * Overgang van een donkere naar een lichte sectie: het lichte vlak komt als een zachte heuvel
 * omhoog, wordt tijdens het scrollen breder en is vlak tegen de tijd dat hij boven in beeld is.
 *
 * De strook hoort bij de overgang zelf en staat tussen de twee secties. De vorm hangt alleen af
 * van de scrollstand, dus terugscrollen gaat dezelfde weg terug. De getallen zijn nagemeten op
 * het voorbeeld (savvia.studio): een sech-kromme waarvan hoogte en breedte meelopen.
 *
 * Die kromme is altijd dezelfde, alleen uitgerekt. Hij wordt daarom één keer getekend en daarna
 * geschaald, rechtstreeks aan het scrollen gekoppeld (ViewTimeline). Per beeld opnieuw tekenen
 * haperde op telefoons: daar scrolt de pagina door terwijl het script nog bezig is.
 *
 * Wat er schaalt is bewust een canvas. Een breed, opgerekt SVG- of CSS-vlak verdeelt Safari in tegels
 * die tijdens het scrollen zichtbaar bijgetekend worden, en een plaatje moet eerst nog uitgepakt worden.
 *
 * De server levert de heuvel in ruststand als SVG; zonder JavaScript of met minder beweging blijft die staan.
 */
const PUNTEN = 480;
const RUST = 0.2;
/** Breedte waarop de kromme op het canvas staat (deel van het scherm). Ruim genoeg om scherp te blijven. */
const BASIS = 0.15;
const SMALST = 0.07;
/** Vanaf hier is de top van de heuvel het scherm uit; verder oprekken ziet niemand. */
const KLAAR = 0.8;
const KLEUR = "#e6e9e9";

/** p: hoe ver de onderrand van de strook in beeld is (0 = onder aan het scherm, 1 = bovenaan). */
const hoogte = (p: number) => 1 - (1 - Math.min(1, Math.max(0, p / 0.69))) ** 2;
const breedte = (p: number) => SMALST + 5.9 * Math.min(KLAAR, Math.max(0, p)) ** 3.75;
const stand = (p: number) => `scale(${(breedte(p) / BASIS).toFixed(4)}, ${hoogte(p).toFixed(4)})`;

/** De kromme over 0..1; `b` is de breedte, 1 = onderrand. Links loopt hij iets langer uit, zodat hij niet te keurig oogt. */
const punten = (b: number, h: number, n: number) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = i / n;
    return [x, 1 - h / Math.cosh((x - 0.5) / (b * (x < 0.5 ? 1.07 : 0.97)))] as const;
  });
const IN_RUST = `M0 101L${punten(breedte(RUST) * 1.3, hoogte(RUST), 80)
  .map(([x, y]) => `${(x * 100).toFixed(2)} ${(y * 100).toFixed(2)}`)
  .join("L")}L100 101Z`;

type MaakTijdlijn = new (opties: { subject: Element; axis: "block" }) => AnimationTimeline;

const Heuvel = ({ className = "" }: { className?: string }) => {
  const vak = useRef<HTMLDivElement>(null);
  const doek = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = vak.current;
    const vorm = doek.current;
    const c = vorm?.getContext("2d");
    if (!el || !vorm || !c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let vorige = 0;
    const teken = () => {
      if (el.clientWidth === vorige) return;
      vorige = el.clientWidth;
      el.dataset["beweegt"] = "";
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      // Safari op de iPhone kan grotere doeken weigeren; meer is ook niet te zien.
      vorm.width = Math.min(4096, Math.round(vorm.offsetWidth * dpr));
      vorm.height = Math.round(vorm.offsetHeight * dpr);
      c.fillStyle = KLEUR;
      c.beginPath();
      c.moveTo(0, vorm.height);
      // Op zijn smalst vult de kromme precies het scherm; daar horen deze uiteinden bij.
      for (const [x, y] of punten(SMALST, 1, PUNTEN)) c.lineTo(x * vorm.width, y * vorm.height);
      c.lineTo(vorm.width, vorm.height);
      c.fill();
    };
    teken();
    const maat = new ResizeObserver(teken);
    maat.observe(el);

    const Tijdlijn = (window as unknown as { ViewTimeline?: MaakTijdlijn }).ViewTimeline;
    if (Tijdlijn) {
      const beweging = vorm.animate(
        { transform: Array.from({ length: 41 }, (_, n) => stand(n / 40)) },
        {
          timeline: new Tijdlijn({ subject: el, axis: "block" }),
          rangeStart: "entry 100%",
          rangeEnd: "exit 100%",
          fill: "both",
        } as KeyframeAnimationOptions,
      );
      return () => {
        maat.disconnect();
        beweging.cancel();
      };
    }

    // Browsers zonder ViewTimeline: zelfde stand, per beeld gezet. Ook dan wordt er niets opnieuw getekend.
    let beeld = 0;
    const zet = () => {
      beeld = 0;
      // clientHeight verandert niet mee als de adresbalk op een telefoon in- of uitschuift.
      const hoog = document.documentElement.clientHeight;
      const { top, bottom } = el.getBoundingClientRect();
      if (bottom < -hoog || top > hoog * 2) return;
      vorm.style.transform = stand((hoog - bottom) / hoog);
    };
    const straks = () => {
      beeld ||= requestAnimationFrame(zet);
    };
    zet();
    window.addEventListener("scroll", straks, { passive: true });
    window.addEventListener("resize", straks);
    return () => {
      maat.disconnect();
      cancelAnimationFrame(beeld);
      window.removeEventListener("scroll", straks);
      window.removeEventListener("resize", straks);
    };
  }, []);

  return (
    <div ref={vak} className={`hn-heuvel ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
        <path d={IN_RUST} fill={KLEUR} />
      </svg>
      <canvas ref={doek} />
    </div>
  );
};

export default Heuvel;
