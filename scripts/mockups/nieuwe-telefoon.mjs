// Nieuwe telefoonfoto voor een case (Higgsfield, groen of magenta scherm, 9:16).
//
//   node scripts/mockups/nieuwe-telefoon.mjs <naam> <foto> [--glans warm|studio|zon] [--sleutel groen|magenta]
//
// Meet het scherm op. Is het te lang (gegenereerde telefoons zijn vaak 2,3-2,5 keer zo
// hoog als breed, echt is 2,17), dan wordt de foto in de hoogte ingedrukt en aan de
// zijkanten bijgesneden tot 9:16, zodat de site niet wordt uitgerekt. Schrijft
// basis/telefoon-case-<naam>-9x16.webp en zet midden en telefoonHoogte in scenes.json.
import sharp from "sharp";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { vindScherm } from "./telefoon.mjs";
import { leesScenes, bewaarScenes } from "./scenes.mjs";

const HIER = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const optie = (n) => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
const glans = optie("--glans") ?? "studio";
const sleutel = optie("--sleutel") ?? "groen";
const [naam, fotoPad] = args;
if (!naam || !fotoPad) {
  console.error("Gebruik: node scripts/mockups/nieuwe-telefoon.mjs <naam> <foto> [--glans warm|studio|zon] [--sleutel groen|magenta]");
  process.exit(1);
}
const W = 2160, H = 3840, ECHT = 2.17;

async function meet(buf) {
  const { data, info } = await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { hoeken } = vindScherm(data, info.width, info.height, sleutel);
  const [lb, rb, ro, lo] = hoeken;
  const b = (Math.hypot(rb[0] - lb[0], rb[1] - lb[1]) + Math.hypot(ro[0] - lo[0], ro[1] - lo[1])) / 2;
  const h = (Math.hypot(lo[0] - lb[0], lo[1] - lb[1]) + Math.hypot(ro[0] - rb[0], ro[1] - rb[1])) / 2;
  const ys = hoeken.map((p) => p[1]);
  return { verhouding: h / b, boven: Math.min(...ys), onder: Math.max(...ys), H: info.height };
}

let foto = await sharp(fotoPad).resize(W, H, { fit: "cover" }).png().toBuffer();
let m = await meet(foto);
console.log(`Telefoon ${naam}: scherm ${m.verhouding.toFixed(3)} keer zo hoog als breed`);
if (m.verhouding > ECHT + 0.04) {
  const f = ECHT / m.verhouding;
  const nieuweH = Math.round(H * f);
  const ingedrukt = await sharp(foto).resize(W, nieuweH, { fit: "fill" }).png().toBuffer();
  const breedte = Math.round((nieuweH * 9) / 16);
  foto = await sharp(ingedrukt).extract({ left: Math.round((W - breedte) / 2), top: 0, width: breedte, height: nieuweH }).resize(W, H).png().toBuffer();
  m = await meet(foto);
  console.log(`  ${((1 - f) * 100).toFixed(1)}% in de hoogte ingedrukt en bijgesneden tot 9:16; nu ${m.verhouding.toFixed(3)}`);
}
const basis = join(HIER, `basis/telefoon-case-${naam}-9x16.webp`);
await sharp(foto).webp({ quality: 90 }).toFile(basis);
// Telefoon met rand is ~6% hoger dan het scherm.
const midden = (m.boven + m.onder) / 2 / m.H;
const telefoonHoogte = ((m.onder - m.boven) * 1.06) / m.H;
const scenes = leesScenes();
scenes.telefoons[naam] = { basis: `basis/telefoon-case-${naam}-9x16.webp`, midden: Number(midden.toFixed(3)), telefoonHoogte: Number(telefoonHoogte.toFixed(3)), glans, sleutel };
bewaarScenes(scenes);
console.log(`  midden ${midden.toFixed(3)}, telefoonHoogte ${telefoonHoogte.toFixed(3)} -> scenes.json`);
