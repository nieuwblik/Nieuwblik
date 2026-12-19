import { useEffect, useRef } from "react";
import { CODE, LETTER, RUIS } from "@/components/home/code-tekens";

/**
 * Een 3D-scan die van dezelfde code is gemaakt als de 404 ernaast. Bij het openen schrijft de code
 * het figuur van boven naar beneden. Daarna hapert het af en toe: een paar stroken verspringen,
 * met een groene schim, en één strook valt even terug in code. Nooit allebei tegelijk (`beurt`),
 * en met de muis erop hapert het op die plek.
 *
 * De afbeelding zelf staat gewoon in de HTML. Het canvas tekent alleen tijdens een beweging; daarna
 * is het leeg en kost het niets. Met minder beweging gebeurt er niets.
 */
const OPBOUW = 1050;
const HAPER = 430;
/** Eens per slot hapert er één, om en om. */
const SLOT = 4600;
/** Ruimte naast het figuur waar stroken in kunnen uitsteken. */
const RAND = 28;

const zacht = (p: number) => 1 - (1 - p) ** 2.2;
/** Vaste willekeur: hetzelfde getal geeft altijd hetzelfde beeld. */
const gok = (n: number) => {
  const s = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
};

interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** 0 of 1: wie er in welk slot hapert. */
  beurt: 0 | 1;
}

