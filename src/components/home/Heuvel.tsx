import { useEffect, useRef } from "react";

/**
 * Overgang van een donkere naar een lichte sectie: het lichte vlak komt als een zachte heuvel
 * omhoog, wordt tijdens het scrollen breder en is vlak tegen de tijd dat hij boven in beeld is.
 *
 * De strook hoort bij de overgang zelf en staat tussen de twee secties. De vorm hangt alleen af
 * van de scrollstand, dus terugscrollen gaat dezelfde weg terug. De getallen zijn nagemeten op
 * het voorbeeld (savvia.studio): een sech-kromme waarvan hoogte en breedte meelopen.
 *
 * De server levert de heuvel in ruststand; zonder JavaScript of met minder beweging blijft die staan.
 */
const PUNTEN = 160;
const RUST = 0.2;

/** p: hoe ver de onderrand van de strook in beeld is (0 = onder aan het scherm, 1 = bovenaan). */
const omtrek = (p: number, breedte: number) => {
  const q = Math.min(1, Math.max(0, p / 0.69));
  const hoogte = 100 * (1 - (1 - q) ** 2);
  // Op een smal scherm is de heuvel naar verhouding breder.
  const smal = Math.min(2, Math.max(1, Math.sqrt(1440 / breedte)));
  const b = (0.07 + 5.9 * Math.max(0, p) ** 3.75) * smal;
  const lijn: string[] = [];
  for (let n = 0; n <= PUNTEN; n++) {
    const x = n / PUNTEN;
    // Links loopt hij iets langer uit dan rechts, zodat hij niet te keurig oogt.
    const u = (x - 0.5) / (b * (x < 0.5 ? 1.07 : 0.97));
    lijn.push(`${(x * 100).toFixed(2)} ${(100 - hoogte / Math.cosh(u)).toFixed(2)}`);
  }
  return `M0 101L${lijn.join("L")}L100 101Z`;
};

const Heuvel = ({ className = "" }: { className?: string }) => {
  const vak = useRef<HTMLDivElement>(null);
  const pad = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = vak.current;
    const lijn = pad.current;
    if (!el || !lijn) return;
    const rustig = window.matchMedia("(prefers-reduced-motion: reduce)");
    let beeld = 0;
    const teken = () => {
      beeld = 0;
      // clientHeight verandert niet mee als de adresbalk op een telefoon in- of uitschuift.
      const { clientHeight: hoog, clientWidth: breed } = document.documentElement;
      const { top, bottom } = el.getBoundingClientRect();
      if (bottom < -hoog || top > hoog * 2) return;
      lijn.setAttribute("d", omtrek(rustig.matches ? RUST : (hoog - bottom) / hoog, breed));
    };
    const straks = () => {
      beeld ||= requestAnimationFrame(teken);
    };
    teken();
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
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
        <path ref={pad} d={omtrek(RUST, 1440)} />
      </svg>
    </div>
  );
};

export default Heuvel;
