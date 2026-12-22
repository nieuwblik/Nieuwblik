import { useEffect, useId, useRef } from "react";
import korrel from "@/assets/home/korrel.png";

/**
 * De groene golf in de hero: één brede baan die van linksonder naar rechtsboven achter
 * Justin en Job langsgaat, smal links en breed rechts.
 *
 * Boven- en onderrand zijn twee vloeiende lijnen. Bij binnenkomst tekent GSAP de baan als
 * één penseelstreek: de kop loopt spits vooruit en de baan erachter zwelt naar zijn volle
 * breedte. De server levert de eindvorm; home.css houdt die verborgen tot de animatie
 * begint en toont hem alsnog als GSAP niet laadt.
 */
type Punt = [number, number];
const STAPPEN = 120;
/** Deel van de baan waarover de kop uitdijt; groter is een langere, zachtere punt. */
const KOP = 0.42;
/** Zoveel ms na de eerste weergave begint de golf: als het lichte vlak in de kop openschuift (home.css). */
const NA_KOP = 250;

/** Gelijkmatige punten op een vloeiende lijn (Catmull-Rom) door de gegeven punten. */
const bemonster = (p: Punt[]): Punt[] =>
  Array.from({ length: STAPPEN + 1 }, (_, n) => {
    const plek = (n / STAPPEN) * (p.length - 1);
    const i = Math.min(p.length - 2, Math.floor(plek));
    const t = plek - i;
    const b = p[i]!;
    const c = p[i + 1]!;
    const a = p[i - 1] ?? b;
    const d = p[i + 2] ?? c;
    const as = (k: 0 | 1) =>
      0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
    return [as(0), as(1)];
  });

export interface Vorm {
  vlak: Punt;
  boven: Punt[];
  onder: Punt[];
  /** Lichte vlekken: x, y, straal en of hij helder is. */
  vlekken: [number, number, number, (boolean | undefined)?][];
}

const maak = (boven: Punt[], onder: Punt[], v: Omit<Vorm, "boven" | "onder">) => ({ ...v, boven: bemonster(boven), onder: bemonster(onder) });

/**
 * Een golf als één strakke boog: een hartlijn van begin naar eind (met twee stuurpunten) en een breedte die gelijkmatig
 * van de eerste naar de tweede waarde loopt. De lichte vlekken liggen op de hartlijn: plek (0 tot 1), straal en of hij helder is.
 */
