import { useEffect, useRef } from "react";

/**
 * De 404 van broncode. De cijfers zijn een masker: alleen waar een cijfer staat, staat een teken.
 * Per kolom loopt er een lichte kop naar beneden (zoals in The Matrix); achter de kop hussen de
 * tekens even door en vallen dan terug in leesbare code. Af en toe laat er een los en valt.
 *
 * Puur versiering (aria-hidden); de kop van de pagina staat gewoon in de HTML. Tekent hooguit
 * 30 keer per seconde en alleen als hij in beeld is. Met minder beweging staat hij stil.
 */
const CODE = [
  "GET /pagina 404 ", "const pagina = null; ", "if (!gevonden) return; ", "<main class=\"leeg\"> ", "zoek(link) // niets ",
  "status: 404, ", "await nieuwblik.zoek(url); ", "export default Justin; ", "import { Job } from \"./enkhuizen\"; ", "</main> ", "throw nietGevonden(); ", "404 === waar ",
].join("").replace(/ /g, "_");
const RUIS = "01<>/{}[]()=+*#$%&?!;:_nieuwblik404";
/** Ruimte onder de cijfers waarin losse tekens vallen, als deel van de hoogte. */
const VAL = 0.45;
const LETTER = '"Cascadia Mono", "SF Mono", Menlo, Consolas, "Courier New", monospace';

