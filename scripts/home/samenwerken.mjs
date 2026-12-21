/**
 * Maakt job-samen-*.webp voor de afsluiter "Wil je ook samenwerken?" (Samenwerken.tsx) uit de laatste slide van de gepinde
 * Instagram-post. In die bron staat het woordmerk al achter Job; hier halen we hem los, zodat het woordmerk op de site
 * zijn eigen maat heeft. Aan Job zelf verandert niets, alleen de dekking. Gebruik: node scripts/home/samenwerken.mjs
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const sharp = createRequire(import.meta.url)("sharp");
const BRON = "D:/Nieuwblik/nieuwblik-social-posts/Nieuwblik/Gepinde post/bron/job-spot-logo.png";
const { width: B, height: H } = await sharp(BRON).metadata();
// De punten van het woordmerk lopen aan de zijkanten nog iets door; naast zijn hoofd blijft daarom tot 750 alles leeg.
// Tot deze regel loopt het woordmerk achter zijn hoofd langs. Daar geldt de omtrek van zijn schedel, met de hand gemeten.
const TOT = 646;
const SCHEDEL = [[936.7, 646], [937, 630], [940, 612.5], [944.5, 595], [951, 580], [960, 565], [972.5, 547.5], [986, 532.5], [1000, 520], [1017.5, 508.7], [1040, 498.7], [1060, 493.7], [1080, 490.7], [1100, 490], [1120, 491], [1140, 495.5], [1160, 502.5], [1180, 512.5], [1200, 527], [1212.5, 538.7], [1222.5, 552.5], [1232.5, 568.7], [1240, 586], [1247.5, 607.5], [1252.5, 625], [1257.5, 646]];
const vloeiend = (p) => p.slice(1).reduce((d, b, i) => {
  const a = p[i], v = p[i - 1] ?? a, n = p[i + 2] ?? b;
  return d + `C${a[0] + (b[0] - v[0]) / 6} ${a[1] + (b[1] - v[1]) / 6} ${b[0] - (n[0] - a[0]) / 6} ${b[1] - (n[1] - a[1]) / 6} ${b[0]} ${b[1]}`;
}, `M${p[0][0]} ${p[0][1]}`);
const ZWAAR = [1097, 640];
const krap = SCHEDEL.map(([x, y]) => { const dx = x - ZWAAR[0], dy = y - ZWAAR[1], l = Math.hypot(dx, dy); const in_ = Math.min(1.6, Math.max(0, (TOT - y) / 20)); return [x - (dx / l) * in_, y - (dy / l) * in_]; });
const masker = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${B}" height="${H}"><defs><filter id="z" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation=".9"/></filter></defs><path d="${vloeiend(krap)}V${TOT + 6}H${krap[0][0]}Z" fill="#fff" filter="url(#z)"/><rect x="900" y="${TOT}" width="410" height="110" fill="#fff"/><rect y="750" width="${B}" height="${H - 750}" fill="#fff"/></svg>`);
const vrij = await sharp(BRON).ensureAlpha().composite([{ input: masker, blend: "dest-in" }]).png().toBuffer();
const VAK = { left: 540, top: 486, width: 1100, height: 1334 };
// Onderaan loopt hij uit, zoals op de slide.
const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${VAK.width}" height="${VAK.height}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".56" stop-color="#fff"/><stop offset=".7" stop-color="#fff" stop-opacity=".72"/><stop offset=".88" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
const af = await sharp(await sharp(vrij).extract(VAK).png().toBuffer()).composite([{ input: fade, blend: "dest-in" }]).png().toBuffer();
for (const w of [550, 1100]) await sharp(af).resize(w).webp({ quality: 86, alphaQuality: 92 }).toFile(fileURLToPath(new URL(`../../src/assets/home/job-samen-${w}.webp`, import.meta.url)));