export const boog = (vlak: Punt, [a, b, c, d]: [Punt, Punt, Punt, Punt], [van, tot]: Punt, vlekken: [number, number, boolean?][]): Vorm => {
  const punt = (t: number, k: 0 | 1) => (1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * b[k] + 3 * (1 - t) * t * t * c[k] + t ** 3 * d[k];
  const richting = (t: number, k: 0 | 1) => (1 - t) ** 2 * (b[k] - a[k]) + 2 * (1 - t) * t * (c[k] - b[k]) + t * t * (d[k] - c[k]);
  const rand = (kant: 1 | -1): Punt[] =>
    Array.from({ length: STAPPEN + 1 }, (_, n) => {
      const t = n / STAPPEN;
      const dx = richting(t, 0);
      const dy = richting(t, 1);
      const half = (kant * (van + (tot - van) * t)) / 2 / Math.hypot(dx, dy);
      return [punt(t, 0) + dy * half, punt(t, 1) - dx * half];
    });
  return { vlak, boven: rand(1), onder: rand(-1), vlekken: vlekken.map(([t, straal, helder]) => [Math.round(punt(t, 0)), Math.round(punt(t, 1)), straal, helder]) };
};

const BREED = maak(
  [[-80, 950], [280, 928], [660, 846], [1010, 668], [1350, 385], [1680, 208], [2080, 156]],
  [[-80, 1108], [280, 1098], [660, 1060], [1040, 1000], [1400, 862], [1740, 738], [2080, 668]],
  { vlak: [2000, 1045], vlekken: [[180, 1020, 420], [820, 900, 420], [1230, 640, 430, true], [1640, 560, 420], [1930, 300, 460, true]] },
);
const SMAL = maak(
  [[-640, 830], [-60, 735], [280, 600], [600, 360], [960, 190], [1720, 90]],
  [[-640, 980], [-60, 925], [320, 850], [680, 720], [1040, 610], [1720, 530]],
  { vlak: [1080, 1350], vlekken: [[60, 800, 380], [470, 560, 380, true], [1000, 380, 420, true]] },
);

/** De omtrek bij voortgang 0 (niets) tot 1 (de hele baan). */
const omtrek = (v: Vorm, voortgang: number) => {
  const heen: string[] = [];
  const terug: string[] = [];
  for (let n = 0; n <= STAPPEN; n++) {
    const u = Math.min(1, Math.max(0, (voortgang * (1 + KOP) - n / STAPPEN) / KOP));
    const w = 1 - (1 - u) ** 2;
    const [bx, by] = v.boven[n]!;
    const [ox, oy] = v.onder[n]!;
    const mx = (bx + ox) / 2;
    const my = (by + oy) / 2;
    heen.push(`${(mx + (bx - mx) * w).toFixed(1)} ${(my + (by - my) * w).toFixed(1)}`);
    terug.push(`${(mx + (ox - mx) * w).toFixed(1)} ${(my + (oy - my) * w).toFixed(1)}`);
  }
  return `M${heen.join("L")}L${terug.reverse().join("L")}Z`;
};

interface GolfProps {
  smal?: boolean;
  /** Een eigen vorm, voor een golf buiten de hero. */
  vorm?: Vorm;
  /** Buiten de hero: zolang dit waar is, is de golf weg; wordt het onwaar, dan tekent hij zich na `na` seconden. */
  wacht?: boolean;
  na?: number;
  className: string;
}

const Golf = ({ smal = false, vorm, wacht, na = 0, className }: GolfProps) => {
  const v = vorm ?? (smal ? SMAL : BREED);
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const svg = useRef<SVGSVGElement>(null);
  const pad = useRef<SVGPathElement>(null);

  const klaar = useRef(false);
  useEffect(() => {
    const lijn = pad.current;
    if (!lijn || wacht === undefined) return;
    if (wacht) {
      // Alvast halen, zodat de golf straks meteen kan beginnen.
      void import("gsap").catch(() => {});
      klaar.current = true;
      lijn.setAttribute("d", omtrek(v, 0));
      return;
    }
    if (!klaar.current) return;
    klaar.current = false;
    let weg = false;
    let stop = () => {};
    import("gsap").then(
      ({ default: gsap }) => {
        if (weg) return;
        const stand = { p: 0 };
        const loop = gsap.to(stand, { p: 1, duration: 1.5, delay: na, ease: "power2.inOut", onUpdate: () => lijn.setAttribute("d", omtrek(v, stand.p)) });
        stop = () => loop.kill();
      },
      () => lijn.setAttribute("d", omtrek(v, 1)),
    );
    return () => {
      weg = true;
      stop();
      lijn.setAttribute("d", omtrek(v, 1));
    };
  }, [v, wacht, na]);

  useEffect(() => {
    if (wacht !== undefined) return;
    const el = svg.current;
    const lijn = pad.current;
    // De variant voor de andere schermbreedte staat op display: none en hoeft niets te doen.
    if (!el || !lijn || el.getClientRects().length === 0) return;
    let weg = false;
    let opruimen = () => {};
    void import("gsap").then(({ default: gsap }) => {
      if (weg) return;
      const mm = gsap.matchMedia();
      opruimen = () => mm.revert();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stand = { p: 0 };
        const teken = () => lijn.setAttribute("d", omtrek(v, stand.p));
        teken();
        gsap.set(el, { animation: "none", visibility: "visible" });
        // De golf begint na de kop en loopt door terwijl de tekst en knoppen binnenkomen. Hoe ver die is, zegt de
        // animatie van de kop zelf; is die al klaar (trage verbinding), dan begint de golf meteen.
        const kop = el.closest(".hn-hero")?.querySelector(".hn-h1__blok");
        const verstreken = Number(kop?.getAnimations?.()[0]?.currentTime ?? NA_KOP) / 1000;
        gsap.to(stand, { p: 1, duration: 1.15, delay: Math.max(0, NA_KOP / 1000 - verstreken), ease: "power2.inOut", onUpdate: teken });
        return () => lijn.setAttribute("d", omtrek(v, 1));
      });
    });
    return () => {
      weg = true;
      opruimen();
    };
  }, [v, wacht]);

  const [b, h] = v.vlak;
  const doek = { x: -b * 0.6, y: 0, width: b * 2.2, height: h * 1.2 };

  return (
    <svg ref={svg} className={className} viewBox={`0 0 ${b} ${h}`} preserveAspectRatio="none" overflow="visible" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`${id}c`}>
          <path ref={pad} d={omtrek(v, 1)} />
        </clipPath>
        {v.vlekken.map(([x, y, r, helder], i) => (
          <radialGradient key={i} id={`${id}v${i}`} gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r}>
            <stop offset="0" stopColor={helder ? "hsl(158 62% 42%)" : "hsl(160 84% 29%)"} stopOpacity="0.95" />
            <stop offset="0.85" stopColor={helder ? "hsl(158 62% 42%)" : "hsl(160 84% 29%)"} stopOpacity="0" />
          </radialGradient>
        ))}
        <pattern id={`${id}k`} patternUnits="userSpaceOnUse" width="170" height="170">
          <image href={korrel} width="170" height="170" />
        </pattern>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect {...doek} fill="hsl(160 84% 16%)" />
        {v.vlekken.map((_, i) => (
          <rect key={i} {...doek} fill={`url(#${id}v${i})`} />
        ))}
        <rect {...doek} fill={`url(#${id}k)`} />
      </g>
    </svg>
  );
};

export default Golf;
