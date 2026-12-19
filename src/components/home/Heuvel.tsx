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
 * De server levert de heuvel in ruststand; zonder JavaScript of met minder beweging blijft die staan.
 */
const PUNTEN = 240;
const RUST = 0.2;
/** Breedte waarop de kromme is getekend (deel van het scherm). Ruim genoeg om scherp te blijven. */
const BASIS = 0.15;
const SMALST = 0.07;
/** Zo ver loopt de kromme aan elke kant door; op zijn smalst vult hij dan precies het scherm. */
const UIT = 0.5 / SMALST;

const VORM = (() => {
  const lijn: string[] = [];
  for (let n = 0; n <= PUNTEN; n++) {
    const x = n / PUNTEN;
    // Links loopt hij iets langer uit dan rechts, zodat hij niet te keurig oogt.
    const u = ((x - 0.5) * 2 * UIT) / (x < 0.5 ? 1.07 : 0.97);
    lijn.push(`${(x * 100).toFixed(3)} ${(100 - 100 / Math.cosh(u)).toFixed(3)}`);
  }
  return `M0 100L${lijn.join("L")}L100 100Z`;
})();

/** p: hoe ver de onderrand van de strook in beeld is (0 = onder aan het scherm, 1 = bovenaan). */
const stand = (p: number) => {
  const q = Math.min(1, Math.max(0, p / 0.69));
  const breedte = (SMALST + 5.9 * Math.min(1, Math.max(0, p)) ** 3.75) / BASIS;
  return `scale(${breedte.toFixed(4)}, ${(1 - (1 - q) ** 2).toFixed(4)})`;
};

type MaakTijdlijn = new (opties: { subject: Element; axis: "block" }) => AnimationTimeline;

const Heuvel = ({ className = "" }: { className?: string }) => {
  const vak = useRef<HTMLDivElement>(null);
  const vorm = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = vak.current;
    const svg = vorm.current;
    if (!el || !svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const Tijdlijn = (window as unknown as { ViewTimeline?: MaakTijdlijn }).ViewTimeline;
    if (Tijdlijn) {
      const beweging = svg.animate(
        { transform: Array.from({ length: 41 }, (_, n) => stand(n / 40)) },
        {
          timeline: new Tijdlijn({ subject: el, axis: "block" }),
          rangeStart: "entry 100%",
          rangeEnd: "exit 100%",
          fill: "both",
        } as KeyframeAnimationOptions,
      );
      return () => beweging.cancel();
    }

    // Browsers zonder ViewTimeline: zelfde stand, per beeld gezet. Ook dan wordt er niets opnieuw getekend.
    let beeld = 0;
    const zet = () => {
      beeld = 0;
      // clientHeight verandert niet mee als de adresbalk op een telefoon in- of uitschuift.
      const hoog = document.documentElement.clientHeight;
      const { top, bottom } = el.getBoundingClientRect();
      if (bottom < -hoog || top > hoog * 2) return;
      svg.style.transform = stand((hoog - bottom) / hoog);
    };
    const straks = () => {
      beeld ||= requestAnimationFrame(zet);
    };
    zet();
    window.addEventListener("scroll", straks, { passive: true });
    window.addEventListener("resize", straks);
    return () => {
      cancelAnimationFrame(beeld);
      window.removeEventListener("scroll", straks);
      window.removeEventListener("resize", straks);
    };
  }, []);

  return (
    <div ref={vak} className={`hn-heuvel ${className}`} aria-hidden="true">
      <svg ref={vorm} viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false" style={{ transform: stand(RUST) }}>
        <path d={VORM} />
      </svg>
    </div>
  );
};

export default Heuvel;