const Code404 = ({ className = "" }: { className?: string }) => {
  const doek = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = doek.current;
    const c = el?.getContext("2d");
    if (!el || !c) return;
    const rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let weg = false;
    let beeld = 0;
    let zichtbaar = true;
    let kol = 0, rij = 0, cb = 0, ch = 0, breed = 0, hoog = 0;
    let vak: Uint8Array = new Uint8Array(0);
    let start = 0, vorig = 0;
    const regen: { tempo: number; fase: number }[] = [];
    let los: { x: number; y: number; vx: number; vy: number; r: number; vr: number; t: string; leven: number }[] = [];
    const muis = { x: -1e3, y: -1e3 };

    const meet = () => {
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      breed = r.width;
      hoog = r.height;
      el.width = Math.round(breed * dpr);
      el.height = Math.round(hoog * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      kol = Math.round(Math.max(46, Math.min(78, breed / 8.6)));
      cb = breed / kol;
      ch = cb * 1.72;
      rij = Math.floor(hoog / (1 + VAL) / ch);
      // Het masker: "404" in de merkletter, uitgerekt over het hele raster.
      const f = 6;
      const m = document.createElement("canvas");
      m.width = kol * f;
      m.height = rij * f;
      const k = m.getContext("2d", { willReadFrequently: true })!;
      k.font = '800 200px "Epilogue Merk", "Arial Black", sans-serif';
      k.textBaseline = "alphabetic";
      const t = k.measureText("404");
      const tb = t.actualBoundingBoxLeft + t.actualBoundingBoxRight;
      const th = t.actualBoundingBoxAscent + t.actualBoundingBoxDescent;
      k.scale(m.width / tb, m.height / th);
      k.fillText("404", t.actualBoundingBoxLeft, t.actualBoundingBoxAscent);
      const px = k.getImageData(0, 0, m.width, m.height).data;
      vak = new Uint8Array(kol * rij);
      for (let y = 0; y < rij; y++)
        for (let x = 0; x < kol; x++) {
          let n = 0;
          for (let a = 0; a < f; a++) for (let b = 0; b < f; b++) n += px[((y * f + a) * m.width + x * f + b) * 4 + 3]!;
          vak[y * kol + x] = n / (f * f * 255) > 0.5 ? 1 : 0;
        }
      regen.length = 0;
      for (let x = 0; x < kol; x++) regen.push({ tempo: 9 + ((x * 7919) % 100) / 11, fase: ((x * 104729) % 1000) / 1000 });
      los = [];
    };

    const teken = (nu: number) => {
      const t = (nu - start) / 1000;
      const dt = Math.min(0.05, (nu - vorig) / 1000);
      vorig = nu;
      c.clearRect(0, 0, breed, hoog);
      c.font = `600 ${(cb / 0.6).toFixed(2)}px ${LETTER}`;
      c.textBaseline = "top";
      const tik = Math.floor(t * 12);
      for (let x = 0; x < kol; x++) {
        const { tempo, fase } = regen[x]!;
        const lengte = rij + 16;
        // Eerste val: alle kolommen kort na elkaar, en die schrijft de cijfers. Daarna elk in zijn eigen ritme.
        const eerste = (t - fase * 0.45) * (rij / 0.75);
        const ronde = eerste < lengte ? 0 : 1 + Math.floor((t * tempo) / lengte + fase);
        const kop = ronde === 0 ? eerste : (((t * tempo) / lengte + fase) % 1) * lengte;
        for (let y = 0; y < rij; y++) {
          if (!vak[y * kol + x]) continue;
          const d = rustig ? 99 : kop - y;
          if (ronde === 0 && d < 0) continue;
          const px = x * cb, py = y * ch;
          const dm = Math.hypot(px - muis.x, py - muis.y);
          const druk = dm < 70 ? 1 - dm / 70 : 0;
          const licht = Math.max(d >= 0 ? Math.exp(-d / 3.2) : 0, druk * 0.9);
          const h = y / rij;
          const teken =
            (d >= 0 && d < 5) || druk > 0.25
              ? RUIS[(x * 31 + y * 17 + tik * 7 + ((x * y) % 13)) % RUIS.length]!
              : CODE[(y * kol + x + (y % 5) * 23) % CODE.length]!;
          // Boven mint, naar onder het merkgroen; de kop van de regen is bijna wit.
          c.fillStyle = `hsl(${158 + h * 2} ${62 + h * 18 - licht * 30}% ${Math.min(94, 56 - h * 24 + licht * 46)}%)`;
          c.fillText(teken, px, py);
        }
      }
      if (rustig) return;
      if (t > 1.4 && los.length < 26 && Math.random() < 0.28) {
        const x = Math.floor(Math.random() * kol), y = Math.floor(rij * (0.55 + Math.random() * 0.45));
        if (vak[y * kol + x]) los.push({ x: x * cb, y: y * ch, vx: (Math.random() - 0.5) * 24, vy: 10, r: 0, vr: (Math.random() - 0.5) * 5, t: CODE[(y * kol + x) % CODE.length]!, leven: 1 });
      }
      los = los.filter((p) => p.leven > 0 && p.y < hoog);
      for (const p of los) {
        p.vy += 420 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.leven -= dt * 0.75;
        c.save();
        c.translate(p.x, p.y); c.rotate(p.r);
        c.fillStyle = `hsl(158 62% 46% / ${Math.max(0, p.leven).toFixed(2)})`;
        c.fillText(p.t, 0, 0);
        c.restore();
      }
    };

    const lus = (nu: number) => {
      beeld = 0;
      if (weg || !zichtbaar) return;
      if (nu - vorig > 31) teken(nu);
      beeld = requestAnimationFrame(lus);
    };
    const opnieuw = () => {
      meet();
      if (rustig) teken(start);
      else if (!beeld) beeld = requestAnimationFrame(lus);
    };
    const ro = new ResizeObserver(() => start && opnieuw());
    const io = new IntersectionObserver(([e]) => {
      zichtbaar = !!e?.isIntersecting;
      if (zichtbaar && start && !rustig && !beeld) beeld = requestAnimationFrame(lus);
    });
    const opMuis = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      muis.x = e.clientX - r.left;
      muis.y = e.clientY - r.top;
    };
    void Promise.race([document.fonts.load('800 200px "Epilogue Merk"'), new Promise((r) => setTimeout(r, 1200))]).finally(() => {
      if (weg) return;
      start = vorig = performance.now();
      opnieuw();
      ro.observe(el);
      io.observe(el);
      window.addEventListener("pointermove", opMuis, { passive: true });
    });
    return () => {
      weg = true;
      cancelAnimationFrame(beeld);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", opMuis);
    };
  }, []);

  return <canvas ref={doek} className={className} aria-hidden="true" />;
};

export default Code404;