const Scan = ({ src, alt, width, height, beurt }: Props) => {
  const vak = useRef<HTMLSpanElement>(null);
  const foto = useRef<HTMLImageElement>(null);
  const doek = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const houder = vak.current, img = foto.current, el = doek.current;
    const c = el?.getContext("2d");
    if (!houder || !img || !el || !c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let weg = false, beeld = 0, wekker = 0, zichtbaar = true, klaar = false, laatst = 0;
    let b = 0, h = 0, cb = 0, ch = 0, kol = 0, rij = 0;
    let licht: Float32Array = new Float32Array(0);
    let schim: HTMLCanvasElement | null = null;

    const meet = () => {
      b = houder.clientWidth;
      h = houder.clientHeight;
      if (!b || !h) return false;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round((b + RAND * 2) * dpr);
      el.height = Math.round(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, RAND * dpr, 0);
      c.imageSmoothingQuality = "high";
      kol = Math.round(Math.max(30, Math.min(54, b / 5.8)));
      cb = b / kol;
      ch = cb * 1.72;
      rij = Math.ceil(h / ch);
      // Per teken de helderheid van de scan; buiten het figuur -1.
      const m = document.createElement("canvas");
      m.width = kol;
      m.height = rij;
      const k = m.getContext("2d", { willReadFrequently: true })!;
      k.imageSmoothingQuality = "high";
      k.drawImage(img, 0, 0, kol, rij);
      const px = k.getImageData(0, 0, kol, rij).data;
      licht = new Float32Array(kol * rij);
      for (let i = 0; i < licht.length; i++) {
        const o = i * 4;
        licht[i] = px[o + 3]! < 110 ? -1 : (px[o]! * 0.3 + px[o + 1]! * 0.59 + px[o + 2]! * 0.11) / 255;
      }
      // Dezelfde scan in het merkgroen, voor de schim achter een verschoven strook.
      schim = document.createElement("canvas");
      schim.width = Math.round(b);
      schim.height = Math.round(h);
      const g = schim.getContext("2d")!;
      g.drawImage(img, 0, 0, schim.width, schim.height);
      g.globalCompositeOperation = "source-atop";
      g.fillStyle = "rgb(47 208 148 / .72)";
      g.fillRect(0, 0, schim.width, schim.height);
      return true;
    };

    const wis = () => c.clearRect(-RAND, 0, b + RAND * 2, h);
    const strook = (bron: CanvasImageSource, bb: number, bh: number, y: number, sh: number, dx: number) =>
      c.drawImage(bron, 0, (y / h) * bh, bb, (sh / h) * bh, dx, y, b, sh);
    const scherp = (y: number, sh: number, dx: number) => strook(img, img.naturalWidth, img.naturalHeight, y, sh, dx);
    const letter = (x: number, y: number, l: number, gloed: number, tik: number) => {
      const teken = gloed > 0.35 ? RUIS[(x * 31 + y * 17 + tik * 7 + ((x * y) % 13)) % RUIS.length]! : CODE[(y * kol + x + (y % 5) * 23) % CODE.length]!;
      c.fillStyle = `hsl(158 ${66 - gloed * 30}% ${Math.min(92, 24 + l * 46 + gloed * 34)}%)`;
      c.fillText(teken, x * cb, y * ch);
    };
    const pen = () => {
      c.font = `600 ${(cb / 0.6).toFixed(2)}px ${LETTER}`;
      c.textBaseline = "top";
    };

    /** Opbouw: per kolom loopt er een kop naar beneden; daarachter eerst code, dan de scan. */
    const bouw = (p: number) => {
      wis();
      pen();
      const tik = Math.floor(p * 13);
      const staart = rij * 0.3;
      const kop = zacht(p) * (rij + staart + rij * 0.22);
      for (let x = 0; x < kol; x++) {
        const front = kop - gok(x + beurt * 90) * rij * 0.22;
        const vast = Math.min(rij, Math.floor(front - staart * (0.75 + gok(x * 3 + 5) * 0.25)));
        if (vast > 0) {
          const s = img.naturalWidth / kol;
          // Een halve pixel overlap, anders zie je de naden tussen de kolommen.
          c.drawImage(img, x * s, 0, s + 1, (Math.min(h, vast * ch) / h) * img.naturalHeight, x * cb, 0, cb + 0.5, Math.min(h, vast * ch));
        }
        for (let y = Math.max(0, vast); y < Math.min(rij, front); y++) {
          const l = licht[y * kol + x]!;
          if (l >= 0) letter(x, y, l, Math.exp(-(front - y) / 2.6), tik);
        }
      }
    };

    /** Hapering: elk beeld staat even stil (geen vloeiende beweging), en het wordt steeds kleiner. */
    const haper = (p: number, zaad: number, plek: number | null) => {
      const stap = Math.floor(p * 7);
      const kracht = (1 - p) ** 0.8;
      const n = zaad * 50 + stap * 9;
      const banden: { y: number; sh: number; dx: number; code: boolean }[] = [];
      const aantal = stap === 3 ? 0 : 2 + Math.floor(gok(n) * 2);
      for (let i = 0; i < aantal; i++) {
        const sh = Math.round(h * (0.018 + gok(n + i + 1) * 0.06));
        const midden = plek === null ? 0.06 + gok(zaad * 7 + i * 3 + Math.floor(stap / 2)) * 0.82 : plek + (gok(n + i + 3) - 0.5) * 0.24;
        const y = Math.round(Math.max(0, Math.min(h - sh, midden * h)));
        const dx = (gok(n + i + 5) < 0.5 ? -1 : 1) * (4 + gok(n + i + 6) * b * 0.045) * kracht;
        banden.push({ y, sh, dx, code: i === 0 && stap < 5 });
      }
      wis();
      // Het hele figuur een tikje uit elkaar, en daar de stroken uit gehaald.
      if (stap < 5 && stap !== 3) {
        c.globalAlpha = 0.4 * kracht;
        strook(schim!, schim!.width, schim!.height, 0, h, 2.5 * (stap % 2 ? -1 : 1));
        c.globalAlpha = 1;
      }
      scherp(0, h, 0);
      pen();
      // De strook met code als laatste, zodat er niets overheen valt.
      for (const s of banden.reverse()) {
        if (s.code) {
          // Altijd hele regels, anders staan er halve letters.
          const van = Math.round(s.y / ch);
          const tot = Math.min(rij, van + Math.max(2, Math.min(4, Math.round(s.sh / ch))));
          c.clearRect(-RAND, van * ch, b + RAND * 2, (tot - van) * ch);
          for (let y = van; y < tot; y++)
            for (let x = 0; x < kol; x++) {
              const l = licht[y * kol + x]!;
              if (l >= 0) letter(x, y, l, gok(x * 5 + y + stap) * 0.5, stap);
            }
        } else {
          c.clearRect(-RAND, s.y, b + RAND * 2, s.sh);
          c.globalAlpha = 0.7;
          strook(schim!, schim!.width, schim!.height, s.y, s.sh, s.dx * 1.8);
          c.globalAlpha = 1;
          scherp(s.y, s.sh, s.dx);
        }
      }
    };

    const speel = (duur: number, teken: (p: number) => void, na?: () => void) => {
      if (beeld || !meet()) return false;
      const begin = performance.now();
      let vorig = 0;
      const lus = (nu: number) => {
        const p = (nu - begin) / duur;
        if (weg) return;
        if (p >= 1) {
          beeld = 0;
          houder.dataset["scan"] = "klaar";
          wis();
          na?.();
          return;
        }
        if (nu - vorig > 31) {
          vorig = nu;
          teken(Math.max(0, p));
          houder.dataset["scan"] = "bezig";
        }
        beeld = requestAnimationFrame(lus);
      };
      beeld = requestAnimationFrame(lus);
      return true;
    };
    const hapering = (plek: number | null) => {
      const zaad = Math.floor(performance.now() / 97) % 997;
      if (speel(HAPER, (p) => haper(p, zaad, plek))) laatst = performance.now();
    };

    const plan = () => {
      const nu = performance.now();
      let slot = Math.floor(nu / SLOT) + 1;
      if (slot % 2 !== beurt) slot++;
      wekker = window.setTimeout(() => {
        if (zichtbaar && !document.hidden && performance.now() - laatst > 2500) hapering(null);
        plan();
      }, slot * SLOT + gok(slot) * 1500 - nu);
    };
    const begin = () => {
      klaar = true;
      plan();
    };
    const opMuis = (e: PointerEvent) => {
      if (!klaar || performance.now() - laatst < 900) return;
      const r = houder.getBoundingClientRect();
      hapering((e.clientY - r.top) / r.height);
    };

    const io = new IntersectionObserver(([e]) => (zichtbaar = !!e?.isIntersecting));
    void img.decode().catch(() => undefined).then(() => {
      if (weg || !img.naturalWidth) return;
      io.observe(houder);
      houder.addEventListener("pointerenter", opMuis);
      // Stond het beeld er al (trage verbinding), dan niet nog eens opbouwen.
      if (getComputedStyle(img).opacity !== "0") return begin();
      wekker = window.setTimeout(() => {
        if (!speel(OPBOUW, bouw, begin)) begin();
      }, beurt * 180);
    });
    return () => {
      weg = true;
      cancelAnimationFrame(beeld);
      window.clearTimeout(wekker);
      io.disconnect();
      houder.removeEventListener("pointerenter", opMuis);
    };
  }, [beurt]);

  return (
    <span ref={vak} className="ng-scan" style={{ aspectRatio: `${width} / ${height}` }}>
      <img ref={foto} src={src} width={width} height={height} alt={alt} decoding="async" />
      <canvas ref={doek} aria-hidden="true" />
    </span>
  );
};

export default Scan;
