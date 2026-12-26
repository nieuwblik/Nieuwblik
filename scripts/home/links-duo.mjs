/**
 * Maakt links-duo-*.webp voor /links: Job (denkt na) en Justin (wijst) naast elkaar, met het licht van de foto van Job bij
 * "Wil je ook samenwerken?": donkerder, meer contrast, licht van linksboven en de rechterkant in de schaduw.
 * Alleen kleur en licht per pixel; er wordt niets verschoven of bijgemaakt, dus de gezichten blijven precies de foto.
 * Gebruik: node scripts/home/links-duo.mjs [proefbestand.png]
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const sharp = createRequire(import.meta.url)("sharp");
const MAP = "D:/Nieuwblik/Foto's Nieuwblik/AI-fotoshoot/rebrand-los/";
/** Zoveel pixels wordt het shirt onderaan langer (zie belicht). */
const LANGER = 80;
const klem = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const glad = (a, b, v) => { const t = klem((v - a) / (b - a)); return t * t * (3 - 2 * t); };

/** Hoogte = de foto op werkmaat; licht = hoe sterk; gamma = hoeveel donkerder de middentonen. */
async function belicht(bestand, hoogte, { gamma, winst, verzadig, schaduw, romp = 0, stof }) {
  const { data, info } = await sharp(MAP + bestand).resize({ height: hoogte }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: b, height: h } = info;
  // De omtrek, zacht gemaakt, dient als bolling: naar de rand toe draait het oppervlak van de camera weg.
  const alfa = Buffer.alloc(b * h);
  for (let i = 0; i < b * h; i++) alfa[i] = data[i * 4 + 3];
  const zacht = async (s) => sharp(alfa, { raw: { width: b, height: h, channels: 1 } }).extend({ bottom: 200, extendWith: "copy" }).blur(s).extract({ left: 0, top: 0, width: b, height: h }).toColourspace("b-w").raw().toBuffer();
  const ruim = await zacht(hoogte * 0.045), krap = await zacht(hoogte * 0.016);
  const stap = Math.round(hoogte * 0.012);
  const uit = Buffer.from(data);
  for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) {
    const i = y * b + x, p = i * 4;
    if (!data[p + 3]) continue;
    const l = y * b + Math.max(0, x - stap), r = y * b + Math.min(b - 1, x + stap);
    const o = Math.max(0, y - stap) * b + x, n = Math.min(h - 1, y + stap) * b + x;
    // Positief = dit vlak kijkt naar links en naar boven, dus naar de lamp.
    const kant = ((ruim[r] - ruim[l]) * 0.85 + (ruim[n] - ruim[o]) * 0.35) / 255 * 3.2 + ((krap[r] - krap[l]) / 255) * 0.35;
    const licht = klem(1 + (kant < 0 ? kant * schaduw : kant * 0.1), 0.3, 1.08);
    let R = data[p] / 255, G = data[p + 1] / 255, B = data[p + 2] / 255;
    const Y = 0.2126 * R + 0.7152 * G + 0.0722 * B;
    // Eén factor voor de drie kanalen: de huidskleur verschuift niet, alleen de helderheid.
    let doel = Math.pow(Y, gamma) * winst;
    doel = doel * (1 - 0.06 * (1 - glad(0, 0.42, doel))) * licht;
    // Het shirt onder de armen iets lichter, anders valt de romp weg tegen het antraciet. De huid telt niet mee.
    if (romp) doel *= 1 + romp * glad(0.7, 0.88, y / h) * (1 - glad(0.05, 0.1, Math.max(R, G, B) - Math.min(R, G, B))) * (1 - glad(0.14, 0.26, Y));
    const f = Y > 0.002 ? doel / Y : 1;
    R *= f; G *= f; B *= f;
    const verz = 1 + verzadig * glad(0.04, 0.16, Math.max(R, G, B) - Math.min(R, G, B));
    uit[p] = klem(doel + (R - doel) * verz) * 255;
    uit[p + 1] = klem(doel + (G - doel) * verz) * 255;
    uit[p + 2] = klem(doel + (B - doel) * verz) * 255;
  }
  // Onder de armen zit alleen nog een strook shirt. Die loopt vanaf stof (deel van de hoogte) geleidelijk uit naar LANGER
  // pixels meer, zodat de romp zichtbaar doorloopt. Alles daarboven blijft pixel voor pixel de foto.
  const y0 = Math.round(stof * h), L = h - 1 - y0, nh = h + LANGER, lang = Buffer.alloc(b * nh * 4);
  uit.copy(lang, 0, 0, y0 * b * 4);
  for (let y = y0; y < nh; y++) {
    const u = y - y0, bron = y0 + u - (LANGER * u * u) / (L + LANGER) ** 2;
    const a = Math.min(h - 1, Math.floor(bron)), n = Math.min(h - 1, a + 1), t = bron - a;
    for (let k = 0; k < b * 4; k++) lang[y * b * 4 + k] = uit[a * b * 4 + k] * (1 - t) + uit[n * b * 4 + k] * t;
  }
  return sharp(lang, { raw: { width: b, height: nh, channels: 4 } }).png().toBuffer();
}

const B = 1500, H = 1320;
const plaats = async (png, left, top) => {
  const { width, height } = await sharp(png).metadata();
  const l = Math.max(0, -left), w = Math.min(width - l, B - Math.max(0, left)), hh = Math.min(height, H - top);
  return { input: await sharp(png).extract({ left: l, top: 0, width: w, height: hh }).png().toBuffer(), left: Math.max(0, left), top };
};
const job = await belicht("job-denkt-rebrand.png", 1150, { gamma: 1.36, winst: 1.03, verzadig: 0.24, schaduw: 0.62, romp: 0.12, stof: 0.885 });
const justin = await belicht("justin-wijst-rebrand-herologo.png", 1240, { gamma: 1.26, winst: 1.02, verzadig: 0.14, schaduw: 0.62, stof: 0.84 });
const duo = await sharp({ create: { width: B, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([await plaats(job, 20, 90), await plaats(justin, 490, 20)]).png().toBuffer();

if (process.argv[2]) await sharp(duo).flatten({ background: "#1d1f20" }).toFile(process.argv[2]);
else for (const w of [750, 1500]) await sharp(duo).resize(w).webp({ quality: 84, alphaQuality: 90 }).toFile(fileURLToPath(new URL(`../../src/assets/home/links-duo-${w}.webp`, import.meta.url)));
